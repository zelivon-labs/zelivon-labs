import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { studio } from "./src/content/studio.js";
import { projects } from "./src/content/projects.js";
import { posts } from "./src/content/journal.js";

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

// Emits static HTML entrypoints for every valid route plus dist/404.html so Cloudflare Pages
// returns real HTTP 404 on nonexistent routes instead of falling back to index.html with 200.
function cloudflarePages404() {
  let distDir = path.resolve(process.cwd(), "dist");
  const esc = (str) =>
    String(str)
      .replaceAll("&", "&amp;")
      .replaceAll('"', "&quot;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");

  const applyRouteMeta = (template, { routePath, title, description, noindex = false }) => {
    const fullTitle = `${title} | ${studio.name}`;
    const canonical = `${studio.siteUrl}${routePath}`;
    let html = template
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(fullTitle)}</title>`)
      .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${esc(description)}" />`)
      .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${esc(canonical)}" />`)
      .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${esc(canonical)}" />`)
      .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${esc(fullTitle)}" />`)
      .replace(
        /<meta property="og:description" content="[^"]*"\s*\/>/,
        `<meta property="og:description" content="${esc(description)}" />`
      );
    if (noindex) {
      html = html.replace("</head>", '    <meta name="robots" content="noindex, nofollow" />\n  </head>');
    }
    return html;
  };

  return {
    name: "zelivon-cloudflare-404",
    configResolved(config) {
      distDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const indexPath = path.join(distDir, "index.html");
      if (!fs.existsSync(indexPath)) return;
      const template = fs.readFileSync(indexPath, "utf-8");

      const notFoundHtml = applyRouteMeta(template, {
        routePath: "/404",
        title: "Page Not Found",
        description: "The requested page does not exist on Zelivon Labs.",
        noindex: true,
      });
      fs.writeFileSync(path.join(distDir, "404.html"), notFoundHtml, "utf-8");

      const routes = [
        {
          routePath: "/company",
          title: "Company & Focus",
          description: "How Zelivon Labs builds, organizes, and operates independent AI software divisions.",
        },
        {
          routePath: "/founder",
          title: "Founder & Contact",
          description: "About Asutosh Mishra, CSE (AI & ML) student at NIST Berhampur and founder of Zelivon Labs.",
        },
        {
          routePath: "/contact",
          title: "Founder & Contact",
          description: "Direct email and GitHub organization contact details for Zelivon Labs.",
        },
        {
          routePath: "/projects",
          title: "Projects",
          description: "Explore Swasth AI, TeamSpace, and Tiny Brain built by Zelivon Labs.",
        },
        {
          routePath: "/departments",
          title: "Projects",
          description: "Explore Swasth AI, TeamSpace, and Tiny Brain built by Zelivon Labs.",
        },
        {
          routePath: "/research",
          title: "Tiny Brain",
          description: "Core AI and deterministic inference research division at Zelivon Labs.",
        },
        {
          routePath: "/journal",
          title: "Engineering Journal",
          description: "Engineering notes, release updates, and architectural writeups from Zelivon Labs.",
        },
        ...projects.map((p) => ({
          routePath: `/projects/${p.id}`,
          title: p.name,
          description: p.summary || p.tagline,
        })),
        ...posts.map((post) => ({
          routePath: `/journal/${post.slug}`,
          title: post.title,
          description: post.summary,
        })),
      ];

      for (const route of routes) {
        const outPath = path.join(distDir, `${route.routePath.slice(1)}.html`);
        fs.mkdirSync(path.dirname(outPath), { recursive: true });
        fs.writeFileSync(outPath, applyRouteMeta(template, route), "utf-8");
      }
    },
    configurePreviewServer(server) {
      return () => {
        server.middlewares.use((req, res, next) => {
          if (req.method !== "GET" && req.method !== "HEAD") return next();
          const rawPath = (req.originalUrl || req.url || "/").split("?")[0];
          const urlPath = rawPath.replace(/\/+$/, "") || "/";
          if (urlPath === "/api/health") return next();

          const candidate =
            urlPath === "/"
              ? "index.html"
              : urlPath.endsWith(".html")
                ? urlPath.slice(1)
                : `${urlPath.slice(1)}.html`;
          const fullCandidate = path.resolve(distDir, candidate);
          if (fullCandidate.startsWith(distDir) && fs.existsSync(fullCandidate) && fs.statSync(fullCandidate).isFile()) {
            res.statusCode = 200;
            res.setHeader("content-type", "text/html; charset=utf-8");
            res.end(req.method === "HEAD" ? undefined : fs.readFileSync(fullCandidate, "utf-8"));
            return;
          }

          const notFoundPath = path.join(distDir, "404.html");
          if (fs.existsSync(notFoundPath)) {
            res.statusCode = 404;
            res.setHeader("content-type", "text/html; charset=utf-8");
            res.end(req.method === "HEAD" ? undefined : fs.readFileSync(notFoundPath, "utf-8"));
            return;
          }
          next();
        });
      };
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
  plugins: [react(), edgeHealthDev(), cloudflarePages404(), stripEmoji()],
  build: {
    outDir: "dist",
    sourcemap: false,
    chunkSizeWarningLimit: 600,
  },
});
