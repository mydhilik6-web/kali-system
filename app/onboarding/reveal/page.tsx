"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import GoalCard from "@/components/GoalCard";
import KaliMessage from "@/components/KaliMessage";
import PanelBox from "@/components/PanelBox";
import QuestCard from "@/components/QuestCard";
import RoutineChecklist from "@/components/RoutineChecklist";
import StatRadar from "@/components/StatRadar";
import { demoStats } from "@/lib/constants";
import { generateSystemFromDiagnostic } from "@/lib/diagnostic";

export default function RevealPage() {
  const [config, setConfig] = useState<any>(null);

  useEffect(() => {
    const savedConfig = window.localStorage.getItem("kali-generated-config");
    const savedAnswers = window.localStorage.getItem("kali-diagnostic-answers");
    if (savedConfig) {
      setConfig(JSON.parse(savedConfig));
      return;
    }
    if (savedAnswers) {
      const generated = generateSystemFromDiagnostic(JSON.parse(savedAnswers));
      window.localStorage.setItem("kali-generated-config", JSON.stringify(generated));
      setConfig(generated);
    }
  }, []);

  const activeConfig = config || {
    personality_name: "DIAGNOSTIC REQUIRED",
    personality_intro: "KALI has insufficient subject data. Complete the diagnostic to generate a real system.",
    level_100_vision: "No Level 100 vision has been generated yet.",
    starting_stats: demoStats,
    suggested_progression_mode: "scaling",
    initial_goals: [],
    initial_quests: [],
    morning_routine: [],
    evening_routine: []
  };

  return (
    <main className="kali-shell min-h-screen p-6">
      <div className="mx-auto max-w-6xl pt-10">
        <PanelBox title="KALI // ANALYSIS COMPLETE">
          <p className="font-mono text-[var(--text-secondary)]">&gt; PERSONALITY ASSIGNED:</p>
          <h1 className="mt-3 font-display text-4xl text-[var(--flora-bright)]">{activeConfig.personality_name}</h1>
          <div className="mt-6"><KaliMessage animated message={activeConfig.personality_intro} /></div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <PanelBox title="LEVEL 100 VISION">
              <p className="text-sm leading-relaxed text-[var(--text-primary)]">{activeConfig.level_100_vision}</p>
            </PanelBox>
            <PanelBox title="GENERATED STAT MATRIX"><StatRadar stats={activeConfig.starting_stats || demoStats} /></PanelBox>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <PanelBox title="INITIAL GOAL CHAINS">
              <div className="space-y-3">
                {(activeConfig.initial_goals || []).map((goal: any, index: number) => (
                  <GoalCard key={`${goal.title}-${index}`} goal={{ ...goal, progress_percent: 0, milestones: [{ title: "Baseline", status: "active" }, { title: "Overload", status: "locked" }, { title: "Mastery", status: "locked" }] }} />
                ))}
                {(activeConfig.initial_goals || []).length === 0 && <p className="microtext">Complete diagnostic to generate goals.</p>}
              </div>
            </PanelBox>
            <PanelBox title="INITIAL QUESTS">
              <div className="space-y-3">
                {(activeConfig.initial_quests || []).map((quest: any, index: number) => <QuestCard key={`${quest.title}-${index}`} quest={quest} />)}
              </div>
            </PanelBox>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <PanelBox title="MORNING ROUTINE"><RoutineChecklist title="BOOT SEQUENCE" items={activeConfig.morning_routine || []} /></PanelBox>
            <PanelBox title="EVENING ROUTINE"><RoutineChecklist title="SHUTDOWN SEQUENCE" items={activeConfig.evening_routine || []} /></PanelBox>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5">
            <p className="font-mono text-sm text-[var(--flora-bright)]">&gt; PROGRESSION MODE: {(activeConfig.suggested_progression_mode || "scaling").toUpperCase()}</p>
            <div className="flex gap-2">
              <Link href="/onboarding/diagnostic" className="kali-button">[ REOPEN DIAGNOSTIC ]</Link>
              <Link href="/dashboard" className="kali-button">[ ACCESS KALI ]</Link>
            </div>
          </div>
        </PanelBox>
      </div>
    </main>
  );
}
