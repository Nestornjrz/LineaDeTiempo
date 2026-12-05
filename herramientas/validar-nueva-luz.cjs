// Comprueba los datos de nueva-luz.js («Nueva luz»).
// Uso: node herramientas/validar-nueva-luz.cjs        (desde la carpeta del proyecto)
// Comprueba ids, grupos, años (en orden y sin pasarse de hoy), que cada tema tenga una explicación
// vigente y que la última con año lo sea, las fuentes y sus enlaces, las referencias bíblicas
// (libro y capítulo existentes, con los números de libro de apocalipsis.js) y los enlaces a
// «Apocalipsis en gráficos». Termina con código 1 si encuentra errores.
const fs = require('fs');
const path = require('path');

const leer = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const {NUEVA_LUZ, NL_GRUPOS, NL_LIBROS, nlEnlace} = new Function(leer('nueva-luz.js') + '\nreturn {NUEVA_LUZ, NL_GRUPOS, NL_LIBROS, nlEnlace};')();
const AP = new Function(leer('apocalipsis.js') + `
return {LIBROS, SIMBOLOS, CUMPLIDO: typeof CUMPLIDO === 'undefined' ? [] : CUMPLIDO, FUTURO: typeof FUTURO === 'undefined' ? [] : FUTURO};`)();
const errores = [], avisos = [];
const error = m => errores.push(m), aviso = m => avisos.push(m);
const HOY = new Date().getFullYear();

// ---------- Libros: los mismos números y abreviaturas que la lista completa de apocalipsis.js ----------
const CAPS = {};
for (const [abr, [n, nombre]] of Object.entries(NL_LIBROS)){
  const l = AP.LIBROS[n - 1];
  if (!l) { error(`NL_LIBROS: ${abr} tiene el número ${n}, que no existe`); continue; }
  if (l[1] !== abr || l[0] !== nombre) error(`NL_LIBROS: ${abr} (${nombre}) no coincide con el libro ${n} de apocalipsis.js (${l[1]}, ${l[0]})`);
  CAPS[abr] = l[2];
}
const UN_CAPITULO = new Set(['Abd', 'Flm', '2Jn', '3Jn', 'Jud']);

// Una referencia «Abr C:V…»: el libro existe y el capítulo cabe
function referencia(abr, c, quien, texto){
  if (!CAPS[abr]) return error(`${quien}: «${texto}» usa un libro que no está en NL_LIBROS (${abr})`);
  if (!UN_CAPITULO.has(abr) && (c < 1 || c > CAPS[abr])) error(`${quien}: «${texto}»: ${abr} no tiene capítulo ${c}`);
}
// Los textos del tema (r): «Mt 24:45-51; Lu 12:42-48»
function textos(r, quien){
  for (const p of String(r).split(';').map(x => x.trim()).filter(Boolean)){
    const m = p.match(/^(\S+) (\d+)(?::\d+(?:[-–]\d+)?(?:, \d+(?:[-–]\d+)?)*|(?:[-–]\d+)?(?:, \d+)*)$/);   // «Jud 7», «2Jn 9-11»
    if (!m) { error(`${quien}: no entiendo la referencia «${p}»`); continue; }
    referencia(m[1], +m[2], quien, p);
  }
}
// Las referencias dentro de un texto (la misma expresión que nueva-luz.html)
const ABREV = Object.keys(NL_LIBROS).sort((a, b) => b.length - a.length).join('|');
const RE_REF = new RegExp(`(?<![\\p{L}\\d])(${ABREV}) (\\d+)(?::(\\d+)(?:[-–]\\d+)?(?:, \\d+(?:[-–]\\d+)?)*)?(?![\\p{L}\\d])`, 'gu');
// Algo que parece una referencia pero no se convierte en enlace (p. ej., un libro que falta en NL_LIBROS)
const RE_PARECE = /(?<![\p{L}\d])((?:[123])?\p{Lu}\p{Ll}{0,3}) (\d+):(\d+)/gu;
function enTexto(s, quien){
  for (const m of s.matchAll(RE_REF)) referencia(m[1], +m[2], quien, m[0]);
  for (const m of s.matchAll(RE_PARECE)) if (!NL_LIBROS[m[1]]) aviso(`${quien}: «${m[0]}» parece una referencia, pero ${m[1]} no está en NL_LIBROS`);
}

// ---------- Grupos ----------
const grupos = new Set();
for (const g of NL_GRUPOS){
  if (!g.id || !g.n) error(`NL_GRUPOS: falta id o nombre (${JSON.stringify(g)})`);
  if (grupos.has(g.id)) error(`NL_GRUPOS: el id ${g.id} está repetido`);
  grupos.add(g.id);
}

// ---------- Temas ----------
const ids = new Set();
const destinosAp = new Set([...AP.SIMBOLOS.map(s => 's=' + s.id), ...AP.CUMPLIDO.map(c => 'c=' + c.id), ...AP.FUTURO.map(c => 'c=' + c.id)]);
let pasos = 0;
NUEVA_LUZ.forEach((t, k) => {
  const quien = t.id || `tema ${k + 1}`;
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(t.id || '')) error(`${quien}: el id debe ir en minúsculas, sin acentos y con guiones`);
  if (ids.has(t.id)) error(`${quien}: el id está repetido`);
  ids.add(t.id);
  if (!t.n || !t.nc) error(`${quien}: falta el nombre (n) o el nombre corto (nc)`);
  if (t.nc && t.nc.length > 28) aviso(`${quien}: el nombre corto «${t.nc}» es largo para la línea de tiempo (${t.nc.length} letras)`);
  if (!grupos.has(t.g)) error(`${quien}: el grupo «${t.g}» no está en NL_GRUPOS`);
  if (!t.r) error(`${quien}: faltan los textos bíblicos (r)`); else textos(t.r, quien);
  if (t.ap && !destinosAp.has(t.ap)) error(`${quien}: ap «${t.ap}» no existe en apocalipsis.js (usa 's=<símbolo>' o 'c=<cumplimiento>')`);
  if (t.nota) enTexto(t.nota, quien + ' (nota)');
  if (!Array.isArray(t.p) || t.p.length < 2) return error(`${quien}: necesita al menos dos pasos (lo de antes y lo de ahora)`);

  let anterior = 0;
  t.p.forEach((x, i) => {
    pasos++;
    const q = `${quien}, paso ${i + 1}`;
    if (x.d != null){
      if (!Number.isInteger(x.d) || x.d < 1870 || x.d > HOY) error(`${q}: el año ${x.d} no es válido`);
      if (x.d < anterior) error(`${q}: el año ${x.d} va antes que el del paso anterior (${anterior})`);
      anterior = x.d;
    } else if (!x.ver) error(`${q}: sin año (d) hace falta ver («Antes de…», «Hasta…»)`);
    if (x.a && !/^c\. /.test(x.ver || '')) aviso(`${q}: el año es aproximado (a), pero ver no empieza por «c.»`);
    if (!x.c) error(`${q}: falta el resumen (c)`);
    else if (x.c.length > 120) aviso(`${q}: el resumen tiene ${x.c.length} letras (mejor 120 o menos)`);
    if (!x.t) error(`${q}: falta la explicación (t)`);
    if (x.amplia && !x.vig) error(`${q}: un paso que amplía (amplia) tiene que estar vigente (vig)`);
    for (const campo of ['c', 't', 'por']) if (x[campo]){
      if (/⚠|TODO|\?\?/.test(x[campo])) error(`${q}: ${campo} tiene una marca de pendiente`);
      enTexto(x[campo], `${q} (${campo})`);
    }
    if (!Array.isArray(x.f) || !x.f.length) error(`${q}: falta la fuente (f)`);
    else for (const f of x.f){
      if (!Array.isArray(f) || !f[0]) { error(`${q}: fuente mal escrita (${JSON.stringify(f)})`); continue; }
      if (f[1] != null && !/^https:\/\/(wol|www)\.jw\.org\/es\//.test(nlEnlace(f[1]))) error(`${q}: el enlace «${f[1]}» no es de jw.org ni de wol.jw.org en español`);
    }
    if (!x.f?.some(f => f[1])) aviso(`${q}: ninguna fuente lleva enlace`);
  });
  if (!t.p.some(x => x.vig)) error(`${quien}: ningún paso está vigente (vig)`);
  const ultimo = [...t.p].reverse().find(x => x.d != null);
  if (!ultimo) error(`${quien}: ningún paso tiene año`);
  else if (!ultimo.vig) error(`${quien}: el último paso con año (${ultimo.d}) debería estar vigente`);
});

for (const a of avisos) console.log('Aviso: ' + a);
for (const e of errores) console.log('ERROR: ' + e);
console.log(`\n${NUEVA_LUZ.length} temas, ${pasos} pasos. ${errores.length} errores, ${avisos.length} avisos.`);
process.exit(errores.length ? 1 : 0);
