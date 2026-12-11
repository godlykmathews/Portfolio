export const siteUrl = "https://godlykmathews.tech";
export const resumeUrl = "/godly-k-mathews-resume.pdf";

export const pages = [
  {
    path: "/", name: "Home", title: "Godly K Mathews — Computer Science Student", component: "Home", legacy: "/index.html",
    description: "Student portfolio of Godly K Mathews, a B.Tech candidate in Computer Science and Engineering, class of 2027.",
  },
  {
    path: "/projects", name: "Projects", component: "Projects",
    description: "Web applications, mobile apps, and developer tools by Godly K Mathews.",
  },
  {
    path: "/blog", name: "Blog", component: "Blog", legacy: "/blog/index.html",
    description: "Engineering notes from Godly K Mathews’s software projects.",
  },
  {
    path: "/about", name: "About", component: "About",
    description: "Godly K Mathews’s education, technical skills, and interests as a computer science student.",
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
