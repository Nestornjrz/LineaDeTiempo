// Busca en el audio de jw.org el segundo de cada corte de las «partes» de un capítulo y los guarda en
// partes-biblia.js (escuchar por partes en la pestaña «Escuchar» de apocalipsis.html).
//
// Uso (desde la carpeta del proyecto):
//   node herramientas/partes-audio.cjs 66 2 cortes.json   capítulo nuevo: los cortes, en un JSON
//                                                         {"<versículo>": [["inicio en español", "inicio en inglés"], …]}
//   node herramientas/partes-audio.cjs 66 1               vuelve a buscar los segundos de los cortes que ya
//                                                         están en partes-biblia.js
//   --pausa-min=0.2 (al final)                            quita los cortes que Whisper no encuentra o cuya
//                                                         pausa es más corta (en segundos) en alguno de los dos
//                                                         idiomas, en lugar de dejarlos para revisar a oído
//
// Los cortes se eligen a mano: solo donde los dos idiomas tienen la misma frase, con las primeras palabras de
// la parte tal cual están en el texto del versículo (audio-biblia.js). Este programa baja los dos MP3 a una
// carpeta temporal (no se guardan en el proyecto) y llama a herramientas/partes-audio.py, que busca cada corte
// con Whisper y las pausas del audio (ver ese archivo: necesita Python con faster-whisper, miniaudio y numpy;
// la carpeta de los paquetes puede ir en la variable PYTHONPATH). Conserva los demás capítulos. Al terminar,
// muestra cada corte con la palabra que oyó Whisper y la pausa usada: los que no tienen pausa conviene
// revisarlos a oído. Después ejecuta node herramientas/validar-partes.cjs.
const fs = require('fs');
const os = require('os');
const path = require('path');
const {execFileSync} = require('child_process');

const RAIZ = path.join(__dirname, '..');
const ARCHIVO = path.join(RAIZ, 'partes-biblia.js');
const args = process.argv.slice(2);
const pausaMin = +(args.find(x => x.startsWith('--pausa-min='))?.split('=')[1] ?? NaN);
const [libro, cap, cortesF] = args.filter(x => !x.startsWith('--')).map((x, i) => i < 2 ? +x : x);
if (!libro || !cap){ console.log('Uso: node herramientas/partes-audio.cjs <libro> <capítulo> [cortes.json] [--pausa-min=0.2]'); process.exit(1); }

const leer = f => fs.readFileSync(path.join(RAIZ, f), 'utf8');
const A = new Function(leer('audio-biblia.js') + '\nreturn AUDIO_BIBLIA;')()[libro]?.[cap];
if (!A){ console.log(`El capítulo ${libro}:${cap} no está en audio-biblia.js`); process.exit(1); }
const todas = fs.existsSync(ARCHIVO) ? new Function(fs.readFileSync(ARCHIVO, 'utf8') + '\nreturn PARTES_BIBLIA;')() : {};
let cortes;
if (cortesF) cortes = JSON.parse(fs.readFileSync(cortesF, 'utf8'));
else {
  const prev = todas[libro]?.[cap];
  if (!prev){ console.log(`El capítulo ${libro}:${cap} no está en partes-biblia.js: pasa los cortes en un JSON`); process.exit(1); }
  cortes = Object.fromEntries(Object.entries(prev).map(([v, cs]) => [v, cs.map(c => [c[0], c[1]])]));
}

// Dónde empieza cada parte en el texto
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'partes-'));
// El modelo de Whisper se guarda en WHISPER_MODELOS (o en la carpeta temporal del sistema)
const entrada = {modelos:process.env.WHISPER_MODELOS || path.join(os.tmpdir(), 'whisper-modelos')};
let mal = 0;
for (const [l, k] of [['es', 0], ['en', 1]]){
  entrada[l] = {mp3:path.join(tmp, `${l}.mp3`), versos:{}};
  for (const v in cortes){
    const t = A[l].t[v - 1];
    if (!t){ console.log(`${cap}:${v}: el versículo no existe`); mal++; continue; }
    const marcas = cortes[v].map(c => c[k]);
    const pos = marcas.map(m => t.indexOf(m));
    marcas.forEach((m, i) => { if (pos[i] <= 0 || t.indexOf(m, pos[i] + 1) >= 0 || (i && pos[i] <= pos[i - 1])){ console.log(`${cap}:${v} (${l}): «${m}» no está una sola vez y en orden en el texto`); mal++; } });
    entrada[l].versos[v] = {ini:A[l].v[v - 1][0], dur:A[l].v[v - 1][1], largo:t.length, pos, marcas};
  }
}
if (mal) process.exit(1);

(async () => {
  for (const l of ['es', 'en']){
    const r = await fetch(A[l].u);
    if (!r.ok) throw new Error(`No se pudo bajar ${A[l].u} (${r.status})`);
    fs.writeFileSync(entrada[l].mp3, Buffer.from(await r.arrayBuffer()));
  }
  fs.writeFileSync(path.join(tmp, 'entrada.json'), JSON.stringify(entrada));
  console.log('Buscando los cortes con Whisper (tarda unos minutos)…');
  execFileSync(process.env.PYTHON || 'python', [path.join(__dirname, 'partes-audio.py'), path.join(tmp, 'entrada.json'), path.join(tmp, 'salida.json')],
    {stdio:['ignore', 'inherit', 'inherit'], env:{...process.env, HF_HUB_DISABLE_SYMLINKS_WARNING:'1'}});
  const res = JSON.parse(fs.readFileSync(path.join(tmp, 'salida.json'), 'utf8'));

  // Informe y datos
  const nuevo = {};
  let revisar = 0, quitados = 0;
  for (const v of Object.keys(cortes).map(Number).sort((a, b) => a - b)){
    const cs = cortes[v].map(([es, en], i) => {
      const [x, y] = [res.es[v][i], res.en[v][i]];
      if (pausaMin >= 0 && [x, y].some(r => r.t === null || !(r.pausa >= pausaMin))){
        quitados++;
        console.log(`✂ ${cap}:${v} «${es}» / «${en}»: quitado (${[x, y].map(r => r.t === null ? `Whisper no la encontró, oyó «${r.oido}»` : `pausa ${r.pausa || 0}`).join(' / ')})`);
        return null;
      }
      for (const [l, r, m] of [['es', x, es], ['en', y, en]])
        if (r.t === null || !r.pausa){ revisar++; console.log(`⚠ ${cap}:${v} (${l}) «${m}»: ${r.t === null ? `Whisper no la encontró (oyó «${r.oido}»)` : 'sin pausa: revisarlo a oído'}`); }
      return [es, en, x.t, y.t, res.es[v][i].pausa, res.en[v][i].pausa];
    }).filter(Boolean);
    if (!cs.length) continue;
    console.log(`${cap}:${v}  ` + cs.map(c => `«${c[0]}» ${c[2]} s (pausa ${c[4]}) / «${c[1]}» ${c[3]} s (pausa ${c[5]})`).join('  ·  '));
    nuevo[v] = cs.map(c => c.slice(0, 4));
  }
  if (quitados) console.log(`${quitados} corte(s) quitado(s) por no tener una pausa de ${pausaMin} s.`);
  if (Object.values(nuevo).flat().some(c => c[2] === null || c[3] === null)){ console.log('Hay cortes sin segundo: no se guardó nada.'); process.exit(1); }
  todas[libro] = todas[libro] || {};
  todas[libro][cap] = nuevo;
  escribir(todas);
  fs.rmSync(tmp, {recursive:true, force:true});
  console.log(`partes-biblia.js: capítulo ${cap} guardado (${revisar} corte(s) para revisar a oído).`);
})().catch(e => { console.error(e.message); process.exit(1); });

function escribir(todas){
  const q = JSON.stringify, num = o => Object.keys(o).map(Number).sort((a, b) => a - b);
  let out = `/* Las «partes» de cada versículo (frases más cortas), para escuchar por partes en la pestaña
   «Escuchar» de apocalipsis.html: primero una parte en un idioma, luego en el otro, y la siguiente.
   PARTES_BIBLIA[libro][capítulo][versículo] = [[inicio en español, inicio en inglés, segundo en español, segundo en inglés], …]
   Cada corte es donde empieza una parte nueva: sus primeras palabras, tal cual están en el texto del
   versículo (audio-biblia.js), y el segundo del MP3 en que empieza (la mitad de la pausa anterior).
   Solo se corta donde los dos idiomas tienen la misma frase, así que las partes van de a pares.
   Los versículos que no están aquí se escuchan enteros. Los cortes se eligen a mano; los segundos los
   busca node herramientas/partes-audio.cjs (con Whisper y las pausas del audio) y se revisan a oído.
   Después de cambiarlo, ejecuta node herramientas/validar-partes.cjs. */
const PARTES_BIBLIA = {
`;
  for (const l of num(todas)){
    out += `  ${l}: {\n`;
    for (const c of num(todas[l])){
      out += `    ${c}: {\n`;
      for (const v of num(todas[l][c])) out += `      ${v}: [${todas[l][c][v].map(x => `[${x.map(q).join(', ')}]`).join(', ')}],\n`;
      out += `    },\n`;
    }
    out += `  },\n`;
  }
  fs.writeFileSync(ARCHIVO, out + `};\n`);
}
