#!/usr/bin/env python3
"""Valida cards.txt y crea content/cards_en.json (cartas de Inicio y frases para repetir).
Uso: python3 tools/content_src/cards/build.py"""
import json, os, re, sys
H = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(H, '../../../content/cards_en.json')
LV = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']; cards, rep, ids, bad = [], {l: [] for l in LV}, set(), []
slug = lambda s: re.sub(r'[^a-z0-9]+', '-', s.lower().replace("'", '')).strip('-')
for n, ln in enumerate(open(os.path.join(H, 'cards.txt'), encoding='utf-8'), 1):
    ln = ln.strip()
    if not ln or ln[0] == '#': continue
    f = [x.strip() for x in ln.split('|')]
    if f[1] not in LV or not all(f): bad.append((n, 'campo vacío o nivel')); continue
    if f[0] == 'r':
        if len(f) != 4: bad.append((n, 'faltan campos')); continue
        rep[f[1]].append(f[2:]); continue
    if f[0] not in 'xc' or len(f) != 7: bad.append((n, 'faltan campos')); continue
    i = slug(f[2])
    if i in ids: bad.append((n, 'repetida: ' + i))
    ids.add(i)
    if len(f[6]) > 170: bad.append((n, 'nota larga: %d' % len(f[6])))
    if re.search(r'\b(coger|cogió|cogerl|vale,|aparcar)\b', ln, re.I): bad.append((n, 'español de España'))
    cards.append(dict(id=i, k=f[0], l=f[1], en=f[2], es=f[3], ex=f[4], exs=f[5], n=f[6]))
for l in LV:
    if len(rep[l]) < 10: bad.append((0, 'frases de ' + l))
if len(cards) < 120: bad.append((0, 'menos de 120 cartas'))
if bad: print(*bad, sep='\n'); sys.exit(1)
json.dump({'v': 1, 'cards': cards, 'rep': rep}, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(cards), 'cartas,', sum(map(len, rep.values())), 'frases,', os.path.getsize(OUT), 'bytes')
