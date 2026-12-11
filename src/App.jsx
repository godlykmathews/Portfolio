import { useLayoutEffect } from "react";
import { Link, NavLink, Navigate, Outlet, Route, Routes, useLocation } from "react-router";
import { GitHubIcon, NorthEastIcon } from "./components/UI.jsx";
import { getAllPages, entryPaths, pages, siteUrl } from "./site.js";
import { posts } from "./posts.js";
import { Home, About, Projects } from "./pages/Profile.jsx";
import { Blog, BlogPost } from "./pages/Blog.jsx";

const components = { Home, About, Projects, Blog };
const allPages = getAllPages(posts);

function Navigation() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <nav className="site-nav" aria-label="Main navigation">
          <Link className="site-name" to="/" aria-label="Godly K Mathews — home">
            Godly<span>.</span>
          </Link>
          <div className="nav-links">
            {[
              ["/", "Résumé"], ["/projects", "Projects"], ["/about", "About"], ["/blog", "Blog"],
            ].map(([path, label]) => (
              <NavLink key={path} to={path} end={path === "/"}>{label}</NavLink>
            ))}
          </div>
          <a className="talk-link" href="mailto:work.godlykm@gmail.com">Let’s talk <NorthEastIcon /></a>
        </nav>
      </header>
    </>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-contact">
        <p className="kicker"><span />Get in touch</p>
        <a className="footer-email" href="mailto:work.godlykm@gmail.com">work.godlykm@gmail.com <NorthEastIcon /></a>
      </div>
      <div className="footer-meta">
        <span>© {new Date().getFullYear()} Godly K Mathews</span>
        <a className="inline-arrow" href="https://github.com/godlykmathews"><GitHubIcon /> GitHub <NorthEastIcon /></a>
      </div>
    </footer>
  );
}

function Layout() {
  const { pathname, hash } = useLocation();
  useLayoutEffect(() => {
    const path = pathname.replace(/\/$/, "") || "/";
    const page = allPages.find((item) => item.path === path || item.legacy === path);
    document.title = page?.title || "Page not found — Godly K Mathews";
    const description = page?.description || "This page could not be found.";
    document.querySelector('meta[name="description"]').content = description;
    document.querySelector('meta[property="og:title"]').content = document.title;
    document.querySelector('meta[property="og:description"]').content = description;
    document.querySelector('link[rel="canonical"]').href = `${siteUrl}${page?.path || path}`;
    document.querySelector('meta[property="og:url"]').content = `${siteUrl}${page?.path || path}`;

    let anchor;
    try { anchor = document.getElementById(decodeURIComponent(hash.slice(1))); }
    catch { /* Ignore malformed fragment URLs. */ }
    document.getElementById("main").focus({ preventScroll: true });
    if (anchor) anchor.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return <><Navigation /><main id="main" className={pathname === "/" ? "resume-page" : "inner-page"} tabIndex={-1}><Outlet /></main><Footer /></>;
}

function LegacyRedirect({ to }) {
  const { search, hash } = useLocation();
  return <Navigate to={`${to}${search}${hash}`} replace />;
}

export function NotFound() {
  return (
    <div className="page-heading not-found">
      <p className="eyebrow">404</p>
      <h1>Page not found.</h1>
      <p className="lead">This page is no longer here.</p>
      <Link className="text-link" to="/">Back to home</Link>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {pages.map((page) => {
          const Page = components[page.component];
          return <Route key={page.path} path={page.path} element={<Page />} />;
        })}
        <Route path="/blog/:slug" element={<BlogPost />} />
        {allPages.flatMap((page) => entryPaths(page).map((path) => (
          <Route key={path} path={path} element={<LegacyRedirect to={page.path} />} />
        )))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
