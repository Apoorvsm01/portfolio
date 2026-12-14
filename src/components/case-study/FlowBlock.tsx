import type { Block } from "../../../content/types";

type FlowData = Extract<Block, { type: "flow" }>;

// Linear UX-flow diagram. Screen readers get a plain ordered list; connectors are decorative.
export function FlowBlock({ title, steps, caption }: Pick<FlowData, "title" | "steps" | "caption">) {
  if (!steps || steps.length === 0) return null;
  return (
    <figure className="cs-flow">
      {title && <h4 className="cs-flow-title">{title}</h4>}
      <ol className="cs-flow-list">
        {steps.map((step, i) => (
          <li key={i} className="cs-flow-step">
            <div className="cs-flow-card">
              <span className="cs-flow-label">{step.label}</span>
              {step.detail && <span className="cs-flow-detail">{step.detail}</span>}
            </div>
            {i < steps.length - 1 && (
              <svg className="cs-flow-arrow" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
                <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </li>
        ))}
      </ol>
      {caption && <figcaption className="cs-caption">{caption}</figcaption>}
    </figure>
  );
}
