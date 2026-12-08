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
        {project.visual === "property-ops" && (
          <div className="project-ui-overlay property-ui" aria-hidden="true">
            <div className="project-ui-top">
              <span>PROPERTY OPS</span>
              <i>LIVE WORKFLOW</i>
            </div>
            <div className="property-request">
              <small>REQUEST #1042</small>
              <strong>Heating failure · Apt 18B</strong>
              <div><span>Diagnose</span><span>Approve</span><span>Schedule</span></div>
            </div>
            <div className="project-ui-kpi">
              <small>RESPONSE TIME</small>
              <b>−38%</b>
            </div>
          </div>
        )}
        {project.visual === "estate-intelligence" && (
          <div className="project-ui-overlay estate-ui" aria-hidden="true">
            <div className="project-ui-top">
              <span>ESTATE / PORTFOLIO</span>
              <i>12 ASSETS</i>
            </div>
            <div className="estate-kpis">
              <div><small>OCCUPANCY</small><strong>94.2%</strong></div>
              <div><small>RENT ROLL</small><strong>AED 1.8M</strong></div>
              <div><small>OPEN TASKS</small><strong>17</strong></div>
            </div>
            <div className="estate-chart">
              {[40, 56, 50, 70, 63, 82, 76, 91].map((height, index) => (
                <i key={index} style={{ height: `${height}%` }} />
              ))}
            </div>
          </div>
        )}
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
