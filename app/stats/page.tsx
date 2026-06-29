"use client";

import { useEffect, useState } from "react";
import PanelBox from "@/components/PanelBox";
import StatRadar from "@/components/StatRadar";
import StreakBar from "@/components/StreakBar";
import { categories, categoryLabels, demoStats, statDescriptions } from "@/lib/constants";

export default function StatsPage() {
  const [stats, setStats] = useState<Record<string, number>>(demoStats);
  const [reasoning, setReasoning] = useState("Demo stats shown. Complete diagnostics to generate a calibrated matrix.");

  useEffect(() => {
    const savedConfig = window.localStorage.getItem("kali-generated-config");
    if (!savedConfig) return;
    const config = JSON.parse(savedConfig);
    if (config.starting_stats) setStats(config.starting_stats);
    if (config.stat_reasoning) setReasoning(config.stat_reasoning);
  }, []);

  return (
    <main className="kali-shell min-h-screen p-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-6 font-display text-3xl text-[var(--flora-bright)]">STAT MATRIX</h1>
        <PanelBox title="FULL RADAR">
          <StatRadar stats={stats} />
          <p className="mt-3 font-mono text-xs uppercase text-[var(--forensic-dim)]">&gt; KALI: {reasoning}</p>
        </PanelBox>
        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => {
            const value = category === "order" ? stats.order_stat : stats[category];
            return (
              <PanelBox key={category} title={categoryLabels[category]}>
                <div className="font-display text-4xl text-[var(--flora-bright)]">{value}</div>
                <div className="my-4 h-2 border border-[rgba(214,255,205,.3)] bg-black"><div className="h-full bg-[var(--flora-bright)]" style={{ width: `${Math.min(100, value)}%` }} /></div>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{statDescriptions[category]}</p>
                <div className="mt-4 h-12 border border-[var(--border)] bg-[linear-gradient(135deg,transparent_25%,rgba(157,255,145,.14)_25%,rgba(157,255,145,.14)_50%,transparent_50%,transparent_75%,rgba(157,255,145,.14)_75%)] bg-[length:16px_16px]" />
              </PanelBox>
            );
          })}
        </div>
        <PanelBox title="STREAKS" className="mt-4"><StreakBar /></PanelBox>
      </div>
    </main>
  );
}
