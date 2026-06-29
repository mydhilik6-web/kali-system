import { readJson, withUser, ok } from "@/lib/api";

export async function POST(request: Request) {
  const body = await readJson(request);
  return withUser(async ({ supabase, user }) => {
    const stat = body.stat_name;
    const amount = Number(body.amount || 1);
    const { data: current } = await supabase.from("stats").select("*").eq("user_id", user!.id).single();
    const old_value = Number(current?.[stat] || 1);
    const new_value = Math.min(100, old_value + amount);
    await supabase.from("stats").update({ [stat]: new_value, updated_at: new Date().toISOString() }).eq("user_id", user!.id);
    await supabase.from("stat_history").insert({ user_id: user!.id, stat_name: stat, old_value, new_value, reason: body.reason || "Manual stat update" });
    return ok({ stat, old_value, new_value });
  });
}
