// Comprueba los datos de daniel.js («Daniel en gráficos»).
// Uso: node herramientas/validar-daniel.cjs        (desde la carpeta del proyecto)
// Comprueba ids, filas y columnas, el orden de los símbolos en cada profecía, las referencias
// bíblicas (libro, capítulo y versículo), que lo bíblico (s, b, bx) no lleve interpretación de las
// publicaciones (que va siempre en «i», con su fuente), y los enlaces a las otras secciones: las
// potencias de datos.js, los símbolos de apocalipsis.js y los temas de nueva-luz.js.
// En «La estatua» (DN_ESTATUA) comprueba que estén todas las partes de Daniel 2, en orden, con sus
// fechas (las mismas que las potencias de datos.js), y la explicación de 1999 con su fuente.
// En «Las bestias» (DN_DA7 y DN_BESTIAS) y «El carnero y el macho» (DN_DA8 y DN_CARNERO) comprueba el
// texto de Daniel 7 y 8, que las citas (también las del cuadro) estén literalmente en él, que estén todos
// los símbolos del capítulo y las fechas.
// En «Los dos reyes» (DN_DA11, DN_REYES y DN_REYES_HUECOS) comprueba que los pasajes cubran Daniel
// 11:1–12:1 en orden, que cada cita corta esté literalmente en el texto de la TNM, y las fechas.
// En «Conexiones» (DN_HILOS) comprueba los grupos y las columnas, que lo bíblico no lleve
// interpretación, las referencias de la TNM (tnm, con referencias-tnm.js) y que estén todas las
// conexiones con Daniel de apocalipsis.js (CONEXIONES).
// Termina con código 1 si encuentra errores.
const fs = require('fs');
const path = require('path');

const leer = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const {DN_LIBROS, DN_COLUMNAS, DN_FILAS, DN_CELDAS, DN_ESTATUA, DN_DA7, DN_BESTIAS, DN_DA8, DN_CARNERO, DN_DA9, DN_SEMANAS, DN_DA4, DN_ARBOL, DN_DA5, DN_PARED, DN_DA12, DN_FIN, DN_DA11, DN_REYES, DN_REYES_HUECOS, DN_HILO_GRUPOS, DN_HILO_COLS, DN_HILOS, DN_JUEGO} = new Function(leer('daniel.js') + '\nreturn {DN_LIBROS, DN_COLUMNAS, DN_FILAS, DN_CELDAS, DN_ESTATUA, DN_DA7, DN_BESTIAS, DN_DA8, DN_CARNERO, DN_DA9, DN_SEMANAS, DN_DA4, DN_ARBOL, DN_DA5, DN_PARED, DN_DA12, DN_FIN, DN_DA11, DN_REYES, DN_REYES_HUECOS, DN_HILO_GRUPOS, DN_HILO_COLS, DN_HILOS, DN_JUEGO: typeof DN_JUEGO === "undefined" ? [] : DN_JUEGO};')();
const {PEOPLE} = new Function(leer('datos.js') + '\nreturn {PEOPLE};')();
const AP = new Function(leer('apocalipsis.js') + '\nreturn {LIBROS, SIMBOLOS, AP_CAPS, CONEXIONES};')();
const {REFERENCIAS_TNM} = new Function(leer('referencias-tnm.js') + '\nreturn {REFERENCIAS_TNM};')();
const {NUEVA_LUZ} = new Function(leer('nueva-luz.js') + '\nreturn {NUEVA_LUZ};')();
const errores = [], avisos = [];
const error = m => errores.push(m), aviso = m => avisos.push(m);

// ---------- Libros: los mismos números y abreviaturas que LIBROS de apocalipsis.js ----------
const CAPS = {};
for (const [abr, [n, nombre]] of Object.entries(DN_LIBROS)){
  const l = AP.LIBROS[n - 1];
  if (!l) { error(`DN_LIBROS: ${abr} tiene el número ${n}, que no existe`); continue; }
  if (l[1] !== abr || l[0] !== nombre) error(`DN_LIBROS: ${abr} (${nombre}) no coincide con el libro ${n} de apocalipsis.js (${l[1]}, ${l[0]})`);
  CAPS[abr] = l[2];
}
// Versículos por capítulo de los libros que más se citan (TNM)
const VERS = {
  Da:[21, 49, 30, 37, 31, 28, 28, 27, 27, 21, 45, 13],
  Ap:AP.AP_CAPS,
};
const UN_CAPITULO = new Set(['Abd', 'Flm', '2Jn', '3Jn', 'Jud']);

function versiculo(abr, c, v, quien, texto){
  if (!CAPS[abr]) return error(`${quien}: «${texto}» usa un libro que no está en DN_LIBROS (${abr})`);
  if (UN_CAPITULO.has(abr)) return;
  if (c < 1 || c > CAPS[abr]) return error(`${quien}: «${texto}»: ${abr} no tiene capítulo ${c}`);
  if (v != null && VERS[abr] && (v < 1 || v > VERS[abr][c - 1])) error(`${quien}: «${texto}»: ${abr} ${c} no tiene versículo ${v}`);
}
// Referencias «Da 2:32, 33; Ap 13:1-10; Da 11:1–12:1» (cada parte con su libro)
function referencias(r, quien){
  if (!r) return error(`${quien}: falta la referencia (r)`);
  let libro = null;
  for (let p of String(r).split(';').map(x => x.trim()).filter(Boolean)){
    if (/^\d+:/.test(p) && libro) p = libro + ' ' + p;   // «Ap 13:1; 17:3»: el mismo libro
    const m = p.match(/^(\S+) (\d+):(\d+)((?:\s*[-–]\s*(?:\d+:)?\d+)?(?:, \d+(?:\s*[-–]\s*\d+)?)*)$/);
    if (!m) { error(`${quien}: no entiendo la referencia «${p}»`); continue; }
    const [, abr, c, v, resto] = m;
    libro = abr;
    versiculo(abr, +c, +v, quien, p);
    // El final de un tramo («-45», «–12:1») y los versículos sueltos («, 33»)
    for (const x of resto.matchAll(/[-–]\s*(?:(\d+):)?(\d+)|, (\d+)(?:\s*[-–]\s*(\d+))?/g)){
      if (x[2]) versiculo(abr, x[1] ? +x[1] : +c, +x[2], quien, p);
      if (x[3]) versiculo(abr, +c, +x[3], quien, p);
      if (x[4]) versiculo(abr, +c, +x[4], quien, p);
    }
  }
}
// Primer versículo de una referencia, para comprobar el orden del texto
const inicio = r => { const m = String(r).match(/^(\S+) (\d+):(\d+)/); return m ? [m[1], +m[2], +m[3]] : null; };

// ---------- Lo bíblico no debe llevar interpretación (la misma regla que validar-apocalipsis.cjs) ----------
const INTERPRETA = /\b(1914|1918|1919|1922|1935|1945|cristiandad|ONU|Naciones Unidas|Sociedad de Naciones|angloamericana|ungidos?|Milenio|potencias? mundial|Armagedón es|simboliza|significa que|se cumpl|Egipto|Asiria|Roma|romano|Alemania|Rusia|Soviética|Gran Bretaña|Estados Unidos|Seleuc|Tolom|Alejandro)/i;
function biblico(t, quien, citaObligatoria = true){
  if (!t || !String(t).trim()) return error(`${quien}: falta el texto`);
  if (citaObligatoria && !/«[^»]+»/.test(t)) error(`${quien}: lo bíblico debe ser una cita literal de la TNM entre «»`);
  const m = String(t).replace(/«[^»]*»/g, '').match(INTERPRETA);   // lo que va entre «» es cita literal de la Biblia
  if (m) error(`${quien}: lo bíblico contiene «${m[0]}», que parece interpretación; pásalo a «i»`);
  if (/\brepresenta/i.test(t) && !/«[^»]*represent[^»]*»/i.test(t)) error(`${quien}: «representa» fuera de una cita bíblica; si es interpretación, va en «i»`);
  if (/[“”]/.test(String(t).replace(/«[^»]*»/g, ''))) aviso(`${quien}: comillas “” fuera de una cita «»`);
}
const ENLACE = u => /^\d+$/.test(u) || /^https:\/\/(wol|www)\.jw\.org\/es\//.test(u);
function interpretacion(i, quien, conResumen){
  if (!i || !i.t) return error(`${quien}: falta la interpretación (i.t)`);
  if (conResumen){
    if (!i.c) error(`${quien}: falta el resumen de la interpretación (i.c)`);
    else if (i.c.length > 50) aviso(`${quien}: el resumen «${i.c}» tiene ${i.c.length} letras (mejor 50 o menos)`);
  }
  if (!i.f) error(`${quien}: la interpretación no dice de qué publicación sale (f)`);
  if (!i.u) error(`${quien}: la interpretación no tiene enlace (u)`);
  else if (!ENLACE(String(i.u))) error(`${quien}: el enlace «${i.u}» no es un documento de wol ni una dirección de jw.org en español`);
  if (i.cambio && !/\d{4}/.test(i.cambio)) aviso(`${quien}: el ajuste (cambio) no dice desde qué año`);
  for (const campo of ['c', 't', 'cambio']) if (i[campo] && /⚠|TODO|\?\?/.test(i[campo])) error(`${quien}: i.${campo} tiene una marca de pendiente`);
}

const SIMBOLOS = new Set(AP.SIMBOLOS.map(s => s.id));
const TEMAS = new Set(NUEVA_LUZ.map(t => t.id));
const POTENCIAS = new Map(PEOPLE.filter(p => p.c === 'potencia').map(p => [p.id, p]));
const idValido = id => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(id || '');

// ---------- Columnas ----------
const COL = new Map();
for (const c of DN_COLUMNAS){
  const q = `columna ${c.id}`;
  if (!idValido(c.id)) error(`${q}: el id debe ir en minúsculas, sin acentos y con guiones`);
  if (COL.has(c.id)) error(`${q}: el id está repetido`);
  COL.set(c.id, c);
  if (!c.n || !c.s) error(`${q}: falta el nombre (n) o lo que se ve (s)`);
  else biblico(c.s, q + ' (s)', false);
  referencias(c.r, q);
  for (const k of ['cuando', 'exp']){
    if (!c[k]) { error(`${q}: falta ${k}`); continue; }
    biblico(c[k].b, `${q} (${k})`);
    referencias(c[k].r, `${q} (${k})`);
  }
  if (c.nl && !TEMAS.has(c.nl)) error(`${q}: nl «${c.nl}» no es un tema de nueva-luz.js`);
}

// ---------- Filas ----------
const FIL = new Map(), GRUPOS = new Set(['pot', 'fin', 'reino']);
for (const f of DN_FILAS){
  const q = `fila ${f.id}`;
  if (!idValido(f.id)) error(`${q}: el id debe ir en minúsculas, sin acentos y con guiones`);
  if (FIL.has(f.id)) error(`${q}: el id está repetido`);
  FIL.set(f.id, f);
  if (!f.n || !f.nc) error(`${q}: falta el nombre (n) o el nombre corto (nc)`);
  if (!f.an) error(`${q}: falta cuándo dominó (an)`);
  if (!GRUPOS.has(f.g)) error(`${q}: el grupo «${f.g}» no es pot, fin ni reino`);
  if (f.p && !POTENCIAS.has(f.p)) error(`${q}: p «${f.p}» no es una potencia de datos.js`);
  if (f.g === 'pot' && !f.p) aviso(`${q}: es una potencia mundial, pero no enlaza con datos.js (p)`);
  if (f.i) interpretacion(f.i, q, false);
}
for (const id of POTENCIAS.keys()) if (![...FIL.values()].some(f => f.p === id)) aviso(`la potencia ${id} de datos.js no tiene fila`);

// ---------- Celdas ----------
const MATERIALES = new Set(['oro', 'plata', 'cobre', 'hierro', 'barro', 'piedra']);
const ordenes = new Map();
DN_CELDAS.forEach((x, k) => {
  const q = `celda ${x.c || '?'}-${x.o ?? '?'} (${x.s || 'sin nombre'})`;
  if (!FIL.has(x.f)) error(`${q}: la fila «${x.f}» no existe`);
  if (!COL.has(x.c)) error(`${q}: la columna «${x.c}» no existe`);
  if (!Number.isInteger(x.o) || x.o < 1) error(`${q}: el orden (o) debe ser un número entero desde 1`);
  else {
    const clave = `${x.c}-${x.o}`;
    if (ordenes.has(clave)) error(`${q}: el orden ${x.o} ya lo usa «${ordenes.get(clave).s}» en ${x.c}`);
    ordenes.set(clave, x);
  }
  if (!x.s) error(`${q}: falta el nombre del símbolo (s)`);
  else biblico(x.s, q + ' (s)', false);
  biblico(x.b, q + ' (b)');
  referencias(x.r, q);
  if (x.bx){ biblico(x.bx.t, q + ' (bx)'); referencias(x.bx.r, q + ' (bx)'); }
  interpretacion(x.i, q, true);
  if (x.m != null && !MATERIALES.has(x.m)) error(`${q}: el material «${x.m}» no es ${[...MATERIALES].join(', ')}`);
  if (x.m != null && x.c !== 'da2') aviso(`${q}: el material (m) es solo para Daniel 2`);
  if (x.ap && !SIMBOLOS.has(x.ap)) error(`${q}: ap «${x.ap}» no es un símbolo de apocalipsis.js`);
  if (x.nl && !TEMAS.has(x.nl)) error(`${q}: nl «${x.nl}» no es un tema de nueva-luz.js`);
  if (x.nb != null && x.nb !== true) error(`${q}: nb solo puede ser true`);
  if (x.nb && !x.bx) error(`${q}: si la Biblia identifica el gobierno (nb), la explicación va en bx`);
  if (x.gr != null && (typeof x.gr !== 'string' || !x.gr.trim())) error(`${q}: gr debe ser el nombre del grupo`);
  const permitidos = new Set(['f', 'c', 'o', 's', 'b', 'r', 'bx', 'i', 'm', 'nb', 'gr', 'ap', 'nl']);
  for (const campo of Object.keys(x)) if (!permitidos.has(campo)) aviso(`${q}: el campo «${campo}» no se usa`);
});

// En cada columna, el orden (o) debe seguir el texto: el primer versículo de cada símbolo no va
// antes que el del anterior (salvo en Apocalipsis, que junta los capítulos 13 y 17)
for (const c of DN_COLUMNAS){
  const lista = DN_CELDAS.filter(x => x.c === c.id).sort((a, b) => a.o - b.o);
  if (!lista.length) { aviso(`la columna ${c.id} no tiene símbolos`); continue; }
  lista.forEach((x, k) => { if (x.o !== k + 1) aviso(`columna ${c.id}: los órdenes no van seguidos (falta el ${k + 1})`); });
  let prev = null;
  for (const x of lista){
    const r = inicio(x.r);
    if (prev && r && r[0] === prev[0] && (r[1] < prev[1] || (r[1] === prev[1] && r[2] < prev[2])))
      aviso(`columna ${c.id}: «${x.s}» (${x.r}) va después de un símbolo que empieza más adelante en el texto`);
    if (r) prev = r;
  }
}
for (const f of DN_FILAS) if (!DN_CELDAS.some(x => x.f === f.id)) aviso(`la fila ${f.id} no tiene símbolos`);

// Los símbolos de un grupo (gr) van seguidos en su columna y dicen lo mismo en lo bíblico (b, r, bx),
// porque sin la interpretación se muestran como uno solo
for (const c of DN_COLUMNAS){
  const lista = DN_CELDAS.filter(x => x.c === c.id).sort((a, b) => a.o - b.o);
  const vistos = new Set();
  lista.forEach((x, k) => {
    if (!x.gr) return;
    const prev = lista[k - 1];
    if (prev && prev.gr === x.gr){
      if (x.b !== prev.b || x.r !== prev.r || JSON.stringify(x.bx) !== JSON.stringify(prev.bx))
        error(`columna ${c.id}: «${x.gr}» (orden ${x.o}) no dice lo mismo que el anterior del grupo en b, r o bx`);
    } else if (vistos.has(x.gr)) error(`columna ${c.id}: los símbolos de «${x.gr}» no van seguidos`);
    vistos.add(x.gr);
  });
}

// ---------- Los dos reyes: Daniel 11:1–12:1 ----------
const VERSOS = Object.keys(DN_DA11);
const esperados = [...Array(45)].map((_, k) => `11:${k + 1}`).concat('12:1');
if (VERSOS.join() !== esperados.join()) error('DN_DA11: tiene que tener los versículos 11:1 a 11:45 y 12:1, en orden');
for (const [k, t] of Object.entries(DN_DA11)){
  if (!t || t.length < 20) error(`DN_DA11 ${k}: el texto está vacío o cortado`);
  if (/[<>*+]|&[a-z]+;/.test(t)) error(`DN_DA11 ${k}: el texto tiene restos de HTML, notas o referencias`);
}
// Lo que va entre «» tiene que estar, palabra por palabra, en los versículos del pasaje («…» separa trozos)
const normal = t => t.replace(/[”“"]/g, '').replace(/\s+/g, ' ').toLowerCase();
function literal(b, texto, quien){
  for (const cita of String(b).matchAll(/«([^»]+)»/g))
    for (const trozo of cita[1].split('…').map(x => x.trim()).filter(Boolean))
      if (!normal(texto).includes(normal(trozo))) error(`${quien}: «${trozo}» no está literalmente en el texto de la TNM del pasaje`);
}
const ANO = v => v === null || (Number.isInteger(v) && v !== 0 && v >= -600 && v <= 2100);
function identidad(x, quien, esAntes){
  for (const k of ['norte', 'sur']) if (!(k in x)) error(`${quien}: falta ${k} (null si no hay)`);
    else if (x[k] !== null && (typeof x[k] !== 'string' || !x[k].trim())) error(`${quien}: ${k} debe ser un nombre o null`);
  if (!x.norte && !x.sur && !x.otro) error(`${quien}: si no hay rey del norte ni del sur, otro dice de quién habla el pasaje`);
  for (const k of ['de', 'a']) if (!(k in x)) error(`${quien}: falta ${k} (null si no hay)`); else if (!ANO(x[k])) error(`${quien}: ${k} = ${x[k]} no es un año válido`);
  if (x.de == null && !x.fut) error(`${quien}: sin fecha de inicio (de), tiene que ser futuro (fut)`);
  if (x.de != null && x.a != null && x.a < x.de) error(`${quien}: termina (${x.a}) antes de empezar (${x.de})`);
  if (x.ded && (!['norte', 'sur'].includes(x.ded.q) || !x.ded.t)) error(`${quien}: ded tiene que ser {q:'norte'|'sur', t}`);
  if (x.ded && !x[x.ded.q]) error(`${quien}: la deducción (ded) es de ${x.ded.q}, que no tiene nombre`);
  if (x.t || !esAntes) interpretacion({t:x.t, f:x.f, u:x.u, cambio:x.cambio}, quien, false);
  else if (x.f || x.u) error(`${quien}: tiene fuente pero no texto (t)`);
  const permitidos = new Set(['norte', 'sur', 'otro', 'de', 'a', 'fut', 'aprox', 'fecha', 'ded', 't', 'f', 'u', 'cambio', 'ln']);
  for (const campo of Object.keys(x)) if (!permitidos.has(campo)) aviso(`${quien}: el campo «${campo}» no se usa`);
  if ('aprox' in x && ![true, 'ini', 'fin'].includes(x.aprox)) error(`${quien}: aprox tiene que ser true, 'ini' o 'fin'`);
  if (esAntes && (x.ded || x.cambio || x.ln)) error(`${quien}: lo de 1999 (antes) no lleva ded, cambio ni ln`);
  // ln: el nombre corto de cada rey en la línea de tiempo (linea.html): un texto o {n, de, a}
  if (x.ln) for (const [k, v] of Object.entries(x.ln)){
    if (!['norte', 'sur'].includes(k)) error(`${quien}: ln solo puede tener norte y sur`);
    else if (!x[k]) error(`${quien}: ln.${k} es el nombre corto de un rey que no tiene nombre`);
    const n = typeof v === 'string' ? v : v && v.n;
    if (typeof n !== 'string' || !n.trim()) error(`${quien}: ln.${k} tiene que ser un nombre o {n, de, a}`);
    if (v && typeof v === 'object'){
      for (const c of ['de', 'a']) if (c in v && !ANO(v[c])) error(`${quien}: ln.${k}.${c} = ${v[c]} no es un año válido`);
      if (Object.keys(v).some(c => !['n', 'de', 'a'].includes(c))) error(`${quien}: ln.${k} solo puede tener n, de y a`);
    }
  }
}
const REYES = new Map();
let fin = -1;
DN_REYES.forEach((x, k) => {
  const q = `pasaje ${x.id || k}`;
  if (!idValido(x.id) || !/^da1[12]-\d+[ab]?$/.test(x.id)) error(`${q}: el id debe ser como 'da11-5' o 'da11-30b'`);
  if (REYES.has(x.id)) error(`${q}: el id está repetido`);
  REYES.set(x.id, x);
  const m = String(x.r).match(/^Da (\d+):(\d+)([ab])?(?:(?:-|, )(\d+)([ab])?)?$/);
  if (!m) error(`${q}: no entiendo la referencia «${x.r}»`);
  else referencias(x.r.replace(/(\d)[ab]\b/g, '$1'), q);
  if (!Array.isArray(x.vs) || x.vs.length !== 2 || !x.vs.every(v => v in DN_DA11)) return error(`${q}: vs tiene que ser [primer, último] versículo de DN_DA11`);
  const [i0, i1] = x.vs.map(v => VERSOS.indexOf(v));
  if (i1 < i0) error(`${q}: vs va al revés`);
  if (m){
    const c = m[1], v0 = m[2], v1 = m[4] || m[2];
    if (x.vs[0] !== `${c}:${v0}` || x.vs[1] !== `${c}:${v1}`) error(`${q}: vs (${x.vs}) no coincide con r (${x.r})`);
    // Los pasajes siguen el texto: empiezan donde terminó el anterior (o en el mismo versículo, si es una parte «b»)
    const empiezaEnB = m[3] === 'b';
    if (empiezaEnB ? i0 !== fin : i0 !== fin + 1) error(`${q}: no sigue al pasaje anterior (hay un hueco o se repite un versículo)`);
    fin = i1;
  }
  const texto = VERSOS.slice(i0, i1 + 1).map(v => DN_DA11[v]).join(' ');
  biblico(x.b, q + ' (b)');
  literal(x.b, texto, q + ' (b)');
  if (!x.i) error(`${q}: falta la explicación actual (i)`); else identidad(x.i, q + ' (i)', false);
  if (x.antes){
    identidad(x.antes, q + ' (antes)', true);
    if (!x.antes.t && !x.s99) error(`${q} (antes): falta lo que decía el libro (t)`);
    if (x.antes.u && !/^110199903\d$/.test(String(x.antes.u))) aviso(`${q} (antes): el enlace no es un capítulo del libro de Daniel`);
  }
  if (x.s99) interpretacion(x.s99, q + ' (s99)', false);
  for (const campo of Object.keys(x)) if (!['id', 'r', 'vs', 'b', 'i', 'antes', 's99'].includes(campo)) aviso(`${q}: el campo «${campo}» no se usa`);
});
if (fin !== VERSOS.length - 1) error('DN_REYES: los pasajes no llegan hasta Da 12:1');
DN_REYES_HUECOS.forEach((h, k) => {
  const q = `hueco ${k + 1} (tras ${h.tras})`;
  if (!REYES.has(h.tras)) error(`${q}: el pasaje «${h.tras}» no existe`);
  if (!['norte', 'sur', 'ambos'].includes(h.sin)) error(`${q}: sin tiene que ser norte, sur o ambos`);
  if (h.modo != null && !['ahora', 'antes'].includes(h.modo)) error(`${q}: modo tiene que ser ahora o antes`);
  if (!['sin', 'calla'].includes(h.tipo)) error(`${q}: tipo tiene que ser sin o calla`);
  if (!h.n) error(`${q}: falta el título (n)`);
  if (!ANO(h.de) || !ANO(h.a) || h.de == null || h.a == null || h.a <= h.de) error(`${q}: las fechas (de, a) no son válidas`);
  if ('aprox' in h && ![true, 'ini', 'fin'].includes(h.aprox)) error(`${q}: aprox tiene que ser true, 'ini' o 'fin'`);
  interpretacion(h, q, false);
});

// ---------- Conexiones: los hilos ----------
// Los versículos de una referencia de un solo libro: «Da 7:4-6», «Ap 10:5, 6», «Da 7:13; 8:2» → ['Da 7:4', …]
function versosDe(abr, r){
  const out = [];
  let cap = null;
  for (let p of String(r).split(';').map(x => x.trim())){
    const m = p.match(/^(?:(\d+):)?(.+)$/);
    if (m[1]) cap = +m[1];
    for (const tramo of m[2].split(',')){
      const [a, b] = tramo.trim().split(/[-–]/).map(x => parseInt(x, 10));
      for (let v = a; v <= (Number.isInteger(b) ? b : a); v++) out.push(`${abr} ${cap}:${v}`);
    }
  }
  return out;
}
const versosCita = r => { const m = String(r).match(/^(\S+) (.+)$/); return m ? versosDe(m[1], m[2]) : []; };
const ABR_DE = Object.fromEntries(Object.entries(DN_LIBROS).map(([abr, [n]]) => [n, abr]));
const colDe = r => { const m = String(r).match(/^(\S+) (\d+):/); return !m ? null : m[1] === 'Da' ? `Da ${m[2]}` : m[1]; };
// Los textos completos que ya están en los datos: DN_DA11 y los de REFERENCIAS_TNM (para comprobar que las citas sean literales)
const TEXTO = new Map(Object.entries(DN_DA11).map(([v, t]) => ['Da ' + v, t]));
for (const [, , lista] of REFERENCIAS_TNM) for (const [n, ref, t] of lista)
  if (ABR_DE[n] && /^\d+:\d+$/.test(ref)) TEXTO.set(`${ABR_DE[n]} ${ref}`, t);

const HGRUPOS = new Set(DN_HILO_GRUPOS.map(g => g[0])), HCOLS = new Set(DN_HILO_COLS.map(c => c[0]));
if (HGRUPOS.size !== DN_HILO_GRUPOS.length) error('DN_HILO_GRUPOS: hay ids repetidos');
if (HCOLS.size !== DN_HILO_COLS.length) error('DN_HILO_COLS: hay ids repetidos');
for (const [id] of DN_HILO_COLS) if (!/^Da \d+$/.test(id) && !DN_LIBROS[id]) error(`DN_HILO_COLS: «${id}» no es «Da N» ni la abreviatura de un libro`);
const HILOS = new Map(), CELDAS_ID = new Set(DN_CELDAS.map(x => `${x.c}-${x.o}`)), colsUsadas = new Set();
DN_HILOS.forEach((h, k) => {
  const q = `hilo ${h.id || k}`;
  if (!idValido(h.id)) error(`${q}: el id debe ir en minúsculas, sin acentos y con guiones`);
  if (HILOS.has(h.id)) error(`${q}: el id está repetido`);
  HILOS.set(h.id, h);
  if (!HGRUPOS.has(h.g)) error(`${q}: el grupo «${h.g}» no está en DN_HILO_GRUPOS`);
  if (!h.n) error(`${q}: falta el nombre (n)`); else biblico(h.n, q + ' (n)', false);
  if (h.ip != null && h.ip !== true) error(`${q}: ip solo puede ser true`);
  if (!Array.isArray(h.c) || h.c.length < 2) return error(`${q}: tiene que tener al menos dos textos (c)`);
  const visibles = h.ip ? h.c : h.c.filter(c => !c.ip);
  h.c.forEach((c, j) => {
    const qc = `${q}, texto ${j + 1} (${c.r})`;
    referencias(c.r, qc);
    const col = colDe(c.r);
    if (!HCOLS.has(col)) error(`${qc}: no tiene columna en DN_HILO_COLS (${col})`);
    colsUsadas.add(col);
    biblico(c.b, qc);
    if (/[^\s…]/.test(String(c.b).replace(/«[^»]*»/g, ''))) error(`${qc}: b solo lleva citas literales entre «» (separadas por …)`);
    if (c.ip != null && c.ip !== true) error(`${qc}: ip solo puede ser true`);
    if (c.ip && h.ip) aviso(`${qc}: todo el hilo ya es interpretación (ip); sobra el ip del texto`);
    const vs = versosCita(c.r);
    if (vs.length && vs.every(v => TEXTO.has(v))) literal(c.b, vs.map(v => TEXTO.get(v)).join(' '), qc);
    for (const campo of Object.keys(c)) if (!['r', 'b', 'ip'].includes(campo)) aviso(`${qc}: el campo «${campo}» no se usa`);
  });
  if (new Set(visibles.map(c => colDe(c.r))).size < 2) error(`${q}: los textos bíblicos (sin ip) tienen que estar en dos columnas por lo menos`);
  if (h.ip){ if (h.comun) aviso(`${q}: es interpretación (ip); lo que tienen en común lo dice i`); }
  else if (!h.comun) error(`${q}: falta lo que tienen en común los textos (comun)`);
  else biblico(h.comun, q + ' (comun)', false);
  if (h.i) interpretacion(h.i, q, false);
  else if (h.ip || h.c.some(c => c.ip)) error(`${q}: si hay textos que solo relacionan las publicaciones (ip), falta i con la fuente`);
  // Las referencias de la TNM: cada par [de, a] tiene que estar en referencias-tnm.js, y tienen que estar todos
  const bib = new Set(visibles.flatMap(c => versosCita(c.r)));
  const hay = new Set();
  for (const [ap, , lista] of REFERENCIAS_TNM){
    if (!bib.has('Ap ' + ap)) continue;
    for (const [n, ref] of lista){
      if (n === 66 || !ABR_DE[n]) continue;
      for (const v of versosDe(ABR_DE[n], ref)) if (bib.has(v)) hay.add(`Ap ${ap} → ${v}`);
    }
  }
  const puestos = new Set();
  for (const par of h.tnm || []){
    if (!Array.isArray(par) || par.length !== 2) { error(`${q}: cada tnm es un par [de, a]`); continue; }
    const clave = par.join(' → ');
    puestos.add(clave);
    if (!hay.has(clave)) error(`${q}: la TNM no remite de ${par[0]} a ${par[1]} (referencias-tnm.js), o uno de los dos no es un texto bíblico del hilo`);
  }
  for (const clave of hay) if (!puestos.has(clave)) error(`${q}: falta en tnm la referencia de la TNM ${clave}`);
  for (const id of h.cel || []) if (!CELDAS_ID.has(id)) error(`${q}: cel «${id}» no es un símbolo de DN_CELDAS`);
  if (h.nl && !TEMAS.has(h.nl)) error(`${q}: nl «${h.nl}» no es un tema de nueva-luz.js`);
  const enHilo = new Set(h.c.flatMap(x => versosCita(x.r)));
  for (const id of h.apx || []){
    const c = AP.CONEXIONES.find(c => c.id === id);
    if (!c) error(`${q}: apx «${id}» no es una conexión de apocalipsis.js`);
    else if (c.libro !== 'Daniel' || c.tipo !== 'palabras') error(`${q}: apx «${id}» no es una conexión de tipo «palabras» con Daniel`);
    else if (!enHilo.has('Ap ' + c.ap) || !versosDe('Da', c.r).some(v => enHilo.has(v))) error(`${q}: apx «${id}» (Ap ${c.ap} con Da ${c.r}) no tiene sus dos textos en el hilo`);
  }
  for (const campo of Object.keys(h)) if (!['id', 'g', 'n', 'c', 'comun', 'i', 'ip', 'tnm', 'cel', 'nl', 'apx'].includes(campo)) aviso(`${q}: el campo «${campo}» no se usa`);
});
for (const [id] of DN_HILO_COLS) if (!colsUsadas.has(id)) aviso(`DN_HILO_COLS: la columna «${id}» no tiene textos`);
for (const [g] of DN_HILO_GRUPOS) if (!DN_HILOS.some(h => h.g === g)) aviso(`DN_HILO_GRUPOS: el grupo «${g}» no tiene hilos`);
// Las conexiones con Daniel de «Apocalipsis en gráficos» tienen que estar en algún hilo (con los dos textos)
for (const c of AP.CONEXIONES.filter(c => c.libro === 'Daniel')){
  const ap = 'Ap ' + c.ap, da = versosDe('Da', c.r);
  if (!DN_HILOS.some(h => { const t = new Set(h.c.flatMap(x => versosCita(x.r))); return t.has(ap) && da.some(v => t.has(v)); }))
    error(`la conexión ${c.id} de apocalipsis.js (${ap} con Da ${c.r}) no está en ningún hilo`);
  if (c.tipo === 'palabras' && !DN_HILOS.some(h => (h.apx || []).includes(c.id)))
    error(`la conexión ${c.id} de apocalipsis.js es de tipo «palabras»: falta en el apx de su hilo`);
}

// ---------- Los tramos de años de «La estatua» y «Las bestias» ----------
// {de, a, fut, siempre, aprox, fecha, n}; {arm:true, fecha}: una marca en Armagedón
function tramos(tr, q){
  if (!Array.isArray(tr) || !tr.length) return error(`${q}: faltan los tramos de años (tr)`);
  tr.forEach((t, k) => {
    const qt = `${q}, tramo ${k + 1}`;
    if (t.arm){ if (!t.fecha) error(`${qt}: la marca de Armagedón necesita su fecha (texto)`); return; }
    if (t.mil){ if (!t.fecha) error(`${qt}: los mil años necesitan su fecha (texto)`); return; }
    if (typeof t.de !== 'number') error(`${qt}: falta el año de inicio (de)`);
    if (t.a == null && !t.fut && !t.siempre) error(`${qt}: falta el año del final (a), fut o siempre`);
    // Un solo año (a = de) es un momento: necesita su fecha en texto («Otoño de 29 e.c.»)
    if (t.a != null && t.a < t.de) error(`${qt}: el final (${t.a}) es anterior al inicio (${t.de})`);
    if (t.a === t.de && !t.fecha) error(`${qt}: un solo año (a = de) necesita su fecha en texto (fecha)`);
    if (t.aprox && ![true, 'ini', 'fin'].includes(t.aprox)) error(`${qt}: aprox tiene que ser true, 'ini' o 'fin'`);
    if (tr.length > 1 && !t.n) error(`${qt}: si hay varios tramos, cada uno lleva su nombre (n)`);
    for (const c of Object.keys(t)) if (!['de', 'a', 'fut', 'siempre', 'aprox', 'fecha', 'n'].includes(c)) aviso(`${qt}: el campo «${c}» no se usa`);
  });
}
// Las fechas de la explicación actual, las mismas que la potencia en datos.js
function comoDatos(id, tr, q){
  const x = DN_CELDAS.find(y => `${y.c}-${y.o}` === id), fila = x && DN_FILAS.find(f => f.id === x.f);
  // Solo el primer símbolo de la potencia en su profecía (la cuarta bestia, no sus 10 cuernos)
  if (!x || DN_CELDAS.some(y => y.c === x.c && y.f === x.f && y.o < x.o)) return;
  const pot = fila && fila.p && PEOPLE.find(y => y.id === fila.p);
  if (!pot || !Array.isArray(tr) || tr.length !== 1) return;
  const t = tr[0];
  if (t.de !== pot.s) error(`${q}: empieza en ${t.de}, pero ${pot.id} (datos.js) empieza en ${pot.s}`);
  if (!t.fut && !t.siempre && t.a !== pot.e) error(`${q}: termina en ${t.a}, pero ${pot.id} (datos.js) termina en ${pot.e}`);
}
// La explicación del libro de 1999 (antes)
function antes99(a, q){
  if (!a.c) error(`${q} (antes): falta qué representaba (c)`);
  if (!a.t) error(`${q} (antes): falta la explicación (t)`);
  if (!a.f || !a.u) error(`${q} (antes): falta la fuente (f y u)`);
  else if (!/1999|Prestemos atención/.test(a.f)) aviso(`${q} (antes): la fuente no parece el libro de 1999: ${a.f}`);
  tramos(a.tr, q + ' (antes)');
}

// ---------- «La estatua» (DN_ESTATUA): las partes de Daniel 2, sus fechas y la explicación de 1999 ----------
{
  const da2 = DN_CELDAS.filter(x => x.c === 'da2').sort((a, b) => a.o - b.o).map(x => `${x.c}-${x.o}`);
  const ids = DN_ESTATUA.map(e => e.id);
  if (ids.join() !== da2.join()) error(`DN_ESTATUA: tiene que tener las partes de Daniel 2 de DN_CELDAS, en orden (${da2.join(', ')}); tiene ${ids.join(', ')}`);
  for (const e of DN_ESTATUA){
    const q = `DN_ESTATUA ${e.id}`;
    tramos(e.tr, q);
    comoDatos(e.id, e.tr, q);
    if (e.antes) antes99(e.antes, q);
    for (const c of Object.keys(e)) if (!['id', 'tr', 'nf', 'antes'].includes(c)) aviso(`${q}: el campo «${c}» no se usa`);
  }
}

// ---------- «Las bestias» (Daniel 7) y «El carnero y el macho» (Daniel 8): una visión en el orden del texto ----------
// nombre, el texto del capítulo (DN_DA7…), su número, las filas (DN_BESTIAS…), la columna del cuadro y los grupos (g)
function validarVision(nombre, TEXTO, cap, filas, col, grupos){
  const Vs = Object.keys(TEXTO);
  if (Vs.length !== VERS.Da[cap - 1] || Vs.some((v, k) => v !== `${cap}:${k + 1}`)) error(`${nombre}: el texto tiene que tener los ${VERS.Da[cap - 1]} versículos de Daniel ${cap}, en orden`);
  for (const [v, t] of Object.entries(TEXTO)) if (/[<>*+]|&\w+;|^\d/.test(t)) error(`${nombre} ${v}: el texto tiene restos de HTML, notas o números`);
  // El texto de una referencia del capítulo («Da 7:9, 10»)
  const textoDe = r => {
    const m = String(r).match(new RegExp(`^Da ${cap}:(.+)$`));
    if (!m) return null;
    return m[1].split(',').flatMap(p => { const [a, b] = p.trim().split(/[-–]/).map(Number); return Array.from({length:(b || a) - a + 1}, (_, k) => TEXTO[`${cap}:${a + k}`] || ''); }).join(' ');
  };
  const cita = (b, r, q) => { const t = textoDe(r); if (t == null) error(`${q}: la referencia «${r}» no es de Daniel ${cap}`); else literal(b, t, q); };
  // Las citas del cuadro también tienen que estar en el texto
  const delCuadro = DN_CELDAS.filter(x => x.c === col).sort((a, b) => a.o - b.o);
  for (const x of delCuadro){
    cita(x.b, x.r, `símbolo ${col}-${x.o} (b)`);
    if (x.bx) cita(x.bx.t, x.bx.r, `símbolo ${col}-${x.o} (bx)`);
  }
  const ids = new Set(delCuadro.map(x => `${x.c}-${x.o}`));
  const enCuadro = filas.filter(e => ids.has(e.id)).map(e => e.id);
  if (enCuadro.join() !== [...ids].join()) error(`${nombre}: tiene que tener los símbolos de ${col} de DN_CELDAS, en orden (${[...ids].join(', ')}); tiene ${enCuadro.join(', ')}`);
  const vistos = new Set();
  let g0 = 0;
  for (const e of filas){
    const q = `${nombre} ${e.id}`;
    if (vistos.has(e.id)) error(`${q}: el id está repetido`);
    vistos.add(e.id);
    const kg = grupos.indexOf(e.g);
    if (kg < 0) error(`${q}: g tiene que ser ${grupos.map(g => `'${g}'`).join(' o ')}`);
    else if (kg < g0) error(`${q}: los grupos van en orden (${grupos.join(', ')})`);
    else g0 = kg;
    if (!ids.has(e.id)){
      if (!new RegExp(`^${col}-[a-z0-9]+$`).test(e.id) || /^\d+$/.test(e.id.split('-')[1])) error(`${q}: un id propio es como '${col}-mar'`);
      if (!e.s) error(`${q}: falta el nombre (s)`);
      biblico(e.s, q + ' (s)', false);
      biblico(e.b, q + ' (b)');
      referencias(e.r, q);
      cita(e.b, e.r, q + ' (b)');
      if (e.bx){ biblico(e.bx.t, q + ' (bx)'); referencias(e.bx.r, q + ' (bx)'); cita(e.bx.t, e.bx.r, q + ' (bx)'); }
      if (e.i) interpretacion(e.i, q, true);
      else if (!e.s99) error(`${q}: falta la interpretación (i) o lo que solo explica el libro de 1999 (s99)`);
      if (e.m && !['oro', 'plata', 'cobre', 'hierro', 'barro', 'piedra', 's7', 's62', 's1', 's70', 'otro'].includes(e.m)) error(`${q}: m = «${e.m}» no es un material`);
    } else for (const c of ['s', 'b', 'r', 'bx', 'i', 'm']) if (e[c]) error(`${q}: ${c} ya está en DN_CELDAS; aquí no se repite`);
    if (e.tr){ tramos(e.tr, q); comoDatos(e.id, e.tr, q); }
    if (e.antes) antes99(e.antes, q);
    if (e.s99){
      const a = e.s99;
      if (!a.c) error(`${q} (s99): falta qué representa (c)`);
      else if (a.c.length > 50) aviso(`${q} (s99): el resumen «${a.c}» tiene ${a.c.length} letras (mejor 50 o menos)`);
      if (!a.t) error(`${q} (s99): falta la explicación (t)`);
      if (!a.f || !a.u) error(`${q} (s99): falta la fuente (f y u)`);
      else if (!/1999|Prestemos atención/.test(a.f)) aviso(`${q} (s99): la fuente no parece el libro de 1999: ${a.f}`);
      if (a.tr) tramos(a.tr, q + ' (s99)');
      if (e.i || e.tr) error(`${q}: con s99 no van i ni tr (todo va en s99)`);
    }
    for (const c of Object.keys(e)) if (!['id', 'g', 's', 'b', 'r', 'bx', 'i', 'tr', 'nf', 'antes', 's99', 'm'].includes(c)) aviso(`${q}: el campo «${c}» no se usa`);
  }
}
validarVision('DN_BESTIAS', DN_DA7, 7, DN_BESTIAS, 'da7', ['mar', 'juicio']);
validarVision('DN_CARNERO', DN_DA8, 8, DN_CARNERO, 'da8', ['vision', 'tiempo']);
validarVision('DN_ARBOL', DN_DA4, 4, DN_ARBOL, 'da4', ['sueno', 'cumple']);
validarVision('DN_PARED', DN_DA5, 5, DN_PARED, 'da5', ['banquete', 'daniel', 'noche']);
// Las fechas de Daniel 5, como las de la línea de tiempo (datos.js)
{
  const como = (id, pid, q) => {
    const e = DN_PARED.find(x => x.id === id), p = PEOPLE.find(x => x.id === pid), t = e && e.tr && e.tr[0];
    if (!e || !p) return error(`DN_PARED: falta ${e ? pid + ' en datos.js' : id}`);
    if (!t || t.de !== p.s || t.a !== p.e) error(`DN_PARED ${id}: ${q} tiene que ir de ${p.s} a ${p.e}, como ${pid} en datos.js`);
  };
  como('da5-nabucodonosor', 'nabucodonosor', 'el reinado de Nabucodonosor');
  como('da5-mene', 'potencia-babilonia', 'Babilonia');
  como('da5-peres', 'potencia-medopersia', 'Medopersia');
  for (const id of ['da5-banquete', 'da5-muerte', 'da5-dario']) como(id, 'caida-babilonia', 'la caída de Babilonia');
}
validarVision('DN_SEMANAS', DN_DA9, 9, DN_SEMANAS, 'da9', ['oracion', 'semanas']);
validarVision('DN_FIN', DN_DA12, 12, DN_FIN, 'da12', ['fin', 'dias']);
// Las fechas de Daniel 9, como las de la línea de tiempo (datos.js)
{
  const P70 = PEOPLE.find(p => p.id === '70-semanas'), A70 = PEOPLE.find(p => p.id === '70-anos-desolacion');
  const F = Object.fromEntries(DN_SEMANAS.map(e => [e.id, e.tr && e.tr[0]]));
  const igual = (id, de, a, q) => { const t = F[id]; if (!t || t.de !== de || t.a !== a) error(`DN_SEMANAS ${id}: tiene que ir de ${de} a ${a}, como ${q} en datos.js`); };
  const T7 = PEOPLE.find(p => p.id === 'siete-tiempos'), t7 = DN_ARBOL.find(e => e.id === 'da4-siete').tr[0];
  if (!T7 || t7.de !== T7.s || t7.a !== T7.e) error("DN_ARBOL da4-siete: tiene que ir de " + (T7 && T7.s) + ' a ' + (T7 && T7.e) + ", como 'siete-tiempos' en datos.js");
  if (!P70 || !A70) error("datos.js: faltan '70-semanas' o '70-anos-desolacion'");
  else {
    igual('da9-anos', A70.s, A70.e, "'70-anos-desolacion'");
    igual('da9-sem70', P70.s, P70.e, "'70-semanas'");
    P70.seg.forEach((g, k) => igual(['da9-sem7', 'da9-sem62', 'da9-pacto'][k], g.s, g.e, `'70-semanas' (${g.n})`));
    for (const id of ['da9-eliminado', 'da9-sacrificio']) igual(id, P70.mark[0].y, P70.mark[0].y, "la marca de '70-semanas'");
  }
}

// ---------- El juego «Los símbolos de Daniel» (juegos.html) ----------
// Las frases de «¿Qué dice la Biblia?» (DN_JUEGO) no llevan interpretación, y la respuesta (a) es un
// trozo literal de lo que explica la propia Biblia (bx) del símbolo
const sinTildes = t => String(t).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').toLowerCase().trim();
// Los trozos de las citas de bx: lo que va entre «», cortado por las omisiones («[…]» y «…»)
const trozos = t => [...String(t).matchAll(/«([^»]+)»/g)].flatMap(m => m[1].split(/\[…\]|…/)).map(sinTildes).filter(Boolean);
const CELDA_DE = new Map(DN_CELDAS.map(x => [`${x.c}-${x.o}`, x]));
const respuestas = new Map();
DN_JUEGO.forEach((j, k) => {
  const q = `DN_JUEGO ${k + 1} (${j.k})`;
  const x = CELDA_DE.get(j.k);
  if (!x) return error(`${q}: «${j.k}» no es un símbolo de DN_CELDAS`);
  if (!j.q || !j.a) return error(`${q}: la frase necesita las dos partes (q y a)`);
  if (!x.bx) return error(`${q}: la respuesta (a) solo vale si la propia Biblia explica el símbolo (bx)`);
  const partes = trozos(x.bx.t);
  if (!partes.some(t => t.includes(sinTildes(j.a)))) error(`${q}: «${j.a}» no está, letra por letra, en lo que explica la Biblia (bx): ${x.bx.t}`);
  // Si la frase dice «representa», desde «represent…» hasta la respuesta es cita literal
  const m = String(j.q).match(/represent.*$/i);
  if (m && !partes.some(t => t.includes(sinTildes(`${m[0]} ${j.a}`)))) error(`${q}: «${m[0]} ${j.a}» no está, letra por letra, en lo que explica la Biblia (bx)`);
  biblico(String(j.q).replace(/represent.*$/i, ''), `${q} (q)`, false);
  biblico(j.a, `${q} (a)`, false);
  const clave = sinTildes(j.a);
  if (respuestas.has(clave)) aviso(`${q}: la respuesta «${j.a}» ya la tiene la frase ${respuestas.get(clave)}`);
  respuestas.set(clave, k + 1);
  for (const campo of Object.keys(j)) if (!['k', 'q', 'a'].includes(campo)) aviso(`${q}: el campo «${campo}» no se usa`);
});

for (const a of avisos) console.log('Aviso: ' + a);
for (const e of errores) console.log('ERROR: ' + e);
console.log(`\n${DN_COLUMNAS.length} columnas, ${DN_FILAS.length} filas, ${DN_CELDAS.length} símbolos, ${DN_ESTATUA.length} partes de la estatua, ${DN_ARBOL.length} filas de Daniel 4, ${DN_PARED.length} de Daniel 5, ${DN_BESTIAS.length} de Daniel 7, ${DN_CARNERO.length} de Daniel 8, ${DN_SEMANAS.length} de Daniel 9, ${DN_FIN.length} de Daniel 12, ${DN_REYES.length} pasajes de Daniel 11, ${DN_REYES_HUECOS.length} periodos sin rey, ${DN_HILOS.length} conexiones y ${DN_JUEGO.length} frases del juego. ${errores.length} errores, ${avisos.length} avisos.`);
process.exit(errores.length ? 1 : 0);
