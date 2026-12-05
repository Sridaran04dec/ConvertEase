import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import ToolCard from "../components/ToolCard";
import { categories, tools } from "../data/tools";
import usePageMeta from "../hooks/usePageMeta";

const CHIPS = [
  { key: "all", label: "All tools" },
  { key: "image", label: "Image" },
  { key: "pdf", label: "PDF" },
  { key: "document", label: "Document" },
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const { hash } = useLocation();

  usePageMeta(
    "ConvertEase — Free Online Image, PDF & Document Converter",
    "Convert, compress, merge and split images, PDFs and Word documents online for free. Image and PDF tools run in your browser."
  );

  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [hash]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tools.filter((t) => {
      const text = `${t.title} ${t.desc} ${t.keywords}`.toLowerCase();
      return (category === "all" || t.category === category) && (!q || text.includes(q));
    });
  }, [query, category]);

  return (
    <>
      <section className="max-w-[1200px] mx-auto px-gutter-lg pt-section pb-gutter-xl">
        <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-gutter-md">
          <span className="fade-up glass inline-flex items-center gap-gutter-sm rounded-full px-gutter-md py-gutter-xs font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span className="material-symbols-outlined text-[16px] text-light-primary dark:text-dark-primary" aria-hidden="true">verified_user</span>
            Free · No sign-up · Files stay on your device
          </span>
          <h1
            style={{ animationDelay: "80ms" }}
            className="fade-up font-headline text-display-lg-mobile md:text-display-lg text-balance"
          >
            Every file tool you need, in <span className="text-gradient">one clean workspace</span>
          </h1>
          <p
            style={{ animationDelay: "160ms" }}
            className="fade-up font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty max-w-prose"
          >
            Convert images, merge or split PDFs, and turn Word documents into crisp PDFs. Image and PDF tools run in your browser, so those files never leave your device.
          </p>

          <div
            role="search"
            style={{ animationDelay: "240ms" }}
            className="fade-up glass w-full max-w-xl mt-gutter-sm flex items-center gap-gutter-sm rounded-full px-gutter-md py-gutter-sm focus-within:ring-2 focus-within:ring-light-primary dark:focus-within:ring-dark-primary"
          >
            <span className="material-symbols-outlined text-[20px] text-light-outline dark:text-dark-outline shrink-0" aria-hidden="true">search</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search conversion tools"
              placeholder="Search tools (e.g., PDF to JPG, compress, merge)..."
              className="w-full border-0 bg-transparent p-0 font-body text-body-md placeholder:text-light-outline dark:placeholder:text-dark-outline focus:ring-0"
            />
          </div>

          <div style={{ animationDelay: "320ms" }} className="fade-up flex flex-wrap items-center justify-center gap-gutter-sm mt-gutter-xs" role="group" aria-label="Filter tools by category">
            {CHIPS.map((c) => {
              const active = category === c.key;
              return (
                <button
                  key={c.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(c.key)}
                  className={`inline-flex items-center rounded-full px-gutter-md py-gutter-xs font-label text-label-lg transition-colors duration-state-change ${
                    active
                      ? "bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary shadow-md"
                      : "glass text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-white/80 dark:hover:bg-white/15"
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-gutter-lg pb-section flex flex-col gap-section">
        {categories.map((cat) => {
          const list = visible.filter((t) => t.category === cat.key);
          if (!list.length) return null;
          return (
            <section key={cat.key} id={`${cat.key}-tools`} className="flex flex-col gap-gutter-lg scroll-mt-24">
              <div className="flex items-baseline justify-between gap-gutter-md">
                <h2 className="font-headline text-headline-md">{cat.title}</h2>
                <span className="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {list.length} {list.length === 1 ? "tool" : "tools"}
                </span>
              </div>
              <div className={`grid ${cat.grid} gap-gutter-lg items-stretch`}>
                {list.map((t, i) => (
                  <ToolCard key={t.slug} tool={t} index={i} />
                ))}
              </div>
            </section>
          );
        })}

        {visible.length === 0 && (
          <div className="glass rounded-lg p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-[32px] text-light-outline dark:text-dark-outline" aria-hidden="true">search_off</span>
            <p className="font-headline text-title-lg">No matching tools found</p>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Try searching for JPG, PNG, WebP, PDF, or DOCX.
            </p>
          </div>
        )}
      </div>
    </>
  );
}
