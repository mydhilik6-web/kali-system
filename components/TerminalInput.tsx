import type { InputHTMLAttributes } from "react";

export default function TerminalInput({ label, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block">
      <span className="mb-2 block font-mono text-xs uppercase text-[var(--text-secondary)]">{label}</span>
      <input {...props} className="kali-input" />
    </label>
  );
}
