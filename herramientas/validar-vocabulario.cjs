// Comprueba el vocabulario de vocabulario.js (pestaña «Escuchar» de apocalipsis.html y juego
// «Vocabulario de Apocalipsis» de juegos.html) contra el texto de cada versículo de audio-biblia.js.
// Uso (desde la carpeta del proyecto):
//   node herramientas/validar-vocabulario.cjs              comprueba vocabulario.js
//   node herramientas/validar-vocabulario.cjs lista.json   comprueba una lista aparte, con la forma
//                                                          {"<capítulo>": [[español, inglés, versículo], …]}
// Comprueba que cada palabra (o expresión) esté tal cual, como palabra entera, en el texto de su
// versículo (en español, la TNM 2019; en inglés, la NWT 2013), sin importar mayúsculas; que el
// capítulo tenga audio; que no se repita una palabra en el mismo capítulo, y que cada capítulo tenga
// entre MIN y MAX parejas. Que el inglés sea la traducción del español en ese versículo hay que
// comprobarlo leyendo los dos textos. Termina con código 1 si encuentra errores.
const fs = require('fs');
const path = require('path');

const leer = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const AUDIO = new Function(leer('audio-biblia.js') + '\nreturn AUDIO_BIBLIA;')();
const MIN = 10, MAX = 16;
const errores = [];
const error = m => errores.push(m);

let vocab;
if (process.argv[2]) vocab = {66: JSON.parse(fs.readFileSync(process.argv[2], 'utf8'))};
else vocab = new Function(leer('vocabulario.js') + '\nreturn VOCABULARIO;')();

// Minúsculas, sin el acento de pronunciación de los nombres en inglés (ʹ) y con un solo tipo de apóstrofo
const normal = s => s.normalize('NFC').toLowerCase().replace(/ʹ/g, '').replace(/[’‘]/g, "'");
const escapar = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// La palabra entera: ni una letra antes ni una después
const esta = (texto, palabra) => new RegExp(`(?<![\\p{L}\\p{N}])${escapar(normal(palabra))}(?![\\p{L}\\p{N}])`, 'u').test(normal(texto));

let total = 0;
for (const libro in vocab){
  for (const cap in vocab[libro]){
    const lista = vocab[libro][cap], donde = `${libro}:${cap}`;
    const audio = AUDIO[libro] && AUDIO[libro][cap];
    if (!audio){ error(`${donde}: ese capítulo no está en audio-biblia.js`); continue; }
    if (!Array.isArray(lista) || lista.length < MIN || lista.length > MAX) error(`${donde}: tiene ${lista && lista.length} parejas (deben ser de ${MIN} a ${MAX})`);
    const vistos = {es:new Map(), en:new Map()};
    for (const par of lista){
      total++;
      if (!Array.isArray(par) || par.length !== 3){ error(`${donde}: pareja mal formada ${JSON.stringify(par)}`); continue; }
      const [es, en, v] = par;
      const q = `${donde}:${v} «${es}» / «${en}»`;
      if (typeof es !== 'string' || typeof en !== 'string' || !es.trim() || !en.trim() || es !== es.trim() || en !== en.trim()){ error(`${q}: palabras vacías o con espacios de más`); continue; }
      if (!Number.isInteger(v) || v < 1 || v > audio.es.t.length){ error(`${q}: el versículo no existe`); continue; }
      if (!esta(audio.es.t[v - 1], es)) error(`${q}: «${es}» no está en el texto en español del versículo`);
      if (!esta(audio.en.t[v - 1], en)) error(`${q}: «${en}» no está en el texto en inglés del versículo`);
      if (normal(es) === normal(en)) error(`${q}: es la misma palabra en los dos idiomas`);
      for (const [l, w] of [['es', es], ['en', en]]){
        const k = normal(w);
        if (vistos[l].has(k)) error(`${q}: «${w}» ya está en el capítulo (${vistos[l].get(k)})`);
        else vistos[l].set(k, `versículo ${v}`);
      }
    }
  }
}

if (errores.length){
  console.log(`${errores.length} error(es):`);
  for (const e of errores) console.log(' - ' + e);
  process.exit(1);
}
console.log(`Vocabulario sin errores: ${total} parejas.`);
