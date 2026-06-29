import { readJson, withUser, ok, badRequest, todayIsoDate } from "@/lib/api";

export async function POST(request: Request) {
  const body = await readJson(request);
  if (!body.routine_id) return badRequest("Missing routine_id");
  return withUser(async ({ supabase, user }) => {
    const xp = Math.floor(Number(body.xp_earned || 50) * 1.1);
    await supabase.from("routine_completions").upsert({
      user_id: user!.id,
      routine_id: body.routine_id,
      completion_date: todayIsoDate(),
      items_completed: body.items_completed || [],
      total_items: body.total_items || 0,
      completed_items: body.total_items || 0,
      xp_earned: xp
    });
    await supabase.from("xp_log").insert({ user_id: user!.id, amount: xp, reason: "Full routine complete" });
    await supabase.from("system_messages").insert({ user_id: user!.id, message: `Routine complete. ${xp} XP awarded with completion bonus.`, message_type: "routine_complete" });
    return ok({ xp });
  });
}
