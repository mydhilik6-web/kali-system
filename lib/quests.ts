import { questXp, type Difficulty, type ProgressionMode } from "@/lib/xp";

export function normalizeStatReward(reward: Record<string, number> | null | undefined) {
  return reward || {};
}

export function buildQuestPayload(input: {
  user_id: string;
  title: string;
  description?: string;
  category: string;
  quest_type?: string;
  difficulty: Difficulty;
  level?: number;
  progression_mode?: ProgressionMode;
  due_date?: string | null;
  stat_reward?: Record<string, number>;
  source?: string;
}) {
  return {
    user_id: input.user_id,
    title: input.title,
    description: input.description || "",
    category: input.category,
    quest_type: input.quest_type || "custom",
    difficulty: input.difficulty,
    xp_reward: questXp(input.difficulty, input.level || 1, input.progression_mode || "scaling"),
    stat_reward: normalizeStatReward(input.stat_reward),
    due_date: input.due_date || null,
    source: input.source || "user"
  };
}

export const demoQuests = [
  {
    id: "q1",
    title: "Complete 45 minutes of deep study",
    description: "No phone. One academic target. Exit with notes.",
    category: "academics",
    quest_type: "daily",
    difficulty: "medium",
    xp_reward: 75,
    due_date: new Date(Date.now() + 1000 * 60 * 60 * 7).toISOString()
  },
  {
    id: "q2",
    title: "Train the vessel",
    description: "Thirty minutes of deliberate physical work.",
    category: "physique",
    quest_type: "daily",
    difficulty: "hard",
    xp_reward: 150,
    due_date: new Date(Date.now() + 1000 * 60 * 60 * 10).toISOString()
  },
  {
    id: "q3",
    title: "Restore order in one zone",
    description: "Clean, reset, or organize one neglected area.",
    category: "order",
    quest_type: "daily",
    difficulty: "easy",
    xp_reward: 25,
    due_date: new Date(Date.now() + 1000 * 60 * 60 * 12).toISOString()
  }
];
