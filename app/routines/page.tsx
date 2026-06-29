import PanelBox from "@/components/PanelBox";
import RoutineChecklist from "@/components/RoutineChecklist";

const morning = [{ title: "Hydrate", xp_reward: 10 }, { title: "Plan top quests", xp_reward: 10 }, { title: "Move for 10 minutes", xp_reward: 15 }];
const evening = [{ title: "Reset room", xp_reward: 10 }, { title: "Review quests", xp_reward: 10 }, { title: "Sleep shutdown", xp_reward: 15 }];

export default function RoutinesPage() {
  return (
    <main className="kali-shell min-h-screen p-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-display text-3xl text-[var(--accent)]">ROUTINE PROTOCOLS</h1>
          <button className="kali-button">[ REGENERATE ROUTINE ]</button>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <PanelBox title="MORNING ROUTINE"><RoutineChecklist title="BOOT SEQUENCE" items={morning} /></PanelBox>
          <PanelBox title="EVENING ROUTINE"><RoutineChecklist title="SHUTDOWN SEQUENCE" items={evening} /></PanelBox>
        </div>
        <PanelBox title="COMPLETION HEATMAP" className="mt-4">
          <div className="grid gap-1" style={{ gridTemplateColumns: "repeat(14, minmax(0, 1fr))" }}>{Array.from({ length: 98 }).map((_, i) => <div key={i} className="aspect-square border border-[var(--border)]" style={{ backgroundColor: i % 5 === 0 ? "rgba(0,255,136,.35)" : i % 3 === 0 ? "rgba(0,255,136,.16)" : "#050505" }} />)}</div>
        </PanelBox>
      </div>
    </main>
  );
}
