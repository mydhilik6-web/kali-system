import { readJson, withUser, ok, badRequest } from "@/lib/api";

export async function POST(request: Request) {
  const body = await readJson(request);
  if (!body.title) return badRequest("Missing goal title");

  return withUser(async ({ supabase, user }) => {
    const { data: goal, error } = await supabase
      .from("goals")
      .insert({
        user_id: user!.id,
        title: body.title,
        description: body.description || "",
        category: body.category || "discipline",
        target_date: body.target_date || null,
        is_level_100_goal: !!body.is_level_100_goal,
        chain_type: body.chain_type || "mixed"
      })
      .select()
      .single();

    if (error) return badRequest(error.message);

    const milestones = (body.milestones || []).map((milestone: any, index: number) => ({
      goal_id: goal.id,
      user_id: user!.id,
      title: milestone.title,
      description: milestone.description,
      milestone_order: milestone.milestone_order || index + 1,
      status: index === 0 ? "active" : "locked",
      unlocked_at: index === 0 ? new Date().toISOString() : null
    }));

    if (milestones.length) await supabase.from("goal_milestones").insert(milestones);
    return ok({ goal }, 201);
  });
}
