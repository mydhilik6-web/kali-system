import type { ReactNode } from "react";

export default function PanelBox({ title, action, children, className = "" }: { title?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`forensic-panel border border-[rgba(242,242,232,.28)] bg-[rgba(8,8,8,.94)] p-4 ${className}`}>
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between gap-3 border-b border-[rgba(242,242,232,.22)] pb-3">
          {title && <h2 className="font-mono text-sm uppercase tracking-normal text-[var(--forensic)]">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
