export const pages = {
  home: {
    path: "/",
    title: "Mohammed Sinan (mdsinan09) — Aspiring Software Engineer",
    description:
      "Explore Mohammed Sinan’s work in Kubernetes deployments, API mocking and accessible learning tools. View source code, try live demos or download his résumé.",
  },
  projects: {
    path: "/projects",
    title: "Software projects — Mohammed Sinan",
    description:
      "Explore Mohammed Sinan’s projects in cloud infrastructure, AI and web development. Read the code and try live demos.",
  },
  credentials: {
    path: "/credentials",
    title: "Credentials — Mohammed Sinan",
    description:
      "Browse Mohammed Sinan’s research publications, Oracle certification, course completions, Forage simulations and event participation.",
  },
  missing: {
    path: "/404",
    title: "Page not found — Mohammed Sinan",
    description: "Return to Mohammed Sinan’s portfolio.",
  },
};
export type Page = keyof typeof pages;
export function pageAt(path: string): Page {
  return (
    (Object.keys(pages) as Page[]).find(
      (key) => pages[key].path === (path.replace(/\/$/, "") || "/"),
    ) ?? "missing"
  );
}
