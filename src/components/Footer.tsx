import { ArrowUp } from "lucide-react";
export function Footer() {
  return (
    <footer className="wrap heading">
      <span suppressHydrationWarning>© {new Date().getFullYear()} Mohammed Sinan</span>
      <a href="#top">
        Back to top <ArrowUp />
      </a>
    </footer>
  );
}
