# ConvertEase

Free online file tools in the style of ilovepdf. React + Vite + Tailwind.

| Tool | How it runs |
|---|---|
| JPG / PNG / WebP convert, compress, resize | Browser (Canvas API) |
| Images to PDF, Merge PDF, Split PDF | Browser (pdf-lib) |
| PDF to JPG / PNG (ZIP) | Browser (pdfjs-dist + JSZip) |
| Word (DOCX) to PDF | Small backend in `/server` (LibreOffice) |

## Run locally

```bash
npm install
npm run dev          # http://localhost:5173
```

All tools except Word to PDF work right away.

### Word to PDF (optional)

1. Install LibreOffice (https://www.libreoffice.org). On Windows set `SOFFICE_PATH` to the full path of `soffice.exe`.
2. Start the backend:
   ```bash
   cd server
   npm install
   node index.js        # http://localhost:4000
   ```
3. Copy `.env.example` to `.env` in the project root (`VITE_API_URL=http://localhost:4000`) and restart `npm run dev`.

## Deploy

**Frontend (Vercel):** push to GitHub, import the repo, framework Vite. `vercel.json` already handles page refreshes. Add `VITE_API_URL` if you deploy the backend.

**Backend (Render / Railway):** deploy the `/server` folder with its `Dockerfile`. Set `FRONTEND_URL` to your Vercel URL. LibreOffice needs about 1 GB RAM, so a free tier may be slow or crash.

Before publishing, replace `YOUR-DOMAIN.com` in `public/sitemap.xml` and `public/robots.txt`, and the contact email in `src/pages/StaticPage.jsx`.

## Add a new tool

1. Add an entry in `src/data/tools.js` (slug, title, accepted types, options).
2. Add a case in `src/utils/runners.js` and write the conversion in `src/utils/`.

## Structure

```
src/
  components/   Navbar, Footer, ToolCard, FileDropzone, FileList, ToolOptions, ProgressBar, ResultCard
  pages/        Home, ToolPage, StaticPage, NotFound
  hooks/        useConvert (idle / converting / done / error), usePageMeta
  utils/        imageTools, pdfTools, runners, helpers
  data/         tools.js (single source for cards, routes and options)
server/         Express + LibreOffice (Word to PDF only)
```
