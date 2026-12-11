import { Introduction, ResumeHero } from "../components/ResumeHero.jsx";
import { Expertise, SelectedWork } from "../components/ResumeSections.jsx";
import { projects } from "../projects.js";
import { developmentTools, skills } from "../skills.js";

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
        <h1>Projects</h1>
        <p className="lead">Personal and hackathon projects, with my contributions to each.</p>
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
        <h1>About</h1>
        <p className="lead">I’m Godly K Mathews, a software developer. Alongside web and mobile development, my interests include language models and model training.</p>
      </header>
      <section className="about-section">
        <h2>Technical skills</h2>
        <dl className="toolkit">
          {[...skills, developmentTools].map((skill) => (
            <div key={skill.name}><dt>{skill.name}</dt><dd>{skill.tools.join(", ")}</dd></div>
          ))}
        </dl>
      </section>
    </>
  );
}
