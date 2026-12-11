import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import { resolve } from "node:path";
import { entryPaths, getAllPages, siteUrl } from "../src/site.js";
import { readPosts } from "./blog.js";

// Exercise real generated artifacts, including old bookmarks and social metadata.
const posts = await readPosts(resolve("blog"));
const pages = getAllPages(posts);
assert.ok(posts.some((post) => post.slug === "building-a-document-assistant"), "Existing article");
let checked = 0;
for (const page of pages) {
  for (const path of entryPaths(page)) {
    const html = await readFile(resolve("dist", `.${path}`), "utf8");
    assert.ok(html.includes(`<title>${page.title}</title>`), `Title: ${path}`);
    const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/);
    const ogUrl = html.match(/<meta\s+property="og:url"\s+content="([^"]+)"/);
    assert.equal(
      canonical?.[1],
      `${siteUrl}${page.path}`,
      `Canonical: ${path}`,
    );
    assert.equal(
      ogUrl?.[1],
      `${siteUrl}${page.path}`,
      `Open Graph URL: ${path}`,
    );
    checked++;
  }
}
const robots = await readFile("dist/robots.txt", "utf8");
assert.deepEqual(robots.trim().split(/\r?\n/), ["User-agent: *", "Disallow: /"]);
for (const path of ["sitemap.xml", "blog/feed.xml"]) {
  await assert.rejects(access(resolve("dist", path)), { code: "ENOENT" });
}
await access(resolve("dist", "favicon.svg"));
const resumeFile = "godly-k-mathews-resume.pdf";
const publishedResume = resolve("dist", resumeFile);
const resume = await readFile(publishedResume);
assert.equal(resume.toString("ascii", 0, 5), "%PDF-", "Résumé PDF header");
assert.deepEqual(resume, await readFile(resolve("public", resumeFile)), "Published résumé matches the source PDF");

// Check what is actually shipped, including lazy-loaded articles and metadata.
const publicWorkEmail = /(?<![\w.%+@-])(?:mailto:)?work\.godlykm@gmail\.com(?![\w.@-])/g;
const publicProjectLocation = "Kochi and Idukki, Kerala";
const publicDatasetLocation = "flower images collected in Kerala and Karnataka, India";
// The employer name is public in this Medium article's title and permalink.
const publicArticleTitle = "My First Internship Journey at Thinkvyne Digital";
const publicArticleUrl = "https://medium.com/@godlykmathews/my-first-internship-journey-at-thinkvyne-digital-c5ffda0578ca";
const privateContent = /mailto:|tel:\+?\d|wa\.me\/|\b[\w.%+-]+@[\w-]+(?:\.[\w-]+)+\b|linkedin\.com|portrait|resume\.pdf|Kottayam|Kerala|Kochi|Kallooppara|Puthuppally|icfoss|Thinkvyne|Coxdo|College of Engineering/i;
const outputFiles = await readdir("dist", { recursive: true, withFileTypes: true });
let hasResumeLink = false;
for (const file of outputFiles.filter((entry) => entry.isFile())) {
  const path = resolve(file.parentPath, file.name);
  assert.ok(path === publishedResume || !/\.(pdf|png|jpe?g|webp)$/i.test(file.name), `Removed download: ${path}`);
  assert.notEqual(file.name, ".DS_Store", `Private filesystem metadata: ${path}`);
  if (/\.(html|js|css|xml|txt)$/i.test(file.name)) {
    const content = await readFile(path, "utf8");
    hasResumeLink ||= /\.(html|js)$/i.test(file.name) && content.includes(`/${resumeFile}`);
    const remainingContent = content
      .replace(publicWorkEmail, "")
      .replaceAll(publicProjectLocation, "")
      .replaceAll(publicDatasetLocation, "")
      .replaceAll(publicArticleTitle, "")
      .replaceAll(publicArticleUrl, "")
      .replaceAll(`/${resumeFile}`, "");
    assert.ok(!privateContent.test(remainingContent), `Private content in ${path}`);
    assert.ok(!/application\/rss\+xml|\/blog\/feed\.xml/i.test(content), `Feed in ${path}`);
    if (file.name.endsWith(".html")) {
      assert.match(content, /name="robots" content="noindex, nofollow"/, `Robots: ${path}`);
      assert.match(content, /name="referrer" content="no-referrer"/, `Referrer: ${path}`);
      const policy = content.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/i);
      assert.ok(policy, `Content Security Policy: ${path}`);
      const directives = policy[1].replaceAll("&#39;", "'").split(/;\s*/);
      for (const required of ["default-src 'none'", "script-src 'self'", "style-src 'self'", "base-uri 'none'", "form-action 'none'"]) {
        assert.ok(directives.includes(required), `Missing ${required} in ${path}`);
      }
    }
  }
}
assert.ok(hasResumeLink, "Portfolio links to the published résumé");
for (const route of ["resume", "contact", "education", "experience", "achievements", "skills", "open-source", "blog/icfoss-internship"]) {
  for (const suffix of [".html", "/index.html"]) {
    await assert.rejects(access(resolve("dist", `${route}${suffix}`)), { code: "ENOENT" });
  }
}
const notFound = await readFile("dist/404.html", "utf8");
assert.match(notFound, /<title>Page not found/);
console.log(
  `Verified ${checked} static entry documents, the downloadable résumé, the blog archive, crawler policy, and production privacy and security settings.`,
);
