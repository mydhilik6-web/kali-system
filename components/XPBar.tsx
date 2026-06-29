import { deriveLevel } from "@/lib/xp";

export default function XPBar({ totalXp }: { totalXp: number }) {
  const { level, xpIntoLevel, xpToNext } = deriveLevel(totalXp);
  const pct = xpToNext ? Math.min(100, (xpIntoLevel / xpToNext) * 100) : 100;
  return (
    <div className="min-w-[180px]">
      <div className="mb-1 flex justify-between font-mono text-xs text-[var(--text-secondary)]">
        <span>LVL {level}</span>
        <span>{xpIntoLevel}/{xpToNext || "MAX"} XP</span>
      </div>
      <div className="h-2 border border-[var(--border-accent)] bg-black">
        <div className="h-full bg-[var(--accent)]" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
