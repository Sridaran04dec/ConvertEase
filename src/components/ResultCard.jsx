import { saveAs } from "file-saver";
import { formatBytes } from "../utils/helpers";

export default function ResultCard({ result, onReset }) {
  const out = result.outputSize ?? result.blob.size;
  let summary = result.note || "";
  if (result.compare && result.originalSize) {
    const saved = Math.round((1 - out / result.originalSize) * 100);
    summary =
      saved > 0
        ? `Saved ${saved}% · Original ${formatBytes(result.originalSize)} → Output ${formatBytes(out)}`
        : `Original ${formatBytes(result.originalSize)} → Output ${formatBytes(out)}`;
  }
  const isZip = result.fileName.endsWith(".zip");

  return (
    <section className="flex flex-col gap-gutter-lg">
      <article className="rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low p-gutter-xl flex flex-col gap-gutter-lg shadow-sm">
        <header className="flex items-start gap-gutter-md">
          <div className="w-12 h-12 rounded-full bg-light-surface-variant dark:bg-dark-surface-variant text-light-primary dark:text-dark-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[26px]" aria-hidden="true">check_circle</span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-title-lg">{result.title}</h2>
            {summary && (
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">{summary}</p>
            )}
          </div>
        </header>

        <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container p-gutter-md flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <span className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary" aria-hidden="true">
              {isZip ? "folder_zip" : "draft"}
            </span>
            <span className="font-mono text-mono-md truncate">{result.fileName}</span>
          </div>
          <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary tabular-nums shrink-0">
            {formatBytes(out)}
          </span>
        </div>

        <footer className="flex flex-wrap items-center gap-gutter-md">
          <button
            type="button"
            onClick={() => saveAs(result.blob, result.fileName)}
            className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-gutter-xl py-gutter-sm transition-colors duration-state-change hover:bg-light-primary-container dark:hover:bg-dark-primary-container"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">download</span>
            <span className="font-label text-label-lg">Download {isZip ? "ZIP" : "file"}</span>
          </button>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center justify-center rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high px-gutter-lg py-gutter-sm font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest"
          >
            Convert another file
          </button>
        </footer>
      </article>
    </section>
  );
}
