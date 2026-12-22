import React from "react";
import ReactDOM from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import App from "./App.tsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
    {!["localhost", "127.0.0.1"].includes(location.hostname) && <Analytics />}
  </React.StrictMode>,
);
