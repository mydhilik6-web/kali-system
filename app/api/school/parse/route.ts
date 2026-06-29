import { withUser, ok, badRequest } from "@/lib/api";
import { runLocalGenerator } from "@/lib/local-generator";

export async function POST(request: Request) {
  return withUser(async ({ supabase, user }) => {
    const formData = await request.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) return badRequest("Missing PDF file");
    const buffer = Buffer.from(await file.arrayBuffer());
    const pdfParse = (await import("pdf-parse")).default;
    const parsed = await pdfParse(buffer);
    const result = await runLocalGenerator(`Extract school quests as JSON array. Document text: ${parsed.text.slice(0, 15000)}`, [
      { title: "Review uploaded syllabus", description: "Confirm all academic deadlines.", category: "academics", quest_type: "school", difficulty: "easy", xp_reward: 25, stat_reward: { academics: 1, discipline: 1 }, source: "school_upload" }
    ]) as any[];
    const quests = (Array.isArray(result) ? result : []).map((quest) => ({ ...quest, user_id: user!.id, source: "school_upload" }));
    if (quests.length) await supabase.from("quests").insert(quests);
    await supabase.from("school_uploads").insert({ user_id: user!.id, filename: file.name, parsed_content: parsed.text, quests_generated: quests.length });
    await supabase.from("system_messages").insert({ user_id: user!.id, message: `${quests.length} academic objectives logged. Prioritize accordingly. Failure is not an option.`, message_type: "encouragement" });
    return ok({ quests, textLength: parsed.text.length });
  });
}
