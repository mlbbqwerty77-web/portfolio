import { SectionHeader } from "../ui/Elements";

export default function About() {
  return (
    <section id="about" className="content-section" >
      <SectionHeader number="01" label="ABOUT" title="About Me" />
      <div className="about-copy">
        <p>
          I am a <strong>Full-Stack Web Developer</strong> with experience developing <strong>SaaS
          applications, web scraping systems, backend infrastructure, AI voice
          bots, and business automation tools</strong> using <strong>Next.js, React, Node.js,
          TypeScript, Python</strong> and <strong>FastAPI</strong>.
        </p>
        <p>
          I work with startups and businesses on new and existing applications,
          handling <strong>frontend and backend development</strong>, database design,
          third-party integrations, testing, and deployment.
        </p>
        <p>
          My experience includes building <strong>concurrent scraping systems</strong>,
          implementing <strong>background workers and task queues</strong>, developing
          automated data processing pipelines, integrating AI services, and managing
          communication workflows.
        </p>
        <p>
          I focus on writing <strong>maintainable code</strong>, choosing appropriate technical
          solutions, and building applications that can accommodate growing
          business requirements.
        </p>
        <p>
          I am comfortable working independently, collaborating with development
          teams, and working with existing codebases. I can handle individual
          technical tasks as well as the development of <strong>complete applications
          from initial requirements to deployment</strong>.
        </p>
      </div>
    </section>
  );
}
