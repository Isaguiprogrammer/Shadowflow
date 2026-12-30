#!/usr/bin/env python3
"""Lecturas extra (botón «Dame una lectura nueva»): reading_extra/<nivel>.txt -> content/readx2_en.json, con las mismas reglas que reading_build.py.
Después: python3 tools/content_src/reading_audio.py"""
import json,sys,reading_build as RB
D={};er=[];src=RB.B
def parse(lv):
    RB.B=src/'_x';(src/'_x').mkdir(exist_ok=True)
    try:
        (RB.B/'reading').symlink_to(src/'reading_extra');return RB.parse(lv)
    finally:
        (src/'_x'/'reading').unlink(missing_ok=True);(src/'_x').rmdir();RB.B=src
for lv in RB.RULE:
    if (src/'reading_extra'/(lv.replace('+','p')+'.txt')).exists():
        D[lv]=parse(lv);er+=[e for e in RB.check(lv,D[lv]) if not e.endswith(' textos')]
base={t['id'] for l in json.loads((RB.R/'content/read_en.json').read_text(encoding='utf-8'))['levels'].values() for t in l};ids=[t['id'] for l in D.values() for t in l]
if len(ids)!=len(set(ids)) or base&set(ids):er.append('ids repetidos')
if er:sys.exit('\n'.join('✗ '+x for x in er))
(RB.R/'content/readx2_en.json').write_text(json.dumps({'v':1,'levels':D},ensure_ascii=False,separators=(',',':')),encoding='utf-8');print('OK',len(ids),'lecturas extra')
