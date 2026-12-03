import {
  Monitor,
  Server,
  Database,
  Workflow,
  AudioLines,
  Clock3,
  Braces,
  Terminal,
} from "lucide-react";
import { SectionHeader } from "../ui/Elements";
import { skills } from "../../data/portfolio";
const icons = [
  Monitor,
  Server,
  Database,
  Workflow,
  AudioLines,
  Clock3,
  Braces,
  Terminal,
];
export default function Skills() {
  return (
    <section id="skills" className="content-section">
      <SectionHeader
        number="03"
        label="SKILLS"
        title="Technical Skills"
        description="Technologies and tools I use to develop, maintain, and deploy web applications and backend systems."
      />
      <div className="skills-grid">
        {skills.map((group, i) => {
          const Icon = icons[i];
          return (
            <article className="skill-group" key={group.name}>
              <div className="skill-title">
                <Icon size={17} />
                <h3>{group.name}</h3>
              </div>
              <div className="skill-items">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
