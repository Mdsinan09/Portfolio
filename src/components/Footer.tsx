import { ArrowUp } from "lucide-react";
export function Footer() {
  return (
    <footer className="wrap heading">
      © {new Date().getFullYear()} Mohammed Sinan
      <a href="#top">
        Back to top <ArrowUp />
      </a>
    </footer>
  );
}
