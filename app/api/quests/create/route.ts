import { readJson, withUser, ok, badRequest } from "@/lib/api";
import { buildQuestPayload } from "@/lib/quests";

export async function POST(request: Request) {
  const body = await readJson(request);
  if (!body.title || !body.category || !body.difficulty) return badRequest("Missing quest fields");
  return withUser(async ({ supabase, user }) => {
    const { data: profile } = await supabase.from("profiles").select("level, progression_mode").eq("id", user!.id).single();
    const payload = buildQuestPayload({ ...body, user_id: user!.id, level: profile?.level, progression_mode: profile?.progression_mode });
    const { data, error } = await supabase.from("quests").insert(payload).select().single();
    if (error) return badRequest(error.message);
    return ok({ quest: data }, 201);
  });
}
