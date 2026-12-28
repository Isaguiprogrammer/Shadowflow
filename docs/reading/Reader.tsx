/** Versión Tailwind del lector y de las tarjetas, por si la app pasa a React.
 *  ShadowFlow hoy no usa React ni Tailwind: lo mismo está hecho en index.html (#rm, .rm-*, .rdg). */
import { useMemo, useState } from 'react';
import { shuffle, type McqQuestion, type ReadingModule } from './ReadingModule';

type Mode = 'practice' | 'level_check';

export function Reader({ module: m, mode, onClose, onWord, children }: {
  module: ReadingModule; mode: Mode; onClose: () => void;
  onWord: (word: string) => void; children: React.ReactNode;
}) {
  const locked = mode === 'level_check';
  return (
    <div role="dialog" aria-modal="true" aria-label={m.title}
      className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-[#0e1217] text-left text-[#f2f3ec] lg:overflow-hidden">
      <header className="sticky top-0 z-10 shrink-0 border-b border-slate-300/10 bg-[#0e1217]">
        <div className="mx-auto flex w-full max-w-[1200px] items-center gap-3 px-4 py-2.5 lg:px-5">
          <div className="min-w-0 flex-1">
            <h2 className="break-words text-lg font-semibold leading-tight">{m.title}</h2>
            <p className="text-sm text-slate-400">{m.level} · {m.word_count} palabras</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Cerrar la lectura"
            className="grid size-11 shrink-0 place-items-center rounded-xl border border-slate-400/40 bg-slate-800 hover:border-sky-300">✕</button>
        </div>
      </header>

      {/* min-h-0 y min-w-0 son lo que permite el scroll propio de cada columna sin desborde */}
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-9 px-4 lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:px-5">
        <article lang="en-GB" translate={locked ? 'no' : undefined}
          className={`min-w-0 py-5 lg:overflow-y-auto lg:overscroll-contain lg:pr-3 ${locked ? 'notranslate' : ''}`}>
          {m.text.map((p, i) => (
            <p key={i} className="mb-5 max-w-[66ch] break-words text-lg leading-relaxed">
              <small className="mr-2 text-slate-400">{i + 1}</small>
              {locked ? p : p.split(/(\p{L}[\p{L}'’-]*)/u).map((t, k) => k % 2
                ? <span key={k} onClick={() => onWord(t)} className="cursor-pointer underline decoration-slate-500 decoration-dotted underline-offset-4 hover:bg-sky-300/20">{t}</span>
                : t)}
            </p>
          ))}
        </article>
        <section aria-label="Preguntas" translate={locked ? 'no' : undefined}
          className="min-w-0 border-t border-slate-300/10 py-5 lg:overflow-y-auto lg:overscroll-contain lg:border-t-0 lg:pr-3">
          {children}
        </section>
      </div>
    </div>
  );
}

/** Dale key={attemptId} para que cada intento baraje de nuevo. */
export function QuestionCard({ q, n, value, onChange }: {
  q: McqQuestion; n: number; value?: string; onChange: (optionId: string) => void;
}) {
  const options = useMemo(() => shuffle(q.options), [q]);
  return (
    <fieldset className="mb-5 border-b border-slate-300/10 pb-5">
      <legend className="mb-2.5 font-semibold leading-normal">{n}. {q.stem}</legend>
      {options.map((o, i) => (
        <label key={o.id} className="mb-2 flex min-h-12 cursor-pointer gap-3 rounded-xl border border-slate-400/40 bg-slate-800 px-3.5 py-2.5 leading-snug has-[:checked]:border-sky-300 has-[:checked]:bg-sky-300/15 has-[:focus-visible]:outline has-[:focus-visible]:outline-2">
          <input type="radio" name={q.id} className="sr-only" checked={value === o.id} onChange={() => onChange(o.id)} />
          <span aria-hidden className="font-semibold text-slate-400">{'ABCD'[i]}</span>
          <span>{o.text}</span>
        </label>
      ))}
    </fieldset>
  );
}

const TRAPS = {
  out_of_scope: 'No está en el texto', extreme_claim: 'Exagera',
  contradiction: 'Dice lo contrario', misread_reference: 'Confunde a quién o a qué se refiere',
} as const;

export function Diagnosis({ q, chosenId }: { q: McqQuestion; chosenId: string }) {
  const [guess, setGuess] = useState<keyof typeof TRAPS>();
  const chosen = q.options.find(o => o.id === chosenId);
  const right = q.options.find(o => o.correct);
  if (!chosen || chosen.correct || !right) return null;
  if (!guess) return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {(Object.keys(TRAPS) as (keyof typeof TRAPS)[]).map(k => (
        <button key={k} type="button" onClick={() => setGuess(k)}
          className="min-h-12 rounded-xl border border-slate-400/40 bg-slate-800 px-3 py-2 text-left hover:border-sky-300">{TRAPS[k]}</button>
      ))}
    </div>
  );
  return (
    <div className="space-y-2 rounded-xl bg-slate-900 p-3.5 leading-normal">
      <p><b>{guess === chosen.trap_type ? 'Bien visto' : 'La trampa era otra'}: {TRAPS[chosen.trap_type].toLowerCase()}.</b> {chosen.rationale}</p>
      <p>La correcta es «{right.text}». {right.rationale}</p>
      <blockquote lang="en" className="text-slate-300">“{q.evidence}”</blockquote>
    </div>
  );
}
