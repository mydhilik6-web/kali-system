import { readJson, withUser, ok } from "@/lib/api";
import { runLocalGenerator } from "@/lib/local-generator";
import { fallbackGoalBreakdown } from "@/lib/goals";

export async function POST(request: Request) {
  const body = await readJson(request);
  return withUser(async () => {
    const fallback = fallbackGoalBreakdown({ title: body.title || "New Goal", category: body.category || "discipline" });
    const result = await runLocalGenerator(`Return ONLY JSON KALI goal breakdown with milestones and quests. Goal: ${JSON.stringify(body)}`, fallback);
    return ok(result);
  });
}
