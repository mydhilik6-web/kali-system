import { readJson, withUser, ok } from "@/lib/api";
import { runLocalGenerator } from "@/lib/local-generator";

export async function POST(request: Request) {
  const body = await readJson(request);
  return withUser(async () => {
    const result = await runLocalGenerator(`Generate 3-5 KALI quests as JSON array. Context: ${JSON.stringify(body)}`, [
      { title: "Deep work block", description: "45 minutes of protected focus.", category: "focus", quest_type: "daily", difficulty: "medium", xp_reward: 75, stat_reward: { focus: 1 } }
    ]);
    return ok({ quests: result });
  });
}
