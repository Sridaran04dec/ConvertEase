import { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import FileDropzone from "../components/FileDropzone";
import FileList from "../components/FileList";
import ToolOptions from "../components/ToolOptions";
import ProgressBar from "../components/ProgressBar";
import ResultCard from "../components/ResultCard";
import useConvert from "../hooks/useConvert";
import usePageMeta from "../hooks/usePageMeta";
import { runTool } from "../utils/runners";
import { MAX_FILES, uid } from "../utils/helpers";

export default function ToolPage({ tool }) {
  const [items, setItems] = useState([]);
  const [options, setOptions] = useState({
    format: tool.format || "original",
    quality: tool.defaultQuality ?? 82,
    width: "",
    height: "",
    range: "",
    pageSize: "fit",
  });
  const { status, progress, message, result, error, run, cancel, reset } = useConvert();

  usePageMeta(`${tool.title} — ConvertEase`, tool.metaDesc);

  const setOption = (key, value) => setOptions((o) => ({ ...o, [key]: value }));
  const minFiles = tool.minFiles || 1;

  const addFiles = (files) => {
    const fresh = files.map((file) => ({ id: uid(), file }));
    if (!tool.multiple) return setItems(fresh.slice(0, 1));
    setItems((prev) => {
      const next = [...prev, ...fresh];
      if (next.length > MAX_FILES) {
        toast.error(`You can add up to ${MAX_FILES} files at once.`);
        return next.slice(0, MAX_FILES);
      }
      return next;
    });
  };

  const move = (index, dir) =>
    setItems((prev) => {
      const next = [...prev];
      const j = index + dir;
      if (j < 0 || j >= next.length) return prev;
      [next[index], next[j]] = [next[j], next[index]];
      return next;
    });

  const startOver = () => {
    setItems([]);
    reset();
  };

  const convert = () => {
    if (items.length < minFiles) return toast.error(`Add at least ${minFiles} files.`);
    if (tool.range && !options.range.trim()) return toast.error("Enter the pages to extract, for example 1-3, 5.");
    run((report, signal) => runTool(tool, items.map((i) => i.file), options, report, signal));
  };

  const ctaLabel = items.length > 1 ? `${tool.cta} ${items.length} files` : tool.cta;

  return (
    <div className="max-w-3xl mx-auto px-gutter-lg py-section flex flex-col gap-gutter-xl">
      <div className="flex flex-col gap-gutter-sm">
        <Link
          to="/"
          className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary self-start"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_back</span>
          <span>All tools</span>
        </Link>
        <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-balance">{tool.title}</h1>
        <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">{tool.desc}</p>
      </div>

      {status === "converting" && <ProgressBar progress={progress} message={message} onCancel={cancel} />}

      {status === "done" && result && <ResultCard result={result} onReset={startOver} />}

      {(status === "idle" || status === "error") && (
        <section className="flex flex-col gap-gutter-lg">
          {status === "error" && (
            <div
              role="alert"
              className="rounded-md bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container p-gutter-md flex items-start gap-gutter-sm"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">error</span>
              <p className="font-body text-body-md">{error}</p>
            </div>
          )}

          <FileDropzone tool={tool} onFiles={addFiles} />

          {items.length > 0 && (
            <FileList
              items={items}
              ordered={tool.ordered}
              onRemove={(id) => setItems((p) => p.filter((i) => i.id !== id))}
              onMove={move}
              onClear={() => setItems([])}
            />
          )}

          {items.length > 0 && <ToolOptions tool={tool} options={options} setOption={setOption} />}

          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="inline-flex items-center gap-gutter-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">{tool.server ? "cloud_upload" : "lock"}</span>
              <span className="font-body text-body-md">
                {tool.server
                  ? "Uploaded securely · Deleted right after conversion"
                  : "Processed in your browser · Files never leave your device"}
              </span>
            </div>
            <button
              type="button"
              onClick={convert}
              disabled={items.length < minFiles}
              className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-gutter-xl py-gutter-md transition-colors duration-state-change hover:bg-light-primary-container dark:hover:bg-dark-primary-container disabled:opacity-40 disabled:pointer-events-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">{tool.icon}</span>
              <span className="font-label text-label-lg">{ctaLabel}</span>
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
