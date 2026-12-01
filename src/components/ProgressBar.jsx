export default function ProgressBar({ progress, message, onCancel }) {
  const pct = Math.min(100, Math.max(0, Math.round(progress)));
  return (
    <section className="rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low p-gutter-xl flex flex-col gap-gutter-lg shadow-sm">
      <div className="flex items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs min-w-0">
          <h2 className="font-headline text-title-lg">Working on your files…</h2>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">{message}</p>
        </div>
        <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary tabular-nums">{pct}%</span>
      </div>
      <div
        className="w-full h-3 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high overflow-hidden"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full bg-light-primary dark:bg-dark-primary transition-[width] duration-surface-enter"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="flex justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex items-center justify-center rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high px-gutter-lg py-gutter-sm font-label text-label-lg"
        >
          Cancel
        </button>
      </div>
    </section>
  );
}
