import { PDFDocument } from "pdf-lib";
import JSZip from "jszip";
import * as pdfjsLib from "pdfjs-dist";
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { extOf, baseName, checkCancelled } from "./helpers";
import { imageToPngBytes } from "./imageTools";

pdfjsLib.GlobalWorkerOptions.workerSrc = workerUrl;

const A4 = [595.28, 841.89];

export async function imagesToPdf(files, { pageSize = "fit" } = {}, report, signal) {
  const pdf = await PDFDocument.create();
  for (let i = 0; i < files.length; i++) {
    checkCancelled(signal);
    const file = files[i];
    report(Math.round((i / files.length) * 100), `Adding ${file.name}`);
    const ext = extOf(file.name);
    let img;
    if (ext === "jpg" || ext === "jpeg") {
      img = await pdf.embedJpg(new Uint8Array(await file.arrayBuffer()));
    } else if (ext === "png") {
      img = await pdf.embedPng(new Uint8Array(await file.arrayBuffer()));
    } else {
      img = await pdf.embedPng(await imageToPngBytes(file)); // WebP etc.
    }

    if (pageSize === "a4") {
      const [pw, ph] = A4;
      const scale = Math.min((pw - 40) / img.width, (ph - 40) / img.height, 1);
      const w = img.width * scale;
      const h = img.height * scale;
      const page = pdf.addPage([pw, ph]);
      page.drawImage(img, { x: (pw - w) / 2, y: (ph - h) / 2, width: w, height: h });
    } else {
      const page = pdf.addPage([img.width, img.height]);
      page.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height });
    }
  }
  report(100, "Saving PDF");
  const bytes = await pdf.save();
  return new Blob([bytes], { type: "application/pdf" });
}

export async function mergePdfs(files, report, signal) {
  const out = await PDFDocument.create();
  for (let i = 0; i < files.length; i++) {
    checkCancelled(signal);
    report(Math.round((i / files.length) * 100), `Merging ${files[i].name}`);
    let src;
    try {
      src = await PDFDocument.load(await files[i].arrayBuffer());
    } catch {
      throw new Error(`${files[i].name} is encrypted or not a valid PDF.`);
    }
    const pages = await out.copyPages(src, src.getPageIndices());
    pages.forEach((p) => out.addPage(p));
  }
  report(100, "Saving PDF");
  return new Blob([await out.save()], { type: "application/pdf" });
}

/** "1-3, 5, 8-" -> [0,1,2,4,7,...] (zero based). Throws a friendly error on bad input. */
export function parseRange(text, total) {
  const result = [];
  const parts = text.split(",").map((s) => s.trim()).filter(Boolean);
  if (!parts.length) throw new Error("Enter a page range, for example 1-3, 5.");
  for (const part of parts) {
    const m = part.match(/^(\d+)?\s*-\s*(\d+)?$/);
    let start;
    let end;
    if (m && (m[1] || m[2])) {
      start = m[1] ? parseInt(m[1], 10) : 1;
      end = m[2] ? parseInt(m[2], 10) : total;
    } else if (/^\d+$/.test(part)) {
      start = end = parseInt(part, 10);
    } else {
      throw new Error(`"${part}" is not a valid range. Use a format like 1-3, 5.`);
    }
    if (start < 1 || end > total || start > end) {
      throw new Error(`Range "${part}" is outside the document (it has ${total} pages).`);
    }
    for (let p = start; p <= end; p++) result.push(p - 1);
  }
  return result;
}

export async function splitPdf(file, { range }, report) {
  let src;
  try {
    src = await PDFDocument.load(await file.arrayBuffer());
  } catch {
    throw new Error("This PDF is encrypted or not valid.");
  }
  const indices = parseRange(range, src.getPageCount());
  report(50, "Extracting pages");
  const out = await PDFDocument.create();
  const pages = await out.copyPages(src, indices);
  pages.forEach((p) => out.addPage(p));
  report(100, "Saving PDF");
  return { blob: new Blob([await out.save()], { type: "application/pdf" }), pageCount: indices.length };
}

export async function pdfToImages(file, { format = "jpg", quality = 92 }, report, signal) {
  const data = new Uint8Array(await file.arrayBuffer());
  let doc;
  try {
    doc = await pdfjsLib.getDocument({ data }).promise;
  } catch {
    throw new Error("Could not read this PDF. It may be password protected.");
  }
  const zip = new JSZip();
  const mime = format === "png" ? "image/png" : "image/jpeg";
  const base = baseName(file.name);
  const pad = String(doc.numPages).length;

  for (let n = 1; n <= doc.numPages; n++) {
    checkCancelled(signal);
    report(Math.round(((n - 1) / doc.numPages) * 100), `Rendering page ${n} of ${doc.numPages}`);
    const page = await doc.getPage(n);
    const viewport = page.getViewport({ scale: 2 });
    const canvas = document.createElement("canvas");
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport }).promise;
    const blob = await new Promise((res) => canvas.toBlob(res, mime, quality / 100));
    zip.file(`${base}-page-${String(n).padStart(pad, "0")}.${format}`, blob);
    page.cleanup();
  }
  report(100, "Creating ZIP");
  const blob = await zip.generateAsync({ type: "blob" });
  return { blob, pages: doc.numPages };
}
