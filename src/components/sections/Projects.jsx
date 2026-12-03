import {
  Layers3,
  Database,
  ShoppingBag,
  UsersRound,
  BookOpen,
  ArrowUpRight,
} from "lucide-react";
import { SectionHeader, Tags } from "../ui/Elements";
import { projects } from "../../data/portfolio";
const icons = {
  layers: Layers3,
  database: Database,
  store: ShoppingBag,
  users: UsersRound,
  book: BookOpen,
};
function ProjectCard({ project, index }) {
  const Icon = icons[project.icon];
  return (
    <article className="project-card">
      <div className="project-card-top">
        <div className="project-icon">
          <Icon size={20} strokeWidth={1.5} />
        </div>
        <span className="project-number">0{index + 1} / 05</span>
      </div>
      <div className="project-category">{project.category}</div>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <div className="project-bottom">
        <Tags items={project.technologies} />
        {(project.github || project.live) && (
          <div className="project-links">
            {project.github && (
              <a href={project.github}>
                GitHub <ArrowUpRight size={14} />
              </a>
            )}
            {project.live && (
              <a href={project.live}>
                Live demo <ArrowUpRight size={14} />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
export default function Projects() {
  return (
    <section id="projects" className="content-section">
      <SectionHeader
        number="04"
        label="PROJECTS"
        title="Selected Projects"
        description="Applications and systems demonstrating my experience across frontend development, backend engineering, automation, and system architecture."
      />
      <div className="project-grid">
        {projects.map((project, i) => (
          <ProjectCard key={project.name} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
