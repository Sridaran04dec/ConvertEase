import { Link } from "react-router-dom";

const ICON_COLOR = {
  image: "text-light-primary dark:text-dark-primary",
  pdf: "text-light-secondary dark:text-dark-secondary",
  document: "text-light-tertiary dark:text-dark-tertiary",
};

const BADGE = { image: "IMAGE", pdf: "PDF", document: "DOCX" };

export default function ToolCard({ tool, index = 0 }) {
  return (
    <Link
      to={`/${tool.slug}`}
      style={{ animationDelay: `${Math.min(index, 10) * 60}ms` }}
      className="fade-up glass glass-hover group h-full rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
    >
      <header className="flex items-start justify-between gap-gutter-md">
        <div
          className={`w-11 h-11 rounded-md bg-white/60 dark:bg-white/10 border border-white/70 dark:border-white/10 flex items-center justify-center shrink-0 transition-transform duration-surface-enter group-hover:scale-110 group-hover:-rotate-3 ${ICON_COLOR[tool.category]}`}
        >
          <span className="material-symbols-outlined text-[24px]" aria-hidden="true">{tool.icon}</span>
        </div>
        <span className="font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full bg-white/60 dark:bg-white/10 border border-white/60 dark:border-white/10 text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {BADGE[tool.category]}
        </span>
      </header>
      <div className="flex flex-col gap-gutter-xs">
        <h3 className="font-headline text-title-lg">{tool.title}</h3>
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">{tool.desc}</p>
      </div>
    </Link>
  );
}
