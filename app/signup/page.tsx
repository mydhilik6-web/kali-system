"use client";

import Link from "next/link";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import PanelBox from "@/components/PanelBox";
import TerminalInput from "@/components/TerminalInput";

export default function SignupPage() {
  const [error, setError] = useState("");
  async function signup(formData: FormData) {
    const supabase = createClient();
    const { error } = await supabase.auth.signUp({ email: String(formData.get("email")), password: String(formData.get("password")) });
    if (error) setError(error.message);
    else window.location.href = "/onboarding/register";
  }
  return (
    <main className="kali-shell grid min-h-screen place-items-center p-6">
      <PanelBox title="KALI // FIRST ACCESS" className="w-full max-w-md">
        <form action={signup} className="space-y-4">
          <TerminalInput label="> EMAIL:" name="email" type="email" required />
          <TerminalInput label="> PASSWORD:" name="password" type="password" required minLength={6} />
          {error && <p className="font-mono text-sm text-[var(--accent-red)]">{error}</p>}
          <button className="kali-button w-full">[ CREATE SUBJECT ]</button>
        </form>
        <Link className="mt-4 block font-mono text-xs text-[var(--text-secondary)]" href="/login">[ RETURN TO LOGIN ]</Link>
      </PanelBox>
    </main>
  );
}
