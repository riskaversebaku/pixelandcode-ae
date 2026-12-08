import type { Project } from "@/data/site-content";
import type { Locale } from "@/lib/i18n";

export function ProjectVisual({
  project,
  locale = "en",
  large = false,
}: {
  project: Project;
  locale?: Locale;
  large?: boolean;
}) {
  if (project.image) {
    return (
      <div className={`project-media ${large ? "project-media-large" : ""}`}>
        {/* Local portfolio assets come from the existing Pixel&Code site. */}
        <img src={project.image} alt={project.imageAlt[locale]} loading={large ? "eager" : "lazy"} />
        <span className="project-media-glare" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className={`project-visual visual-${project.visual} ${large ? "project-media-large" : ""}`}>
      <div className="visual-grid" aria-hidden="true" />
      {project.visual === "lab" && (
        <div className="lab-console" aria-hidden="true">
          <div className="console-bar"><i /><i /><i /></div>
          <span>TRACE · 8f3a</span>
          <strong>gate: <em>fail</em></strong>
          <small>execution: success</small>
          <small>decision_quality: 0.37</small>
        </div>
      )}
      {project.visual === "ai" && (
        <div className="ai-map" aria-hidden="true">
          <span className="ai-node ai-node-main">AGENT</span>
          <span className="ai-node ai-node-a">CRM</span>
          <span className="ai-node ai-node-b">POLICY</span>
          <span className="ai-node ai-node-c">TRACE</span>
          <svg viewBox="0 0 340 240">
            <path d="M170 120 60 55M170 120l126-56M170 120l-80 96M170 120l102 82" />
          </svg>
        </div>
      )}
      {project.visual === "widget" && (
        <div className="widget-preview" aria-hidden="true">
          <span>ACTIVE USERS</span>
          <strong>24,891</strong>
          <div><i /><i /><i /><i /><i /><i /><i /><i /></div>
        </div>
      )}
      {project.visual === "crud" && (
        <div className="crud-preview" aria-hidden="true">
          <span>customer records</span>
          {[1, 2, 3, 4].map((row) => <i key={row} style={{ width: `${88 - row * 7}%` }} />)}
          <b>+ Add record</b>
        </div>
      )}
      {project.visual === "dvd" && (
        <div className="dvd-preview" aria-hidden="true">
          <span>RENTAL QUEUE</span>
          <div><b>RENTED</b><b>RETURNED</b><b>RENTED</b></div>
          <i />
          <i />
          <i />
        </div>
      )}
      {project.visual === "platform" && (
        <div className="platform-preview" aria-hidden="true">
          <div className="platform-side"><i /><i /><i /><i /></div>
          <div className="platform-content">
            <span>ARCHITECTURE / 01</span>
            <strong>Enterprise delivery,<br />without the drift.</strong>
            <div><i /><i /><i /></div>
          </div>
        </div>
      )}
    </div>
  );
}
