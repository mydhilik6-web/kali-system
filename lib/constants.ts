export const categories = ["vitality", "physique", "discipline", "academics", "order", "creativity", "focus"] as const;

export type Category = (typeof categories)[number];

export const categoryLabels: Record<Category, string> = {
  vitality: "VITALITY",
  physique: "PHYSIQUE",
  discipline: "DISCIPLINE",
  academics: "ACADEMICS",
  order: "ORDER",
  creativity: "CREATIVITY",
  focus: "FOCUS"
};

export const categoryColors: Record<Category, string> = {
  vitality: "#00aaff",
  physique: "#ff4444",
  discipline: "#aa44ff",
  academics: "#ffaa00",
  order: "#44ffaa",
  creativity: "#ff44aa",
  focus: "#44aaff"
};

export const statDescriptions: Record<Category, string> = {
  vitality: "Sleep, nutrition, hydration, macros, recovery. The body's foundation. Without this, everything else degrades.",
  physique: "Workouts, cardio, physical challenges. The vessel must be forged.",
  discipline: "Consistency, streaks, showing up when you don't want to. The rarest and most valuable stat.",
  academics: "Assignments, study sessions, reading, deadlines, intellectual growth. Knowledge is permanent.",
  order: "Cleaning, laundry, cooking, organization, life admin. Chaos is the enemy of progress.",
  creativity: "Hobbies, creative projects, learning new skills, making things. This is how you stay human.",
  focus: "Deep work, distraction resistance, time blocking, intentional effort. Attention is the resource."
};

export const demoStats = {
  vitality: 42,
  physique: 31,
  discipline: 56,
  academics: 68,
  order_stat: 37,
  creativity: 49,
  focus: 61
};
