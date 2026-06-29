import { readJson, withUser, ok, badRequest } from "@/lib/api";

export async function POST(request: Request) {
  const body = await readJson(request);
  if (!body.quest_id) return badRequest("Missing quest_id");
  return withUser(async ({ supabase, user }) => {
    const { data: quest } = await supabase.from("quests").select("*").eq("id", body.quest_id).eq("user_id", user!.id).single();
    const penalty = quest?.quest_type === "school" ? 75 : quest?.quest_type === "weekly" ? 40 : quest?.quest_type === "penalty" ? 25 : 15;
    const { data: profile } = await supabase.from("profiles").select("total_xp").eq("id", user!.id).single();
    const total_xp = Math.max(0, Number(profile?.total_xp || 0) - penalty);
    await supabase.from("quests").update({ status: "failed" }).eq("id", body.quest_id);
    await supabase.from("profiles").update({ total_xp }).eq("id", user!.id);
    await supabase.from("xp_log").insert({ user_id: user!.id, amount: -penalty, reason: `Failed ${quest?.title || "quest"}`, quest_id: body.quest_id });
    await supabase.from("system_messages").insert({ user_id: user!.id, message: `${penalty} XP removed. Failure recorded. Correct the pattern.`, message_type: "penalty" });
    return ok({ penalty, total_xp });
  });
}
