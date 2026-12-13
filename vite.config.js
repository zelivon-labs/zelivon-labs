import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Runs functions/api/health.js inside the Vite dev and preview servers so /api/health
// works locally without Wrangler. In production, Cloudflare Pages Functions serve it.
function edgeHealthDev() {
  const attach = (server, load) => {
    server.middlewares.use("/api/health", async (req, res) => {
      try {
        const mod = await load();
        const url = `http://${req.headers.host || "localhost"}/api/health`;
        const response = await mod.onRequest({ request: new Request(url, { method: req.method }), env: {} });
        res.statusCode = response.status;
        response.headers.forEach((value, key) => res.setHeader(key, value));
        res.end(req.method === "HEAD" ? undefined : await response.text());
      } catch (err) {
        res.statusCode = 500;
        res.setHeader("content-type", "application/json");
        res.end(JSON.stringify({ error: String(err?.message || err) }));
      }
    });
  };
  return {
    name: "zelivon-edge-health-dev",
    configureServer(server) {
      attach(server, () => server.ssrLoadModule("/functions/api/health.js"));
    },
    configurePreviewServer(server) {
      attach(server, () => import("./functions/api/health.js"));
    },
  };
}

// Brand rule: no emoji anywhere in shipped files. Some libraries embed emoji in developer-only
// messages (e.g. React Router's default error screen); this removes them from the output bundle.
function stripEmoji() {
  const pattern = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu;
  return {
    name: "zelivon-strip-emoji",
    apply: "build",
    renderChunk(code) {
      return code.search(pattern) !== -1 ? { code: code.replace(pattern, ""), map: null } : null;
    },
  };
}

export default defineConfig({
  plugins: [react(), edgeHealthDev(), stripEmoji()],
  build: {
    outDir: "dist",
    sourcemap: false,
    chunkSizeWarningLimit: 600,
  },
});
