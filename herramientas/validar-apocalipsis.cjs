// Comprueba los datos de apocalipsis.js («Apocalipsis en gráficos»).
// Uso: node herramientas/validar-apocalipsis.cjs        (desde la carpeta del proyecto)
// Comprueba que las referencias existan, que las partes del libro cubran de 1:1 a 22:21 sin huecos
// ni solapes, que las series tengan sus siete elementos en orden, y que lo que se presenta como
// bíblico (b, bx) no lleve interpretación de las publicaciones (fechas modernas, nombres de
// organizaciones, «representa»/«simboliza»…), que va siempre en «i», con su fuente.
// Termina con código 1 si encuentra errores.
const fs = require('fs');
const path = require('path');

const src = fs.readFileSync(path.join(__dirname, '..', 'apocalipsis.js'), 'utf8');
// Las referencias de la TNM (referencias-tnm.js) son opcionales
const archivoTnm = path.join(__dirname, '..', 'referencias-tnm.js');
const REFERENCIAS_TNM = fs.existsSync(archivoTnm) ? new Function(fs.readFileSync(archivoTnm, 'utf8') + '\nreturn REFERENCIAS_TNM;')() : [];
const D = new Function(src + `
return {AP_CAPS, AP_LIBRO, VISIONES, SERIES, SIMBOLOS, AP_CUANDO, PLAZOS, QUIEN, QUIEN_GRUPOS, QUIEN_IP, LIBROS,
        CONEXIONES: typeof CONEXIONES === 'undefined' ? [] : CONEXIONES,
        JUEGO_SIMBOLOS: typeof JUEGO_SIMBOLOS === 'undefined' ? {} : JUEGO_SIMBOLOS,
        CUMPLIDO: typeof CUMPLIDO === 'undefined' ? [] : CUMPLIDO, FUTURO: typeof FUTURO === 'undefined' ? [] : FUTURO,
        COMPARAR: typeof COMPARAR === 'undefined' ? [] : COMPARAR,
        SIN_SIMBOLOS: typeof SIN_SIMBOLOS === 'undefined' ? [] : SIN_SIMBOLOS, SIN_EPOCAS: typeof SIN_EPOCAS === 'undefined' ? [] : SIN_EPOCAS};`)();
const {AP_CAPS, AP_LIBRO, VISIONES, SERIES, SIMBOLOS, AP_CUANDO, PLAZOS, CUMPLIDO, FUTURO, QUIEN, QUIEN_GRUPOS, QUIEN_IP, LIBROS, CONEXIONES, JUEGO_SIMBOLOS, COMPARAR, SIN_SIMBOLOS, SIN_EPOCAS} = D;
const errores = [], avisos = [];
const error = m => errores.push(m), aviso = m => avisos.push(m);

// ---------- Referencias ----------
if (AP_CAPS.length !== 22) error(`AP_CAPS debe tener 22 capítulos (tiene ${AP_CAPS.length})`);
const total = AP_CAPS.reduce((a, b) => a + b, 0);
if (total !== 404) error(`Apocalipsis tiene 404 versículos; AP_CAPS suma ${total}`);
const INICIO = [0]; AP_CAPS.forEach((n, i) => INICIO.push(INICIO[i] + n));
const valida = ([c, v]) => Number.isInteger(c) && Number.isInteger(v) && c >= 1 && c <= 22 && v >= 1 && v <= AP_CAPS[c - 1];
const pos = ([c, v]) => INICIO[c - 1] + v - 1;
const txt = r => `${r[0]}:${r[1]}`;
function pasaje(de, a, quien){
  if (!valida(de)) return error(`${quien}: la referencia ${txt(de)} no existe`), false;
  if (!valida(a)) return error(`${quien}: la referencia ${txt(a)} no existe`), false;
  if (pos(a) < pos(de)) return error(`${quien}: el pasaje termina (${txt(a)}) antes de empezar (${txt(de)})`), false;
  return true;
}
// Cadena «6:1-8; 19:11, 12; 21:9–22:5» (la misma gramática que apocalipsis.html)
function tramos(s, quien){
  const out = [];
  for (const parte of String(s).split(';')){
    const m = parte.trim().match(/^(\d+):(.+)$/);
    if (!m){ error(`${quien}: no se entiende la referencia «${parte.trim()}»`); continue; }
    const c = +m[1];
    for (const t of m[2].split(',')){
      const x = t.trim().match(/^(\d+)(?:\s*[-–]\s*(?:(\d+):)?(\d+))?$/);
      if (!x){ error(`${quien}: no se entiende «${t.trim()}» en «${parte.trim()}»`); continue; }
      const de = [c, +x[1]], a = x[3] ? [x[2] ? +x[2] : c, +x[3]] : de;
      if (pasaje(de, a, quien)) out.push({de, a});
    }
  }
  if (!out.length) error(`${quien}: no tiene referencias`);
  return out;
}

// ---------- Lo bíblico no debe llevar interpretación ----------
const INTERPRETA = /\b(1914|1918|1919|1922|1935|1945|cristiandad|ONU|Naciones Unidas|Sociedad de Naciones|angloamericana|ungidos?|Milenio|potencias? mundial|Armagedón es|simboliza|significa que|se cumpl)/i;
function biblico(t, quien){
  if (!t || !String(t).trim()) return error(`${quien}: falta el texto bíblico (b)`);
  const m = String(t).replace(/«[^»]*»/g, "").match(INTERPRETA);   // lo que va entre «» es cita literal de la Biblia
  if (m) error(`${quien}: lo bíblico (b/bx) contiene «${m[0]}», que parece interpretación; pásalo a «i»`);
  if (/\brepresenta/i.test(t) && !/«[^»]*represent[^»]*»/i.test(t)) error(`${quien}: «representa» fuera de una cita bíblica; si es interpretación, va en «i»`);
}
function interpretacion(i, quien){
  for (const x of [].concat(i)){
    if (!x || !x.t) { error(`${quien}: interpretación sin texto (t)`); continue; }
    if (!x.f) error(`${quien}: la interpretación no dice de qué publicación sale (f)`);
    if (!x.u) error(`${quien}: la interpretación no tiene enlace a wol.jw.org (u)`);
    else if (/^https?:/.test(x.u) && !/^https:\/\/(wol\.jw\.org|www\.jw\.org)\//.test(x.u)) error(`${quien}: la fuente debe ser jw.org o wol.jw.org (${x.u})`);
    if (x.cambio && !/\d{4}/.test(x.cambio)) aviso(`${quien}: el ajuste (cambio) no dice desde qué año`);
  }
}

// ---------- Datos generales ----------
AP_LIBRO.b.forEach((x, k) => { biblico(x.t, `AP_LIBRO.b[${k}]`); tramos(x.r, `AP_LIBRO.b[${k}]`); });
interpretacion(AP_LIBRO.i, 'AP_LIBRO.i');

// ---------- Partes del libro ----------
const ids = new Set();
let siguiente = [1, 1], num = 0;
for (const v of VISIONES){
  const q = `VISIONES «${v.id}»`;
  if (ids.has(v.id)) error(`${q}: id repetido`); ids.add(v.id);
  if (!pasaje(v.de, v.a, q)) continue;
  if (pos(v.de) !== pos(siguiente)) error(`${q}: empieza en ${txt(v.de)}, pero la parte anterior termina justo antes de ${txt(siguiente)} (hueco o solape)`);
  const p = pos(v.a) + 1;
  siguiente = p < total ? (() => { let c = 1; while (INICIO[c] <= p) c++; return [c, p - INICIO[c - 1] + 1]; })() : [23, 1];
  if (v.num !== undefined){ num++; if (v.num !== num) error(`${q}: es la visión ${v.num}, pero le toca el número ${num}`); }
  if (!v.n) error(`${q}: falta el título (n)`);
  biblico(v.b, q);
  if (!v.cl || !v.ct || !v.cc) error(`${q}: faltan los datos de «Clímax» (cl, cc, ct)`);
  if (v.i) interpretacion(v.i, q);
}
if (siguiente[0] !== 23) error(`Las partes del libro no llegan hasta 22:21 (terminan antes de ${txt(siguiente)})`);
if (num !== 16) error(`Debe haber 16 visiones numeradas (hay ${num})`);

// ---------- Series de siete ----------
for (const s of SERIES){
  const q = `SERIES «${s.id}»`;
  if (s.items.length !== 7) error(`${q}: debe tener 7 elementos (tiene ${s.items.length})`);
  biblico(s.b, q);
  let fin = -1;
  s.items.forEach((it, k) => {
    const qi = `${q} ${it.k}`;
    if (it.k !== k + 1) error(`${qi}: número fuera de orden (le toca ${k + 1})`);
    if (!pasaje(it.de, it.a, qi)) return;
    if (pos(it.de) <= fin) error(`${qi}: empieza antes de que termine el anterior`);
    fin = pos(it.a);
    if (it.b) biblico(it.b, qi);
    if (it.i) interpretacion(it.i, qi);
    // El mensaje a una congregación, por partes: bíblico, con versículos dentro de su pasaje
    if (it.m){
      const PARTES = ['presenta', 'alaba', 'reprocha', 'consejo', 'promete'];
      if (it.m.map(x => x.p).join() !== PARTES.join()) error(`${qi}: el mensaje (m) debe tener, en orden, las partes ${PARTES.join(', ')}`);
      for (const x of it.m){
        biblico(x.t, `${qi} (${x.p})`);
        biblico(x.c, `${qi} (${x.p}, resumen c)`);
        if (x.r) for (const t of tramos(x.r, `${qi} (${x.p})`))
          if (pos(t.de) < pos(it.de) || pos(t.a) > pos(it.a)) error(`${qi} (${x.p}): ${x.r} está fuera del pasaje del mensaje`);
        for (const e of x.eco || []){ biblico(e.t, `${qi} (${x.p}, eco)`); tramos(e.r, `${qi} (${x.p}, eco)`); }
      }
      if (!it.i || ![].concat(it.i)[0].c) error(`${qi}: falta la lección corta (c) de la primera interpretación, que usa «Comparar»`);
    }
  });
  if (s.i) interpretacion(s.i, q);
}

// ---------- Comparaciones (pestaña «Comparar») ----------
for (const c of COMPARAR){
  const q = `COMPARAR «${c.id}»`;
  for (const id of c.series) if (!SERIES.some(s => s.id === id)) error(`${q}: no existe la serie «${id}»`);
  biblico(c.b, q);
  c.comun.forEach((x, k) => { biblico(x.t, `${q} comun[${k}]`); tramos(x.r, `${q} comun[${k}]`); });
  if (c.filas){
    if (c.filas.length !== 7) error(`${q}: debe tener 7 filas (tiene ${c.filas.length})`);
    c.filas.forEach((x, k) => { biblico(x.t, `${q} fila ${k + 1}`); tramos(x.r, `${q} fila ${k + 1}`); });
  }
  // La explicación corta (i.c) de cada elemento es la que se muestra en las tablas
  for (const id of c.series) if (id !== 'congregaciones') for (const it of SERIES.find(s => s.id === id)?.items || [])
    if (it.i && !it.i.c) error(`${q}: ${id} ${it.k} no tiene la explicación corta (i.c) que se muestra en la tabla`);
  if (c.tabla){
    for (const [s, k] of c.tabla.cols) if (!SERIES.find(x => x.id === s)?.items.some(i => i.k === k)) error(`${q}: la columna ${s}-${k} no existe`);
    for (const f of c.tabla.filas){
      const qf = `${q} «${f.n}»`;
      biblico(f.n, qf);
      if (f.celdas.length !== c.tabla.cols.length) error(`${qf}: tiene ${f.celdas.length} celdas y hay ${c.tabla.cols.length} columnas`);
      f.celdas.forEach((x, k) => { if (x){ biblico(x.c, `${qf} [${k + 1}]`); tramos(x.r, `${qf} [${k + 1}]`); } });
    }
  }
  if (c.escala) for (const f of c.escala.filas){
    const qf = `${q} escala «${f.n}»`;
    biblico(f.cita, qf); tramos(f.r, qf);
    if (f.marcas.length !== c.escala.cols.length) error(`${qf}: tiene ${f.marcas.length} marcas y hay ${c.escala.cols.length} columnas`);
  }
  if (c.i) interpretacion(c.i, q);
}

// ---------- Símbolos ----------
const sid = new Set(), snom = new Set();
for (const s of SIMBOLOS){
  const q = `SIMBOLOS «${s.id}»`;
  if (!s.id || !/^[a-z0-9-]+$/.test(s.id)) error(`${q}: el id debe ir en minúsculas, sin acentos ni espacios`);
  if (sid.has(s.id)) error(`${q}: id repetido`); sid.add(s.id);
  if (!s.n) error(`${q}: falta el nombre (n)`);
  else if (snom.has(s.n)) error(`${q}: nombre repetido «${s.n}»`); snom.add(s.n);
  tramos(s.r, q);
  biblico(s.b, q);
  if (s.bx){
    biblico(s.bx.t, `${q} (bx)`);
    if (!/«/.test(s.bx.t)) error(`${q} (bx): lo que explica la propia Biblia debe ir citado entre comillas («»)`);
    tramos(s.bx.r, `${q} (bx)`);
  }
  if (s.i) interpretacion(s.i, q);
  if (!s.bx && !s.i) aviso(`${q}: no tiene explicación (ni bíblica ni de las publicaciones)`);
}

// ---------- Cuándo: lo que dice el texto (bíblico) ----------
AP_CUANDO.forEach((x, k) => { biblico(x.t, `AP_CUANDO[${k}]`); tramos(x.r, `AP_CUANDO[${k}]`); });
const pid = new Set();
for (const p of PLAZOS){
  const q = `PLAZOS «${p.id}»`;
  if (pid.has(p.id)) error(`${q}: id repetido`); pid.add(p.id);
  if (p.h !== null && !(p.h > 0)) error(`${q}: la duración (h) debe ser un número de horas o null`);
  biblico(p.b, q); tramos(p.r, q);
}

// ---------- Cumplimiento según las publicaciones (interpretación) ----------
const cid = new Set();
const itemExiste = id => { const [s, k] = String(id).split('-'); const se = SERIES.find(x => x.id === s); return se && se.items.some(i => i.k === +k); };
function cumplimiento(c, q){
  if (!c.id || !/^[a-z0-9-]+$/.test(c.id)) error(`${q}: id no válido`);
  if (cid.has(c.id)) error(`${q}: id repetido`); cid.add(c.id);
  if (!c.n || !c.t) error(`${q}: falta el título (n) o la explicación (t)`);
  if (c.r) tramos(c.r, q);
  for (const s of c.sims || []) if (!sid.has(s)) error(`${q}: el símbolo «${s}» no existe`);
  for (const i of c.items || []) if (!itemExiste(i)) error(`${q}: el elemento de serie «${i}» no existe`);
  interpretacion(c, q);
}
let anterior = -Infinity;
for (const c of CUMPLIDO){
  const q = `CUMPLIDO «${c.id}»`;
  if (!Number.isInteger(c.de)) error(`${q}: el año de inicio (de) debe ser un número entero`);
  else if (c.de < anterior) error(`${q}: fuera de orden (los años deben ir de menor a mayor)`);
  else anterior = c.de;
  if (c.a !== undefined && c.a !== 'hoy' && !(Number.isInteger(c.a) && c.a >= c.de)) error(`${q}: el año final (a) debe ser «hoy» o un año igual o posterior a ${c.de}`);
  if (Number.isInteger(c.de) && c.de > new Date().getFullYear()) error(`${q}: es futuro; va en FUTURO, sin fecha`);
  cumplimiento(c, q);
}
for (const c of FUTURO){
  const q = `FUTURO «${c.id}»`;
  if (!c.fase) error(`${q}: falta la etapa (fase)`);
  if (c.de !== undefined) error(`${q}: lo que falta no lleva año: las publicaciones dan el orden, no las fechas`);
  cumplimiento(c, q);
}
// Las etapas de FUTURO deben ir seguidas (el orden importa)
const fasesVistas = [];
for (const c of FUTURO){
  if (fasesVistas[fasesVistas.length - 1] !== c.fase){
    if (fasesVistas.includes(c.fase)) error(`FUTURO «${c.id}»: la etapa «${c.fase}» aparece separada; junta sus pasos`);
    fasesVistas.push(c.fase);
  }
}

// ---------- Quién aparece en cada capítulo ----------
const gids = new Set(QUIEN_GRUPOS.map(g => g.id)), qid = new Set(), qnom = new Set();
for (const p of QUIEN){
  const q = `QUIEN «${p.id}»`;
  if (!p.id || !/^[a-z0-9-]+$/.test(p.id)) error(`${q}: id no válido`);
  if (qid.has(p.id)) error(`${q}: id repetido`); qid.add(p.id);
  if (qnom.has(p.n)) error(`${q}: nombre repetido «${p.n}»`); qnom.add(p.n);
  if (!gids.has(p.g)) error(`${q}: el grupo «${p.g}» no existe`);
  const tr = tramos(p.v, q);
  // Los versículos no se deben repetir ni ir fuera de orden
  let ult = -1;
  for (const {de, a} of tr){ if (pos(de) <= ult) error(`${q}: versículos repetidos o fuera de orden en ${txt(de)}`); ult = pos(a); }
  biblico(p.b, q);
  if (p.bx){ biblico(p.bx.t, `${q} (bx)`); tramos(p.bx.r, `${q} (bx)`); }
  for (const s of p.sims || []) if (!sid.has(s)) error(`${q}: el símbolo «${s}» no existe`);
  if (p.ip && !QUIEN_IP[p.ip]) error(`${q}: el grupo de interpretación «${p.ip}» no existe`);
}
for (const [k, x] of Object.entries(QUIEN_IP)){
  if (!x.n) error(`QUIEN_IP «${k}»: falta el nombre`);
  if (QUIEN.filter(p => p.ip === k).length < 2) error(`QUIEN_IP «${k}»: junta menos de dos filas`);
  interpretacion(x, `QUIEN_IP «${k}»`);
}

// ---------- Conexiones con otros libros ----------
if (LIBROS.length !== 66 || LIBROS.reduce((a, l) => a + l[2], 0) !== 1189) error('LIBROS: deben ser 66 libros y 1.189 capítulos');
const xid = new Set();
for (const c of CONEXIONES){
  const q = `CONEXIONES «${c.id}»`;
  if (!c.id || !/^[a-z0-9-]+$/.test(c.id)) error(`${q}: id no válido`);
  if (xid.has(c.id)) error(`${q}: id repetido`); xid.add(c.id);
  if (!/^\d+:\d+(-\d+)?$/.test(c.ap) || !valida(c.ap.split('-')[0].split(':').map(Number))) error(`${q}: la referencia de Apocalipsis «${c.ap}» no es un versículo válido`);
  const lib = LIBROS.findIndex(l => l[0] === c.libro);
  if (lib < 0 || lib === 65) error(`${q}: el libro «${c.libro}» no existe o es el mismo Apocalipsis`);
  const m = String(c.r).match(/^(\d+):(\d+)(?:-(\d+))?$/);
  if (!m) error(`${q}: la referencia «${c.r}» debe ser capítulo:versículo (o un rango en el mismo capítulo)`);
  else if (lib >= 0 && +m[1] > LIBROS[lib][2]) error(`${q}: ${c.libro} no tiene capítulo ${m[1]}`);
  if (!['palabras', 'explica'].includes(c.tipo)) error(`${q}: el tipo debe ser «palabras» o «explica»`);
  if (!c.el) error(`${q}: falta lo que se relaciona (el)`);
  for (const k of ['ba', 'bo']){ if (!/«[^»]+»/.test(c[k] || '')) error(`${q}: ${k} debe citar el texto entre comillas («»)`); biblico(c[k], `${q} (${k})`); }
  if (c.tipo === 'palabras'){ if (!c.comun) error(`${q}: falta lo que tienen en común (comun)`); else biblico(c.comun, `${q} (comun)`); }
  else if (c.comun) error(`${q}: «comun» solo va en las relaciones de tipo «palabras»`);
  interpretacion(c, q);
}

// ---------- Referencias de la TNM (referencias-tnm.js) ----------
// [versículo de Apocalipsis, palabras marcadas, [[libro, referencia, texto], …]]
let nTnm = 0, nInternas = 0;
const vistasTnm = new Set();
REFERENCIAS_TNM.forEach((fila, k) => {
  const q = `REFERENCIAS_TNM[${k}]`;
  if (!Array.isArray(fila) || fila.length !== 3) return error(`${q}: debe ser [versículo, palabras marcadas, destinos]`);
  const [ap, marcado, destinos] = fila;
  const m = String(ap).match(/^(\d+):(\d+)$/);
  if (!m || !valida([+m[1], +m[2]])) error(`${q}: «${ap}» no es un versículo de Apocalipsis`);
  if (!String(marcado).trim()) error(`${q}: faltan las palabras que llevan la referencia`);
  if (!Array.isArray(destinos) || !destinos.length) return error(`${q}: no tiene destinos`);
  for (const [n, r, texto] of destinos){
    const qq = `${q} (Apocalipsis ${ap} → ${n} ${r})`;
    if (!Number.isInteger(n) || n < 1 || n > 66) { error(`${qq}: el libro debe ser un número de 1 a 66`); continue; }
    if (n === 66) nInternas++; else nTnm++;
    const x = String(r).match(/^(\d+):(\d+)(?:[-–](?:(\d+):)?(\d+))?(?:, \d+)*$/);
    if (!x) error(`${qq}: no se entiende la referencia «${r}»`);
    else if (+x[1] > LIBROS[n - 1][2]) error(`${qq}: ${LIBROS[n - 1][0]} no tiene capítulo ${x[1]}`);
    else if (n === 66){
      // Dentro de Apocalipsis: el versículo tiene que existir y no ser el mismo de la marca
      if (!valida([+x[1], +x[2]])) error(`${qq}: Apocalipsis ${x[1]}:${x[2]} no existe`);
      if (`${x[1]}:${x[2]}` === ap) error(`${qq}: la referencia lleva al mismo versículo`);
    }
    if (!String(texto || '').trim()) error(`${qq}: falta el texto de la TNM`);
    const clave = `${ap}|${n}|${r}`;
    if (vistasTnm.has(clave)) aviso(`${qq}: el mismo destino sale en dos marcas del versículo (se muestra una vez)`);
    vistasTnm.add(clave);
  }
});

// ---------- Juego «¿Qué representa?» (juegos.html) ----------
// Lo bíblico (q, a) no lleva interpretación, y la respuesta (a) es un trozo literal de bx
const sinTildes = t => String(t).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
for (const [id, j] of Object.entries(JUEGO_SIMBOLOS)){
  const q = `JUEGO_SIMBOLOS «${id}»`, s = SIMBOLOS.find(x => x.id === id);
  if (!s){ error(`${q}: no hay ningún símbolo con ese id`); continue; }
  if (!!j.q !== !!j.a) error(`${q}: la pregunta bíblica necesita las dos partes (q y a)`);
  if (j.a){
    if (!s.bx) error(`${q}: la respuesta bíblica (a) solo vale si la propia Biblia explica el símbolo (bx)`);
    else if (!sinTildes(s.bx.t).includes(sinTildes(j.a))) error(`${q}: «${j.a}» no está, letra por letra, en lo que explica la Biblia (bx): «${s.bx.t}»`);
    // Si la pregunta dice «representa», la frase entera (desde «represent…» hasta la respuesta) es cita literal
    const m = String(j.q).match(/represent.*$/i);
    if (m && !sinTildes(s.bx.t).includes(sinTildes(`${m[0]} ${j.a}`))) error(`${q}: «${m[0]} ${j.a}» no está, letra por letra, en lo que explica la Biblia (bx)`);
    biblico(String(j.q).replace(/represent.*$/i, ''), `${q} (q)`); biblico(j.a, `${q} (a)`);
  }
  if (j.ic && !s.i) error(`${q}: tiene explicación de las publicaciones (ic), pero el símbolo no tiene «i»`);
  if (j.ig && !/^[a-z]+$/.test(j.ig)) error(`${q}: el grupo (ig) debe ir en minúsculas`);
}

// ---------- Sin símbolos: el libro entero dicho con su significado ----------
// Los pasajes cubren de 1:1 a 22:21 sin huecos ni solapes; cada uno dice cómo se «tradujo» (tipo):
// int (lo explican las publicaciones: lleva fuente), bx (lo explica la propia Biblia), lit (no es un
// símbolo) o sin (las publicaciones no lo explican: sin texto t y con «por»). cu son épocas de SIN_EPOCAS.
// l es el texto limpio de la vista «Solo la traducción».
if (SIN_SIMBOLOS.length){
  const TIPOS = ['int', 'bx', 'lit', 'sin'], EP = SIN_EPOCAS.map(e => e.id);
  if (new Set(EP).size !== EP.length) error('SIN_EPOCAS: hay épocas repetidas');
  let sig = 0;
  for (const p of SIN_SIMBOLOS){
    const q = `SIN_SIMBOLOS ${txt(p.de)}`;
    if (!pasaje(p.de, p.a, q)) continue;
    if (pos(p.de) !== sig) error(`${q}: debería empezar en el versículo siguiente al pasaje anterior (hay un hueco o un solape)`);
    sig = pos(p.a) + 1;
    if (!TIPOS.includes(p.tipo)) error(`${q}: tipo «${p.tipo}» desconocido (${TIPOS.join(', ')})`);
    if (!p.b || !String(p.b).trim()) error(`${q}: falta lo que dice el texto (b)`);
    else biblico(p.b, `${q} (b)`);
    if (p.tipo === 'sin'){
      if (p.t) error(`${q}: un pasaje sin traducir no lleva traducción (t)`);
      if (!p.por) error(`${q}: falta por qué queda sin traducir (por)`);
    } else if (!p.t) error(`${q}: falta la traducción (t)`);
    if (p.tipo === 'int'){
      if (!p.f) error(`${q}: la traducción no dice de qué publicación sale (f)`);
      if (!p.u) error(`${q}: la traducción no tiene enlace a wol.jw.org (u)`);
    }
    if (p.u && /^https?:/.test(p.u) && !/^https:\/\/(wol\.jw\.org|www\.jw\.org)\//.test(p.u)) error(`${q}: la fuente debe ser jw.org o wol.jw.org (${p.u})`);
    if (p.sinT && !Array.isArray(p.sinT)) error(`${q}: sinT debe ser una lista`);
    if ((p.sinT || []).length && !p.por) aviso(`${q}: tiene detalles sin traducir (sinT) pero no dice por qué (por)`);
    for (const e of p.cu || []) if (!EP.includes(e)) error(`${q}: época «${e}» desconocida`);
    const idx = (p.cu || []).map(e => EP.indexOf(e));
    if (idx.some((x, i) => i && x <= idx[i - 1])) error(`${q}: las épocas (cu) deben ir en orden y sin repetirse`);
    if (p.cambio && !/\d{4}/.test(p.cambio)) aviso(`${q}: el ajuste (cambio) no dice desde qué año`);
    // l: el texto para leer de corrido, sin paréntesis, referencias, comillas ni nombres de símbolos
    if (p.tipo === 'sin'){ if (p.l) error(`${q}: un pasaje sin traducir no lleva texto para leer (l)`); }
    else if (!p.l) error(`${q}: falta el texto para leer de corrido (l)`);
    else {
      if (/[()«»"“”]/.test(p.l)) error(`${q} (l): no lleva paréntesis ni comillas`);
      if (/\d+:\d+/.test(p.l)) error(`${q} (l): no lleva referencias`);
      const m = p.l.match(/\b(representa\w*|simboliza\w*|visión|visiones|publicaciones|Magnífica|La Atalaya)\b/i);
      if (m) error(`${q} (l): «${m[0]}» es una acotación; el texto para leer dice solo lo que significa`);
    }
  }
  if (sig !== total) error(`SIN_SIMBOLOS: los pasajes terminan antes de 22:21`);
}

// ---------- Resultado ----------
const n = SIMBOLOS.length, nbx = SIMBOLOS.filter(s => s.bx).length;
console.log(`${VISIONES.length} partes (${num} visiones), ${SERIES.length} series, ${n} símbolos (${nbx} los explica la propia Biblia), ${PLAZOS.length} plazos, ${CUMPLIDO.length + FUTURO.length} pasos del cumplimiento, ${QUIEN.length} personajes en la cuadrícula, ${CONEXIONES.length} conexiones con otros libros, ${nTnm} referencias de la TNM a otros libros y ${nInternas} dentro de Apocalipsis.`);
for (const a of avisos) console.log('Aviso: ' + a);
for (const e of errores) console.log('ERROR: ' + e);
if (errores.length){ console.log(`\n${errores.length} error(es).`); process.exit(1); }
console.log('Todo bien.');
