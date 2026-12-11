import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { getAllPages, entryPaths, siteUrl } from "./src/site.js";
import { markdownBlog, readPosts } from "./scripts/blog.js";

const blogDirectory = fileURLToPath(new URL("./blog", import.meta.url));

const escape = (value) =>
  value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&apos;",
      })[character],
  );

const contentSecurityPolicy = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "font-src 'self'",
  "img-src 'self'",
  "connect-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
].join("; ");

export default defineConfig({
  build: { assetsInlineLimit: 0 },
  plugins: [
    react(),
    markdownBlog(blogDirectory),
    {
      name: "static-pages",
      apply: "build",
      transformIndexHtml() {
        return [{
          tag: "meta",
          attrs: { "http-equiv": "Content-Security-Policy", content: contentSecurityPolicy },
          injectTo: "head-prepend",
        }];
      },
      async writeBundle(options) {
        const posts = await readPosts(blogDirectory);
        const allPages = getAllPages(posts);
        const outDir = resolve(options.dir);
        const template = await readFile(resolve(outDir, "index.html"), "utf8");
        // Generate entry documents from one template so direct links and reloads
        // work on static hosts, without maintaining duplicate HTML in source.
        for (const page of allPages) {
          const html = template
            .replace(
              /<title>.*?<\/title>/,
              () => `<title>${escape(page.title)}</title>`,
            )
            .replace(
              /(<meta (?:name="description"|property="og:description") content=")[^"]*/g,
              (_match, prefix) => `${prefix}${escape(page.description)}`,
            )
            .replace(
              /(<meta property="og:title" content=")[^"]*/,
              (_match, prefix) => `${prefix}${escape(page.title)}`,
            )
            .replace(
              /(<link rel="canonical" href=")[^"]*/,
              (_match, prefix) => `${prefix}${siteUrl}${page.path}`,
            )
            .replace(
              /(<meta property="og:url" content=")[^"]*/,
              (_match, prefix) => `${prefix}${siteUrl}${page.path}`,
            );
          for (const path of entryPaths(page)) {
            const output = resolve(outDir, `.${path}`);
            await mkdir(dirname(output), { recursive: true });
            await writeFile(output, html);
          }
        }
        await writeFile(
          resolve(outDir, "404.html"),
          template.replace(/<title>.*?<\/title>/, "<title>Page not found — Godly K Mathews</title>"),
        );
      },
    },
  ],
});
