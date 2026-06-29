"use client";

import { useEffect, useState } from "react";

export default function TypewriterText({ text, speed = 24, className = "" }: { text: string; speed?: number; className?: string }) {
  const [visible, setVisible] = useState("");

  useEffect(() => {
    setVisible("");
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setVisible(text.slice(0, index));
      if (index >= text.length) window.clearInterval(timer);
    }, speed);
    return () => window.clearInterval(timer);
  }, [text, speed]);

  return <span className={className}>{visible}<span className="text-[var(--accent)]">_</span></span>;
}
