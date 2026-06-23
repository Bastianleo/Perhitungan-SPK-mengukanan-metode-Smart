import type { ReactNode } from "react";

interface SectionCardProps {
  id: string;
  number: number;
  title: string;
  description: string;
  children: ReactNode;
  footer?: ReactNode;
}

export default function SectionCard({
  id,
  number,
  title,
  description,
  children,
  footer,
}: SectionCardProps) {
  return (
    <section id={id} className="section">
      <div className="section-head">
        <div className="section-number">{number}</div>
        <div>
          <h2 className="section-title">{title}</h2>
          <p className="section-desc">{description}</p>
        </div>
      </div>
      <div className="section-body">{children}</div>
      {footer ? <div className="section-foot">{footer}</div> : null}
    </section>
  );
}
