"use client";

import { useState } from "react";

export default function RoutineChecklist({ title, items }: { title: string; items: any[] }) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const allDone = items.length > 0 && items.every((item) => checked[item.title]);
  return (
    <div>
      <h3 className="mb-3 font-mono text-sm text-[var(--text-secondary)]">{title}</h3>
      <div className="space-y-2">
        {items.map((item) => (
          <label key={item.title} className="flex cursor-pointer items-center justify-between gap-3 border border-[var(--border)] bg-black p-3">
            <span className="flex items-center gap-3 text-sm">
              <input type="checkbox" className="accent-[var(--accent)]" checked={!!checked[item.title]} onChange={(event) => setChecked((prev) => ({ ...prev, [item.title]: event.target.checked }))} />
              {item.title}
            </span>
            <span className="font-mono text-xs text-[var(--accent)]">{item.xp_reward || 10} XP</span>
          </label>
        ))}
      </div>
      {allDone && <p className="mt-3 font-mono text-xs text-[var(--accent)]">&gt; ROUTINE COMPLETE. BONUS PROTOCOL READY.</p>}
    </div>
  );
}
