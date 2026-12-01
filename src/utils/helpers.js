export const MAX_SIZE = 10 * 1024 * 1024; // 10 MB per file
export const MAX_FILES = 20;

export function formatBytes(bytes) {
  if (!bytes && bytes !== 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export const baseName = (name) => name.replace(/\.[^/.]+$/, "");

export const extOf = (name) => (name.split(".").pop() || "").toLowerCase();

export const uid = () => Math.random().toString(36).slice(2, 10);

export const checkCancelled = (signal) => {
  if (signal?.aborted) throw new Error("cancelled");
};
