"use client";

import { useEffect, useMemo, useState } from "react";

export default function CountdownTimer({ dueDate }: { dueDate?: string | null }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  const label = useMemo(() => {
    if (!dueDate) return "NO LIMIT";
    const diff = new Date(dueDate).getTime() - now;
    if (diff <= 0) return "EXPIRED";
    const hours = Math.floor(diff / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    return `${hours}H ${minutes}M`;
  }, [dueDate, now]);

  return <span className="font-mono text-xs text-[var(--text-secondary)]">{label}</span>;
}
