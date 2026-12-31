# ShadowFlow: sistema visual «La voz y su sombra»

Una voz habla y otra la repite un instante después: eso es hacer *shadowing*. La onda y su sombra son el único motivo gráfico (entrada y progreso de Inicio).

- **Color:** pizarra azul muy oscura (`--bg`, `--p`, `--p2`, `--p3`) y un solo acento, azul apagado de fábrica (`--a`; `--a2` al pasar, `--a3` borde, `--a4` canto y sombra). Verde y rojo solo significan bien o mal. Sin morados, neón ni degradados.
- **Paletas:** 8 colores (`html[data-c]`), cada uno en oscuro y claro. Se generan con `python3 tools/palettes.py index.html`, que también comprueba el contraste. Nunca escribir un color de acento a mano: usar `--a`, o `color-mix` con `--a`. `--d1…--d4` son las superficies siempre oscuras.
- **Nombres:** antes de crear una clase corta, buscar si ya existe; `.now` es la palabra que suena.
- **Amarillo (`--hl`):** solo para la palabra que está sonando en los subtítulos, y las estrellas ganadas. En ningún otro sitio.
- **Azul sólido** = la acción principal de la pantalla (`button.on`, `.og-cta`). Una por bloque.
- **Seleccionado** = `--sel` de fondo, `--at` de letra y borde. Nunca azul sólido.
- **Se toca = borde (`--tap`) + relleno (`--btn`) + canto inferior.** Sin borde = solo información.
- **Letra:** títulos en Instrument Sans (`--fd`), lectura en Inter (`--f`; trae los símbolos fonéticos). Las dos van en `lib/fonts` y las pilas siempre empiezan por `SF Icons`. Descripciones a 14 px como mínimo.
- **Ancho completo:** `main` no tiene ancho máximo; el margen es `--pad`. El texto corrido se limita a 78 caracteres.
- **Inicio:** una acción (`.hoy`), el progreso de 14 días (`.vz`: la sombra es la meta, la barra son los minutos) y, si existe, lo que quedó a medias (`.gl`). No añadir tarjetas sueltas.
- **Entrada:** script al principio de `<body>`. Máximo 1,5 s, una vez al día (`sf_intro_day`), se salta con toque o tecla, se apaga en Ajustes (`sf_intro`) y no sale con movimiento reducido. `?intro=1` la fuerza.
- **Esperas:** `skl(renglones, título)`. Nunca «Cargando…».
- **Movimiento:** `--ease`, 140–300 ms; todo respeta `prefers-reduced-motion`.
- **Resultados de Habla:** `spTop` = nota, una mejora, siguiente paso. El resto va plegado.
- **Un solo nivel en Habla:** `setCy(id)` es la única forma de cambiarlo; la banda y el nivel de la cabecera salen de ahí. Nota para aprobar: `OK_N` (70).
- **Retroceder:** `#nvbk` arriba a la izquierda salvo en Inicio; el «atrás» del celular hace lo mismo (`nvBack`) y la lista vuelve a su sitio (`PLC`).
- **Íconos:** Phosphor. Los emojis del código se dibujan como íconos con `lib/fonts/sf-icons.woff2`. Para uno nuevo, añade una línea a `tools/icons/map.txt`, ejecuta `build_font.py <assets de @phosphor-icons/core>` y copia el `unicode-range` al `@font-face` de `index.html`.
- **Pizarra** (`#learn.lwon`): siempre oscura, también con el tema claro.
- **Cada pantalla, solo lo suyo:** nada de atajos, tarjetas o textos que lleven a otra sección; para eso está el menú. Excepciones: Inicio (la acción del día y lo que quedó a medias) y «Mi plan» (sus tareas). Tampoco repetir en una pantalla lo que ya muestran sus pestañas o la cabecera.
- **Writing:** Escribir libre, Textos por nivel (Patrones, Tareas y examen, Ejercicios cortos, Vocabulario), Conversaciones y Guardados. Una conversación muestra solo el ejemplo y «Practicar» (`cvPage`, también en Speaking); frases, vocabulario y demás viven en «Ayuda», dentro de la práctica, y al tocarlas se escriben. Las prácticas se guardan solas en `S.wes` (`h` conversaciones, `ro` nota por papel, `pt` intentos de patrones) y se unen con `weMerge`.
- **Papeles en las conversaciones:** la IA solo dice lo de su papel. Devuelve cada frase con quién la diría y `esOwn` quita las que son del alumno. Si el alumno habla desde el papel de la IA, se le avisa (`rol`).
- **Notas de la IA:** siempre la suma de criterios visibles (`crAsk`/`crGet`/`crHtml`), con lo que importa en ese nivel (`LVX`). **Correcciones:** siempre pasan por `fxClean` (deben estar en el texto, una sola vez; la ortografía la explica la app, no la IA).
- **Navegación:** Inicio y tres grupos: Output (Writing, Speaking), Input (Listening, Reading) y Use of English. Tocar un grupo abre su menú (`#v-menu`, `MNU`): todas las opciones en tarjetas, con nombre y una línea. **Dentro de una opción no hay pestañas ni accesos a otras: solo «Volver»**, que sube al menú (`nvUp`). La primera pantalla de cada pestaña (Inicio y los tres menús) no lleva «Volver». Para añadir una opción basta una línea en `MNU` y su caso en `mnGo`. Si una opción tiene varias partes (Textos por nivel), lleva su propio menú corto (`wtRender`). En otros idiomas el tercer grupo se llama «Aprender».
- **Reading en inglés:** contrato `ReadingModule` (`docs/reading`). Textos en `tools/content_src/reading/<nivel>.txt`; `reading_build.py` los valida y crea `content/read_en.json`. Los `id` no se cambian: de ellos cuelga el progreso (`S.rm`). El lector `#rm` va a pantalla completa, 1200 px como máximo, dos columnas con scroll propio y líneas de 66ch (unos 60–70 caracteres). Level Check: sin diccionario, audio ni pistas. La explicación de un error sale después de elegir la trampa. Las lecturas cortas de antes (`rp_en.json`) y el examen final siguen en un plegable. Los demás idiomas usan la ruta de siempre.
- **Ancho del texto:** `main p` se corta a 78ch, así que ningún texto largo va suelto en una tarjeta de ancho completo: necesita una columna centrada (`.rdg`, `#rm`).
- **Inicio:** una misión de hasta 3 pasos de habilidades distintas (`S.mis`), fija por día. El primero pendiente lleva el único botón grande; lo que quedó a medias entra en la misión, no en otro bloque. La onda es la misión, con un tramo por paso. Cada módulo propone pasos con `HOY_SRC.push(()=>({k,sk,ic,t,s,w,go})||null)` (`w` 90+ a medias, 70–89 vence hoy, 40–69 siguiente paso).
- **Motivación:** racha con protector (1 cada 5 días, máximo 2), 8 rangos del búho, reto semanal, récords y una carta al día (`content/cards_en.json`, gratis). Sin culpa, urgencia falsa ni usuarios inventados. Con la misión hecha se dice «Listo por hoy» y seguir es opcional. La hoja de celebración con «Siguiente» solo sale si la actividad se abrió desde la misión.
- **Fin de una actividad:** `sfDone({sk,pct,pass,id,t})` una sola vez. Lo escuchan la misión, el nivel por habilidad y los errores.
- **Tiempo de práctica:** `sgTick` suma si hay voz, audio o una práctica abierta con interacción reciente (60 s; 90 s con texto largo), por habilidad en `S.daily[día].sk`. Menús, Inicio, Perfil y Ajustes no cuentan. Una pantalla nueva se declara con `SG_SRC.push(()=>({sk,long})||null)`.
- **Nivel por habilidad:** sale solo de `lvSkill` y solo de pruebas aprobadas; sin datos se dice «Sin medir aún». Barra sólida = superado, tenue = en camino.
- **Mi Ruta (Perfil):** arriba una sola cosa que hacer, luego el edificio (6 habilidades × 6 pisos), si mejora, «antes no podía, ahora sí» y el registro por días. Verde = sólido (85 % o más), tenue = en construcción, rojizo = hueco, gris = sin medir; siempre con su palabra al lado. Solo una prueba con material nuevo cambia un piso; practicar no. El orden guía y no bloquea nada.
- **Shadowing:** cinco pasos siempre visibles; se retoma en el mismo paso. El final nunca dice solo «completado»: dice qué frases salieron, cuáles no y cuándo vuelven.
- **Mis errores:** practica, no califica. Calendario propio en `S.er` (1, 3, 7 y 16 días).
- **Listening en inglés:** contrato de Reading con `segs` (`content/listen_en.json`, fuente en `tools/content_src/listening`, voz con `listen_audio.py`) y contexto en `listen_ctx_en.json`. Los `id` no se cambian. Level Check: 2 escuchas a 1x, sin transcripción ni pistas.
- **Bienvenida (`bv-*`, `bq-*`, `bp-*`):** una cosa por pantalla. Portada con el camino de los seis niveles, cuatro preguntas de un toque (para qué, qué mejorar, minutos, cuánto sabe), prueba opcional que empieza en ese nivel, resultado y un final con una sola puerta: Inicio. Nada de una frase de ejemplo repetida. En la prueba, al marcar se ve la correcta, por qué, y por qué no la elegida; se sigue con «Continuar». Omitir deja en A1 o en lo que ya respondió.
- **Marca:** blanco sobre negro, sin otro color. En la entrada y la portada toma el color del texto.
- **Voz cortada:** la conversación queda en «Mis conversaciones» como «Sin terminar». El borrador es solo texto.
- **Tacto:** 44 px de alto en pantallas táctiles.
- **Datos nuevos en `S`:** se unen con `SF_MERGE.push((m,nube,local)=>…)`.
- **Pantalla de video (`vs-*`):** orden de YouTube: video, título con nivel y una fila (Guardar, modo, Más). Línea anterior/siguiente y ±10 van sobre el video, a los lados, y se atenúan al reproducir; el centro y el borde inferior quedan libres para los controles y anuncios de YouTube. Lo demás va en `#drawer`. Desde 1000 px, los subtítulos van al lado. Si YouTube no carga, `ytLoad` prueba solo la otra dirección y luego ofrece «Cargar otra vez».
- **Listas de videos:** en el celular, filas con miniatura de 136 px. ★ = guardado. Guardar abre la lista de carpetas con «Nueva carpeta» ahí mismo.
- **Subtítulos:** YouTube, luego la letra si es una canción (`isSong`) y, si no hay, la IA empieza sola con un estado visible (`STV`). Nunca se muestra solo «no hay»: siempre queda un botón para seguir. Lo mismo en la ficha de palabra (`S.wai`).
- **Celular y PC:** cada pantalla tiene `cel.css` (hasta 800 px) y `pc.css` (desde 801 px) en `src/<pantalla>/`; ahí van los ajustes de cada aparato.
- **Guardar y Mi progreso (`src/avance`):** toda actividad de Speaking, Writing, Reading y Listening tiene «☆ Guardar». Cada habilidad abre «Guardados» y «Mi progreso» desde su menú. El progreso usa solo datos reales: compara las últimas notas con las anteriores (mínimo 4; menos de 5 puntos es «igual»). Lo guardado nunca se recorta de las listas (`kTrim`).
- **Desde cero** se abre desde Inicio (grande en A1, una línea en los demás niveles), no desde Gramática. «Clase de hoy» se quitó.

## Color por apartado (fijo)
- `src/base/colores.css` da a cada apartado su color propio (`--k-*`, versión oscura y clara). **No cambia con la paleta**: la paleta manda en el fondo y en el botón principal (`--a`).
- Una pantalla o tarjeta nueva usa `data-sk` (writing, speaking, listening, reading, practice, test, grammar, vocab, clases, games, tutor) y `var(--c)`.
- Verde y rojo sueltos siguen siendo solo «bien» y «mal».
- **Menús de las habilidades (`src/practica/menu.css`):** pestañas en píldora, una sola pieza grande de color con lo de hoy, y opciones sin caja (ícono en círculo, nombre y una línea) en cuatro bloques iguales. Guardados, Historial y Mi progreso van pequeños al pie. Nada de rectángulos con borde inferior.
