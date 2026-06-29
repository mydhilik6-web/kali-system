"use client";

import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer } from "recharts";

export default function StatRadar({ stats }: { stats: Record<string, number> }) {
  const data = [
    { stat: "VITALITY", value: stats.vitality || 0 },
    { stat: "PHYSIQUE", value: stats.physique || 0 },
    { stat: "DISCIPLINE", value: stats.discipline || 0 },
    { stat: "ACADEMICS", value: stats.academics || 0 },
    { stat: "ORDER", value: stats.order_stat || stats.order || 0 },
    { stat: "CREATIVITY", value: stats.creativity || 0 },
    { stat: "FOCUS", value: stats.focus || 0 }
  ];

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer>
        <RadarChart data={data} outerRadius="75%">
          <PolarGrid stroke="#1a1a1a" />
          <PolarAngleAxis dataKey="stat" tick={{ fill: "#888", fontSize: 10, fontFamily: "var(--font-mono)" }} />
          <Radar dataKey="value" stroke="var(--accent)" fill="var(--accent)" fillOpacity={0.2} animationDuration={800} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
