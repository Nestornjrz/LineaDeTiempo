// Comprueba las «partes» de partes-biblia.js (escuchar por partes en apocalipsis.html) contra el texto y
// las marcas del audio de audio-biblia.js.
// Uso: node herramientas/validar-partes.cjs        (desde la carpeta del proyecto)
// Comprueba que el inicio de cada parte esté una sola vez en el texto de su versículo (en español y en
// inglés) y en orden; que su segundo caiga dentro del versículo en el MP3 y en orden, y que ninguna parte
// dure menos de MIN segundos. Termina con código 1 si encuentra errores.
const fs = require('fs');
const path = require('path');

const leer = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const AUDIO = new Function(leer('audio-biblia.js') + '\nreturn AUDIO_BIBLIA;')();
const PARTES = new Function(leer('partes-biblia.js') + '\nreturn PARTES_BIBLIA;')();
const MIN = 1;
const errores = [];
const error = m => errores.push(m);

let versos = 0, partes = 0;
for (const libro in PARTES) for (const cap in PARTES[libro]){
  const audio = AUDIO[libro] && AUDIO[libro][cap];
  if (!audio){ error(`${libro}:${cap}: ese capítulo no está en audio-biblia.js`); continue; }
  for (const v in PARTES[libro][cap]){
    const cortes = PARTES[libro][cap][v], donde = `${libro}:${cap}:${v}`;
    if (!audio.es.t[v - 1]){ error(`${donde}: el versículo no existe`); continue; }
    if (!Array.isArray(cortes) || !cortes.length){ error(`${donde}: no tiene cortes`); continue; }
    versos++; partes += cortes.length + 1;
    for (const [l, iTxt, iSeg] of [['es', 0, 2], ['en', 1, 3]]){
      const t = audio[l].t[v - 1], [ini, dur] = audio[l].v[v - 1];
      let pos = 0, seg = ini;
      cortes.forEach((c, k) => {
        if (!Array.isArray(c) || c.length !== 4 || typeof c[iTxt] !== 'string' || typeof c[iSeg] !== 'number'){ error(`${donde} (${l}): corte ${k + 1} mal formado`); return; }
        const p = t.indexOf(c[iTxt]);
        if (p <= 0 || t.indexOf(c[iTxt], p + 1) >= 0) error(`${donde} (${l}): «${c[iTxt]}» no está una sola vez en el texto (o es el principio)`);
        else if (p <= pos) error(`${donde} (${l}): «${c[iTxt]}» está antes que el corte anterior`);
        else pos = p;
        if (c[iSeg] - seg < MIN) error(`${donde} (${l}): la parte ${k + 1} dura ${(c[iSeg] - seg).toFixed(2)} s`);
        seg = c[iSeg];
      });
      if (ini + dur - seg < MIN) error(`${donde} (${l}): la última parte dura ${(ini + dur - seg).toFixed(2)} s (o el corte se sale del versículo)`);
    }
  }
}

if (errores.length){
  console.log(`${errores.length} error(es):`);
  for (const e of errores) console.log(' - ' + e);
  process.exit(1);
}
console.log(`Partes sin errores: ${versos} versículos divididos en ${partes} partes.`);
