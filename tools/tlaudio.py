"""Genera los paquetes de audio de un idioma con Piper (gratis, sin internet una vez descargada la voz).
Uso: python tools/tlaudio.py <codigo> <voz.onnx> [num_palabras]
Salida: audio/<codigo>/00.bin … 31.bin + manifest.json  (mismo formato que los paquetes del inglés)."""
import sys, os, re, json, struct, time, warnings, numpy as np, lameenc
warnings.filterwarnings('ignore')
from piper import PiperVoice
NB = 32
def bucket(w):
    h = 0
    for ch in w: h = (h * 31 + ord(ch)) & 0xFFFFFFFF
    return h % NB
def words(code, n):
    src = open(f'lib/freq/{code}.js', encoding='utf-8').read()
    lst = json.loads(src[src.index('="') + 1: src.rindex('"') + 1])
    out, seen = [], set()
    for w in lst.split('\n'):
        w = w.strip().lower()
        if not w or w in seen or len(w) > 24 or re.search(r'[0-9_@#/\\<>]', w): continue
        if not re.search(r'\w', w): continue
        seen.add(w); out.append(w)
        if len(out) >= n: break
    return out
def main():
    code, model = sys.argv[1], sys.argv[2]; n = int(sys.argv[3]) if len(sys.argv) > 3 else 8000
    v = PiperVoice.load(model); SR = v.config.sample_rate
    def synth(t):
        ch = [c.audio_int16_array if hasattr(c, 'audio_int16_array') else np.frombuffer(c.audio_int16_bytes, dtype=np.int16) for c in v.synthesize(t)]
        a = np.concatenate(ch) if ch else np.zeros(1, dtype=np.int16)
        idx = np.where(np.abs(a) > 600)[0]
        if len(idx): a = a[max(0, idx[0] - int(.03 * SR)): min(len(a), idx[-1] + int(.08 * SR))]
        return a
    def mp3(a):
        e = lameenc.Encoder(); e.set_bit_rate(24); e.set_in_sample_rate(SR); e.set_channels(1); e.set_quality(2)
        return e.encode(a.tobytes()) + e.flush()
    ws = words(code, n)
    EL = {'fr': ["l'", "d'", "j'", "n'", "qu'", "c'", "s'", "m'", "t'"], 'it': ["l'", "d'", "un'", "all'", "dell'", "nell'", "dall'", "sull'"]}
    if code in EL:
        base = [w for w in ws[:2500] if re.match(r"^[aeiouhàâéèêëîïôûùüœy]", w) and "'" not in w][:1500]
        have = set(ws); ws += [p + w for w in base for p in EL[code] if p + w not in have]
    packs = [dict() for _ in range(NB)]; t = time.time(); ok = 0
    for i, w in enumerate(ws):
        try:
            b = mp3(synth(w))
            if len(b) > 200: packs[bucket(w)][w] = b; ok += 1
        except Exception as ex: print('ERR', w, ex, file=sys.stderr)
        if i % 500 == 0: print(code, i, len(ws), round(time.time() - t), 's', flush=True)
    od = f'audio/{code}'; os.makedirs(od, exist_ok=True); total = 0
    for k, p in enumerate(packs):
        idx, data, off = {}, bytearray(), 0
        for w, b in p.items(): idx[w] = [off, len(b)]; data += b; off += len(b)
        j = json.dumps(idx, ensure_ascii=False, separators=(',', ':')).encode()
        blob = struct.pack('<I', len(j)) + j + bytes(data); total += len(blob)
        open(f'{od}/{k:02d}.bin', 'wb').write(blob)
    json.dump({'v': time.strftime('%Y%m%d%H%M'), 'n': ok, 'nb': NB, 'voice': os.path.basename(model)}, open(f'{od}/manifest.json', 'w'))
    print(code, 'listo', ok, 'palabras', round(total / 1e6, 1), 'MB', round(time.time() - t), 's')
if __name__ == '__main__': main()
