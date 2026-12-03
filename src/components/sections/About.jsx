import { SectionHeader } from "../ui/Elements";
import Activity from "./Activity";
export default function About({ theme }) {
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
      <Activity theme={theme} />
    </section>
  );
}
