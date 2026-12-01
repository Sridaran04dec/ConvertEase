import { baseName, extOf } from "./helpers";

const MIME = { png: "image/png", jpg: "image/jpeg", webp: "image/webp" };

const toBlob = (canvas, type, quality) =>
  new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("This browser could not encode the image."))), type, quality)
  );

/**
 * Convert / compress / resize one image using the Canvas API.
 * opts: { format: 'png'|'jpg'|'webp'|'original', quality: 10-100, width, height, resize: 'max'|'exact'|undefined }
 */
export async function convertImage(file, opts = {}) {
  const { quality = 82, width, height, resize } = opts;
  let format = opts.format || "original";
  if (format === "original") {
    const e = extOf(file.name);
    format = e === "jpeg" ? "jpg" : MIME[e] ? e : "png";
  }

  const bitmap = await createImageBitmap(file);
  let w = bitmap.width;
  let h = bitmap.height;

  if (resize && (width || height)) {
    const sx = width ? width / w : Infinity;
    const sy = height ? height / h : Infinity;
    let scale = Math.min(sx, sy); // keeps aspect ratio
    if (resize === "max") scale = Math.min(scale, 1); // compressor never upscales
    w = Math.max(1, Math.round(w * scale));
    h = Math.max(1, Math.round(h * scale));
  }

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (format === "jpg") {
    ctx.fillStyle = "#ffffff"; // JPG has no transparency
    ctx.fillRect(0, 0, w, h);
  }
  ctx.drawImage(bitmap, 0, 0, w, h);
  bitmap.close?.();

  const blob = await toBlob(canvas, MIME[format], quality / 100);
  return { blob, ext: format, width: w, height: h };
}

/** Converts any supported image to PNG bytes (used for WebP -> PDF). */
export async function imageToPngBytes(file) {
  const { blob } = await convertImage(file, { format: "png" });
  return new Uint8Array(await blob.arrayBuffer());
}

export const outName = (file, ext) => `${baseName(file.name)}.${ext}`;
