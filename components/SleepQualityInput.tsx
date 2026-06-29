"use client";

export default function SleepQualityInput({ label, value, onChange }: { label: string; value: number; onChange: (value: number) => void }) {
  return (
    <div>
      <div className="mb-2 font-mono text-xs uppercase text-[var(--text-secondary)]">{label}</div>
      <div className="grid grid-cols-5 gap-2">
        {[1, 2, 3, 4, 5].map((rating) => (
          <button key={rating} type="button" onClick={() => onChange(rating)} className={`border p-2 font-mono ${value === rating ? "border-[var(--accent)] bg-[var(--accent-dim)] text-[var(--accent)]" : "border-[var(--border)] bg-black text-[var(--text-secondary)]"}`}>
            {rating}
          </button>
        ))}
      </div>
    </div>
  );
}
