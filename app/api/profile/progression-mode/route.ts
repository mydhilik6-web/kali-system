import { readJson, withUser, ok, badRequest } from "@/lib/api";

export async function PATCH(request: Request) {
  const body = await readJson(request);
  if (!body.confirmed) return badRequest("Progression mode change requires confirmation");
  if (!["scaling", "steady", "accelerating"].includes(body.progression_mode)) return badRequest("Invalid progression mode");
  return withUser(async ({ supabase, user }) => {
    await supabase.from("profiles").update({ progression_mode: body.progression_mode }).eq("id", user!.id);
    await supabase.from("system_messages").insert({ user_id: user!.id, message: "Progression matrix recalibrated. Future quest difficulty will reflect the new mode.", message_type: "encouragement" });
    return ok({ progression_mode: body.progression_mode });
  });
}
