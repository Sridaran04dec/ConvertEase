import { Link } from "react-router-dom";
import usePageMeta from "../hooks/usePageMeta";

export default function NotFound() {
  usePageMeta("Page not found — ConvertEase", "");
  return (
    <div className="max-w-3xl mx-auto px-gutter-lg py-section flex flex-col items-start gap-gutter-md">
      <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg">That page does not exist</h1>
      <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
        The tool you are looking for may have moved. Browse all tools from the home page.
      </p>
      <Link
        to="/"
        className="inline-flex items-center rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-gutter-xl py-gutter-sm font-label text-label-lg"
      >
        Go to all tools
      </Link>
    </div>
  );
}
