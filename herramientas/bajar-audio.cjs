// Baja de jw.org los tiempos de cada versículo del audio de la Traducción del Nuevo Mundo
// (en español y en inglés) y, de wol.jw.org, el texto de cada versículo, y los guarda en
// audio-biblia.js, que usa la pestaña «Escuchar» de apocalipsis.html.
//
// Uso (desde la carpeta del proyecto):
//   node herramientas/bajar-audio.cjs 66 1        baja Apocalipsis 1
//   node herramientas/bajar-audio.cjs 66 2 3      baja Apocalipsis 2 y 3
//   node herramientas/bajar-audio.cjs --comprobar solo comprueba audio-biblia.js, sin conexión
//
// No se baja el audio: solo la dirección de cada MP3 (que se escucha desde jw.org) y, de cada
// versículo, dónde empieza y cuánto dura (las marcas que trae el propio audio de jw.org) y su texto,
// letra por letra, sin las notas (*) ni las referencias (+). Si un versículo empieza un párrafo nuevo
// por dentro (p. ej., Apocalipsis 1:4), el texto lleva un salto de línea. El texto en español se
// compara con el que ya está en referencias-tnm.js.
// Los capítulos que ya estaban en audio-biblia.js se conservan. Termina con código 1 si hay errores.
const fs = require('fs');
const path = require('path');

const ARCHIVO = path.join(__dirname, '..', 'audio-biblia.js');
const IDIOMAS = {es:'S', en:'E'};   // código de idioma de jw.org
// El capítulo en wol.jw.org: la TNM 2019 en español y la NWT (2013) en inglés, las ediciones del audio
const WOL = {es:(libro, cap) => `https://wol.jw.org/es/wol/b/r4/lp-s/nwt/${libro}/${cap}`,
             en:(libro, cap) => `https://wol.jw.org/en/wol/b/r1/lp-e/nwtsty/${libro}/${cap}`};
const API = (libro, cap, l) => 'https://b.jw-cdn.org/apis/pub-media/GETPUBMEDIALINKS?pub=nwt&output=json&fileformat=MP3&alllangs=0'
  + `&langwritten=${l}&booknum=${libro}&track=${cap}`;

// Versículos de cada capítulo, para comprobar que no falte ninguno (por ahora, solo Apocalipsis)
const apSrc = fs.readFileSync(path.join(__dirname, '..', 'apocalipsis.js'), 'utf8');
const VERSICULOS = {66: new Function(apSrc + '\nreturn AP_CAPS;')()};
// Textos de Apocalipsis ya comprobados (las referencias de la TNM dentro del libro), para comparar
const refSrc = fs.readFileSync(path.join(__dirname, '..', 'referencias-tnm.js'), 'utf8');
const YA_COMPROBADOS = {};
for (const [, , destinos] of new Function(refSrc + '\nreturn REFERENCIAS_TNM;')())
  for (const [libro, ref, texto] of destinos) if (libro === 66 && /^\d+:\d+$/.test(ref)) YA_COMPROBADOS[ref] = texto;

// Los versículos de un capítulo en el HTML de wol.jw.org. Cada versículo es uno o más
// <span id="v<libro>-<cap>-<vers>-<parte>" class="v">; si entre dos partes empieza un <p>, es un párrafo nuevo.
function versiculosWol(html, libro, cap){
  const partes = [];
  const re = new RegExp(`<span id="v${libro}-${cap}-(\\d+)-(\\d+)" class="v">`, 'g');
  let m, finAnterior = 0;
  while ((m = re.exec(html))){
    const tag = /<(\/?)span\b[^>]*>/g;   // el final del span, contando los <span> de dentro
    tag.lastIndex = re.lastIndex;
    let prof = 1, t;
    while (prof && (t = tag.exec(html))) prof += t[1] ? -1 : 1;
    if (!t) throw new Error(`HTML inesperado en el versículo ${cap}:${m[1]}`);
    partes.push({v:+m[1], parte:+m[2], nuevoP:/<p\b/.test(html.slice(finAnterior, m.index)), txt:limpiarHtml(html.slice(re.lastIndex, t.index))});
    finAnterior = tag.lastIndex;
  }
  const vs = [];
  for (const p of partes){
    if (p.parte === 1) vs[p.v - 1] = p.txt;
    else if (vs[p.v - 1] != null) vs[p.v - 1] += (p.nuevoP ? '\n' : ' ') + p.txt;
  }
  return vs.map(s => s.replace(/ *\n */g, '\n').trim());
}
function limpiarHtml(s){
  return s
    .replace(/<a\b[^>]*class="[^"]*\bvx\b[^"]*"[^>]*>[\s\S]*?<\/a>/g, '')            // el número del capítulo o del versículo
    .replace(/<a\b[^>]*class="(?:fn|b)(?: [^"]*)?"[^>]*>[\s\S]*?<\/a>/g, '')          // las notas (*) y las referencias (+)
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ');
}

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
        if (!Array.isArray(a.t) || a.t.length !== a.v.length) errores.push(`${quien}: el texto no tiene un versículo por cada marca del audio`);
        else a.t.forEach((t, i) => {
          if (typeof t !== 'string' || t.length < 5) errores.push(`${quien}, versículo ${i + 1}: falta el texto`);
          else if (/[<>*+]|&\w+;/.test(t)) errores.push(`${quien}, versículo ${i + 1}: el texto tiene restos de HTML, notas o referencias: ${t}`);
          const ya = l === 'es' && libro === '66' && YA_COMPROBADOS[`${cap}:${i + 1}`];
          if (ya && ya !== t.replace(/\n/g, ' ')) errores.push(`${quien}, versículo ${i + 1}: no coincide con referencias-tnm.js:\n  ${t}\n  ${ya}`);
        });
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
    const pag = await fetch(WOL[l](libro, cap));
    if (!pag.ok) throw new Error(`wol.jw.org respondió ${pag.status} (libro ${libro}, capítulo ${cap}, ${l})`);
    const t = versiculosWol(await pag.text(), libro, cap);
    out[l] = {u:mp3.file.url, d:Math.round(mp3.duration * 1000) / 1000, v:marcas.map(m => [segundos(m.startTime), segundos(m.duration)]), t};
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
        lineas.push(`        v:[${a.v.map(([i, d]) => `[${i},${d}]`).join(',')}],`);
        lineas.push(`        t:[`);
        for (const t of a.t) lineas.push(`          ${JSON.stringify(t)},`);
        lineas.push(`        ]},`);
      }
      lineas.push('    },');
    }
    lineas.push('  },');
  }
  fs.writeFileSync(ARCHIVO, `/* Audio de la Traducción del Nuevo Mundo (jw.org), versículo por versículo.
   Lo genera herramientas/bajar-audio.cjs: no lo cambies a mano.
   AUDIO_BIBLIA[libro][capítulo][idioma] = {u, d, v, t}
     u  la dirección del MP3 del capítulo en jw.org (el audio se escucha desde allí, no se copia)
     d  lo que dura el MP3, en segundos
     v  de cada versículo, [dónde empieza, cuánto dura], en segundos (las marcas del audio de jw.org)
     t  el texto de cada versículo, copiado de wol.jw.org letra por letra (sin las notas ni las
        referencias); «\n» marca un párrafo nuevo dentro del versículo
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
