"""python3 gen_exr.py fr -> tools/mon_fr_0exr.js (textos de examen desde content/<lang>.json)"""
import json, sys, os
lang = sys.argv[1]
R = os.path.dirname(os.path.abspath(__file__))
d = json.load(open(os.path.join(R, '..', 'content', lang + '.json'), encoding='utf8'))
js = f'/* {lang}: textos de examen por nivel (de content/{lang}.json) */\nMON.{lang}=MON.{lang}||{{}};MON_X.{lang}=MON_X.{lang}||{{}};EXRX.{lang}=EXRX.{lang}||{{}};\n'
for lv, packs in d['e'].items():
    js += f'EXRX.{lang}.{lv}=' + json.dumps({'read': [dict(t=p['read']['t'], txt=p['read']['txt'], q=p['read']['q']) for p in packs], 'lis': [dict(t=p['lis']['t'], txt=p['lis']['txt'], q=p['lis']['q']) for p in packs]}, ensure_ascii=False) + ';\n'
open(os.path.join(R, f'mon_{lang}_0exr.js'), 'w', encoding='utf8').write(js)
print('ok', list(d['e']))
