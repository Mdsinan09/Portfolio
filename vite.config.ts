import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: "preview-prerendered-pages",
      configurePreviewServer(server) {
        server.middlewares.use((req, res, next) => {
          const path = req.url?.split("?")[0] || "/";
          if (/^\/(projects|credentials)\/?$/.test(path)) {
            req.url = path.replace(/\/$/, "") + "/index.html";
          } else if (
            path !== "/" &&
            !path.includes(".") &&
            req.headers.accept?.includes("text/html")
          ) {
            req.url = "/404.html";
            res.statusCode = 404;
          }
          next();
        });
      },
    },
  ],
  server: {
    port: 5173,
    host: true,
  },
});
