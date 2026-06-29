"use client";

import Link from "next/link";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import PanelBox from "@/components/PanelBox";
import TerminalInput from "@/components/TerminalInput";

export default function LoginPage() {
  const [error, setError] = useState("");
  async function login(formData: FormData) {
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email: String(formData.get("email")), password: String(formData.get("password")) });
    if (error) setError(error.message);
    else window.location.href = "/dashboard";
  }
  return (
    <main className="kali-shell grid min-h-screen place-items-center p-6">
      <PanelBox title="KALI // AUTHENTICATION" className="w-full max-w-md">
        <form action={login} className="space-y-4">
          <TerminalInput label="> EMAIL:" name="email" type="email" required />
          <TerminalInput label="> PASSWORD:" name="password" type="password" required />
          {error && <p className="font-mono text-sm text-[var(--accent-red)]">{error}</p>}
          <button className="kali-button w-full">[ LOGIN ]</button>
        </form>
        <Link className="mt-4 block font-mono text-xs text-[var(--text-secondary)]" href="/signup">[ CREATE NEW SUBJECT FILE ]</Link>
      </PanelBox>
    </main>
  );
}
