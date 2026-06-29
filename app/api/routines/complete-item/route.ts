import { readJson, withUser, ok, badRequest, todayIsoDate } from "@/lib/api";

export async function POST(request: Request) {
  const body = await readJson(request);
  if (!body.routine_id || !body.item_id) return badRequest("Missing routine_id or item_id");
  return withUser(async ({ supabase, user }) => {
    await supabase.from("routine_completions").upsert({
      user_id: user!.id,
      routine_id: body.routine_id,
      completion_date: todayIsoDate(),
      items_completed: body.items_completed || [body.item_id],
      total_items: body.total_items || 1,
      completed_items: body.completed_items || 1,
      xp_earned: body.xp_earned || 10
    });
    await supabase.from("profiles").update({ last_activity_at: new Date().toISOString() }).eq("id", user!.id);
    return ok({ completed: true });
  });
}
