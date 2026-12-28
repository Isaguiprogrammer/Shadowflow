/** Contrato de una lectura. La app guarda lo mismo con nombres cortos en content/read_en.json;
 *  fromStored() hace la conversión. Fuente: tools/content_src/reading. */
export type Level = 'A1' | 'A2' | 'B1' | 'B1+' | 'B2' | 'C1' | 'C2';
export type TrapType = 'out_of_scope' | 'extreme_claim' | 'contradiction' | 'misread_reference';
export type Skill =
  | 'detail' | 'main_idea' | 'reference' | 'vocabulary'
  | 'inference' | 'tone' | 'synthesis' | 'implication';

export interface OpenQuestion {
  prompt: string;
  model_answer: string;
  /** Grupos de palabras clave: solo para la nota aproximada sin IA. */
  keywords: string[][];
  rubric: { 0: 'incorrecta'; 1: 'parcial'; 2: 'completa' };
}

interface OptionBase { id: string; text: string; rationale: string }
export type Option =
  | (OptionBase & { correct: true })
  | (OptionBase & { correct: false; trap_type: TrapType });

export interface McqQuestion {
  id: string;
  skill: Skill;
  /** Párrafo desde 1; 0 = todo el texto. */
  paragraph: number;
  stem: string;
  options: Option[];
  /** Cita literal que confirma la correcta y desmiente las demás. */
  evidence: string;
}

export interface PassRules {
  mcq_min_pct: 75;
  non_literal_min_pct: 65;
  /** Con menos de 3 preguntas no literales (A1–A2) esta condición no se aplica. */
  non_literal_min_items: 3;
  step1_min_ratio: 0.5;
  step1_no_zero: true;
}

export interface LevelUpRules { distinct_texts: 3; or_two_above_pct: 85 }

export interface ReadingModule {
  id: string;
  title: string;
  topic: string;
  level: Level;
  text: string[];
  word_count: number;
  step1_open_questions: OpenQuestion[];
  step2_mcq_questions: McqQuestion[];
  /** Opcional (IELTS). No puntúa. */
  true_false_not_given?: { statement: string; answer: 'T' | 'F' | 'N'; rationale: string }[];
  pass_rules: PassRules;
}

export const PASS_RULES: PassRules = {
  mcq_min_pct: 75, non_literal_min_pct: 65, non_literal_min_items: 3,
  step1_min_ratio: 0.5, step1_no_zero: true,
};

interface Stored {
  id: string; title: string; topic: string; p: string[]; w: number;
  open: { q: string; model: string; keys: string[][] }[];
  q: { id: string; skill: Skill; p: number; q: string; ev: string;
       o: { id: string; t: string; why: string; ok?: 1; trap?: TrapType }[] }[];
  tf: { a: 'T' | 'F' | 'N'; s: string; why: string }[];
}

export function fromStored(level: Level, s: Stored): ReadingModule {
  return {
    id: s.id, title: s.title, topic: s.topic, level, text: s.p, word_count: s.w,
    step1_open_questions: s.open.map(o => ({
      prompt: o.q, model_answer: o.model, keywords: o.keys,
      rubric: { 0: 'incorrecta', 1: 'parcial', 2: 'completa' },
    })),
    step2_mcq_questions: s.q.map(q => ({
      id: q.id, skill: q.skill, paragraph: q.p, stem: q.q, evidence: q.ev,
      options: q.o.map((o): Option => o.ok
        ? { id: o.id, text: o.t, rationale: o.why, correct: true }
        : { id: o.id, text: o.t, rationale: o.why, correct: false, trap_type: o.trap! }),
    })),
    true_false_not_given: s.tf.map(x => ({ statement: x.s, answer: x.a, rationale: x.why })),
    pass_rules: PASS_RULES,
  };
}

/** Fisher–Yates: la correcta puede caer en cualquier posición con la misma probabilidad. */
export function shuffle<T>(items: readonly T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function hasPassed(m: ReadingModule, answers: Record<string, string>, step1: (0 | 1 | 2)[]): boolean {
  const right = (q: McqQuestion) => q.options.some(o => o.correct && o.id === answers[q.id]);
  const pct = (qs: McqQuestion[]) => (100 * qs.filter(right).length) / qs.length;
  const nonLiteral = m.step2_mcq_questions.filter(q => q.skill !== 'detail');
  const r = m.pass_rules;
  return pct(m.step2_mcq_questions) >= r.mcq_min_pct
    && (nonLiteral.length < r.non_literal_min_items || pct(nonLiteral) >= r.non_literal_min_pct)
    && step1.reduce<number>((a, b) => a + b, 0) >= step1.length * 2 * r.step1_min_ratio
    && step1.every(s => s > 0);
}

/** results: mejor porcentaje de cada texto distinto aprobado en Level Check. */
export const hasLevelledUp = (results: number[]): boolean =>
  results.length >= 3 || results.filter(p => p > 85).length >= 2;
