import { Link } from "react-router";
import { Introduction, ResumeHero } from "../components/ResumeHero.jsx";
import { Expertise, SelectedWork } from "../components/ResumeSections.jsx";
import { projects } from "../projects.js";

function Stack({ items }) {
  return <ul className="stack" aria-label="Technologies">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

export function Home() {
  return (
    <>
      <ResumeHero />
      <Introduction />
      <Expertise />
      <SelectedWork />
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
