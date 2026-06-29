import PanelBox from "@/components/PanelBox";

export default function SchoolPage() {
  return (
    <main className="kali-shell min-h-screen p-6">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-6 font-display text-3xl text-[var(--accent)]">ACADEMIC OBJECTIVE PARSER</h1>
        <PanelBox title="FILE TRANSFER">
          <div className="grid min-h-72 place-items-center border border-dashed border-[var(--border-accent)] bg-black p-8 text-center">
            <div>
              <p className="font-mono text-[var(--accent)]">&gt; KALI: AWAITING FILE TRANSFER...</p>
              <p className="mt-3 text-sm text-[var(--text-secondary)]">PDF files only. Assignments, exams, quizzes, projects, and schedules become academic quests.</p>
              <input className="kali-input mt-6" type="file" accept="application/pdf" />
              <button className="kali-button mt-4">[ PARSE DOCUMENT ]</button>
            </div>
          </div>
        </PanelBox>
      </div>
    </main>
  );
}
