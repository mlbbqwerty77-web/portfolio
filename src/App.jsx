import { useEffect, useState } from "react";
import { Menu, Moon, Sun } from "lucide-react";
import Sidebar, { navigation } from "./components/layout/Sidebar";
import Overview from "./components/sections/Overview";
import Experience from "./components/sections/Experience";
import Projects from "./components/sections/Projects";
import Skills from "./components/sections/Skills";
import About from "./components/sections/About";
import Background from "./components/sections/Background";
import Activity from "./components/sections/Activity";
import Contact from "./components/sections/Contact";
import { useLocalStorage } from "./hooks/useLocalStorage";
export default function App() {
  const [collapsed, setCollapsed] = useLocalStorage("sidebar-collapsed", false);
  const [theme, setTheme] = useLocalStorage("theme", "dark");
  const [active, setActive] = useState("overview");
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  useEffect(() => {
    const update = () => {
      let current = "overview";
      for (const [id] of navigation) {
        const section = document.getElementById(id);
        if (
          section &&
          section.getBoundingClientRect().top <= window.innerHeight * 0.35
        )
          current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <div className={"app " + (collapsed ? "sidebar-is-collapsed" : "")}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="mobile-header">
        <a href="#overview" className="logo">
          j<span>.</span>
        </a>
        <button
          className="icon-button"
          onClick={() => setOpen(true)}
          aria-label="Open navigation"
          aria-expanded={open}
        >
          <Menu size={21} />
        </button>
      </header>
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        active={active}
        open={open}
        setOpen={setOpen}
      />
      <button
        className="theme-toggle icon-button"
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        aria-label={
          "Switch to " + (theme === "dark" ? "light" : "dark") + " theme"
        }
      >
        {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
      </button>
      <main id="main" className="main">
        <div className="content">
          <Overview />
          <About/>
          <Skills />
          <Experience />
          <Projects />
          <Activity theme={theme} />
          <Background />
          <Contact />
        </div>
      </main>
    </div>
  );
}
