import type { CaseStudy } from "@/data/caseStudies";

export function ProjectVisual({ study }: { study: CaseStudy }) {
  if (study.cover) {
    return (
      <img
        src={study.cover.src}
        alt={study.cover.alt}
        width={study.cover.width}
        height={study.cover.height}
        loading="lazy"
      />
    );
  }

  if (study.visual === "greenpeft") {
    return (
      <div className="generated-visual greenpeft-visual" aria-hidden="true">
        <div className="decision-window">
          <span>CONSTRAINT PROFILE</span>
          <strong>balanced / T4</strong>
          <div className="decision-bars">
            <i />
            <i />
            <i />
            <i />
          </div>
          <em>Recommended: QLoRA</em>
        </div>
      </div>
    );
  }

  return (
    <div className="generated-visual vlm-visual" aria-hidden="true">
      <div className="spectrum">
        {Array.from({ length: 64 }, (_, index) => (
          <i key={index} />
        ))}
      </div>
      <span>FREQUENCY RISK MAP</span>
    </div>
  );
}
