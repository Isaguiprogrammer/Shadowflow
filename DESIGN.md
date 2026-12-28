# ShadowFlow: sistema visual «Subtítulo»

La app gira en torno a subtítulos que se iluminan mientras alguien habla. De ahí sale todo.

- **Color:** tinta (`--bg`, `--p`, `--p2`, `--p3`) y un solo acento, amarillo subtítulo (`--a`). Verde y rojo solo significan bien o mal. Sin degradados de color ni brillos.
- **Amarillo sólido** = la acción principal de la pantalla (`button.on`, `.og-cta`). Una por bloque.
- **Seleccionado** = texto resaltado (`--sel` de fondo, `--at` de letra). Nunca amarillo sólido.
- **Se toca = borde ámbar (`--tap`) + relleno (`--btn`) + canto inferior.** Sin borde = solo información. Nada pulsable puede parecer texto suelto.
- **Listas** (`.ue-list`, `.hm-tile`, `.ls-card`, `.rp-card`): botones con borde y flecha a la derecha.
- **Retroceder:** `#nvbk` arriba a la izquierda en todas las pantallas salvo Inicio. Si la pantalla trae su propia salida (`.cl-head`), se usa esa. El «atrás» del celular hace lo mismo (`nvBack`).
- **Letra:** Atkinson Hyperlegible Next con cero sin barra (`tools/icons/plain_zero.py`). `--f` siempre empieza por `SF Icons`.
- **Íconos:** Phosphor. Los emojis del código se dibujan como íconos con `lib/fonts/sf-icons.woff2`. Para uno nuevo, añade una línea a `tools/icons/map.txt`, ejecuta `build_font.py <assets de @phosphor-icons/core>` y copia el `unicode-range` que imprime al `@font-face` de `index.html`.
- **Títulos:** sin ícono delante, sin mayúsculas forzadas.
- **Pizarra** (`#learn.lwon`): siempre oscura, también con el tema claro.
