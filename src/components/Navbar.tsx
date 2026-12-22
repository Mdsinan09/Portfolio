import { useState, useEffect, useRef } from "react";
import { Menu, X, Sun, Moon, Monitor, ArrowUpRight } from "lucide-react";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const [theme, setTheme] = useState("system");
  const [systemDark, setSystemDark] = useState(false);
  const themes = systemDark
    ? ["system", "light", "dark"]
    : ["system", "dark", "light"];
  const next = themes[(themes.indexOf(theme) + 1) % 3];
  useEffect(() => {
    const root = document.documentElement;
    const media = matchMedia("(prefers-color-scheme: dark)");
    const saved = root.dataset.preference || "system";
    if (theme !== saved) {
      setTheme(saved);
      return;
    }
    function update() {
      setSystemDark(media.matches);
      root.dataset.theme =
        theme === "system" ? (media.matches ? "dark" : "light") : theme;
    }
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [theme]);
  const label = "Theme: " + theme + ". Switch to " + next;
  return (
    <header
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          menu.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <a className="sr-only focus:not-sr-only" href="#main">
        Skip to content
      </a>
      <div className="wrap bar">
        <a className="brand" href="/" onClick={() => setOpen(false)}>
          MS<span>.</span>
        </a>
        <button
          className="toggle circle"
          ref={menu}
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="navigation"
          className={open ? "expanded" : ""}
          onClick={() => setOpen(false)}
        >
          <a href="/projects">Projects</a>
          <a href="/credentials">Credentials</a>
          <a href="/#skills">Skills</a>
          <a href="/#about">About</a>
          <a className="mobile-contact" href="/#contact">
            Contact
          </a>
        </nav>
        <button
          className="circle"
          title={label}
          aria-label={label}
          onClick={() => {
            document.documentElement.dataset.preference = next;
            setTheme(next);
            try {
              localStorage.setItem("theme", next);
            } catch {
              /* session only */
            }
          }}
        >
          {theme === "system" ? (
            <Monitor />
          ) : theme === "dark" ? (
            <Moon />
          ) : (
            <Sun />
          )}
        </button>
        <a href="/#contact" className="pill ink">
          Get in touch <ArrowUpRight />
        </a>
      </div>
    </header>
  );
}
