"use client";

import { useState } from "react";
import PanelBox from "@/components/PanelBox";
import QuestCard from "@/components/QuestCard";
import { demoQuests } from "@/lib/quests";

export default function QuestsPage() {
  const [filter, setFilter] = useState("all");
  return (
    <main className="kali-shell min-h-screen p-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-6 font-display text-3xl text-[var(--accent)]">QUEST ARCHIVE</h1>
        <PanelBox title="ACTIVE QUESTS">
          <div className="mb-4 flex flex-wrap gap-2">{["all", "daily", "weekly", "school", "routine", "custom", "chain"].map((item) => <button key={item} className={`kali-button text-xs ${filter === item ? "border-[var(--accent)]" : ""}`} onClick={() => setFilter(item)}>[ {item.toUpperCase()} ]</button>)}</div>
          <div className="grid gap-3">{demoQuests.map((quest) => <QuestCard key={quest.id} quest={quest} />)}</div>
        </PanelBox>
        <section className="mt-4 grid gap-4 lg:grid-cols-2">
          <PanelBox title="ADD CUSTOM QUEST">
            <form className="grid gap-3">
              <input className="kali-input" placeholder="> TITLE" />
              <textarea className="kali-input min-h-24" placeholder="> DESCRIPTION" />
              <div className="grid gap-3 sm:grid-cols-3">
                <select className="kali-input"><option>academics</option><option>physique</option><option>discipline</option><option>order</option></select>
                <select className="kali-input"><option>daily</option><option>weekly</option><option>one-time</option></select>
                <select className="kali-input"><option>easy</option><option>medium</option><option>hard</option><option>epic</option></select>
              </div>
              <button className="kali-button justify-self-start">[ CREATE QUEST ]</button>
            </form>
          </PanelBox>
          <PanelBox title="AI QUEST GENERATION">
            <p className="mb-4 text-sm text-[var(--text-secondary)]">KALI can generate 3-5 quests from current stats, goals, recent completion rates, and daily log data.</p>
            <button className="kali-button">[ ASK KALI FOR QUESTS ]</button>
          </PanelBox>
        </section>
      </div>
    </main>
  );
}
