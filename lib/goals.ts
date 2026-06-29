export const demoGoals = [
  {
    id: "g1",
    title: "Become finals-proof",
    category: "academics",
    progress_percent: 62,
    chain_type: "sequential",
    target_date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 45).toISOString(),
    milestones: [
      { title: "Map deadlines", status: "completed" },
      { title: "Build study blocks", status: "active" },
      { title: "Mock exam loop", status: "locked" }
    ]
  },
  {
    id: "g2",
    title: "Forge baseline fitness",
    category: "physique",
    progress_percent: 38,
    chain_type: "progressive_overload",
    target_date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 70).toISOString(),
    milestones: [
      { title: "3 walks/week", status: "completed" },
      { title: "2 strength sessions", status: "active" },
      { title: "5K attempt", status: "locked" }
    ]
  }
];

export function fallbackGoalBreakdown(goal: { title: string; category: string }) {
  return {
    chain_type: "mixed",
    strategy_explanation: "KALI selected a mixed chain to build consistency first, then increase demand.",
    milestones: [
      {
        title: `Stabilize ${goal.title}`,
        description: "Create a repeatable baseline before intensity increases.",
        milestone_order: 1,
        estimated_duration_days: 7,
        quests: [
          {
            title: `Baseline action for ${goal.title}`,
            description: "Complete one deliberate action toward the goal.",
            category: goal.category,
            quest_type: "daily",
            difficulty: "easy",
            xp_reward: 25,
            stat_reward: { [goal.category]: 1 },
            repeats_per_week: 3,
            progressive_note: "Week 1: establish rhythm."
          }
        ]
      }
    ]
  };
}
