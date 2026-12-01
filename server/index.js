// Word (DOCX) -> PDF backend. Uses LibreOffice in headless mode.
// Files are saved in the OS temp folder and deleted right after the response.
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import multer from "multer";
import { execFile } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";

const PORT = process.env.PORT || 4000;
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";
const MAX_MB = Number(process.env.MAX_FILE_MB || 10);
const SOFFICE = process.env.SOFFICE_PATH || "soffice"; // on Windows: full path to soffice.exe

const app = express();
app.set("trust proxy", 1);
app.use(helmet());
app.use(cors({ origin: FRONTEND_URL.split(",") }));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 30, standardHeaders: true, legacyHeaders: false }));

const UPLOAD_DIR = path.join(os.tmpdir(), "convertease-uploads");

const upload = multer({
  dest: UPLOAD_DIR,
  limits: { fileSize: MAX_MB * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) => {
    const ok = file.originalname.toLowerCase().endsWith(".docx");
    cb(ok ? null : new Error("Only .docx files are supported."), ok);
  },
});

// Safety net: remove leftover temp files older than 1 hour
const HOUR = 60 * 60 * 1000;

const removeIfOld = (p) => {
  try {
    if (Date.now() - fs.statSync(p).mtimeMs > HOUR) fs.rmSync(p, { recursive: true, force: true });
  } catch {
    /* already gone */
  }
};

setInterval(() => {
  try {
    const tmp = os.tmpdir();
    for (const name of fs.readdirSync(tmp)) {
      if (name.startsWith("convertease-") && name !== "convertease-uploads") removeIfOld(path.join(tmp, name));
    }
    if (fs.existsSync(UPLOAD_DIR)) {
      for (const name of fs.readdirSync(UPLOAD_DIR)) removeIfOld(path.join(UPLOAD_DIR, name));
    }
  } catch (e) {
    console.error("Cleanup failed:", e.message);
  }
}, HOUR);

app.get("/api/health", (_req, res) => res.json({ success: true, status: "ok" }));

app.post("/api/convert/docx-to-pdf", upload.single("file"), (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: "No file uploaded." });

  const id = crypto.randomUUID();
  const workDir = fs.mkdtempSync(path.join(os.tmpdir(), "convertease-"));
  const input = path.join(workDir, `${id}.docx`);
  fs.renameSync(req.file.path, input);
  const cleanup = () => fs.rmSync(workDir, { recursive: true, force: true });

  const args = ["--headless", "--norestore", "--convert-to", "pdf", "--outdir", workDir, input];
  execFile(SOFFICE, args, { timeout: 60_000 }, (err) => {
    const output = path.join(workDir, `${id}.pdf`);
    if (err || !fs.existsSync(output)) {
      cleanup();
      return res.status(500).json({ success: false, message: "Could not convert this document." });
    }
    const niceName = path.basename(req.file.originalname, ".docx").replace(/[^\w.\- ]/g, "_") + ".pdf";
    res.download(output, niceName, cleanup);
  });
});

// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  const message = err.code === "LIMIT_FILE_SIZE" ? `File is larger than ${MAX_MB} MB.` : err.message;
  res.status(400).json({ success: false, message });
});

app.listen(PORT, () => console.log(`ConvertEase server running on port ${PORT}`));