// Comprueba los datos de daniel.js («Daniel en gráficos»).
// Uso: node herramientas/validar-daniel.cjs        (desde la carpeta del proyecto)
// Comprueba ids, filas y columnas, el orden de los símbolos en cada profecía, las referencias
// bíblicas (libro, capítulo y versículo), que lo bíblico (s, b, bx) no lleve interpretación de las
// publicaciones (que va siempre en «i», con su fuente), y los enlaces a las otras secciones: las
// potencias de datos.js, los símbolos de apocalipsis.js y los temas de nueva-luz.js.
// Termina con código 1 si encuentra errores.
const fs = require('fs');
const path = require('path');

const leer = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const {DN_LIBROS, DN_COLUMNAS, DN_FILAS, DN_CELDAS} = new Function(leer('daniel.js') + '\nreturn {DN_LIBROS, DN_COLUMNAS, DN_FILAS, DN_CELDAS};')();
const {PEOPLE} = new Function(leer('datos.js') + '\nreturn {PEOPLE};')();
const AP = new Function(leer('apocalipsis.js') + '\nreturn {LIBROS, SIMBOLOS, AP_CAPS};')();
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

for (const a of avisos) console.log('Aviso: ' + a);
for (const e of errores) console.log('ERROR: ' + e);
console.log(`\n${DN_COLUMNAS.length} columnas, ${DN_FILAS.length} filas, ${DN_CELDAS.length} símbolos. ${errores.length} errores, ${avisos.length} avisos.`);
process.exit(errores.length ? 1 : 0);
