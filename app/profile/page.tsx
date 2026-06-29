import CharacterModelPanel from "@/components/CharacterModelPanel";
import PanelBox from "@/components/PanelBox";
import ProgressionModeSelector from "@/components/ProgressionModeSelector";
import StatRadar from "@/components/StatRadar";
import { demoStats } from "@/lib/constants";

export default function ProfilePage() {
  return (
    <main className="kali-shell min-h-screen p-6">
      <div className="mx-auto max-w-5xl">
        <PanelBox title="KALI // SUBJECT FILE                    CLASSIFICATION: A">
          <div className="grid border border-[var(--border)] lg:grid-cols-2">
            <div className="border-b border-[var(--border)] p-4 lg:border-b-0 lg:border-r">
              <p className="font-mono text-sm text-[var(--text-secondary)]">SUBJECT: OPERATIVE</p>
              <p className="mt-2 font-mono text-sm text-[var(--text-secondary)]">DESIGNATION: THE WARDEN</p>
              <div className="mt-6"><CharacterModelPanel compact /></div>
            </div>
            <div className="p-4 font-mono text-sm text-[var(--text-secondary)]">
              <p>LEVEL: 8</p><p>TOTAL XP: 1840</p><p>STATUS: ACTIVE</p><p>AGE: LOCKED</p><p>HEIGHT: 178cm</p><p>WEIGHT: 72kg</p><p>ACTIVITY: MODERATE</p>
            </div>
          </div>
          <PanelBox title="LEVEL 100 VISION" className="mt-4">
            <p className="text-sm leading-relaxed text-[var(--text-primary)]">You become the person who executes before bargaining with comfort. Your body, study systems, routines, and environment reinforce each other. KALI exists to make drift visible and progress undeniable.</p>
          </PanelBox>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <PanelBox title="STAT MATRIX"><StatRadar stats={demoStats} /></PanelBox>
            <PanelBox title="PROGRESSION MODE"><ProgressionModeSelector current="scaling" /></PanelBox>
          </div>
          <PanelBox title="KALI PERSONALITY" className="mt-4">
            <h2 className="font-display text-xl text-[var(--accent)]">THE WARDEN</h2>
            <p className="mt-3 text-sm text-[var(--text-secondary)]">KALI communicates with strict clarity, short commands, and escalating pressure when patterns repeat. Rest is permitted when strategic. Excuses are cataloged and dismantled.</p>
          </PanelBox>
        </PanelBox>
      </div>
    </main>
  );
}
