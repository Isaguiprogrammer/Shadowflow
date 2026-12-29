#!/bin/bash
# bash tools/publicar.sh 27 "Qué cambió"      arma, revisa el código y publica la Beta 27
set -e
cd "$(dirname "$0")/.."; N=$1; [[ "$N" =~ ^[0-9]+[a-z]?$ && -n "$2" ]] || { echo 'uso: publicar.sh 27 "mensaje"'; exit 1; }
for b in rp wp; do [ -f tools/content_src/${b}_build.py ] && python3 tools/content_src/${b}_build.py >/dev/null; done
python3 tools/content_src/reading_build.py | tail -1; python3 tools/content_src/listen_build.py | tail -1
O=$(grep -rhoE "ShadowFlow <small>[^<]*" src | head -1 | sed 's/.*>//'); [ -n "$O" ]
grep -rlE "$O|LIBCV='" src --include=*.html --include=*.js | xargs sed -i "s/<small>$O</<small>Beta $N</;s/ShadowFlow $O</ShadowFlow Beta $N</;s/LIBCV='[0-9a-z]*'/LIBCV='beta$N'/"
sed -i "s/shadowflow-v[0-9a-z]*'/shadowflow-vbeta$N'/" sw.js
python3 tools/armar.py; [ -d node_modules ] || npm i --silent; node tools/revisar.js
[ "$(grep -c "LIBCV='beta$N'" index.html)" = 1 ] && grep -q "<small>Beta $N<" index.html
git add -A; git status --short | grep -E "\.(png|jpg)$" && { echo 'Hay capturas sueltas: quítalas'; exit 1; }
git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -q -m "Beta $N: $2

Co-Authored-By: Claude <noreply@anthropic.com>"; git push origin HEAD:refs/heads/main 2>&1 | grep -v remote | tail -1
