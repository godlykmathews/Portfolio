import { Link } from "react-router";
import { projects } from "../projects.js";
import { developmentTools, skills } from "../skills.js";
import "../css/resume-sections.css";

function Arrow({ className }) {
  return <span className={className} aria-hidden="true">↗</span>;
}

function SkillIcon({ name }) {
  const icons = {
    interfaces: <><path d="M14 24H4V6h23v6M4 10h23" /><rect x="17" y="15" width="12" height="16" rx="2" /><path d="M22 27h2" /></>,
    systems: <><ellipse cx="16" cy="8" rx="11" ry="4" /><path d="M5 8v16c0 5.3 22 5.3 22 0V8M5 16c0 5.3 22 5.3 22 0" /></>,
    models: <path d="m16 4 13 7-13 7-13-7 13-7Zm-13 13 13 7 13-7M3 23l13 7 13-7" />,
  };
  return (
    <svg viewBox="0 0 34 34" className="resume-skill-icon" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

export function Expertise() {
  return (
    <section id="skills" className="resume-expertise" aria-labelledby="skills-title">
      <h2 id="skills-title" className="resume-section-title">Technical skills</h2>
      <div className="resume-skill-grid">
        {skills.map((skill) => (
          <article key={skill.name} className="resume-skill">
            <SkillIcon name={skill.icon} />
            <h3>{skill.name}</h3>
            <ul>{skill.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
            <div className="skill-projects">
              {projects.filter((project) => skill.projects.includes(project.id)).map((project) => (
                <Link key={project.id} to={`/projects#${project.id}`}>{project.name} <Arrow /></Link>
              ))}
            </div>
          </article>
        ))}
      </div>
      <p className="resume-tools">
        <strong>{developmentTools.name}</strong>
        <span>{developmentTools.tools.join(", ")}</span>
      </p>
    </section>
  );
}

function animatePreviewOnEntry(artwork) {
  if (!artwork || !("IntersectionObserver" in window)) return;
  const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
  if (!motion.matches) return;

  const frame = artwork.closest(".resume-preview");
  const threshold = 0.6;
  let timer;
  frame.classList.add("preview-pending");
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      window.clearTimeout(timer);
      if (entry.intersectionRatio < threshold) continue;
      timer = window.setTimeout(() => {
        frame.classList.remove("preview-pending");
        if (motion.matches) frame.classList.add("preview-visible");
        observer.disconnect();
      }, 350);
    }
  }, { threshold });

  observer.observe(artwork);
  return () => {
    observer.disconnect();
    window.clearTimeout(timer);
    frame.classList.remove("preview-pending", "preview-visible");
  };
}

function DeliveryPreview() {
  return (
    <div className="resume-preview resume-delivery-preview" aria-hidden="true">
      <div className="resume-ticket">
        <div className="resume-ticket-head"><span>Digital Delivery</span><span>↗</span></div>
        <div className="resume-ticket-body">
          <strong>Proof of<br />delivery.</strong>
          <div className="resume-signature" ref={animatePreviewOnEntry}>
            <svg viewBox="0 0 150 40" fill="none"><path pathLength="1" d="M3 31C20 26 39 16 49 6c9-10 9-1 4 6L31 36c12-11 26-24 23-17l-6 11c9-9 17-14 14-8-1 4-2 8 2 7 7-4 12-11 12-6-1 4 4 4 9 1 8-5 7-1 13-3 11-3 19-5 37-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        </div>
        <div className="resume-ticket-foot"><span>✓</span> Signature saved</div>
      </div>
    </div>
  );
}

function SearchPreview() {
  return (
    <div className="resume-preview resume-search-preview" aria-hidden="true">
      <div className="resume-doc-stack" ref={animatePreviewOnEntry}>
        <div className="resume-doc-cover">
          <div className="resume-doc-head"><span>Karyadhyaksha</span><span>⌕</span></div>
          <strong>Document<br />search</strong>
          <div className="resume-doc-lines"><i /><i /><i /></div>
          <div className="resume-doc-foot">Malayalam / English</div>
        </div>
      </div>
    </div>
  );
}

const previews = { delivery: DeliveryPreview, karyadhyaksha: SearchPreview };

export function SelectedWork() {
  return (
    <section id="work" className="resume-work" aria-labelledby="selected-work">
      <header className="resume-work-heading">
        <h2 className="resume-section-title" id="selected-work">Projects</h2>
        <Link to="/projects" className="resume-all-projects">All projects <Arrow /></Link>
      </header>
      {projects.filter((project) => previews[project.id]).map((project) => {
        const Preview = previews[project.id];
        return (
          <article key={project.id} className="resume-project-row">
            <div className="resume-project-copy">
              <p className="resume-project-category">{project.category}</p>
              <h3>{project.name}</h3>
              <p className="resume-project-description">{project.summary}</p>
              <Link to={`/projects#${project.id}`} className="resume-project-link" aria-label={`View ${project.name} project details`}>View project <Arrow /></Link>
            </div>
            <Preview />
          </article>
        );
      })}
    </section>
  );
}
