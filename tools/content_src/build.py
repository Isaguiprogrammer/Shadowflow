"""Junta los archivos de contenido escritos a mano y genera content/<lang>.json validado."""
import json, sys, glob, importlib.util, re, os

def tok(s): return [w for w in re.sub(r'[.!?。！？]+$', '', s).split() if w]

def chk_q(q, where):
    t = q[0]
    if t == 'mc':
        assert len(q) == 5 and '___' in q[1] and len(q[2]) >= 2 and 0 <= q[3] < len(q[2]), (where, q)
        assert len(set(q[2])) == len(q[2]), (where, 'opciones repetidas', q)
    elif t == 'gap':
        assert len(q) == 4 and '___' in q[1] and q[2] and all(q[2]), (where, q)
    elif t == 'fix':
        assert len(q) == 5 and q[2] and q[2] in q[1] and q[3], (where, q)
    elif t == 'ord':
        assert len(q) == 3 and 3 <= len(tok(q[1])) <= 10, (where, len(tok(q[1])), q)
    else:
        raise AssertionError((where, 'tipo', q))

def build(lang):
    out = {'g': {}, 'x': {}, 'v': {}, 'e': {}}
    for f in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), f'{lang}_*.py'))):
        sp = importlib.util.spec_from_file_location('m', f); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
        for cid, c in getattr(m, 'CLS', {}).items():
            if 'c' in c:
                assert len(c['c']) >= 2 and all(len(s) == 4 and s[2] for s in c['c']), (cid, 'secciones')
                for qq in c['q']: chk_q(qq, cid)
                assert len(c['q']) >= 6, (cid, 'pocas preguntas')
                out['g'][cid] = {'why': c['why'], 'c': c['c'], 'e': c['e'], 'k': c['k'], 'r': c['r'], 'q': c['q']}
            if 'x' in c:
                for qq in c['x']: chk_q(qq, cid + ' extra')
                assert len(c['x']) >= 6, (cid, 'pocas extra')
                out['x'][cid] = {'q': c['x']}
        for key, (intro, items) in getattr(m, 'VOC', {}).items():
            lv, u = key.split(':')
            assert len(items) >= 8, (key, len(items))
            out['v'][key] = {'intro': intro, 'items': [
                {'w': w, 'es': es, 'ipa': py, 'ex': ex, 'exes': exes, 'type': 'phrase' if (' ' in w or len(w) > 4 and lang in ('zh', 'ja')) else 'word', 'src': 'c', 'lv': lv, 'unit': int(u)}
                for (w, py, es, ex, exes) in items]}
        for lv, packs in getattr(m, 'EXM', {}).items():
            for p in packs:
                for part in ('read', 'lis'):
                    assert p[part]['txt'] and len(p[part]['q']) >= 4, (lv, part)
                    for q in p[part]['q']: assert 0 <= q[2] < len(q[1]), (lv, q)
                for k in ('mc', 'gap', 'fix'):
                    for qq in p[k]: chk_q(qq, lv + ' examen')
                out['e'].setdefault(lv, []).append(p)
    json.dump(out, open(f'/home/claude/shadowflow/content/{lang}.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(lang, 'clases', len(out['g']), 'extra', len(out['x']), 'vocab', len(out['v']), 'examenes', sum(len(v) for v in out['e'].values()))

if __name__ == '__main__':
    import os; os.makedirs('/home/claude/shadowflow/content', exist_ok=True); build(sys.argv[1])
