import { ArrowUpRight, Github } from "lucide-react";
import { GitHubCalendar } from "react-github-calendar";
import { personal } from "../../data/portfolio";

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
          errorMessage="GitHub activity is temporarily unavailable. Visit my profile to see my contributions."
        />
      </div>
      <a href={personal.github} target="_blank" rel="noreferrer">
        <Github size={16} /> github.com/{username} <ArrowUpRight size={14} />
      </a>
    </div>
  );
}
