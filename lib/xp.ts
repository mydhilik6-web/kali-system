export type ProgressionMode = "scaling" | "steady" | "accelerating";
export type Difficulty = "easy" | "medium" | "hard" | "epic";

const baseXp: Record<Difficulty, number> = {
  easy: 25,
  medium: 75,
  hard: 150,
  epic: 300
};

const scalingStep: Record<Difficulty, number> = {
  easy: 5,
  medium: 15,
  hard: 25,
  epic: 50
};

export function xpForLevel(level: number) {
  return Math.floor(100 * Math.pow(1.5, Math.max(level, 1) - 1));
}

export function deriveLevel(totalXp: number) {
  let level = 1;
  let remaining = Math.max(totalXp, 0);
  while (level < 100 && remaining >= xpForLevel(level)) {
    remaining -= xpForLevel(level);
    level += 1;
  }
  return { level, xpIntoLevel: remaining, xpToNext: level >= 100 ? 0 : xpForLevel(level) };
}

export function questXp(difficulty: Difficulty, level: number, mode: ProgressionMode = "scaling") {
  if (mode === "steady") return baseXp[difficulty];
  const bands = Math.floor(Math.max(level - 1, 0) / 10);
  const rate = mode === "accelerating" && level >= 20 ? 2 : mode === "accelerating" ? 0 : 1;
  return baseXp[difficulty] + scalingStep[difficulty] * bands * rate;
}
