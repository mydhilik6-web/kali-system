import { withUser, ok } from "@/lib/api";

export async function POST() {
  return withUser(async ({ supabase, user }) => {
    const { data: profile } = await supabase.from("profiles").select("last_activity_at,total_xp").eq("id", user!.id).single();
    const last = profile?.last_activity_at ? new Date(profile.last_activity_at).getTime() : Date.now();
    const hours = Math.floor((Date.now() - last) / 3600000);
    if (hours >= 72) {
      await supabase.from("quests").insert({ user_id: user!.id, title: "Penalty protocol: return to motion", description: "Complete one hard corrective action within 24 hours.", category: "discipline", quest_type: "penalty", difficulty: "hard", xp_reward: 150, penalty_if_missed: 25, due_date: new Date(Date.now() + 86400000).toISOString(), source: "system" });
      await supabase.from("system_messages").insert({ user_id: user!.id, message: "72 hours of inactivity logged. Penalty protocol initiated.", message_type: "penalty" });
      return ok({ hours, action: "penalty_issued" });
    }
    if (hours >= 48) {
      await supabase.from("system_messages").insert({ user_id: user!.id, message: "Inactivity threshold crossed. KALI has not forgotten.", message_type: "idle_warning" });
      return ok({ hours, action: "warning_issued" });
    }
    return ok({ hours, action: "none" });
  });
}
