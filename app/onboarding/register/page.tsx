"use client";

import PanelBox from "@/components/PanelBox";
import TerminalInput from "@/components/TerminalInput";
import { createClient } from "@/lib/supabase/client";

export default function RegisterPage() {
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = {
      character_name: String(formData.get("character_name") || ""),
      age: Number(formData.get("age") || 0),
      height_cm: Number(formData.get("height_cm") || 0),
      weight_kg: Number(formData.get("weight_kg") || 0),
      activity_level: String(formData.get("activity_level") || "moderate")
    };
    window.localStorage.setItem("kali-register-profile", JSON.stringify(payload));
    try {
      const supabase = createClient();
      const { data } = await supabase.auth.getUser();
      if (data.user) {
        await supabase.from("profiles").upsert({ id: data.user.id, ...payload });
      }
    } catch {
      // Local preview still proceeds when Supabase is not configured or no user is logged in.
    }
    window.location.href = "/onboarding/diagnostic";
  }
  return (
    <main className="kali-shell min-h-screen p-6">
      <div className="mx-auto max-w-3xl pt-16">
        <PanelBox title="KALI // CHARACTER REGISTRATION">
          <form onSubmit={submit} className="grid gap-4">
            <TerminalInput label="> ENTER DESIGNATION (CHARACTER NAME):" name="character_name" required />
            <div className="grid gap-4 sm:grid-cols-3">
              <TerminalInput label="> AGE:" name="age" type="number" required />
              <TerminalInput label="> HEIGHT (cm):" name="height_cm" type="number" required />
              <TerminalInput label="> WEIGHT (kg):" name="weight_kg" type="number" step="0.1" required />
            </div>
            <label className="block">
              <span className="mb-2 block font-mono text-xs text-[var(--text-secondary)]">&gt; ACTIVITY LEVEL:</span>
              <select className="kali-input" name="activity_level" required>
                <option value="sedentary">SEDENTARY - Little to no exercise</option>
                <option value="light">LIGHT - 1-2 days/week</option>
                <option value="moderate">MODERATE - 3-4 days/week</option>
                <option value="active">ACTIVE - 5-6 days/week</option>
                <option value="very_active">VERY ACTIVE - Training daily or physical job</option>
              </select>
            </label>
            <button className="kali-button justify-self-start">[ CONTINUE DIAGNOSTIC ]</button>
          </form>
        </PanelBox>
      </div>
    </main>
  );
}
