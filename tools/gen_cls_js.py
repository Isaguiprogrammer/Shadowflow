"""python3 gen_cls_js.py fr a1 -> tools/fr_cls_a1.js desde content_src/fr_new_a1*.py (lista NEW). Valida con build.chk_q."""
import sys, glob, os, json, importlib.util
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'content_src'))
from build import chk_q
lang, lv = sys.argv[1], sys.argv[2]
out = []
for f in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'content_src', f'{lang}_new_{lv}*.py'))):
    sp = importlib.util.spec_from_file_location('m', f); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
    for (cid, ic, t, form, why, c, e, k, r, q) in m.NEW:
        assert len(c) >= 2 and all(len(s) == 4 and len(s[2]) >= 2 for s in c), cid
        assert len(q) >= 8, (cid, len(q))
        for qq in q: chk_q(qq, cid)
        out.append({'id': cid, 'lv': lv.upper(), 'ic': ic, 't': t, 'f': form, 'why': why, 'c': c, 'e': e, 'k': k, 'r': r, 'q': q})
js = f'/* {lang.upper()} {lv.upper()}: clases nuevas (generado por gen_cls_js.py) */\nCOURSES.{lang}=COURSES.{lang}||[];\n' + ''.join('COURSES.%s.push(%s);\n' % (lang, json.dumps(o, ensure_ascii=False)) for o in out)
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), f'{lang}_cls_{lv}.js'), 'w', encoding='utf8').write(js)
print(len(out), 'clases', lang, lv)
