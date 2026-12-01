import { useDropzone } from "react-dropzone";
import toast from "react-hot-toast";
import { acceptFor, acceptLabel } from "../data/tools";
import { MAX_FILES, MAX_SIZE } from "../utils/helpers";

export default function FileDropzone({ tool, onFiles }) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: acceptFor(tool.accept),
    multiple: tool.multiple,
    maxSize: MAX_SIZE,
    onDrop: (accepted, rejected) => {
      rejected.forEach(({ file, errors }) => {
        const code = errors[0]?.code;
        if (code === "file-too-large") toast.error(`${file.name} is larger than 10 MB.`);
        else if (code === "file-invalid-type") toast.error(`${file.name} is not a supported file type.`);
        else if (code === "too-many-files") toast.error("This tool accepts one file at a time.");
        else toast.error(errors[0]?.message || `${file.name} was rejected.`);
      });
      if (accepted.length) onFiles(accepted);
    },
  });

  const noun = tool.accept.includes("pdf") ? "PDFs" : tool.accept.includes("docx") ? "a Word file" : "images";

  return (
    <div
      {...getRootProps()}
      className={`rounded-lg border-2 border-dashed p-gutter-xl flex flex-col items-center justify-center text-center gap-gutter-sm cursor-pointer transition-colors duration-state-change bg-light-surface-container-lowest dark:bg-dark-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary ${
        isDragActive
          ? "border-light-primary dark:border-dark-primary bg-light-surface-container-low dark:bg-dark-surface-container"
          : "border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container"
      }`}
    >
      <input {...getInputProps()} />
      <div className="w-14 h-14 rounded-full bg-light-surface-variant dark:bg-dark-surface-variant text-light-primary dark:text-dark-primary flex items-center justify-center">
        <span className="material-symbols-outlined text-[28px]" aria-hidden="true">upload_file</span>
      </div>
      <div className="flex flex-col gap-gutter-xs">
        <span className="font-headline text-title-lg">
          {isDragActive ? "Drop to add" : `Drop ${noun} here or click to browse`}
        </span>
        <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {acceptLabel(tool.accept)} · Max 10 MB per file{tool.multiple ? ` · Up to ${MAX_FILES} files` : ""}
        </span>
      </div>
    </div>
  );
}
