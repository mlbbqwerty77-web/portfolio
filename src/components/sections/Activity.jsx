import { ArrowUpRight, Github } from "lucide-react";
import { GitHubCalendar } from "react-github-calendar";
import { personal } from "../../data/portfolio";

const calendarTheme = {
  light: ["#d9e2eb", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
  dark: ["#253040", "#0e4429", "#006d32", "#26a641", "#39d353"],
};

export default function Activity({ theme }) {
  const username = new URL(personal.github).pathname.split("/").filter(Boolean)[0];

  return (
    <div className="subsection github-activity">
      <div className="subheading">
        <span>01</span>
        <h3>GitHub Activity</h3>
      </div>
      <p>My recent contributions on GitHub.</p>
      <div className="github-calendar">
        <GitHubCalendar
          username={username}
          colorScheme={theme}
          theme={calendarTheme}
          errorMessage="GitHub activity is temporarily unavailable. Visit my profile to see my contributions."
        />
      </div>
      <a href={personal.github} target="_blank" rel="noreferrer">
        <Github size={16} /> github.com/{username} <ArrowUpRight size={14} />
      </a>
    </div>
  );
}
