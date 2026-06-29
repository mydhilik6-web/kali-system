"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import CharacterModelPanel from "@/components/CharacterModelPanel";
import DailyLogModal from "@/components/DailyLogModal";
import GoalCard from "@/components/GoalCard";
import KaliMessage from "@/components/KaliMessage";
import PanelBox from "@/components/PanelBox";
import QuestCard from "@/components/QuestCard";
import RoutineChecklist from "@/components/RoutineChecklist";
import StatRadar from "@/components/StatRadar";
import StreakBar from "@/components/StreakBar";
import XPBar from "@/components/XPBar";
import { demoStats } from "@/lib/constants";
import { demoGoals } from "@/lib/goals";
import { demoQuests } from "@/lib/quests";

const routine = [
  { title: "Hydrate and weigh in", xp_reward: 10 },
  { title: "Review top three quests", xp_reward: 10 },
  { title: "Ten-minute environment reset", xp_reward: 15 }
];

export default function DashboardPage() {
  const [generatedConfig, setGeneratedConfig] = useState<any>(null);

  useEffect(() => {
    const savedConfig = window.localStorage.getItem("kali-generated-config");
    if (savedConfig) setGeneratedConfig(JSON.parse(savedConfig));
  }, []);

  const stats = generatedConfig?.starting_stats || demoStats;
  const quests = generatedConfig?.initial_quests?.length ? generatedConfig.initial_quests.map((quest: any, index: number) => ({ ...quest, id: `generated-${index}` })) : demoQuests;
  const goals = useMemo(() => {
    if (!generatedConfig?.initial_goals?.length) return demoGoals;
    return generatedConfig.initial_goals.map((goal: any, index: number) => ({
      ...goal,
      id: `generated-goal-${index}`,
      progress_percent: 0,
      milestones: [
        { title: "Baseline", status: "active" },
        { title: "Progressive load", status: "locked" },
        { title: "Proof of mastery", status: "locked" }
      ]
    }));
  }, [generatedConfig]);
  const morningRoutine = generatedConfig?.morning_routine?.length ? generatedConfig.morning_routine : routine;

  return (
    <main className="kali-shell min-h-screen p-4 lg:p-6">
      <header className="forensic-panel mb-4 flex flex-wrap items-center justify-between gap-4 border border-[rgba(242,242,232,.3)] bg-[rgba(8,8,8,.94)] p-4">
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/dashboard" className="font-display text-2xl text-[var(--accent)]">KALI</Link>
          <span className="font-mono text-sm text-[var(--text-secondary)]">// SUBJECT: OPERATIVE</span>
          <XPBar totalXp={1840} />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs text-[var(--text-secondary)]">// KALI :: THE WARDEN // ONLINE</span>
          <DailyLogModal />
        </div>
      </header>

      <nav className="mb-4 flex flex-wrap gap-2 font-mono text-xs text-[var(--text-secondary)]">
        {["quests", "goals", "stats", "school", "routines", "profile"].map((path) => <Link key={path} className="kali-button px-3 py-2" href={`/${path}`}>[ {path.toUpperCase()} ]</Link>)}
      </nav>

      <section className="grid gap-4 xl:grid-cols-[1fr_1.4fr_1fr]">
        <PanelBox title="MORNING ROUTINE"><RoutineChecklist title="SYSTEM BOOT" items={morningRoutine} /></PanelBox>
        <PanelBox title="ACTIVE QUESTS" action={<span className="font-mono text-xs text-[var(--accent)]">ALL | DAILY | WEEKLY | CHAINS</span>}>
          <div className="space-y-3">{quests.map((quest: any) => <QuestCard key={quest.id || quest.title} quest={quest} />)}</div>
        </PanelBox>
        <PanelBox title="KALI MESSAGES">
          <div className="space-y-4">
            <KaliMessage type="level_up" message="Level threshold approaching. Continue pressure." />
            <KaliMessage message="Three active objectives remain. Prioritize academics before physique." />
            <KaliMessage type="penalty" message="Idle drift detected yesterday. Pattern will not be ignored." />
          </div>
          <button className="kali-button mt-5 text-xs">[ MARK ALL READ ]</button>
        </PanelBox>
      </section>

      <section className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
        <PanelBox title="CHARACTER MODEL // SUBJECT RENDER">
          <CharacterModelPanel />
        </PanelBox>
        <PanelBox title="RISK OUTPUT">
          <div className="signal-strip" />
          <p className="mt-4 font-mono text-sm leading-7 text-[var(--forensic)]">
            &gt; ADAPTIVE PRESSURE: MEDIUM<br />
            &gt; RECOVERY OVERRIDE: OFF<br />
            &gt; NEXT THRESHOLD: 7D STREAK<br />
            &gt; FAILURE OPTION: REMOVED
          </p>
        </PanelBox>
      </section>

      <section className="mt-4 grid gap-4 lg:grid-cols-2">
        <PanelBox title="STAT RADAR"><StatRadar stats={stats} /></PanelBox>
        <PanelBox title="GOAL PROGRESS" action={<Link className="font-mono text-xs text-[var(--accent)]" href="/goals">[ VIEW ALL ]</Link>}>
          <div className="space-y-3">{goals.map((goal: any) => <GoalCard key={goal.id || goal.title} goal={goal} />)}</div>
        </PanelBox>
      </section>

      <PanelBox title="STREAK TRACKER" className="mt-4"><StreakBar /></PanelBox>
    </main>
  );
}
