"use client";

import { useMemo, useState } from "react";
import KaliMessage from "@/components/KaliMessage";
import PanelBox from "@/components/PanelBox";
import {
  answeredSections,
  buildDiagnosticSummary,
  diagnosticCompletion,
  diagnosticQuestions,
  generateSystemFromDiagnostic,
  nextDiagnosticQuestion,
  requiredDiagnosticSections
} from "@/lib/diagnostic";

export default function DiagnosticPage() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [activeId, setActiveId] = useState(diagnosticQuestions[0].id);
  const [draft, setDraft] = useState("");
  const active = diagnosticQuestions.find((question) => question.id === activeId) || diagnosticQuestions[0];
  const completedSections = useMemo(() => answeredSections(answers), [answers]);
  const completion = useMemo(() => diagnosticCompletion(answers), [answers]);
  const canFinalize = completedSections.size === requiredDiagnosticSections.length;

  function saveAnswer() {
    if (!draft.trim()) return;
    const nextAnswers = { ...answers, [active.id]: draft.trim() };
    setAnswers(nextAnswers);
    const nextQuestion = nextDiagnosticQuestion(nextAnswers);
    if (nextQuestion) {
      setActiveId(nextQuestion.id);
      setDraft(nextAnswers[nextQuestion.id] || "");
    } else {
      setDraft("");
    }
  }

  function jumpTo(id: string) {
    setActiveId(id);
    setDraft(answers[id] || "");
  }

  async function finalize() {
    const config = generateSystemFromDiagnostic(answers);
    window.localStorage.setItem("kali-diagnostic-answers", JSON.stringify(answers));
    window.localStorage.setItem("kali-diagnostic-summary", buildDiagnosticSummary(answers));
    window.localStorage.setItem("kali-generated-config", JSON.stringify(config));
    try {
      const response = await fetch("/api/onboarding/finalize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers })
      });
      if (response.ok) {
        const data = await response.json();
        if (data.config) window.localStorage.setItem("kali-generated-config", JSON.stringify(data.config));
      }
    } catch {
      // Local generated config remains available when unauthenticated.
    }
    window.location.href = "/onboarding/reveal";
  }

  return (
    <main className="kali-shell min-h-screen p-6">
      <div className="mx-auto grid max-w-7xl gap-4 pt-6 xl:grid-cols-[320px_1fr_320px]">
        <PanelBox title="DIAGNOSTIC COVERAGE">
          <div className="mb-4">
            <div className="mb-2 flex justify-between font-mono text-xs text-[var(--forensic-dim)]">
              <span>COMPLETION</span>
              <span>{completion}%</span>
            </div>
            <div className="h-2 border border-[rgba(214,255,205,.3)] bg-black">
              <div className="h-full bg-[var(--flora-bright)]" style={{ width: `${completion}%` }} />
            </div>
          </div>
          <div className="space-y-2">
            {diagnosticQuestions.map((question, index) => {
              const answered = (answers[question.id] || "").trim().length >= 12;
              return (
                <button
                  key={question.id}
                  className={`w-full border p-3 text-left font-mono text-[10px] uppercase ${activeId === question.id ? "border-[var(--flora-bright)] bg-[var(--flora-dim)] text-[var(--flora-bright)]" : answered ? "border-[rgba(214,255,205,.34)] text-[var(--forensic)]" : "border-[var(--border)] text-[var(--forensic-dim)]"}`}
                  onClick={() => jumpTo(question.id)}
                >
                  {String(index + 1).padStart(2, "0")} // {question.label}
                </button>
              );
            })}
          </div>
        </PanelBox>

        <PanelBox title="KALI // DEEP DIAGNOSTIC">
          <div className="mb-5 border border-[rgba(214,255,205,.25)] bg-black p-4">
            <KaliMessage
              message={`QUERY ${String(diagnosticQuestions.findIndex((question) => question.id === active.id) + 1).padStart(2, "0")}: ${active.prompt}`}
            />
            <p className="mt-4 font-mono text-xs uppercase leading-relaxed text-[var(--forensic-dim)]">&gt; FIELD NOTE: {active.helper}</p>
          </div>

          <textarea
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            className="kali-input min-h-[240px] resize-y leading-relaxed"
            placeholder="> RESPOND WITH SPECIFICS. NUMBERS ARE USEFUL. HISTORY IS USEFUL. EXCUSES ARE ALSO DATA."
          />

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="font-mono text-xs uppercase text-[var(--forensic-dim)]">
              {draft.trim().length < 12 ? "MINIMUM SIGNAL NOT REACHED" : "SIGNAL ACCEPTABLE"}
            </div>
            <div className="flex gap-2">
              <button className="kali-button" onClick={saveAnswer}>[ SAVE / NEXT QUERY ]</button>
              <button className="kali-button disabled:cursor-not-allowed disabled:opacity-40" disabled={!canFinalize} onClick={finalize}>[ GENERATE SYSTEM ]</button>
            </div>
          </div>

          {!canFinalize && (
            <p className="mt-4 font-mono text-xs uppercase text-[var(--accent-amber)]">
              &gt; KALI: DIAGNOSTIC LOCKED. ALL LIFE DOMAINS MUST BE ANSWERED BEFORE SYSTEM GENERATION.
            </p>
          )}
        </PanelBox>

        <PanelBox title="LIVE EXTRACTION">
          <div className="space-y-4">
            {Array.from(completedSections).map((section) => (
              <div key={section} className="border border-[rgba(214,255,205,.2)] bg-black p-3">
                <p className="font-mono text-[10px] uppercase text-[var(--flora-bright)]">{section.replaceAll("_", " ")}</p>
                <p className="mt-2 microtext">signal captured // ready for stat and quest calibration</p>
              </div>
            ))}
            {completedSections.size === 0 && <p className="microtext">No stable signal captured yet. Begin with physical baseline.</p>}
          </div>
        </PanelBox>
      </div>
    </main>
  );
}
