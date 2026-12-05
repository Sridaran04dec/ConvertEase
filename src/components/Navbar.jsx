import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const linkCls =
  "font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change";

export default function Navbar() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("convertease-theme", dark ? "dark" : "light");
    } catch {
      /* storage blocked */
    }
  }, [dark]);

  // Transparent at the top of the page, glass once you scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-30 border-b transition-[background-color,border-color,backdrop-filter] duration-surface-enter ${
        scrolled
          ? "bg-light-surface/65 dark:bg-dark-surface/65 backdrop-blur-xl border-white/50 dark:border-white/10"
          : "bg-transparent border-transparent"
      }`}
    >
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
          className="glass inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant transition-colors duration-state-change hover:text-light-on-surface dark:hover:text-dark-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            {dark ? "light_mode" : "dark_mode"}
          </span>
        </button>
      </div>
    </header>
  );
}