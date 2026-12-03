import { GraduationCap, Award, ArrowUpRight } from "lucide-react";
import { SectionHeader, Tags } from "../ui/Elements";
import { certifications } from "../../data/portfolio";

export default function Background() {
  return (
    <section id="background" className="content-section">
      <SectionHeader number="02" label="BACKGROUND" title="Background" />
      <div className="subsection">
        <div className="subheading">
          <span>01</span>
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
          <span>02</span>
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
    </section>
  );
}
