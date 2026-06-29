export const streakMilestones = [7, 14, 30, 60, 100];

export function nextStreakMilestone(days: number) {
  return streakMilestones.find((milestone) => milestone > days) || 100;
}

export function streakReward(category: string, days: number) {
  if (days >= 100) return { category, stat: 5, discipline: 3, multiplier: 1.1 };
  if (days >= 60) return { category, stat: 3, discipline: 2, multiplier: 1 };
  if (days >= 30) return { category, stat: 2, discipline: 1, multiplier: 2 };
  if (days >= 14) return { category, stat: 1, discipline: 0, multiplier: 1.5 };
  if (days >= 7) return { category, stat: 1, discipline: 0, multiplier: 1 };
  return null;
}
