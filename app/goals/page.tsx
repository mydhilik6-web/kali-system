"use client";

import { useEffect, useMemo, useState } from "react";
import GoalCard from "@/components/GoalCard";
import PanelBox from "@/components/PanelBox";
import { demoGoals } from "@/lib/goals";

export default function GoalsPage() {
  const [generatedConfig, setGeneratedConfig] = useState<any>(null);

  useEffect(() => {
    const savedConfig = window.localStorage.getItem("kali-generated-config");
    if (savedConfig) setGeneratedConfig(JSON.parse(savedConfig));
  }, []);

  const goals = useMemo(() => {
    if (!generatedConfig?.initial_goals?.length) return demoGoals;
    return generatedConfig.initial_goals.map((goal: any, index: number) => ({
      ...goal,
      id: `generated-goal-${index}`,
      progress_percent: goal.is_level_100_goal ? 5 : 0,
      milestones: [
        { title: "Baseline capture", status: "active" },
        { title: "Routine proof", status: "locked" },
        { title: "Progressive overload", status: "locked" },
        { title: "Mastery proof", status: "locked" }
      ]
    }));
  }, [generatedConfig]);

  const levelGoals = goals.filter((goal: any) => goal.is_level_100_goal);

  return (
    <main className="kali-shell min-h-screen p-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-display text-3xl text-[var(--flora-bright)]">GOAL CHAINS</h1>
          <button className="kali-button">[ SET NEW GOAL ]</button>
        </div>
        <PanelBox title="ACTIVE GOALS">
          <div className="grid gap-4 lg:grid-cols-2">{goals.map((goal: any) => <GoalCard key={goal.id || goal.title} goal={goal} />)}</div>
        </PanelBox>
        <PanelBox title="LEVEL 100 GOALS" className="mt-4">
          <div className="grid gap-4 lg:grid-cols-2">
            {(levelGoals.length ? levelGoals : [goals[0]]).filter(Boolean).map((goal: any) => <GoalCard key={`level-${goal.id || goal.title}`} goal={goal} />)}
          </div>
        </PanelBox>
      </div>
    </main>
  );
}
