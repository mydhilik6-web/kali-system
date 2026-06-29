import { readJson, withUser, ok, badRequest } from "@/lib/api";

export async function POST(request: Request) {
  const body = await readJson(request);
  if (!body.goal_id) return badRequest("Missing goal_id");

  return withUser(async ({ supabase, user }) => {
    await supabase
      .from("goals")
      .update({ status: "achieved", progress_percent: 100 })
      .eq("id", body.goal_id)
      .eq("user_id", user!.id);
    await supabase.from("system_messages").insert({
      user_id: user!.id,
      message: "Goal achieved. Chain complete. KALI has archived the victory and raised future expectations.",
      message_type: "goal_achieved"
    });
    return ok({ achieved: true });
  });
}
