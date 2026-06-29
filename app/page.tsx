import Link from "next/link";
import TypewriterText from "@/components/TypewriterText";

export default function WelcomePage() {
  return (
    <main className="kali-shell flex min-h-screen items-center justify-center p-6">
      <div className="max-w-3xl text-center">
        <div className="mb-12 space-y-3 text-left font-mono text-sm text-[var(--text-secondary)]">
          <p><TypewriterText text="> KALI INITIALIZING..." speed={18} /></p>
          <p className="text-[var(--text-secondary)]">&gt; SCANNING ENVIRONMENT...</p>
          <p className="text-[var(--accent-red)]">&gt; SUBJECT NOT FOUND</p>
          <p>&gt; INITIATING FIRST CONTACT PROTOCOL</p>
        </div>
        <div className="mx-auto mb-8 h-28 max-w-xl border border-[rgba(242,242,232,.28)]">
          <div className="signal-strip" />
          <div className="grid h-[82px] place-items-center bg-[radial-gradient(circle,rgba(242,242,232,.88)_0_1px,transparent_1px)] bg-[length:7px_7px] opacity-70" />
        </div>
        <h1 className="glitch font-display text-6xl font-black text-[var(--accent)] sm:text-8xl">KALI</h1>
        <p className="mt-4 font-mono text-xs text-[var(--text-dim)]">// LIFE MANAGEMENT SYSTEM // BUILD 1.0 // ONLINE</p>
        <Link href="/onboarding/register" className="kali-button mt-12 inline-block animate-[pulseGlow_2s_infinite]">[ BEGIN FIRST CONTACT ]</Link>
      </div>
    </main>
  );
}
