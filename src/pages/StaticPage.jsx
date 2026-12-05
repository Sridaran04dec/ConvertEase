import { Link } from "react-router-dom";
import usePageMeta from "../hooks/usePageMeta";

const PAGES = {
  about: {
    title: "About ConvertEase",
    body: [
      "ConvertEase is a free set of file tools: convert and compress images, combine images into a PDF, merge and split PDFs, turn PDF pages into images, and convert Word documents to PDF.",
      "Most tools run entirely in your browser. Your images and PDFs are processed on your own device and are not uploaded anywhere. Only the Word to PDF tool sends the file to a server, because Word layout needs a document engine.",
      "No account is needed and there is no watermark.",
    ],
  },
  privacy: {
    title: "Privacy Policy",
    body: [
      "Image and PDF tools: files are processed in your browser. They are never uploaded to our servers.",
      "Word to PDF: the file is uploaded to our conversion server over HTTPS, converted, and deleted immediately after the PDF is returned. We do not read or keep your documents.",
      "We do not require an account. If you later add analytics or ads, list them here along with any cookies they use.",
      "Your theme choice (light or dark) is stored in your browser's local storage on your device.",
    ],
  },
  terms: {
    title: "Terms of Use",
    body: [
      "ConvertEase is provided as is, without warranty. Always keep a copy of your original files.",
      "You are responsible for the files you convert and must have the right to use them.",
      "Do not use the service to process unlawful content or to attack or overload it.",
    ],
  },
  contact: {
    title: "Contact",
    body: [
      "Questions, bugs or feature requests? Gmail unknowuser96985@gmail.com"
    ],
  },
};

export default function StaticPage({ page }) {
  const data = PAGES[page];
  usePageMeta(`${data.title} — ConvertEase`, `${data.title} for ConvertEase.`);
  return (
    <div className="max-w-3xl mx-auto px-gutter-lg py-section flex flex-col gap-gutter-lg">
      <Link
        to="/"
        className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary self-start"
      >
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_back</span>
        <span>All tools</span>
      </Link>
      <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg">{data.title}</h1>
      {data.body.map((p) => (
        <p key={p} className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
          {p}
        </p>
      ))}
    </div>
  );
}
