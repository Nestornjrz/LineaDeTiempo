"""Busca en el audio de un capítulo el segundo en que empieza cada «parte» de un versículo.
Lo llama herramientas/partes-audio.cjs; no hace falta usarlo solo.
Uso: python -I partes-audio.py <entrada.json> <salida.json>

entrada.json: {"modelos": carpeta para el modelo de Whisper, "es"/"en": {"mp3": archivo, "versos": {v: {ini, dur,
largo, pos, marcas}}}}: de cada versículo, dónde empieza y cuánto dura en el MP3, el largo de su texto, dónde empieza
cada parte en el texto y sus primeras palabras.

Cómo lo hace: Whisper (faster-whisper, modelo «small») reconoce las palabras del capítulo con su segundo; se busca la
palabra con la que empieza la parte dentro del versículo y, como Whisper suele poner el comienzo unas décimas antes
(a veces dentro del silencio), el corte va en la mitad de la pausa en la que cae la palabra o que está pegada a ella.
Si no hay pausa, un poco antes de la palabra. Las pausas son los tramos de más de 0,08 s que están 30 dB por debajo
del nivel de la voz.

Necesita: pip install faster-whisper miniaudio numpy (el MP3 se lee con miniaudio porque algunas versiones de PyAV no
funcionan con faster-whisper). Para no instalarlo en el Python del sistema: pip install --target <carpeta> … y
PYTHONPATH=<carpeta>. El modelo (unos 500 MB) se baja la primera vez."""
import sys, json, re, unicodedata
import numpy as np, miniaudio

SR, FR = 16000, 0.01


def leer_audio(mp3):
    d = miniaudio.decode_file(mp3, output_format=miniaudio.SampleFormat.FLOAT32, nchannels=1, sample_rate=SR)
    return np.asarray(d.samples, dtype=np.float32)


def nivel_db(x):
    n = int(SR * FR)
    k = len(x) // n
    return 20 * np.log10(np.sqrt(np.mean(x[:k * n].reshape(k, n) ** 2, axis=1) + 1e-12))


def pausas(db, ini, fin, umbral, minimo=0.08):
    a, b = int(ini / FR), int(fin / FR)
    sil = db[a:b] < umbral
    res, i = [], 0
    while i < len(sil):
        if sil[i]:
            j = i
            while j < len(sil) and sil[j]:
                j += 1
            if (j - i) * FR >= minimo:
                res.append(((a + i) * FR, (a + j) * FR))
            i = j
        else:
            i += 1
    return res


def norm(s):
    s = unicodedata.normalize('NFD', s.lower().replace('ʹ', '').replace('·', ''))
    return re.sub(r'[^a-zñ0-9]', '', ''.join(c for c in s if unicodedata.category(c) != 'Mn'))


def parecido(a, b):
    if not a or not b:
        return 0
    prev = list(range(len(b) + 1))
    for i, ca in enumerate(a, 1):
        cur = [i]
        for j, cb in enumerate(b, 1):
            cur.append(min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (ca != cb)))
        prev = cur
    return 1 - prev[-1] / max(len(a), len(b))


def main():
    from faster_whisper import WhisperModel
    entrada = json.load(open(sys.argv[1], encoding='utf-8'))
    modelo = WhisperModel('small', device='cpu', compute_type='int8', download_root=entrada['modelos'])
    salida = {}
    for l in ('es', 'en'):
        x = leer_audio(entrada[l]['mp3'])
        segs, _ = modelo.transcribe(x, language=l, word_timestamps=True, beam_size=5, vad_filter=False)
        pal = [(norm(w.word), w.start) for s in segs for w in s.words]
        pal = [p for p in pal if p[0]]
        db = nivel_db(x)
        umbral = np.percentile(db, 90) - 30
        salida[l] = {}
        for v, d in entrada[l]['versos'].items():
            ini, fin = d['ini'], d['ini'] + d['dur']
            ps = pausas(db, ini, fin, umbral)
            ws = [p for p in pal if ini - 0.6 <= p[1] <= fin + 0.3]
            res = []
            for pos, marca in zip(d['pos'], d['marcas']):
                esperado = ini + d['dur'] * pos / d['largo']
                mw = [m for m in (norm(w) for w in marca.split()) if m][:3]
                cand = []
                for i in range(len(ws)):
                    sc = sum(parecido(mw[j], ws[i + j][0]) for j in range(len(mw)) if i + j < len(ws)) / len(mw)
                    cand.append((sc - 0.05 * abs(ws[i][1] - esperado), sc, ws[i][1], ' '.join(w[0] for w in ws[i:i + len(mw)])))
                cand.sort(reverse=True)
                if not cand or cand[0][1] < 0.6:
                    res.append({'t': None, 'oido': cand[0][3] if cand else ''})
                    continue
                _, sc, tw, oido = cand[0]
                dist = lambda p0, p1: max(p0 - tw, tw - p1, 0)
                cerca = [(dist(p0, p1), -(p1 - p0), p0, p1) for p0, p1 in ps if p0 - 0.35 <= tw <= p1 + 0.3]
                if cerca:
                    _, _, p0, p1 = min(cerca)
                    t, pausa = (p0 + p1) / 2, p1 - p0
                else:
                    t, pausa = tw - 0.08, 0
                res.append({'t': round(t, 2), 'palabra': round(tw, 2), 'pausa': round(pausa, 2), 'parecido': round(sc, 2), 'oido': oido})
            salida[l][v] = res
    json.dump(salida, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False)


if __name__ == '__main__':
    main()
