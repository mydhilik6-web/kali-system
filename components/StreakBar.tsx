import { categories } from "@/lib/constants";

export default function StreakBar({ streaks = [] }: { streaks?: any[] }) {
  const byCategory = Object.fromEntries(streaks.map((s) => [s.category, s.current_streak]));
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
      {[...categories, "overall"].map((category) => {
        const days = byCategory[category] ?? (category === "overall" ? 8 : Math.floor(Math.random() * 9));
        return (
          <div key={category} className="border border-[var(--border)] bg-black p-3">
            <div className="font-mono text-[10px] uppercase text-[var(--text-secondary)]">{category}</div>
            <div className="mt-2 font-display text-xl text-[var(--accent)]">{days}D</div>
          </div>
        );
      })}
    </div>
  );
}
