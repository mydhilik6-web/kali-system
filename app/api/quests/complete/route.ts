import { readJson, withUser, ok, badRequest } from "@/lib/api";
import { deriveLevel } from "@/lib/xp";

export async function POST(request: Request) {
  const body = await readJson(request);
  if (!body.quest_id) return badRequest("Missing quest_id");
  return withUser(async ({ supabase, user }) => {
    const { data: quest, error } = await supabase.from("quests").select("*").eq("id", body.quest_id).eq("user_id", user!.id).single();
    if (error || !quest) return badRequest("Quest not found");
    const { data: profile } = await supabase.from("profiles").select("total_xp").eq("id", user!.id).single();
    const total_xp = Math.max(0, Number(profile?.total_xp || 0) + Number(quest.xp_reward || 0));
    const level = deriveLevel(total_xp).level;
    await supabase.from("quests").update({ status: "completed", completed_at: new Date().toISOString() }).eq("id", quest.id);
    await supabase.from("profiles").update({ total_xp, level, last_activity_at: new Date().toISOString() }).eq("id", user!.id);
    await supabase.from("xp_log").insert({ user_id: user!.id, amount: quest.xp_reward, reason: `Completed ${quest.title}`, quest_id: quest.id });
    await supabase.from("system_messages").insert({ user_id: user!.id, message: `Objective complete: ${quest.title}. ${quest.xp_reward} XP absorbed.`, message_type: "quest_complete" });
    return ok({ quest, total_xp, level });
  });
}
