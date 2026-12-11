import { Link } from "react-router";
import { DownloadIcon } from "./UI.jsx";
import { resumeUrl } from "../site.js";
import "../css/resume-hero.css";

function StackIllustration() {
  return (
    <div className="stack-art" aria-hidden="true">
      <div className="stack-orbit" />
      <i className="art-star art-star-one" />
      <i className="art-star art-star-two" />
      <div className="stack-assembly">
        <div className="stack-plate data-plate">
          <div className="data-rings"><i /><i /><i /></div>
        </div>
        <div className="stack-plate service-plate">
          <div className="circuit-traces"><i /><i /><i /><i /></div>
        </div>
        <div className="stack-plate interface-plate">
          <span className="plate-inset" />
          <span className="plate-code">&lt;/&gt;</span>
          <span className="plate-contacts"><i /><i /><i /><i /><i /></span>
        </div>
      </div>
      <span className="stack-callout">React / FastAPI / PostgreSQL</span>
    </div>
  );
}

export function ResumeHero() {
  return (
    <section className="resume-hero" aria-labelledby="hero-title">
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-copy">
        <h1 id="hero-title" aria-label="Godly K Mathews">
          <span>Godly K</span>
          <span className="hero-blue">Mathews<i className="title-spark" aria-hidden="true" /></span>
        </h1>
        <p className="hero-goal">Seeking my first software engineering role.</p>
        <div className="hero-actions">
          <a className="action-button" href={resumeUrl} download>Download résumé <DownloadIcon /></a>
          <Link className="work-jump" to="/#work">View projects <span aria-hidden="true">↓</span></Link>
        </div>
      </div>
      <StackIllustration />
    </section>
  );
}
