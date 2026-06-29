import { readJson, withUser, ok } from "@/lib/api";
import { runLocalGenerator } from "@/lib/local-generator";
import { categories } from "@/lib/constants";
import { generateSystemFromDiagnostic } from "@/lib/diagnostic";

const fallbackConfig = {
  personality_name: "THE WARDEN",
  personality_description: "KALI will communicate with strict clarity and measured pressure. It will permit recovery when recovery is strategic. It will not indulge drift.",
  personality_intro: "Diagnostic complete. The subject requires structure, not sympathy. KALI will now convert intention into executable pressure.",
  level_100_vision: "You become consistent, physically capable, academically sharp, and difficult to distract. Your environment supports your ambitions instead of draining them. Level 100 is built through repeated completion.",
  starting_stats: { vitality: 3, physique: 2, discipline: 3, academics: 4, order_stat: 2, creativity: 3, focus: 3 },
  suggested_progression_mode: "scaling",
  initial_goals: [{ title: "Build the operating system", description: "Stabilize daily routines and core quests.", category: "discipline", is_level_100_goal: true, chain_type: "mixed" }],
  initial_quests: [{ title: "Complete first daily check-in", description: "Feed KALI the morning state.", category: "discipline", quest_type: "daily", difficulty: "easy", xp_reward: 25, stat_reward: { discipline: 1 }, due_date: null }],
  morning_routine: [{ title: "Hydrate", category: "vitality", xp_reward: 10, stat_reward: { vitality: 1 }, order: 1 }],
  evening_routine: [{ title: "Review quests", category: "discipline", xp_reward: 10, stat_reward: { discipline: 1 }, order: 1 }]
};

export async function POST(request: Request) {
  const body = await readJson(request);
  return withUser(async ({ supabase, user }) => {
    const generatedFallback = body.answers ? generateSystemFromDiagnostic(body.answers) : fallbackConfig;
    const prompt = `Return ONLY valid JSON for KALI onboarding finalization.

Generate stats, goals, quests, routines, personality, progression mode, and Level 100 vision from the complete diagnostic.
The configuration MUST reflect body size/muscle history, current academic state, academic goals, training access, sleep, nutrition, discipline leaks, mental state, and motivation style.

Conversation: ${JSON.stringify(body.history || [])}
Structured answers: ${JSON.stringify(body.answers || {})}`;
    const config = (await runLocalGenerator(prompt, generatedFallback)) as any;

    await supabase.from("profiles").upsert({
      id: user!.id,
      system_personality: config.personality_name,
      system_personality_description: config.personality_description,
      level_100_vision: config.level_100_vision,
      progression_mode: config.suggested_progression_mode || "scaling",
      onboarding_complete: true
    });
    await supabase.from("stats").insert({ user_id: user!.id, ...config.starting_stats });
    await supabase.from("system_messages").insert({ user_id: user!.id, message: config.personality_intro, message_type: "greeting" });
    await supabase.from("routines").insert([
      { user_id: user!.id, routine_type: "morning", title: "Morning Routine", items: config.morning_routine || [] },
      { user_id: user!.id, routine_type: "evening", title: "Evening Routine", items: config.evening_routine || [] }
    ]);
    await supabase.from("streaks").insert([...categories, "overall"].map((category) => ({ user_id: user!.id, category })));

    return ok({ config });
  });
}
