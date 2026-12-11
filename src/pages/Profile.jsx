import { Link } from "react-router";
import { Introduction, ResumeHero } from "../components/ResumeHero.jsx";
import { Expertise, SelectedWork } from "../components/ResumeSections.jsx";
import { projects } from "../projects.js";
import { skills } from "../skills.js";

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
        <p className="lead">I’m Godly K Mathews, a software development engineer. I build backend services, web and mobile applications, and developer tools.</p>
      </header>
      <section className="about-section">
        <h2>Project experience</h2>
        <div className="about-copy">
          <p>I co-developed the mobile app, dashboard, and API for <Link to="/projects#delivery">Digital Delivery</Link>. The app saves signatures offline and uploads them when the driver reconnects.</p>
          <p>I built <Link to="/projects#run-all-apps">Run All Apps</Link> to run npm scripts from the VS Code status bar. For <Link to="/projects#karyadhyaksha">Karyadhyaksha</Link>, I built the backend that finds relevant pages in Malayalam and English documents.</p>
        </div>
      </section>
      <section className="about-section">
        <h2>Technical skills</h2>
        <dl className="toolkit">
          {skills.map((skill) => (
            <div key={skill.name}><dt>{skill.name}</dt><dd>{skill.tools.join(", ")}</dd></div>
          ))}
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
