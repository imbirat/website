import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, index, title, children, className = "" }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`home-section ${className}`}
    >
      <div className="shell">
        <div className="section-head">
          <span className="section-index" aria-hidden="true">
            {index}
          </span>
          <h2 id={`${id}-title`} className="section-title">
            {title}
          </h2>
        </div>
        <div className="section-body">{children}</div>
      </div>
    </section>
  );
}
