import { readJson, withUser, ok } from "@/lib/api";

export async function PATCH(request: Request) {
  const body = await readJson(request);
  return withUser(async ({ supabase, user }) => {
    const allowed = ["height_cm", "weight_kg", "activity_level"];
    const payload = Object.fromEntries(Object.entries(body).filter(([key]) => allowed.includes(key)));
    await supabase.from("profiles").update(payload).eq("id", user!.id);
    return ok({ updated: payload });
  });
}
