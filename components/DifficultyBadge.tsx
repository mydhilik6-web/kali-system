const colorMap: Record<string, string> = {
  easy: "#00ff88",
  medium: "#ffaa00",
  hard: "#ff4444",
  epic: "#aa44ff"
};

export default function DifficultyBadge({ difficulty }: { difficulty: string }) {
  const color = colorMap[difficulty] || "#888";
  return (
    <span className="inline-flex border px-2 py-1 font-mono text-[10px] uppercase" style={{ color, borderColor: `${color}66`, backgroundColor: `${color}16` }}>
      {difficulty}
    </span>
  );
}
