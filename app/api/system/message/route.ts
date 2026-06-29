import { readJson, withUser, ok } from "@/lib/api";
import { runLocalGenerator } from "@/lib/local-generator";

export async function POST(request: Request) {
  const body = await readJson(request);
  return withUser(async ({ supabase, user }) => {
    const result = await runLocalGenerator(`Generate one short KALI terminal message. Context: ${JSON.stringify(body)}`, "Request logged. KALI is watching the next move.");
    const message = typeof result === "string" ? result : (result as any).message;
    await supabase.from("system_messages").insert({ user_id: user!.id, message, message_type: body.message_type || "encouragement" });
    return ok({ message });
  });
}
