#!/bin/bash
# Prueba completa: solo para cambios grandes. Para uno pequeño usa ver.js
cd "$(dirname "$0")/../.."; export PORT=8797; mkdir -p /tmp/sf; node tools/pruebas/servidor.js $PORT >/dev/null & S=$!; sleep 1; F=0
for t in menus pantallas sincronizacion video video-sin-red listening recorrido cero voz letras phrasal phrasal-metodo dilo habilidades bienvenida ruta voz-propia voz-frases conversacion orden solo-ingles imagenes; do timeout 400 node tools/pruebas/$t.js >/tmp/sf/$t.log 2>&1; c=$?; m=$(grep -c "^MAL\|VACIA" /tmp/sf/$t.log); [ $c = 0 ] && [ $m = 0 ] && echo "BIEN $t" || { F=1; echo "MAL  $t ($m fallos, código $c) → /tmp/sf/$t.log"; grep "^MAL\|VACIA\|Error" /tmp/sf/$t.log | head -5 | cut -c1-220; }; done
kill $S; exit $F
