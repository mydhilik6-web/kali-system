import { readJson, withUser, ok } from "@/lib/api";
import { runLocalGenerator } from "@/lib/local-generator";

export async function POST(request: Request) {
  const body = await readJson(request);
  return withUser(async ({ supabase, user }) => {
    const result = await runLocalGenerator(`KALI weekly review. Return JSON with message, questions, adjustments. Data: ${JSON.stringify(body)}`, {
      message: "Weekly data received. KALI will reduce friction where failure repeated and increase pressure where consistency held.",
      questions: ["Where did the week fracture first?", "Which category felt strongest?", "What must change next week?"],
      adjustments: []
    });
    await supabase.from("system_messages").insert({ user_id: user!.id, message: (result as any).message || String(result), message_type: "encouragement" });
    return ok(result);
  });
}
