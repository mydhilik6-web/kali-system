import MilestoneChain from "@/components/MilestoneChain";
import StatBadge from "@/components/StatBadge";

export default function GoalCard({ goal }: { goal: any }) {
  return (
    <article className="border border-[var(--border)] bg-black p-4">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-sm uppercase">{goal.title}</h3>
          <div className="mt-2 flex gap-2"><StatBadge category={goal.category || "discipline"} /></div>
        </div>
        <span className="font-mono text-xs text-[var(--accent)]">{goal.progress_percent || 0}%</span>
      </div>
      <div className="mb-4 h-2 border border-[var(--border-accent)] bg-black">
        <div className="h-full bg-[var(--accent)]" style={{ width: `${goal.progress_percent || 0}%` }} />
      </div>
      <MilestoneChain milestones={goal.milestones || []} />
    </article>
  );
}
