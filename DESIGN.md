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
