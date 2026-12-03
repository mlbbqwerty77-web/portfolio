import { ArrowUpRight } from "lucide-react";
export function SectionHeader({ number, label, title, description }) {
  return (
    <header className="section-header">
      <div className="eyebrow">
        <span>{number}</span> / {label}
      </div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </header>
  );
}
export function Tags({ items }) {
  return (
    <div className="tags">
      {items.map((x) => (
        <span className="tag" key={x}>
          {x}
        </span>
      ))}
    </div>
  );
}
export function ExternalLink({ href, children, className = "" }) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
      <ArrowUpRight size={14} />
    </a>
  );
}
