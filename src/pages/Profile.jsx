import { Link } from "react-router";
import { LatestPosts } from "./Blog.jsx";
import { GitHubIcon } from "../components/UI.jsx";
import { projects } from "../projects.js";

function Stack({ items }) {
  return <ul className="stack" aria-label="Technologies">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

function DeliveryFlow() {
  return (
    <figure className="delivery-flow" aria-label="Delivery workflow. The driver app saves signed records locally. When connectivity returns, it syncs them to the delivery API.">
      <div className="flow-diagram" aria-hidden="true">
        <div className="flow-end">
          <span className="flow-label">On device</span>
          <div className="flow-node">
            <svg viewBox="0 0 32 32" fill="none"><rect x="8" y="3" width="16" height="26" rx="3" /><path d="m11 15 3 3 7-7M14 25h4" /></svg>
            <strong>Driver app</strong>
            <small>Save signature</small>
          </div>
        </div>
        <div className="flow-bridge"><span>sync</span><i /></div>
        <div className="flow-end">
          <span className="flow-label">On reconnect</span>
          <div className="flow-node">
            <svg viewBox="0 0 32 32" fill="none"><ellipse cx="16" cy="7" rx="10" ry="4" /><path d="M6 7v17c0 5.3 20 5.3 20 0V7M6 15.5c0 5.3 20 5.3 20 0" /></svg>
            <strong>Delivery API</strong>
            <small>Store record</small>
          </div>
        </div>
      </div>
    </figure>
  );
}

export function Home() {
  const [delivery, ...otherProjects] = projects;
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <h1 id="hero-title">Software<br /><em>engineer.</em></h1>
        <div className="hero-intro">
          <p>I’m Godly K Mathews. I build mobile apps that work offline, document search tools that cite their sources, and extensions for developers.</p>
          <a className="text-link github-link" href="https://github.com/godlykmathews"><GitHubIcon /> GitHub profile</a>
        </div>
      </section>
      <section className="home-section" id="selected-work" aria-labelledby="work-title">
        <div className="section-heading">
          <h2 id="work-title">Selected work</h2>
          <Link className="text-link" to="/projects">All projects</Link>
        </div>
        <article className="featured-project">
          <div className="featured-copy">
            <p className="eyebrow">{delivery.category}</p>
            <h3><Link to={`/projects#${delivery.id}`}>{delivery.name}</Link></h3>
            <p className="project-summary">{delivery.summary}</p>
            <Stack items={delivery.stack} />
            <Link className="text-link" to={`/projects#${delivery.id}`}>Project details</Link>
          </div>
          <DeliveryFlow />
        </article>
        <div className="other-projects">
          {otherProjects.slice(0, 2).map((project) => (
            <article className="work-card" key={project.id}>
              <p className="eyebrow">{project.category}</p>
              <h3><Link to={`/projects#${project.id}`}>{project.name}</Link></h3>
              <p className="project-summary">{project.summary}</p>
              <Stack items={project.stack} />
            </article>
          ))}
        </div>
      </section>
      <LatestPosts />
    </>
  );
}

export function Projects() {
  return (
    <>
      <header className="page-heading">
        <h1>Projects<span className="period">.</span></h1>
        <p className="lead">What I built, how it works, and where to read the code.</p>
      </header>
      <div className="project-archive">
        {projects.map((project) => (
          <article className="project-detail" id={project.id} key={project.id}>
            <header>
              <p className="eyebrow">{project.category}</p>
              <h2>{project.name}</h2>
              <Stack items={project.stack} />
            </header>
            <div className="detail-copy">
              <p>{project.summary}</p>
              <p>{project.contribution}</p>
              {project.status && <p className="project-status">{project.status}</p>}
              <div className="project-links">
                {project.links.map((link) => (
                  <a className="text-link" href={link.url} key={link.url} aria-label={`${project.name} — ${link.label}`}>{link.label}</a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

export function About() {
  return (
    <>
      <header className="page-heading">
        <h1>About<span className="period">.</span></h1>
        <p className="lead">I’m Godly K Mathews, a software engineer working across backend services, mobile apps, and developer tools.</p>
      </header>
      <section className="about-section">
        <h2>How I work</h2>
        <div className="about-copy">
          <p>On <Link to="/projects#delivery">Digital Delivery</Link>, I helped build a way for drivers to collect signatures even when they lost their connection. On <Link to="/projects#karyadhyaksha">Karyadhyaksha</Link>, I built a retrieval pipeline so readers could trace an answer back to a page in a document.</p>
          <p>Some of my tools start with a much smaller problem. <Link to="/projects#run-all-apps">Run All Apps</Link> puts the commands I use repeatedly within reach in the editor.</p>
        </div>
      </section>
      <section className="about-section">
        <h2>Toolkit</h2>
        <dl className="toolkit">
          <div><dt>Backend &amp; data</dt><dd>Python, FastAPI, Node.js, PostgreSQL, SQLite</dd></div>
          <div><dt>Interfaces</dt><dd>TypeScript, React, Flutter</dd></div>
          <div><dt>Document search</dt><dd>Tesseract OCR, BGE-M3, Chroma</dd></div>
        </dl>
      </section>
      <section className="about-section">
        <h2>Open source</h2>
        <ul className="contribution-list">
          {[
            ["Peri", "App translation", "https://github.com/IraSoro/peri/pull/435"],
            ["Clueminati", "Project tooling", "https://github.com/CodeChefVIT/clueminati-2025/pull/94"],
            ["free-programming-books", "Learning resources", "https://github.com/EbookFoundation/free-programming-books/pull/12190"],
          ].map(([name, description, url]) => (
            <li key={url}><a href={url}>{name}</a><span>{description}</span></li>
          ))}
        </ul>
      </section>
    </>
  );
}
