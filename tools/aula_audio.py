"""Graba con una sola voz (Piper) todo lo que se oye en las clases de inglés → audio/aula/NN.bin.
Uso: node tools/aula_audio.js && python3 tools/aula_audio.py voz.onnx   (voz actual: en-us-lessac-medium)"""
import sys, os, re, json, struct, numpy as np, lameenc, warnings
warnings.filterwarnings('ignore')
from piper import PiperVoice, SynthesisConfig
v = PiperVoice.load(sys.argv[1]); SR = v.config.sample_rate
norm = lambda t: re.sub(r'\s+', ' ', t.lower().replace('’', "'").replace('‘', "'")).strip()
def mp3(text):
    a = np.concatenate([c.audio_int16_array for c in v.synthesize(text, SynthesisConfig(length_scale=1.1))])
    i = np.where(np.abs(a) > 500)[0]
    if len(i): a = a[max(0, i[0] - int(.05 * SR)): i[-1] + int(.15 * SR)]
    e = lameenc.Encoder(); e.set_bit_rate(32); e.set_in_sample_rate(SR); e.set_channels(1); e.set_quality(2)
    return bytes(e.encode(a.tobytes()) + e.flush())
idx, data = {}, bytearray()
for t in json.load(open('/tmp/aula.json', encoding='utf-8')):
    k = norm(t)
    if not k or k in idx: continue
    # huecos y barras no se leen
    say = re.sub(r'_+', ' blank ', t).replace(' / ', ', ').replace(' · ', ', ')
    if k == 'i': say = 'I.'
    b = mp3(say); idx[k] = [len(data), len(b)]; data += b
def bucket(w):
    h = 0
    for ch in w: h = (h * 31 + ord(ch)) & 0xFFFFFFFF
    return h % N
N = 512   # igual que AUN en src/base/audio-palabras.js
os.makedirs('audio/aula', exist_ok=True)
for x in range(N):
    i, d = {}, bytearray()
    for k, (o, l) in idx.items():
        if bucket(k) == x: i[k] = [len(d), l]; d += data[o:o + l]
    j = json.dumps(i, ensure_ascii=False, separators=(',', ':')).encode()
    open(f'audio/aula/{x:03d}.bin', 'wb').write(struct.pack('<I', len(j)) + j + bytes(d))
print(len(idx), 'audios', round(len(data) / 1e6, 1), 'MB · sube AUV en src/base/audio-palabras.js')
