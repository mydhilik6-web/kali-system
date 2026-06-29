import TypewriterText from "@/components/TypewriterText";

export default function KaliMessage({ message, type = "normal", animated = false }: { message: string; type?: string; animated?: boolean }) {
  const tone = type === "penalty" ? "text-[var(--accent-red)]" : type === "level_up" ? "text-[var(--accent)]" : "text-[var(--text-mono)]";
  return (
    <div className={`font-mono text-sm leading-relaxed ${tone}`}>
      <span className="text-[var(--accent)]">&gt; KALI: </span>
      {animated ? <TypewriterText text={message} /> : message}
    </div>
  );
}
