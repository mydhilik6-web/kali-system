import { Check, Lock } from "lucide-react";

export default function MilestoneChain({ milestones = [] }: { milestones?: any[] }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {milestones.map((milestone, index) => {
        const active = milestone.status === "active";
        const complete = milestone.status === "completed";
        return (
          <div key={`${milestone.title}-${index}`} className={`min-w-36 border p-3 ${active ? "border-[var(--accent)] bg-[var(--accent-dim)]" : "border-[var(--border)] bg-black"}`}>
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[10px] text-[var(--text-secondary)]">NODE {index + 1}</span>
              {complete ? <Check size={14} className="text-[var(--accent)]" /> : milestone.status === "locked" ? <Lock size={14} className="text-[var(--text-dim)]" /> : null}
            </div>
            <div className="text-xs text-[var(--text-primary)]">{milestone.title}</div>
          </div>
        );
      })}
    </div>
  );
}
