export type DiagnosticSection =
  | "physical_baseline"
  | "size_muscle_history"
  | "sleep_recovery"
  | "nutrition"
  | "academics"
  | "academic_goals"
  | "discipline"
  | "daily_structure"
  | "mental_state"
  | "creativity"
  | "social"
  | "level_100"
  | "motivation";

export type DiagnosticQuestion = {
  id: string;
  section: DiagnosticSection;
  label: string;
  prompt: string;
  helper: string;
};

export const diagnosticQuestions: DiagnosticQuestion[] = [
  {
    id: "physical_current",
    section: "physical_baseline",
    label: "Physical Baseline",
    prompt: "Give KALI your current body baseline: height, weight, rough body-fat if known, current fitness level, and any injuries or limitations.",
    helper: "Include what your body can do right now: pushups, running, lifting, sports, walking stamina, or anything measurable."
  },
  {
    id: "size_muscle_history",
    section: "size_muscle_history",
    label: "Size / Muscle History",
    prompt: "Document your size and muscle history. Have you bulked, cut, lifted seriously, played sports, lost/gained weight, or changed your physique before?",
    helper: "KALI needs past peaks, current weak points, desired look, target weight, target muscle groups, and what training has or has not worked."
  },
  {
    id: "training_preferences",
    section: "size_muscle_history",
    label: "Training Preferences",
    prompt: "What kind of training can you realistically do for the next 8 weeks?",
    helper: "Gym access, home workouts, equipment, cardio tolerance, days per week, session length, and exercises you hate or enjoy."
  },
  {
    id: "sleep_recovery",
    section: "sleep_recovery",
    label: "Sleep / Recovery",
    prompt: "Report your sleep pattern: usual bedtime, wake time, average hours, sleep quality, energy crashes, soreness, and recovery problems.",
    helper: "Be precise. KALI uses this to decide when to push and when to protect the system."
  },
  {
    id: "nutrition",
    section: "nutrition",
    label: "Nutrition",
    prompt: "Describe your nutrition: typical meals, protein, hydration, caffeine, snacks, eating out, appetite, and any tracking.",
    helper: "Include whether you want to gain muscle, lose fat, maintain, or simply stop eating randomly."
  },
  {
    id: "academic_current",
    section: "academics",
    label: "Current Academics",
    prompt: "List your current academic state: school year, classes, workload, grades/GPA if relevant, deadlines, weak subjects, and strongest subjects.",
    helper: "KALI needs the real academic battlefield, not a motivational slogan."
  },
  {
    id: "academic_system",
    section: "academics",
    label: "Study System",
    prompt: "How do you currently study and manage assignments?",
    helper: "Mention planner use, procrastination patterns, cram cycles, note style, exam prep, reading load, and where the system breaks."
  },
  {
    id: "academic_goals",
    section: "academic_goals",
    label: "Academic Goals",
    prompt: "Define your academic goals for this semester and the next year.",
    helper: "Grades, GPA, courses to master, college/career targets, tests, certifications, or intellectual skills."
  },
  {
    id: "discipline_patterns",
    section: "discipline",
    label: "Discipline Patterns",
    prompt: "Identify your discipline pattern: where do you consistently fail, delay, quit, or negotiate with yourself?",
    helper: "Name the exact behaviors: phone, gaming, bed rot, social media, skipping workouts, late assignments, messy room, etc."
  },
  {
    id: "daily_structure",
    section: "daily_structure",
    label: "Daily Structure",
    prompt: "Walk KALI through a normal weekday from waking up to sleep.",
    helper: "Include commute, school/work, meals, workouts, chores, homework, leisure, screen time, and dead zones."
  },
  {
    id: "mental_state",
    section: "mental_state",
    label: "Mental State",
    prompt: "Describe your stress, confidence, anxiety/depression impact if any, burnout frequency, and how you respond to failure.",
    helper: "No performance mask. KALI calibrates pressure based on this."
  },
  {
    id: "creativity",
    section: "creativity",
    label: "Creativity / Skills",
    prompt: "What creative outlets, hobbies, or skills do you have or want to build?",
    helper: "Art, music, writing, coding, editing, sports skills, languages, content, anything you want to become dangerous at."
  },
  {
    id: "social",
    section: "social",
    label: "Social / Relationships",
    prompt: "Assess your social life and relationships.",
    helper: "Friends, isolation, family, communication, confidence, dating if relevant, and whether social skill is a goal."
  },
  {
    id: "level_100",
    section: "level_100",
    label: "Level 100 Vision",
    prompt: "Describe Level 100 you in concrete terms.",
    helper: "Body, grades, money/career direction, room/environment, habits, confidence, social life, style, and daily routine."
  },
  {
    id: "motivation",
    section: "motivation",
    label: "Motivation Calibration",
    prompt: "How should KALI push you: harsh pressure, firm structure, supportive coaching, competition, streaks, punishments, rewards, or flexibility?",
    helper: "Mention what has motivated you before and what makes you shut down."
  }
];

export const requiredDiagnosticSections = Array.from(new Set(diagnosticQuestions.map((question) => question.section)));

export function answeredSections(answers: Record<string, string>) {
  return new Set(
    diagnosticQuestions
      .filter((question) => (answers[question.id] || "").trim().length >= 12)
      .map((question) => question.section)
  );
}

export function diagnosticCompletion(answers: Record<string, string>) {
  const sections = answeredSections(answers);
  return Math.round((sections.size / requiredDiagnosticSections.length) * 100);
}

export function nextDiagnosticQuestion(answers: Record<string, string>) {
  return diagnosticQuestions.find((question) => (answers[question.id] || "").trim().length < 12) || null;
}

export function buildDiagnosticSummary(answers: Record<string, string>) {
  return diagnosticQuestions
    .map((question) => `${question.label}: ${answers[question.id] || "UNANSWERED"}`)
    .join("\n");
}

function hasAny(text: string, terms: string[]) {
  const lower = text.toLowerCase();
  return terms.some((term) => lower.includes(term));
}

function scoreFromSignals(text: string, positive: string[], negative: string[], base = 3) {
  let score = base;
  if (hasAny(text, positive)) score += 1;
  if (hasAny(text, negative)) score -= 1;
  if (text.length > 220) score += 1;
  return Math.max(1, Math.min(5, score));
}

function matrixScore(score: number) {
  return Math.max(20, Math.min(100, score * 20));
}

export function generateSystemFromDiagnostic(answers: Record<string, string>) {
  const all = buildDiagnosticSummary(answers);
  const physical = `${answers.physical_current || ""} ${answers.size_muscle_history || ""} ${answers.training_preferences || ""}`;
  const academic = `${answers.academic_current || ""} ${answers.academic_system || ""} ${answers.academic_goals || ""}`;
  const structure = `${answers.discipline_patterns || ""} ${answers.daily_structure || ""}`;

  const starting_stats = {
    vitality: matrixScore(scoreFromSignals(`${answers.sleep_recovery || ""} ${answers.nutrition || ""}`, ["consistent", "good", "protein", "hydration", "8"], ["tired", "bad", "skip", "random", "insomnia"], 3)),
    physique: matrixScore(scoreFromSignals(physical, ["gym", "lift", "sport", "workout", "muscle", "athlete"], ["injury", "weak", "sedentary", "none"], 2)),
    discipline: matrixScore(scoreFromSignals(structure, ["consistent", "routine", "planner", "streak"], ["procrastinate", "phone", "lazy", "skip", "late"], 3)),
    academics: matrixScore(scoreFromSignals(academic, ["a", "honor", "strong", "good", "ahead", "gpa"], ["failing", "behind", "missing", "late", "weak"], 3)),
    order_stat: matrixScore(scoreFromSignals(structure, ["clean", "organized", "schedule"], ["messy", "chaos", "laundry", "clutter"], 2)),
    creativity: matrixScore(scoreFromSignals(answers.creativity || "", ["art", "music", "write", "code", "edit", "build"], ["none", "nothing"], 3)),
    focus: matrixScore(scoreFromSignals(`${academic} ${structure}`, ["deep work", "focus", "study block", "pomodoro"], ["distract", "tiktok", "scroll", "phone", "adhd"], 3))
  };

  const fitnessGoal = hasAny(physical, ["muscle", "bulk", "cut", "gym", "weight", "physique"]);
  const academicGoal = (answers.academic_goals || answers.academic_current || "").trim();
  const levelVision = answers.level_100?.trim() || "A disciplined subject with a trained body, ordered days, academic command, and reliable execution.";

  const initial_goals = [
    {
      title: fitnessGoal ? "Forge the physical vessel" : "Stabilize baseline health",
      description: fitnessGoal
        ? `Build toward the physique target from the diagnostic: ${answers.size_muscle_history || answers.physical_current || "increase strength, muscle, and conditioning."}`
        : "Build sleep, nutrition, and movement consistency before intensity increases.",
      category: fitnessGoal ? "physique" : "vitality",
      is_level_100_goal: true,
      chain_type: "progressive_overload"
    },
    {
      title: academicGoal ? "Dominate current academics" : "Build academic control",
      description: academicGoal || "Create a reliable assignment, study, and exam-prep operating system.",
      category: "academics",
      is_level_100_goal: true,
      chain_type: "mixed"
    },
    {
      title: "Install daily command structure",
      description: answers.discipline_patterns || "Reduce drift, screen leakage, and missed tasks through daily routines.",
      category: "discipline",
      is_level_100_goal: false,
      chain_type: "sequential"
    }
  ];

  const initial_quests = [
    {
      title: "Log body baseline",
      description: "Record weight, mirror/photo check, current strength or stamina markers, and target physique direction.",
      category: "physique",
      quest_type: "one-time",
      difficulty: "easy",
      xp_reward: 25,
      stat_reward: { physique: 1, discipline: 1 },
      due_date: null
    },
    {
      title: "Academic battlefield map",
      description: "List every class, deadline, grade risk, and next assignment. No unknowns remain.",
      category: "academics",
      quest_type: "one-time",
      difficulty: "medium",
      xp_reward: 75,
      stat_reward: { academics: 1, focus: 1 },
      due_date: null
    },
    {
      title: "Daily shutdown reset",
      description: "Ten minutes: reset room, prepare tomorrow, and remove one source of friction.",
      category: "order",
      quest_type: "daily",
      difficulty: "easy",
      xp_reward: 25,
      stat_reward: { order_stat: 1, discipline: 1 },
      due_date: null
    }
  ];

  return {
    personality_name: hasAny(answers.motivation || "", ["harsh", "strict", "pressure", "punish"]) ? "THE WARDEN" : "THE ARCHITECT",
    personality_description: "KALI will convert the diagnostic into structure, pressure, and adaptive recovery. It will ask for evidence, not vibes, and it will scale difficulty from the subject's actual body, school state, stress, and discipline pattern.",
    personality_intro: `Diagnostic complete. KALI has mapped the subject's physical baseline, academic state, discipline leaks, and Level 100 target. The first protocol is not inspiration; it is control of the next day.`,
    level_100_vision: `You become this: ${levelVision}`,
    starting_stats,
    stat_reasoning: "Stats were generated from the diagnostic coverage: body history, recovery, academics, discipline, order, creativity, and focus signals.",
    suggested_progression_mode: hasAny(all, ["overwhelmed", "burnout", "anxiety", "depression"]) ? "steady" : "scaling",
    progression_reason: "The mode is calibrated from stress tolerance, motivation style, and current workload.",
    initial_goals,
    initial_quests,
    morning_routine: [
      { title: "Hydrate and body check", category: "vitality", xp_reward: 10, stat_reward: { vitality: 1 }, order: 1 },
      { title: "Review academic priority", category: "academics", xp_reward: 10, stat_reward: { academics: 1 }, order: 2 },
      { title: "Select main physical action", category: "physique", xp_reward: 10, stat_reward: { physique: 1 }, order: 3 }
    ],
    evening_routine: [
      { title: "Assignment sweep", category: "academics", xp_reward: 10, stat_reward: { academics: 1 }, order: 1 },
      { title: "Room reset", category: "order", xp_reward: 10, stat_reward: { order_stat: 1 }, order: 2 },
      { title: "Sleep launch protocol", category: "vitality", xp_reward: 10, stat_reward: { vitality: 1 }, order: 3 }
    ]
  };
}
