import { readJson, todayIsoDate, withUser, ok } from "@/lib/api";
import { runLocalGenerator } from "@/lib/local-generator";

export async function POST(request: Request) {
  const body = await readJson(request);
  return withUser(async ({ supabase, user }) => {
    const recovery = body.physical_state === "sick" || Number(body.sleep_hours || 0) < 4;
    const light = !recovery && Number(body.energy_level || 3) <= 2 && Number(body.stress_level || 3) >= 4;
    const beast = !recovery && Number(body.energy_level) === 5 && Number(body.stress_level) <= 2 && Number(body.sleep_quality) >= 4;
    const fallback = {
      kali_message: recovery ? "Recovery mode authorized. Rest is strategic, not weakness." : "Daily state accepted. Execute according to capacity.",
      day_mode: recovery ? "recovery" : light ? "light" : beast ? "beast" : "normal",
      adjustments: [],
      override_reason: recovery ? "Physical state or sleep threshold triggered recovery protocol." : null
    };
    const result = await runLocalGenerator(`Return KALI daily assessment JSON for log: ${JSON.stringify(body)}`, fallback) as any;
    await supabase.from("daily_logs").upsert({
      user_id: user!.id,
      log_date: todayIsoDate(),
      ...body,
      kali_assessment: result.kali_message
    });
    await supabase.from("system_messages").insert({ user_id: user!.id, message: result.kali_message, message_type: "check_in_response" });
    if (result.day_mode === "recovery") {
      await supabase.from("quests").update({ status: "locked" }).eq("user_id", user!.id).eq("category", "physique").eq("status", "active");
      await supabase.from("quests").insert({ user_id: user!.id, title: "Recovery protocol", description: "Hydrate, eat, and rest deliberately.", category: "vitality", quest_type: "daily", difficulty: "easy", xp_reward: 25, stat_reward: { vitality: 1 }, source: "system" });
    }
    return ok(result);
  });
}
