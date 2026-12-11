export const siteUrl = "https://godlykmathews.tech";
export const resumeUrl = "/godly-k-mathews-resume.pdf";

export const pages = [
  {
    path: "/", name: "Home", title: "Godly K Mathews — Software Developer", component: "Home", legacy: "/index.html",
    description: "Godly K Mathews is a software developer working with React, Flutter, and Python across web, mobile, and backend development.",
  },
  {
    path: "/projects", name: "Projects", component: "Projects",
    description: "Web applications, mobile apps, and developer tools by Godly K Mathews.",
  },
  {
    path: "/blog", name: "Blog", component: "Blog", legacy: "/blog/index.html",
    description: "Project notes and articles by Godly K Mathews, including posts published on Medium.",
  },
  {
    path: "/about", name: "About", component: "About",
    description: "Godly K Mathews’s personal and team projects, programming languages, and tools.",
  },
].map((page) => ({
  ...page,
  title: page.title || `${page.name} — Godly K Mathews`,
  legacy: page.legacy || `${page.path}.html`,
}));

export function getAllPages(posts) {
  return [
    ...pages,
    ...posts.map((post) => ({
      path: `/blog/${post.slug}`,
      legacy: `/blog/${post.slug}.html`,
      title: `${post.title} — Godly K Mathews`,
      description: post.summary || post.title,
    })),
  ];
}

export function entryPaths(page) {
  return [...new Set([
    page.path === "/" ? "/index.html" : `${page.path}/index.html`,
    page.legacy,
  ])];
}
