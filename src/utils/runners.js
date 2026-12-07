import axios from "axios";
import JSZip from "jszip";
import { convertImage, outName } from "./imageTools";
import { imagesToPdf, mergePdfs, splitPdf, pdfToImages } from "./pdfTools";
import { baseName, checkCancelled } from "./helpers";

const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:4000").replace(/\/$/, "");
const total = (files) => files.reduce((a, f) => a + f.size, 0);
const num = (v) => (v === "" || v == null ? undefined : Math.max(1, parseInt(v, 10) || 0) || undefined);

async function runImageConvert(tool, files, o, report, signal) {
  const outputs = [];
  const used = new Set();
  for (let i = 0; i < files.length; i++) {
    checkCancelled(signal);
    report(Math.round((i / files.length) * 100), `Processing ${files[i].name}`);
    const { blob, ext } = await convertImage(files[i], {
      format: o.format,
      quality: o.quality,
      width: num(o.width),
      height: num(o.height),
      resize: tool.resize,
    });
    let name = outName(files[i], ext);
    for (let n = 2; used.has(name); n++) name = `${baseName(files[i].name)}-${n}.${ext}`;
    used.add(name);
    outputs.push({ name, blob });
  }
  const originalSize = total(files);
  if (outputs.length === 1) {
    return {
      blob: outputs[0].blob,
      fileName: outputs[0].name,
      title: "Your image is ready",
      originalSize,
      compare: true,
    };
  }
  report(100, "Creating ZIP");
  const zip = new JSZip();
  outputs.forEach((f) => zip.file(f.name, f.blob));
  const blob = await zip.generateAsync({ type: "blob" });
  return {
    blob,
    fileName: "convertease-images.zip",
    title: `${outputs.length} images are ready`,
    originalSize,
    outputSize: outputs.reduce((a, f) => a + f.blob.size, 0),
    compare: true,
    icon: "folder_zip",
  };
}

async function wakeServer(report, signal) {
  // Render free tier sleeps after 15 min. Ping /api/health until it answers.
  for (let attempt = 1; attempt <= 6; attempt++) {
    checkCancelled(signal);
    try {
      await axios.get(`${API_URL}/api/health`, { signal, timeout: 20000 });
      return;
    } catch (err) {
      if (axios.isCancel(err)) throw new Error("cancelled");
      report(5, `Waking up the server (try ${attempt} of 6). The free server can take up to a minute…`);
      await new Promise((r) => setTimeout(r, 4000));
    }
  }
  throw new Error(
    "Cannot reach the conversion server. It may still be starting, so wait a minute and try again. If it keeps failing, check FRONTEND_URL on the server."
  );
}

async function runDocx(files, report, signal) {
  await wakeServer(report, signal);

  const form = new FormData();
  form.append("file", files[0]);
  try {
    const res = await axios.post(`${API_URL}/api/convert/docx-to-pdf`, form, {
      responseType: "blob",
      signal,
      timeout: 120000,
      onUploadProgress: (e) => {
        const pct = e.total ? Math.round((e.loaded / e.total) * 70) : 30;
        report(pct, "Uploading document");
      },
    });
    report(100, "Done");
    return {
      blob: res.data,
      fileName: `${baseName(files[0].name)}.pdf`,
      title: "Your PDF is ready",
      note: "The uploaded file was deleted from the server right after conversion.",
    };
  } catch (err) {
    if (axios.isCancel(err)) throw new Error("cancelled");
    if (err.response?.data instanceof Blob) {
      let msg = "";
      try {
        msg = JSON.parse(await err.response.data.text()).message;
      } catch {
        /* response was not JSON */
      }
      if (msg) throw new Error(msg);
    }
    if (!err.response) {
      throw new Error("Cannot reach the conversion server. Start the backend or check VITE_API_URL.");
    }
    throw new Error("Conversion failed. Please try another file.");
  }
}

/** Single entry point: runs the right converter for a tool. Returns a result object. */
export async function runTool(tool, files, o, report, signal) {
  switch (tool.id) {
    case "image-convert":
      return runImageConvert(tool, files, o, report, signal);

    case "images-to-pdf": {
      const blob = await imagesToPdf(files, { pageSize: o.pageSize }, report, signal);
      return { blob, fileName: "convertease-images.pdf", title: "Your PDF is ready" };
    }

    case "merge-pdf": {
      const blob = await mergePdfs(files, report, signal);
      return { blob, fileName: "convertease-merged.pdf", title: "PDFs merged" };
    }

    case "split-pdf": {
      const { blob, pageCount } = await splitPdf(files[0], { range: o.range }, report);
      return {
        blob,
        fileName: `${baseName(files[0].name)}-pages.pdf`,
        title: "Pages extracted",
        note: `${pageCount} page${pageCount === 1 ? "" : "s"} in the new PDF.`,
      };
    }

    case "pdf-to-image": {
      const { blob, pages } = await pdfToImages(files[0], { format: o.format, quality: o.quality }, report, signal);
      return {
        blob,
        fileName: `${baseName(files[0].name)}-images.zip`,
        title: "Pages converted",
        note: `${pages} page${pages === 1 ? "" : "s"} saved as ${o.format.toUpperCase()}.`,
        icon: "folder_zip",
      };
    }

    case "docx-to-pdf":
      return runDocx(files, report, signal);

    default:
      throw new Error("This tool is not available yet.");
  }
}