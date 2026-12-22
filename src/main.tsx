import { pageAt } from "./data/pages";
import React from "react";
import ReactDOM from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import App from "./App.tsx";
import "./index.css";

const root = document.getElementById("root")!;
const page = (
  <React.StrictMode>
    <App page={pageAt(location.pathname)} />
    {!["localhost", "127.0.0.1"].includes(location.hostname) && <Analytics />}
  </React.StrictMode>
);

if (root.hasChildNodes()) {
  ReactDOM.hydrateRoot(root, page);
} else {
  ReactDOM.createRoot(root).render(page);
}
