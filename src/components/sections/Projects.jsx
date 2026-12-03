import {
  Layers3,
  Database,
  ShoppingBag,
  UsersRound,
  BookOpen,
  ArrowUpRight,
  Code2,
  Car,
  Image,
} from "lucide-react";
import { SectionHeader, Tags } from "../ui/Elements";
import { projects } from "../../data/portfolio";
const icons = {
  layers: Layers3,
  database: Database,
  store: ShoppingBag,
  users: UsersRound,
  book: BookOpen,
  code: Code2,
  car: Car,
};
function ProjectCard({ project, index }) {
  const Icon = icons[project.icon];
  return (
    <article className="project-card">
      <div className="project-card-top">
        <div className="project-icon">
          <Icon size={20} strokeWidth={1.5} />
        </div>
        <span className="project-number">{project.featured && <span className="project-featured">Featured · </span>}0{index + 1} / 0{projects.length}</span>
      </div>
      {project.image ? (
        <img className="project-image" src={`${import.meta.env.BASE_URL}${project.image}`} alt={`${project.name} screenshot`} loading="lazy" />
      ) : (
        <div className="project-image project-image-placeholder" aria-label={`Screenshot placeholder for ${project.name}`}>
          <Image size={22} aria-hidden="true" />
          <span>Screenshot placeholder</span>
        </div>
      )}
      <div className="project-category">{project.category}</div>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <ul className="project-features">
        {project.features.map((feature) => <li key={feature}>{feature}</li>)}
      </ul>
      <div className="project-bottom">
        <Tags items={project.technologies} />
        {(project.github || project.live) && (
          <div className="project-links">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer">
                GitHub <ArrowUpRight size={14} />
              </a>
            )}
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer">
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
        number="05"
        label="PROJECTS"
        title="Selected Projects"
        description="A selection of personal projects exploring web development and interactive interfaces."
      />
      <div className="project-grid">
        {projects.map((project, i) => (
          <ProjectCard key={project.name} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
