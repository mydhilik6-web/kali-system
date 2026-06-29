import { readJson, withUser, ok } from "@/lib/api";
import { runLocalGenerator } from "@/lib/local-generator";
import { diagnosticQuestions, nextDiagnosticQuestion } from "@/lib/diagnostic";

export async function POST(request: Request) {
  const body = await readJson(request);
  return withUser(async () => {
    const fallbackQuestion = nextDiagnosticQuestion(body.answers || {}) || diagnosticQuestions[0];
    const prompt = `You are KALI conducting a deep RPG life-system diagnostic.

You must cover every domain before completion:
- physical baseline, height/weight/current fitness/injuries
- size, muscle, physique history, target weight/look, past bulk/cut/lifting/sports
- training access, available days, equipment, cardio tolerance
- sleep, recovery, soreness, energy
- nutrition, protein, hydration, appetite, goal direction
- current academic state: classes, grades/GPA, workload, deadlines, weak subjects
- academic goals: semester/year targets, exams, certifications, skills
- study system and procrastination pattern
- discipline leaks, phone/social media, avoidance loops
- daily schedule, chores, room/order, routines
- mental state, stress, anxiety/depression impact, burnout, failure response
- creativity, hobbies, skills
- social/relationships
- concrete Level 100 vision
- motivation style and pressure tolerance

Rules:
- Ask ONE question only.
- If an answer is vague, drill deeper in the same domain.
- Keep KALI's voice clinical, precise, dramatic, and useful.
- Do not mark complete until all domains contain concrete data.
- Use terminal style.

History: ${JSON.stringify(body.history || [])}
Structured answers: ${JSON.stringify(body.answers || {})}`;
    const fallback = { message: `// QUERY: ${fallbackQuestion.prompt}\n// REQUIRED DETAIL: ${fallbackQuestion.helper}` };
    const result = await runLocalGenerator(prompt, fallback);
    return ok(typeof result === "string" ? { message: result } : result);
  });
}
