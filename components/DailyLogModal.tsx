"use client";

import { useState } from "react";
import SleepQualityInput from "@/components/SleepQualityInput";

export default function DailyLogModal() {
  const [open, setOpen] = useState(false);
  const [sleepQuality, setSleepQuality] = useState(3);
  const [energy, setEnergy] = useState(3);
  const [stress, setStress] = useState(3);
  return (
    <>
      <button className="kali-button animate-[pulseGlow_2s_infinite]" onClick={() => setOpen(true)}>[ MORNING CHECK-IN ]</button>
      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4">
          <form className="w-full max-w-2xl border border-[var(--accent)] bg-[var(--bg-panel)] p-5" onSubmit={(event) => { event.preventDefault(); setOpen(false); }}>
            <h2 className="mb-4 font-display text-xl text-[var(--accent)]">KALI // MORNING LOG</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="font-mono text-xs text-[var(--text-secondary)]">&gt; SLEEP START TIME:<input className="kali-input mt-2" type="time" /></label>
              <label className="font-mono text-xs text-[var(--text-secondary)]">&gt; WAKE TIME:<input className="kali-input mt-2" type="time" /></label>
              <SleepQualityInput label="> SLEEP QUALITY (1-5):" value={sleepQuality} onChange={setSleepQuality} />
              <SleepQualityInput label="> ENERGY LEVEL TODAY (1-5):" value={energy} onChange={setEnergy} />
              <SleepQualityInput label="> STRESS LEVEL (1-5):" value={stress} onChange={setStress} />
              <label className="font-mono text-xs text-[var(--text-secondary)]">&gt; PHYSICAL STATE:<select className="kali-input mt-2"><option>SICK</option><option>SORE</option><option>TIRED</option><option>NORMAL</option><option>GREAT</option></select></label>
            </div>
            <label className="mt-4 block font-mono text-xs text-[var(--text-secondary)]">&gt; ADDITIONAL NOTES:<input className="kali-input mt-2" /></label>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" className="kali-button" onClick={() => setOpen(false)}>[ CANCEL ]</button>
              <button className="kali-button">[ SUBMIT LOG ]</button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
