import { Link } from "react-router";
import { DownloadIcon, NorthEastIcon } from "./UI.jsx";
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
        <p className="kicker"><span />Godly K Mathews / Résumé</p>
        <h1 id="hero-title" aria-label="Full-stack software engineer.">
          <span>Full-stack</span>
          <span className="hero-blue">software</span>
          <span>engineer.<i className="title-spark" aria-hidden="true" /></span>
        </h1>
        <div className="hero-actions">
          <a className="action-button" href={resumeUrl} download>Download résumé <DownloadIcon /></a>
          <Link className="work-jump" to="/#work">View work <span aria-hidden="true">↓</span></Link>
        </div>
      </div>
      <StackIllustration />
    </section>
  );
}

export function Introduction() {
  return (
    <section className="resume-intro" aria-labelledby="intro-title">
      <div>
        <p className="intro-greeting">Hi, I’m</p>
        <h2 id="intro-title">Godly K Mathews<span>.</span></h2>
      </div>
      <div className="intro-copy">
        <p>I build mobile apps that work <em>offline</em>, document search tools that link answers to their <em>sources</em>, and extensions for developers.</p>
        <Link className="inline-arrow" to="/about">More about me <NorthEastIcon /></Link>
      </div>
    </section>
  );
}
