import { formatBytes } from "../utils/helpers";

const iconBtn =
  "inline-flex items-center justify-center w-9 h-9 rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high disabled:opacity-30 disabled:pointer-events-none";

export default function FileList({ items, ordered, onRemove, onMove, onClear }) {
  const total = items.reduce((a, i) => a + i.file.size, 0);
  const icon = (name) => (name.toLowerCase().endsWith(".pdf") ? "picture_as_pdf" : name.toLowerCase().endsWith(".docx") ? "description" : "image");

  return (
    <div className="rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
      <div className="flex items-center justify-between gap-gutter-md">
        <h2 className="font-headline text-title-md">Selected files ({items.length})</h2>
        <div className="flex items-center gap-gutter-md">
          <span className="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            Total: {formatBytes(total)}
          </span>
          <button type="button" onClick={onClear} className="font-label text-label-lg text-light-primary dark:text-dark-primary">
            Clear all
          </button>
        </div>
      </div>
      {ordered && items.length > 1 && (
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Use the arrows to set the order. The first file becomes page 1.
        </p>
      )}
      <ul className="flex flex-col gap-gutter-sm">
        {items.map((item, i) => (
          <li
            key={item.id}
            className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container p-gutter-md flex items-center justify-between gap-gutter-md"
          >
            <div className="flex items-center gap-gutter-md min-w-0">
              <span className="material-symbols-outlined text-[22px] text-light-primary dark:text-dark-primary shrink-0" aria-hidden="true">
                {icon(item.file.name)}
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-body text-body-md font-medium truncate">{item.file.name}</span>
                <span className="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {formatBytes(item.file.size)}
                </span>
              </div>
            </div>
            <div className="flex items-center shrink-0">
              {ordered && items.length > 1 && (
                <>
                  <button type="button" className={iconBtn} disabled={i === 0} onClick={() => onMove(i, -1)} aria-label={`Move ${item.file.name} up`}>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_upward</span>
                  </button>
                  <button type="button" className={iconBtn} disabled={i === items.length - 1} onClick={() => onMove(i, 1)} aria-label={`Move ${item.file.name} down`}>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_downward</span>
                  </button>
                </>
              )}
              <button type="button" className={iconBtn} onClick={() => onRemove(item.id)} aria-label={`Remove ${item.file.name}`}>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">close</span>
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
