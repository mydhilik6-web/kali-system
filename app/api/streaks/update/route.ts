import { readJson, withUser, ok } from "@/lib/api";
import { nextStreakMilestone } from "@/lib/streaks";

export async function POST(request: Request) {
  const body = await readJson(request);
  return withUser(async ({ supabase, user }) => {
    const category = body.category || "overall";
    const { data: streak } = await supabase.from("streaks").select("*").eq("user_id", user!.id).eq("category", category).single();
    const current_streak = Number(streak?.current_streak || 0) + 1;
    await supabase.from("streaks").upsert({ user_id: user!.id, category, current_streak, longest_streak: Math.max(current_streak, Number(streak?.longest_streak || 0)), last_completed_date: new Date().toISOString().slice(0, 10), streak_started_at: streak?.streak_started_at || new Date().toISOString() });
    return ok({ category, current_streak, next_milestone: nextStreakMilestone(current_streak) });
  });
}
