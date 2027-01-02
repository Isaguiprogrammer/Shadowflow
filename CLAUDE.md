# ShadowFlow: cómo trabajar aquí
App para aprender inglés (**solo inglés** desde Omega 13; los demás idiomas están en la rama `copia-todos-los-idiomas`), en JavaScript sin framework. Se llama Replay Me. El dueño escribe en español, no programa y usa sobre todo el celular. Respóndele en español, corto y sin tecnicismos.

## Regla principal: ir solo a lo que pide
1. El código está en `src/`, una carpeta por pantalla. **`index.html` lo genera `tools/armar.py`: no se edita ni se lee.**
2. Busca, no leas de corrido: `docs/MAPA.md` dice qué archivo es cada cosa; `grep "^nombre " docs/funciones.txt` da archivo y línea. Con `npm i && npm run indice`: `npm run buscar -- nombre` (código y quién la usa) y `npm run usos -- nombre`.
3. No abras `src/contenido/` ni `src/base/datos-niveles.js`: son datos enormes.

| Dice | Carpeta |
|---|---|
| Inicio, misión, racha, búho, cartas | `src/inicio` |
| Usuario nuevo, bienvenida | `src/bienvenida` |
| YouTube, video, subtítulos, guardados, carpetas | `src/video` |
| Listening, audios | `src/listening` |
| Reading, libros | `src/reading` |
| Historias, oído fino, notas, dictado, acentos, diario, mensajes, describir imágenes, cuatro pasos; menús de las 4 habilidades | `src/practica` |
| Speaking, voz, Dilo tú, Shadowing (`shadow.js`), detector propio (`oido.js`), Mi ciclo, Reto, Examen | `src/speaking` |
| Writing, conversaciones escritas | `src/writing` |
| Práctica por temas, Test de nivel | `src/gramatica` |
| Mis errores | `src/errores` |
| Guardar, Guardados, Mi progreso | `src/avance` |
| Clases | `src/aprender` |
| Palabras, frases, Phrasal verbs, Juegos, Mis clases | `src/vocabulario` |
| Perfil, nivel, estadísticas, plan; Mi Ruta y registro (`src/seguimiento/ruta.js`) | `src/perfil`, `src/seguimiento` |
| Ajustes | `src/ajustes` |
| Menús, «Volver», cuenta, IA, colores | `src/base` |

| Palabras con imagen (`imagenes.js`), dibujos `wiH(palabra)` | `src/vocabulario` |
| Metas por nivel, borradores que se guardan solos (`metas.js`) | `src/practica` |

## Celular y PC
- «En el CEL se ve mal» → solo `src/<pantalla>/cel.css` (hasta 800 px). «En la PC» → solo `src/<pantalla>/pc.css` (desde 801 px). Lo de una no afecta a la otra. En video, `listas-cel.css` son las listas.
- Un arreglo de aparato no toca `estilos.css`. Si hace falta cambiar JS o HTML, mira los dos.

## Probar en proporción al cambio
- Cambio pequeño: `python3 tools/armar.py && node tools/revisar.js && node tools/pruebas/ver.js <pantalla> <cel|pc>` y mirar esa captura (`/tmp/sf/`). Nada más.
- JS compartido (`src/base`) o varias pantallas: además `bash tools/pruebas/completas.sh`.
- Publicar: `bash tools/publicar.sh <número> "qué cambió"` (sube a `main`; GitHub Pages tarda 1–2 min). Las versiones se llaman Omega. La última está en `src/base/cuerpo.html`.
- Di siempre la versión y qué no se probó (celular real, micrófono, IA real).

## No romper
- Nunca borrar datos del usuario: `localStorage` `shadowflow_v5`, IndexedDB, progreso, vocabulario. Datos nuevos en `S` se unen con `SF_MERGE`.
- Parchar, no reescribir. No eliminar contenido sin que lo pida.
- El repositorio es público: ninguna clave de IA o YouTube, ni documentos privados del dueño. Las claves viven en su Worker de Cloudflare. La de Firebase es pública a propósito.
- El orden de `src/orden.txt` importa: varias funciones se envuelven más abajo.
- Reglas de diseño en `DESIGN.md`; lee solo la parte de la pantalla que toques.
- `tools/inject_mon.py`, `gen_cls_js.py` y `palettes.py` son de antes de separar el código y escriben en `index.html`: no usarlos sin adaptarlos a `src/`.

## Voz de las clases
`audio/aula/` es lo que se oye en Desde cero y Aprender, con un solo narrador. Si agregas o cambias palabras o frases en inglés de una clase: `node tools/aula_audio.js && python3 tools/aula_audio.py voz.onnx` (Piper `en-us-lessac-medium`) y sube `AUV` en `src/base/audio-palabras.js`.

La voz va en 512 paquetes pequeños (`000.bin`…`511.bin`; `AUN` en la app y `N` en los dos `aula_*.py`, siempre iguales). `node tools/voz_extra.js` junta lo que la app lee en voz alta y aún no tiene grabación (`ver` solo lo enseña) → `aula_extra.py` lo graba.

## El orden para aprender (quien no sabe nada)
- **Desde cero** (`src/aprender/desde-cero.js` = motor y lecciones de siempre; `desde-cero-ruta.js` = las 5 etapas `CE_ET` y las lecciones de letras, sonidos, leer, escribir, oír y hablar). El orden sale de `CE_ET`; los `id` guardan el progreso y no se cambian. Una palabra nueva solo se usa después de enseñarla (lo comprueba `node tools/pruebas/cero.js`). Está en Inicio, en Gramática y como «paso 0» en Clases por nivel.
- **Chuletas** (listas completas): `tools/content_src/chuletas/{a,b,c}.txt` (A1–A2, B1–B2, C1–C2) → `chuletas_build.py` → `voz_extra.js` → `aula_extra.py` y sube `AUV`. Cada lista dice en qué temas de `use_en.json` sale; ningún tema puede quedarse sin lista. Código: `src/practica/chuletas.js`.
- **«Antes de…»** (`anL`, mismo archivo): qué saber antes de cada habilidad, según el nivel. Nunca bloquea. Prueba: `node tools/pruebas/orden.js`.

## Respuestas y sonidos
- **Respuestas corregidas a mano: `tools/content_src/correcciones.json`** (`agrega` = también vale; `de`/`a` = cambio). `python3 tools/correcciones.py` las aplica (se puede repetir; `publicar.sh` ya lo hace). `no_juntos.json`: expresiones casi iguales que no salen como opciones de la misma pregunta (las une `patterns_build.py`).
- Efectos en `src/base/celebraciones.js`: el volumen siempre pasa por `vol()`; `SFX_NO` son los botones sin clic (los que ya suenan o corrigen).
- Todo audio que arranca solo usa `auEl(nombre, src)` (`almacen.js`): un reproductor ya desbloqueado, para que el iPhone lo deje sonar.

## Voz y contenido sin IA (inglés)
- Una lectura = una sola voz: `src/base/voz-lectura.js` la elige al empezar (grabación de `content/audio/rm/` o voz del aparato) y no la cambia. Si tocas un texto de lectura, vuelve a grabar: `python3 tools/content_src/reading_audio.py`. Prueba: `node tools/pruebas/voz.js`.
- Frases fuera de las clases: `python3 tools/aula_extra.py voz.onnx` (también después de `aula_audio.py`) y sube `AUV`.
- «Tus ideas» se califica en el aparato (`rmGrade1`). Lecturas y audios nuevos salen de `reading_extra/` y `listening_extra/`; los juegos, de `content/ejemplos_en.json`.
- Phrasal verbs (`src/vocabulario/phrasal.js`): el banco se edita en `tools/content_src/phrasal.txt` → `phrasal_build.py` → `aula_extra.py` y sube `AUV`. Toda palabra tocada pasa por `openWord`; lo que busca o añade el alumno queda en `S.pvx`. «Aprender» (lecciones de 5 y repasos, `phrasal-metodo.js`, datos en `S.pvl`) usa los trucos y segundos ejemplos de `phrasal_trucos.txt`. Prueba: `node tools/pruebas/phrasal.js` y `phrasal-metodo.js`.
- Dilo tú (`src/speaking/dilo.js`, menú Hablar): palabras, frases y sonidos parecidos en `tools/content_src/dilo.txt` → `dilo_build.py` → `aula_extra.py` y sube `AUV`. `dtCmp` compara lo oído con lo pedido (igual, suena igual, se parece, otra) con `content/sonidos_en.json`. Datos en `S.dt`. Prueba: `node tools/pruebas/dilo.js`.
- Detector de voz propio (`voz/`: modelo de NVIDIA con licencia CC BY 4.0, 58 MB, se descarga una vez y corre en el aparato): `nucleo.js` compara el audio con la frase esperada, `obrero.js` es el worker y `src/speaking/oido.js` lo conecta. Donde se espera una frase se usa `vzSR(frase)`: devuelve el detector si está descargado o el del navegador. Prueba con micrófono simulado: `node tools/pruebas/voz-propia.js`. Cuándo deja de escuchar lo decide `vzRec` (ruido de fondo de los últimos 3 s; si habló menos de lo que dura la frase, espera más). Sin detector, `VzTr` vuelve a abrir el reconocedor del navegador si falta el final de la frase y une las partes. Prueba de frases largas y pausas: `node tools/pruebas/voz-frases.js`.
- Conversaciones por voz (`speaking.js`): el alumno **entrega** cada respuesta (`spDone`) o la **repite** sin enviarla (`spRedo`, `spRejoin` entra de nuevo con la charla limpia); `spMan()` es falso si activó «Enviar solo» (`S.spk.au`). La IA hace **una sola pregunta por turno** (`qSplit` parte las dobles, `spAsked` le pasa las ya hechas) y **cierra sola** al cumplir el tiempo (`pfNote`, `tyNote`, `tkNote`). La nota se compara con el nivel del alumno (`SP_FAIR`) y «superado» = tiempo cumplido + 14/20 (`pfScore`, `spMeets`). Prueba con IA simulada: `node tools/pruebas/conversacion.js [cel]`.
- Reto: `pfTpCard` enseña en cada tema si está superado y la nota; `pfTopic` son sus intentos (respuestas, errores, tomarlo otra vez). La nota por tema queda en `S.spk.pf[ciclo].q[tema]` y `spTrimH` conserva el mejor y el último intento de cada tema.
- Shadowing (`src/speaking/shadow.js`): 24 podcasts por nivel en `tools/content_src/shadowing.txt` (añadir siempre al final: el progreso va por posición) → `shadowing_build.py` (Kokoro; si se corta, sigue donde iba; mide el tiempo de cada palabra y avisa si el audio no dice el texto). Seis pasos; repasos cortos a los 3, 7 y 30 días; sesión del día (`shSes`) y meta de 4 días por semana. Datos en `S.sh`.
- Mi Ruta (`src/seguimiento/ruta.js`, en Perfil): pisos por habilidad, lo siguiente, «antes no podía, ahora sí» (`rtHit(habilidad, clave, texto, %)`), registro y pruebas cortas `dxv`/`dxs`. Datos en `S.rt`; clases CSS `mru`. El Test de nivel empieza un piso por debajo. Prueba de Shadowing y Mi Ruta: `node tools/pruebas/ruta.js`.
- `node tools/pruebas/audios-dicen.js [listening|reading|historias]` escucha todos los audios grabados y avisa si alguno no dice su texto (tarda; no va en `completas.sh`).
- Contenido añadido en Omega 13: fuentes en `tools/content_src/mas/` y `mas2/` (los `*_build.py` ya las unen; añadir siempre al final, el progreso va por posición o id). **Después de añadir o quitar contenido: `python3 tools/metas.py`** (cuenta por apartado y nivel; `--tabla` solo la enseña).
- Palabras con imagen: `mas2/imagenes.txt` (sets) y `imagenes_mapa.json` (cualquier palabra → dibujo) → `imagenes_build.py <EN de mulberry-symbols> <carpeta con sharp>`. Licencia CC BY-SA citada en `terminos.html`. Prueba: `node tools/pruebas/imagenes.js`.
- Notas siempre sobre 20 (`n20(pct)`), nunca en porcentaje. Sin emojis nuevos a la vista: los del código se dibujan con la fuente de íconos (`DESIGN.md`).
- Equilibrio: cada nivel A1–C2 lleva la misma cantidad en listening, lectura, Shadowing, historias, Dilo tú y mensajes. Si añades en uno, añade en los demás. Gramática C2: `tools/use_src/C2.txt`.
- Prácticas de las cuatro habilidades (`src/practica`, sección `#ej`): cada una se registra con `ejDef` y se abre con `ejOpen`. Datos en `S.hx`. El menú (`mnDraw`) tiene lo de hoy (`MZ_H`) y cuatro bloques (`MZ`: Aprender, Practicar, Por gusto, Medirme); para añadir una opción: una línea en `MNU` y su clave en `MZ`.
  Contenido: `historias.txt` → `historias_build.py --voz`; `readx_mas.json` ya unido a `readx_en.json` (añadir siempre al final); `oido_en.json` → `oido_audio.py` (Kokoro); `escenas.js` → `escenas_en.json`; `trucos_en`, `diario_en` y `mensajes_en` se editan directo. Voz de Reino Unido de Dilo tú: `dilo_uk.py`. Prueba: `node tools/pruebas/habilidades.js [parte]`.
- Bienvenida (`src/bienvenida`): `bienvenida.js` son las pantallas (hi → why → foc → goal → know → how → test → res → fin; `fin` cierra siempre en Inicio, sin mandar a una lección) y `prueba.js` la prueba de nivel (5 por nivel, corrección con el porqué de cada opción, saltar, `S.onb.t`/`tr`) y el plan «Empieza por aquí» (`S.onb.pl`, también en Inicio). Preguntas: `tools/content_src/nivel_build.py` → `content/nivel_en.json` → `aula_extra.py` y sube `AUV`. Prueba: `node tools/pruebas/bienvenida.js`.
- Marca: `SF_BUB` en `src/listening/audios-locales.js` (globo + flecha de repetir + play, blanco sobre negro, sin más colores); la misma forma está en `cuerpo.html` (entrada), `logo.svg` e `icono-*.png`.
