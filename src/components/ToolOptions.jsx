import { FORMAT_LABELS } from "../data/tools";

const field =
  "rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-light-primary dark:focus:border-dark-primary focus:ring-light-primary dark:focus:ring-dark-primary";
const labelCls = "font-label text-label-lg";

export default function ToolOptions({ tool, options, setOption }) {
  const hasFormat = tool.formats && tool.formats.length > 1;
  const hasQuality = tool.quality && options.format !== "png";
  const hasResize = !!tool.resize;
  if (!hasFormat && !hasQuality && !hasResize && !tool.range && !tool.pageSize) return null;

  return (
    <div className="rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low p-gutter-lg flex flex-col gap-gutter-lg shadow-sm">
      <h2 className="font-headline text-title-md">Options</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-start">
        {hasFormat && (
          <label className="flex flex-col gap-gutter-xs">
            <span className={labelCls}>Target format</span>
            <select value={options.format} onChange={(e) => setOption("format", e.target.value)} className={field}>
              {tool.formats.map((f) => (
                <option key={f} value={f}>{FORMAT_LABELS[f]}</option>
              ))}
            </select>
          </label>
        )}

        {hasQuality && (
          <label className="flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <span className={labelCls}>{tool.id === "pdf-to-image" ? "Image quality" : "Compression quality"}</span>
              <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary tabular-nums">{options.quality}%</span>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">10</span>
              <input
                type="range"
                min="10"
                max="100"
                step="1"
                value={options.quality}
                onChange={(e) => setOption("quality", Number(e.target.value))}
                className="w-full accent-light-primary dark:accent-dark-primary cursor-pointer"
              />
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">100</span>
            </div>
          </label>
        )}

        {tool.pageSize && (
          <label className="flex flex-col gap-gutter-xs">
            <span className={labelCls}>Page size</span>
            <select value={options.pageSize} onChange={(e) => setOption("pageSize", e.target.value)} className={field}>
              <option value="fit">Same as image</option>
              <option value="a4">A4 (image centered)</option>
            </select>
          </label>
        )}

        {tool.range && (
          <label className="flex flex-col gap-gutter-xs md:col-span-2">
            <span className={labelCls}>Pages to extract</span>
            <input
              type="text"
              value={options.range}
              onChange={(e) => setOption("range", e.target.value)}
              placeholder="e.g. 1-3, 5, 8-"
              className={`${field} font-mono`}
            />
            <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Use commas to separate pages and dashes for ranges. "8-" means page 8 to the end.
            </span>
          </label>
        )}
      </div>

      {hasResize && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <label className="flex flex-col gap-gutter-xs">
            <span className={labelCls}>{tool.resize === "exact" ? "Width (px)" : "Max width (px, optional)"}</span>
            <input type="number" min="1" value={options.width} onChange={(e) => setOption("width", e.target.value)} placeholder="Auto" className={`${field} font-mono`} />
          </label>
          <label className="flex flex-col gap-gutter-xs">
            <span className={labelCls}>{tool.resize === "exact" ? "Height (px)" : "Max height (px, optional)"}</span>
            <input type="number" min="1" value={options.height} onChange={(e) => setOption("height", e.target.value)} placeholder="Auto" className={`${field} font-mono`} />
          </label>
          <p className="md:col-span-2 font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Aspect ratio is always kept. Leave one field empty to size by the other.
          </p>
        </div>
      )}
    </div>
  );
}
