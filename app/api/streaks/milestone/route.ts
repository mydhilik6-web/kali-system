import { readJson, withUser, ok, badRequest } from "@/lib/api";
import { streakReward } from "@/lib/streaks";

export async function POST(request: Request) {
  const body = await readJson(request);
  if (!body.category || !body.days) return badRequest("Missing category or days");
  return withUser(async ({ supabase, user }) => {
    const reward = streakReward(body.category, Number(body.days));
    await supabase.from("streak_milestones").insert({ user_id: user!.id, category: body.category, milestone_days: body.days, achieved_at: new Date().toISOString(), reward_type: reward?.multiplier && reward.multiplier > 1 ? "both" : "discipline_stat_boost", reward_applied: true });
    await supabase.from("system_messages").insert({ user_id: user!.id, message: `${body.days}-day streak confirmed in ${body.category}. Discipline has been reinforced.`, message_type: "streak_milestone" });
    return ok({ reward });
  });
}
