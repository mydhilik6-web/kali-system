import { readJson, withUser, ok } from "@/lib/api";
import { runLocalGenerator } from "@/lib/local-generator";

export async function POST(request: Request) {
  const body = await readJson(request);
  return withUser(async ({ supabase, user }) => {
    const result = await runLocalGenerator(`Regenerate KALI morning and evening routines as JSON. Context: ${JSON.stringify(body)}`, {
      morning: [{ title: "Hydrate", category: "vitality", xp_reward: 10, stat_reward: { vitality: 1 }, order: 1 }],
      evening: [{ title: "Review quests", category: "discipline", xp_reward: 10, stat_reward: { discipline: 1 }, order: 1 }]
    }) as any;
    await supabase.from("routines").insert([
      { user_id: user!.id, routine_type: "morning", title: "Regenerated Morning Routine", items: result.morning || [] },
      { user_id: user!.id, routine_type: "evening", title: "Regenerated Evening Routine", items: result.evening || [] }
    ]);
    return ok(result);
  });
}
