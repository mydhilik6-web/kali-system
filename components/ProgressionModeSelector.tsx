"use client";

import { useState } from "react";

export default function ProgressionModeSelector({ current = "scaling" }: { current?: string }) {
  const [pending, setPending] = useState<string | null>(null);
  const [mode, setMode] = useState(current);
  return (
    <div>
      <div className="grid gap-2 sm:grid-cols-3">
        {["scaling", "steady", "accelerating"].map((option) => (
          <button key={option} className={`kali-button ${mode === option ? "border-[var(--accent)]" : ""}`} onClick={() => setPending(option)}>
            [ {option.toUpperCase()} ]
          </button>
        ))}
      </div>
      {pending && (
        <div className="mt-4 border border-[var(--accent)] bg-black p-4">
          <p className="font-mono text-sm text-[var(--accent)]">&gt; KALI: RECALIBRATING PROGRESSION MATRIX. CONFIRM THIS CHANGE. IT WILL AFFECT ALL FUTURE QUEST DIFFICULTY.</p>
          <div className="mt-4 flex gap-2">
            <button className="kali-button" onClick={() => { setMode(pending); setPending(null); }}>[ CONFIRM ]</button>
            <button className="kali-button" onClick={() => setPending(null)}>[ CANCEL ]</button>
          </div>
        </div>
      )}
    </div>
  );
}
