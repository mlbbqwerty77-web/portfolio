import { SectionHeader, Tags } from "../ui/Elements";
import { experience } from "../../data/portfolio";
function ExperienceCard({ entry }) {
  return (
    <article className="timeline-entry">
      <div className="timeline-dot" />
      <div className="experience-top">
        <div>
          <div className="meta">{entry.period}</div>
          <h3>{entry.role}</h3>
          <div className="company">
            {entry.project} <span> / {entry.platform}</span>
          </div>
        </div>
        <span className="entry-number">01</span>
      </div>
      <p>{entry.description}</p>
      <ul className="detail-list">
        {entry.responsibilities.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <Tags items={entry.technologies} />
    </article>
  );
}
export default function Experience() {
  return (
    <section id="experience" className="content-section">
      <SectionHeader
        number="01"
        label="EXPERIENCE"
        title="Professional Experience"
        description="Experience developing full-stack applications, backend infrastructure, data processing systems, and business automation tools."
      />
      <div className="timeline">
        {experience.map((entry, i) => (
          <ExperienceCard key={i} entry={entry} />
        ))}
      </div>
    </section>
  );
}
