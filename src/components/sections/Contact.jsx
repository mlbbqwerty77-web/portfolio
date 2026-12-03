import {
  ArrowUpRight,
  Github,
  MapPin,
  Mail,
  Linkedin,
  BriefcaseBusiness,
} from "lucide-react";
import { SectionHeader } from "../ui/Elements";
import { personal } from "../../data/portfolio";
export default function Contact() {
  const links = [
    [
      personal.email && "mailto:" + personal.email,
      "Email",
      personal.email,
      Mail,
    ],
    [personal.github, "GitHub", "github.com/Apridonidze", Github],
    [personal.linkedin, "LinkedIn", "Connect on LinkedIn", Linkedin],
    [personal.upwork, "Upwork", "View profile", BriefcaseBusiness],
  ].filter((x) => x[0]);
  return (
    <section id="contact" className="content-section contact-section">
      <SectionHeader
        number="05"
        label="CONTACT"
        title="Get in Touch"
        description="I am available for both short-term projects and long-term development contracts, including new application development, existing system improvements, backend development, and automation projects."
      />
      <div className="availability">
        <span className="status-dot" /> Available for work
      </div>
      <div className="contact-list">
        {links.map(([url, label, value, Icon]) => (
          <a
            key={label}
            href={url}
            target={url.startsWith("mailto:") ? undefined : "_blank"}
            rel="noreferrer"
          >
            <span className="contact-label">
              <Icon size={17} />
              {label}
            </span>
            <span className="contact-value">
              {value} <ArrowUpRight size={16} />
            </span>
          </a>
        ))}
        <div className="contact-row">
          <span className="contact-label">
            <MapPin size={17} />
            Location
          </span>
          <span className="contact-value">
            Tbilisi, Georgia <span className="timezone">/ UTC +4:00</span>
          </span>
        </div>
      </div>
      <footer className="page-footer">
        <span>© {new Date().getFullYear()} GIORGI APRIDONIDZE</span>
        <a href="#overview">BACK TO TOP ↑</a>
      </footer>
    </section>
  );
}
