import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const linkCls =
  "font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change";

export default function Navbar() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("convertease-theme", dark ? "dark" : "light");
    } catch {
      /* storage blocked */
    }
  }, [dark]);

  return (
    <header className="sticky top-0 z-30 bg-light-surface dark:bg-dark-surface border-b border-light-surface-container-high dark:border-dark-surface-container-high">
      <div className="max-w-[1200px] mx-auto px-gutter-lg h-16 flex items-center justify-between gap-gutter-lg">
        <Link
          to="/"
          className="inline-flex items-center gap-gutter-sm rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
        >
          <span className="w-9 h-9 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">swap_horiz</span>
          </span>
          <span className="font-headline text-title-lg">ConvertEase</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-lg">
          <Link to="/#image-tools" className={linkCls}>Image Tools</Link>
          <Link to="/#pdf-tools" className={linkCls}>PDF Tools</Link>
          <Link to="/#document-tools" className={linkCls}>Word to PDF</Link>
          <Link to="/about" className={linkCls}>About</Link>
        </nav>

        <button
          type="button"
          onClick={() => setDark((d) => !d)}
          aria-label="Toggle dark mode"
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface-variant dark:text-dark-on-surface-variant transition-colors duration-state-change hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            {dark ? "light_mode" : "dark_mode"}
          </span>
        </button>
      </div>
    </header>
  );
}
