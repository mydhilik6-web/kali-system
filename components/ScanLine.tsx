export default function ScanLine() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-40 h-px w-full bg-[var(--accent)] opacity-[0.08]"
      style={{ animation: "scan 6s linear infinite" }}
    />
  );
}
