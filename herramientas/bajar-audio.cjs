// Baja de jw.org los tiempos de cada versículo del audio de la Traducción del Nuevo Mundo
// (en español y en inglés) y los guarda en audio-biblia.js, que usa la pestaña «Escuchar» de
// apocalipsis.html.
//
// Uso (desde la carpeta del proyecto):
//   node herramientas/bajar-audio.cjs 66 1        baja Apocalipsis 1
//   node herramientas/bajar-audio.cjs 66 2 3      baja Apocalipsis 2 y 3
//   node herramientas/bajar-audio.cjs --comprobar solo comprueba audio-biblia.js, sin conexión
//
// No se baja el audio: solo la dirección de cada MP3 (que se escucha desde jw.org) y, de cada
// versículo, dónde empieza y cuánto dura. Son las marcas que trae el propio audio de jw.org.
// Los capítulos que ya estaban en audio-biblia.js se conservan. Termina con código 1 si hay errores.
const fs = require('fs');
const path = require('path');

const ARCHIVO = path.join(__dirname, '..', 'audio-biblia.js');
const IDIOMAS = {es:'S', en:'E'};   // código de idioma de jw.org
const API = (libro, cap, l) => 'https://b.jw-cdn.org/apis/pub-media/GETPUBMEDIALINKS?pub=nwt&output=json&fileformat=MP3&alllangs=0'
  + `&langwritten=${l}&booknum=${libro}&track=${cap}`;

// Versículos de cada capítulo, para comprobar que no falte ninguno (por ahora, solo Apocalipsis)
const apSrc = fs.readFileSync(path.join(__dirname, '..', 'apocalipsis.js'), 'utf8');
const VERSICULOS = {66: new Function(apSrc + '\nreturn AP_CAPS;')()};

const segundos = t => { const [h, m, s] = t.split(':'); return Math.round((+h * 3600 + +m * 60 + +s) * 1000) / 1000; };

function leer(){
  if (!fs.existsSync(ARCHIVO)) return {};
  return new Function(fs.readFileSync(ARCHIVO, 'utf8') + '\nreturn AUDIO_BIBLIA;')();
}

function comprobar(datos){
  const errores = [];
  for (const [libro, caps] of Object.entries(datos)){
    for (const [cap, idiomas] of Object.entries(caps)){
      const n = VERSICULOS[libro] && VERSICULOS[libro][cap - 1];
      for (const l of Object.keys(IDIOMAS)){
        const a = idiomas[l], quien = `libro ${libro}, capítulo ${cap} (${l})`;
        if (!a) { errores.push(`${quien}: falta el audio`); continue; }
        if (!/^https:\/\/[\w.-]+\.jw-cdn\.org\/.+\.mp3$/.test(a.u)) errores.push(`${quien}: dirección rara: ${a.u}`);
        if (n && a.v.length !== n) errores.push(`${quien}: tiene ${a.v.length} versículos y deberían ser ${n}`);
        let fin = 0;
        a.v.forEach(([ini, dur], i) => {
          if (!(dur > 0.5)) errores.push(`${quien}, versículo ${i + 1}: dura ${dur} s`);
          if (ini < fin - 0.05) errores.push(`${quien}, versículo ${i + 1}: empieza antes de que termine el anterior`);
          fin = ini + dur;
        });
        if (fin > a.d + 0.5) errores.push(`${quien}: el último versículo termina después del audio`);
      }
    }
  }
  return errores;
}

async function bajar(libro, cap){
  const out = {};
  for (const [l, code] of Object.entries(IDIOMAS)){
    const res = await fetch(API(libro, cap, code));
    if (!res.ok) throw new Error(`jw.org respondió ${res.status} (libro ${libro}, capítulo ${cap}, ${l})`);
    const j = await res.json();
    const mp3 = (j.files && j.files[code] && j.files[code].MP3 || [])[0];
    if (!mp3 || !mp3.markers) throw new Error(`no hay audio con marcas (libro ${libro}, capítulo ${cap}, ${l})`);
    const marcas = [...mp3.markers.markers].sort((a, b) => a.verseNumber - b.verseNumber);
    marcas.forEach((m, i) => { if (m.verseNumber !== i + 1) throw new Error(`falta la marca del versículo ${i + 1} (libro ${libro}, capítulo ${cap}, ${l})`); });
    out[l] = {u:mp3.file.url, d:Math.round(mp3.duration * 1000) / 1000, v:marcas.map(m => [segundos(m.startTime), segundos(m.duration)])};
  }
  return out;
}

function escribir(datos){
  const lineas = [];
  for (const libro of Object.keys(datos).sort((a, b) => a - b)){
    lineas.push(`  ${libro}: {`);
    for (const cap of Object.keys(datos[libro]).sort((a, b) => a - b)){
      lineas.push(`    ${cap}: {`);
      for (const l of Object.keys(IDIOMAS)){
        const a = datos[libro][cap][l];
        lineas.push(`      ${l}: {u:'${a.u}', d:${a.d},`);
        lineas.push(`        v:[${a.v.map(([i, d]) => `[${i},${d}]`).join(',')}]},`);
      }
      lineas.push('    },');
    }
    lineas.push('  },');
  }
  fs.writeFileSync(ARCHIVO, `/* Audio de la Traducción del Nuevo Mundo (jw.org), versículo por versículo.
   Lo genera herramientas/bajar-audio.cjs: no lo cambies a mano.
   AUDIO_BIBLIA[libro][capítulo][idioma] = {u, d, v}
     u  la dirección del MP3 del capítulo en jw.org (el audio se escucha desde allí, no se copia)
     d  lo que dura el MP3, en segundos
     v  de cada versículo, [dónde empieza, cuánto dura], en segundos (las marcas del audio de jw.org)
   Idiomas: es = Traducción del Nuevo Mundo (revisión del 2019); en = New World Translation (2013 Revision). */
const AUDIO_BIBLIA = {
${lineas.join('\n')}
};
`);
}

(async () => {
  const args = process.argv.slice(2);
  const datos = leer();
  if (args[0] !== '--comprobar'){
    const [libro, ...caps] = args.map(Number);
    if (!libro || !caps.length || caps.some(c => !Number.isInteger(c) || c < 1)) {
      console.error('Uso: node herramientas/bajar-audio.cjs <libro> <capítulo> [capítulo…]   (p. ej., 66 1)');
      process.exit(1);
    }
    for (const cap of caps){
      (datos[libro] = datos[libro] || {})[cap] = await bajar(libro, cap);
      console.log(`Libro ${libro}, capítulo ${cap}: ${datos[libro][cap].es.v.length} versículos en español y ${datos[libro][cap].en.v.length} en inglés`);
    }
  }
  const errores = comprobar(datos);
  if (errores.length){ console.error(errores.join('\n')); process.exit(1); }
  if (args[0] !== '--comprobar') escribir(datos);
  const n = Object.values(datos).reduce((s, c) => s + Object.keys(c).length, 0);
  console.log(`audio-biblia.js: ${n} capítulo(s), sin errores.`);
})().catch(e => { console.error('Error: ' + e.message); process.exit(1); });
