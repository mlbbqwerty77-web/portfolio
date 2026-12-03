import {
  House,
  BriefcaseBusiness,
  FolderKanban,
  CodeXml,
  UserRound,
  Send,
  PanelLeftClose,
  PanelLeftOpen,
  Github,
  Mail,
  Linkedin,
  X,
} from "lucide-react";
import { personal } from "../../data/portfolio";
export const navigation = [
  ["overview", "Overview", House],
  ["experience", "Experience", BriefcaseBusiness],
  ["projects", "Projects", FolderKanban],
  ["skills", "Skills", CodeXml],
  ["about", "About", UserRound],
  ["contact", "Contact", Send],
];
export default function Sidebar({
  collapsed,
  setCollapsed,
  active,
  open,
  setOpen,
}) {
  return (
    <>
      <button
        className={"drawer-backdrop " + (open ? "show" : "")}
        onClick={() => setOpen(false)}
        aria-label="Close navigation"
        tabIndex={open ? 0 : -1}
      />
      <aside
        className={
          "sidebar " +
          (collapsed ? "collapsed " : "") +
          (open ? "drawer-open" : "")
        }
      >
        <div className="sidebar-top">
          <a
            href="#overview"
            className="logo"
            aria-label="Giorgi Apridonidze home"
            onClick={() => setOpen(false)}
          >
            g<span>.</span>
          </a>
          <button
            className="icon-button collapse-button"
            onClick={() => setCollapsed((v) => !v)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <PanelLeftOpen size={17} />
            ) : (
              <PanelLeftClose size={17} />
            )}
          </button>
          <button
            className="icon-button drawer-close"
            onClick={() => setOpen(false)}
            aria-label="Close navigation"
          >
            <X size={19} />
          </button>
        </div>
        <div className="nav-heading">
          <span>PORTFOLIO</span>
        </div>
        <nav aria-label="Main navigation">
          {navigation.map(([id, label, Icon]) => (
            <a
              key={id}
              href={"#" + id}
              className={"nav-item " + (active === id ? "active" : "")}
              title={collapsed ? label : undefined}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              <Icon size={17} strokeWidth={1.6} />
              <span>{label}</span>
              {active === id && <i />}
            </a>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="sidebar-location">
            <span className="status-dot" />
            <span>
              Georgia <b>·</b> GET
            </span>
          </div>
          <div className="sidebar-social">
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={16} />
            </a>
            {personal.email && (
              <a href={"mailto:" + personal.email} aria-label="Email">
                <Mail size={16} />
              </a>
            )}
            {personal.linkedin && (
              <a href={personal.linkedin} aria-label="LinkedIn">
                <Linkedin size={16} />
              </a>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
