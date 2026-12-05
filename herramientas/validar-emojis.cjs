// Comprueba los datos de emojis.js (juego «¿Quién es por los emojis?» de juegos.html).
// Uso: node herramientas/validar-emojis.cjs        (desde la carpeta del proyecto)
// Comprueba que cada personaje exista en PEOPLE o FAMILIA, que tenga bastantes emojis, que las
// referencias bíblicas usen libros y capítulos que existen, que no se repita un emoji en la misma
// historia, que no haya emojis prohibidos (cruz, manzana, ballena…) ni emojis demasiado nuevos
// (de Unicode 14 o posteriores, que no se ven en los celulares viejos).
// Termina con código 1 si encuentra errores.
const fs = require('fs');
const path = require('path');

const leer = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const {EMOJIS, EMOJI_PARABOLAS} = new Function(leer('emojis.js') + '\nreturn {EMOJIS, EMOJI_PARABOLAS};')();
const {PEOPLE, FAMILIA} = new Function(leer('datos.js') + '\nreturn {PEOPLE, FAMILIA};')();
const {LIBROS} = new Function(leer('apocalipsis.js') + '\nreturn {LIBROS};')();
const errores = [];
const error = m => errores.push(m);

const PERSONAS = new Map([...PEOPLE, ...FAMILIA].map(p => [p.id, p]));
const CAPS = new Map(LIBROS.map(([nombre, , caps]) => [nombre, caps]));
// Detalles que la Biblia no dice, o que no van en la app
const PROHIBIDOS = {'✝': 'la cruz', '🍎': 'la manzana (la Biblia no dice qué fruto era)', '🍏': 'la manzana', '🐳': 'la ballena (la Biblia dice «un gran pez»)', '🐋': 'la ballena (la Biblia dice «un gran pez»)'};
// Emojis de Unicode 14 y 15 (no se ven en los celulares viejos)
const NUEVOS = [[0x1FA7B, 0x1FA7C], [0x1FAA9, 0x1FAAF], [0x1FAB7, 0x1FABF], [0x1FAC3, 0x1FACF], [0x1FAD7, 0x1FADF], [0x1FAE0, 0x1FAEF], [0x1FAF0, 0x1FAFF], [0x1FA75, 0x1FA77], [0x1FA87, 0x1FA88]];
const nuevo = s => [...s].some(c => NUEVOS.some(([a, b]) => c.codePointAt(0) >= a && c.codePointAt(0) <= b)) || /‍[⬛\u{1F525}]/u.test(s);

// «Génesis 2:21, 22», «Génesis 2:17; 3:6», «1 Samuel 20:20-22, 36», «Josué 14:10, 11»
function referencia(r, quien){
  let libro = null;
  for (const parte of r.split(';').map(s => s.trim())){
    const m = parte.match(/^(?:(\d? ?[A-Za-zÁÉÍÓÚáéíóúñ ]+?) )?(\d+):(\d+)(?:-\d+)?(?:, \d+(?:-\d+)?)*$/);
    if (!m) { error(`${quien}: no entiendo la referencia «${r}»`); return; }
    if (m[1]) libro = m[1];
    if (!libro) { error(`${quien}: «${r}» no dice el libro`); return; }
    if (!CAPS.has(libro)) { error(`${quien}: «${r}»: el libro «${libro}» no está en LIBROS (apocalipsis.js)`); return; }
    if (+m[2] < 1 || +m[2] > CAPS.get(libro)) error(`${quien}: «${r}»: ${libro} no tiene capítulo ${m[2]}`);
  }
}
function historia(x, quien){
  if (!Array.isArray(x.e) || x.e.length < 5) error(`${quien}: tiene ${x.e ? x.e.length : 0} emojis (mínimo 5)`);
  const vistos = new Set();
  for (const [emo, txt, r] of x.e || []){
    if (!emo || !txt || !r) { error(`${quien}: un emoji sin explicación o sin texto`); continue; }
    if ([...new Intl.Segmenter('es', {granularity:'grapheme'}).segment(emo)].length !== 1) error(`${quien}: «${emo}» no es un solo emoji`);
    if (vistos.has(emo)) error(`${quien}: el emoji ${emo} se repite`);
    vistos.add(emo);
    for (const [p, por] of Object.entries(PROHIBIDOS)) if (emo.includes(p)) error(`${quien}: ${emo} — no se usa ${por}`);
    if (nuevo(emo)) error(`${quien}: ${emo} es de Unicode 14 o posterior`);
    if (!/[.!?»]$/.test(txt)) error(`${quien}: la explicación «${txt}» no termina en punto`);
    referencia(r, `${quien} ${emo}`);
  }
}

const ids = new Set();
for (const x of EMOJIS){
  const p = PERSONAS.get(x.id);
  if (!p) { error(`${x.id}: no está en PEOPLE ni en FAMILIA`); continue; }
  if (ids.has(x.id)) error(`${x.id}: repetido`);
  ids.add(x.id);
  if (p.x || p.sn) error(`${x.id}: es extrabíblico o sin nombre`);
  historia(x, p.n);
}
const nombres = new Set();
for (const x of EMOJI_PARABOLAS){
  if (nombres.has(x.n)) error(`parábola «${x.n}» repetida`);
  nombres.add(x.n);
  referencia(x.r, `parábola «${x.n}»`);
  historia(x, `parábola «${x.n}»`);
}

console.log(`${EMOJIS.length} personajes y ${EMOJI_PARABOLAS.length} parábolas, ${[...EMOJIS, ...EMOJI_PARABOLAS].reduce((s, x) => s + x.e.length, 0)} emojis.`);
if (errores.length){ console.log(`\n${errores.length} errores:\n- ` + errores.join('\n- ')); process.exit(1); }
console.log('Sin errores.');
