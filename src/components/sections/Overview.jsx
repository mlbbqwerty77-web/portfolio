import {
  MapPin,
  Download,
  ArrowUpRight,
  Github,
  Mail,
  Linkedin,
  ArrowDown,
} from "lucide-react";
import { personal } from "../../data/portfolio";
export default function Overview() {
  return (
    <section id="overview" className="hero">
      <div className="hero-inner">
        <div className="location">
          <MapPin size={14} /> GEORGIA <span>·</span> UTC +4:00
        </div>
        <div className="hero-heading">
          <h1>
            Hi <span className="wave">👋</span>
            <br />
            I’m <span className="name">Jeko Mukbaniani.</span>
          </h1>
          <img
            className="hero-portrait"
            src={`${import.meta.env.BASE_URL}profile.png`}
            alt={`Portrait of ${personal.name}`}
            width="150"
            height="150"
          />
        </div>
        <div className="hero-rule" />
        <div className="hero-details">
          <div className="hero-role">
            <span className="role-line" />
            Full-Stack Web Developer
          </div>
          <div className="availability">
            <span className="status-dot" /> Available for work
          </div>
        </div>
        <p className="hero-copy">
          I develop web applications, backend systems, and business automation
          tools, with experience in SaaS platforms, web scraping, and AI
          integrations. I work with businesses and startups to build responsive
          interfaces, reliable backend services, and practical workflows that
          support their goals from initial development through deployment.
        </p>

        <div className="hero-actions">
          {personal.resume ? (
            <a className="resume-button" href={personal.resume} target="_blank" rel="noopener noreferrer">
              <Download size={16} /> Resume <ArrowUpRight size={15} />
            </a>
          ) : (
            <button className="resume-button" type="button" disabled title="Resume coming soon">
              <Download size={16} /> Resume <span className="resume-status">Coming soon</span>
            </button>
          )}
          {personal.email && (
            <a href={"mailto:" + personal.email}>
              <Mail size={16} /> Email <ArrowUpRight size={13} />
            </a>
          )}
          <a href={personal.github} target="_blank" rel="noreferrer">
            <Github size={17} /> GitHub <ArrowUpRight size={13} />
          </a>
          {personal.upwork && (
            <a href={personal.upwork} target="_blank" rel="noreferrer">
              <span className="upwork-icon" aria-hidden="true">up</span> Upwork <ArrowUpRight size={13} />
            </a>
          )}
          {personal.linkedin && (
            <a href={personal.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={16} /> LinkedIn <ArrowUpRight size={13} />
            </a>
          )}
        </div>
      </div>
      <a className="scroll-cue" href="#about">
        SCROLL TO CONTENT <ArrowDown size={13} />
      </a>
      <div className="hero-index" aria-hidden="true">
        01 <span>/</span> 07
      </div>
    </section>
  );
}
