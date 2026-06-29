import CountdownTimer from "@/components/CountdownTimer";
import DifficultyBadge from "@/components/DifficultyBadge";
import StatBadge from "@/components/StatBadge";

export default function QuestCard({ quest }: { quest: any }) {
  return (
    <article className="border border-[var(--border)] bg-black p-4">
      <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-sm uppercase text-[var(--text-primary)]">{quest.title}</h3>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">{quest.description}</p>
        </div>
        <CountdownTimer dueDate={quest.due_date} />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <StatBadge category={quest.category} />
          <DifficultyBadge difficulty={quest.difficulty} />
          {quest.goal_id && <span className="border border-[var(--border-accent)] px-2 py-1 font-mono text-[10px] text-[var(--accent)]">CHAIN</span>}
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-[var(--accent)]">{quest.xp_reward} XP</span>
          <button className="kali-button px-3 py-2 text-xs">[ COMPLETE ]</button>
        </div>
      </div>
    </article>
  );
}
