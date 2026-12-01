import { Link } from "react-router-dom";

const linkCls =
  "font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary";

export default function Footer() {
  return (
    <footer className="bg-light-surface-container-low dark:bg-dark-surface-container-low border-t border-light-surface-container-high dark:border-dark-surface-container-high">
      <div className="max-w-[1200px] mx-auto px-gutter-lg py-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-headline text-title-md">ConvertEase</span>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md">
            Image and PDF tools run in your browser, so your files never leave your device.
          </p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-gutter-lg">
          <Link to="/about" className={linkCls}>About</Link>
          <Link to="/privacy" className={linkCls}>Privacy Policy</Link>
          <Link to="/terms" className={linkCls}>Terms</Link>
          <Link to="/contact" className={linkCls}>Contact</Link>
        </nav>
      </div>
    </footer>
  );
}
