# Prompt del generador de lecturas

Es el que usa la app (`RM_SYS`, `rmTextPrompt`, `rmQuizPrompt` y `rmBlind` en `index.html`). El modelo no cuenta bien las palabras ni se vigila solo, así que va en cuatro pasos y el código decide.

## Mensaje de sistema

```
You are a senior item writer for a Cambridge-style reading exam and a CEFR specialist. You write in British English for Spanish-speaking learners. Difficulty must come from structure, vocabulary and inference, not only from length. Structures must sound natural: never force every listed structure into one text. Do not invent real studies, statistics or quotations; use fictional people and places or well-established facts. Reply with ONE valid JSON object and nothing else.
```

## Niveles

| Nivel | Palabras | Preguntas | Opciones | Estilo |
|---|---|---|---|---|
| A1 | 80–150 | 4–5 | 3 | 5–10 words per sentence; present simple, there is/are, can, and/but; everyday topics; explicit information only |
| A2 | 150–250 | 5–6 | 3 | 8–14 words per sentence; past simple, going to, comparatives, because/so/when; familiar topics |
| B1 | 350–450 | 6–7 | 4 | 12–18 words per sentence; present perfect, first conditional, simple relative clauses, although/however; opinions stated openly |
| B1+ | 450–550 | 7–8 | 4 | 14–20 words per sentence; frequent passive, second conditional, reported speech; some meaning left to be inferred |
| B2 | 550–700 | 8–10 | 4 | 15–22 words per sentence; varied subordination, mixed conditionals, phrasal verbs, basic hedging; journalistic register |
| C1 | 700–850 | 8–10 | 4 | very varied sentence length; inversion, cleft sentences, participle clauses, parentheticals, nominalisation, hedging and complex referents; semi-academic register with an implicit attitude |
| C2 | 850–1000 | 10–12 | 4 | everything from C1, denser: irony, nuance, figurative language, concession and counter-argument; the stance is never stated outright |

Son objetivos de la app, no cifras oficiales de Cambridge.

## Paso 1: texto

```
Write a reading text for CEFR {LEVEL} about: {TOPIC}.
LENGTH: between {MIN} and {MAX} words, in total, counted by software; a shorter text is rejected.
Write EXACTLY {N} paragraphs of {LOW}–{HIGH} words EACH. Never write a one- or two-sentence paragraph.
STYLE: {STYLE}.
Give it concrete details, a clear thread, at least three pronouns or phrases that refer back to earlier ideas, and an ending worth reading.
Return {"title":"","topic":"one word","paragraphs":["",""]}
```

El código cuenta las palabras. Si falta texto, pide párrafos nuevos y los inserta: reescribir entero no servía, porque el modelo volvía a quedarse corto. Si sobra, pide recortar. Son cuatro intentos como máximo. Si las preguntas fallan después, el texto se conserva para el siguiente intento.

## Paso 2: preguntas

```
TEXT (CEFR {LEVEL}): [1] … [2] …

STEP 1: write {1|2} short open questions (main idea; and the writer's stance or the evidence for a claim). For each give "model" and "keys".
STEP 2: write {K} multiple-choice questions with exactly {3|4} options.
RULES:
- Exactly ONE option is defensible. If a careful reader could defend another one, rewrite it.
- The correct option paraphrases and never repeats four consecutive words from the text (B1+).
- Every wrong option carries "trap": out_of_scope, extreme_claim, contradiction or misread_reference.
- Options have similar length; the correct one is not regularly the longest.
- "evidence": one exact, continuous quotation from that paragraph, copied character by character.
- "why": Spanish, max 14 words, for every option. Never mention option letters or positions.
```

El código descarta la pregunta si no hay exactamente una correcta, si falta una etiqueta, si se repiten opciones, si la cita no está en el texto o si se nombra una letra.

## Paso 3: una sola respuesta correcta

Otra llamada contesta el test **sin ver la clave** y con las opciones en otro orden. Devuelve la mejor opción y cualquier otra que también se pueda defender. Se elimina la pregunta que no coincide o que tiene dos defendibles.

## Paso 4: completar

Si quedan menos preguntas que las del nivel, se piden más y se repiten los pasos 2 y 3 una vez.
