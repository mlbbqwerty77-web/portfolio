import {
  Plus,
  Check,
  GraduationCap,
  Award,
  Github,
  ArrowUpRight,
} from "lucide-react";
import { SectionHeader, Tags } from "../ui/Elements";
import {
  expertise,
  principles,
  certifications,
  personal,
} from "../../data/portfolio";
export default function About() {
  return (
    <section id="about" className="content-section">
      <SectionHeader number="01" label="ABOUT" title="About Me" />
      <div className="about-copy">
        <p>
          I am a Full-Stack Web Developer with experience developing SaaS
          applications, web scraping systems, backend infrastructure, AI voice
          bots, and business automation tools using Next.js, React, Node.js,
          TypeScript, Python, and FastAPI.
        </p>
        <p>
          I work with startups and businesses on new and existing applications,
          handling frontend and backend development, database design,
          third-party integrations, testing, and deployment.
        </p>
        <p>
          My experience includes building concurrent scraping systems,
          implementing background workers and task queues, developing automated
          data processing pipelines, integrating AI services, and managing
          communication workflows.
        </p>
        <p>
          I focus on writing maintainable code, choosing appropriate technical
          solutions, and building applications that can accommodate growing
          business requirements.
        </p>
        <p>
          I am comfortable working independently, collaborating with development
          teams, and working with existing codebases. I can handle individual
          technical tasks as well as the development of complete applications
          from initial requirements to deployment.
        </p>
      </div>
      <div className="subsection">
        <div className="subheading">
          <span>01</span>
          <h3>Areas of Expertise</h3>
        </div>
        <div className="expertise-grid">
          {expertise.map(([title, items]) => (
            <details className="expertise" key={title}>
              <summary>
                {title}
                <Plus size={16} />
              </summary>
              <ul>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </div>
      <div className="subsection">
        <div className="subheading">
          <span>02</span>
          <h3>My Approach to Development</h3>
        </div>
        <div className="principles">
          {principles.map((item) => (
            <div key={item}>
              <Check size={15} />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="subsection">
        <div className="subheading">
          <span>03</span>
          <h3>Education</h3>
        </div>
        <article className="info-card education-card">
          <div className="info-icon">
            <GraduationCap size={20} />
          </div>
          <div>
            <div className="meta">
              2026 — 2027 <span className="meta-separator">/</span> CURRENTLY
              STUDYING
            </div>
            <h4>Web Technologies</h4>
            <div className="company">SBA — College</div>
            <p>
              Currently pursuing a Web Technology program focused on frontend
              web development, with an emphasis on building a strong foundation
              in modern web technologies and practical development skills.
            </p>
          </div>
        </article>
      </div>
      <div className="subsection">
        <div className="subheading">
          <span>04</span>
          <h3>Certifications</h3>
        </div>
        <div className="cert-grid">
          {certifications.map((cert) => (
            <article className="info-card cert-card" key={cert.name}>
              <Award size={19} />
              <div className="meta">
                {cert.provider} <span className="meta-separator">/</span>{" "}
                {cert.issued}
              </div>
              <h4>{cert.name}</h4>
              <p>{cert.description}</p>
              <Tags items={cert.skills} />
              {cert.url && (
                <a href={cert.url}>
                  Verify credential <ArrowUpRight size={14} />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
      <div className="subsection github-activity">
        <div className="subheading">
          <span>05</span>
          <h3>GitHub Activity</h3>
        </div>
        <p>Explore my work and activity on GitHub.</p>
        <a href={personal.github} target="_blank" rel="noreferrer">
          <Github size={16} /> github.com/Apridonidze <ArrowUpRight size={14} />
        </a>
      </div>
    </section>
  );
}
