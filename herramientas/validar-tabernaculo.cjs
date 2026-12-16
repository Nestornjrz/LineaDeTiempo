// Comprueba los datos de tabernaculo.js (el tabernáculo en 3D de tabernaculo.html).
// Uso: node herramientas/validar-tabernaculo.cjs        (desde la carpeta del proyecto)
// Comprueba:
// - las piezas (ids únicos, zona, nombres, textos) y sus medidas: cada una con su texto bíblico (r), o
//   deducida por las publicaciones (ded, con su fuente f), o elegida por la app (apx), y solo una;
// - las referencias bíblicas (libros de TB_LIBROS, capítulos que existen) y las fuentes (TB_FUENTES);
// - que las cuentas cuadren: las 60 columnas del patio, los 30 codos de la tienda (20 armazones de 1,5),
//   las 100 bases de plata, el Santo y el Santísimo, las telas de lino;
// - que cada mueble esté donde dice la Biblia (la mesa al norte, el candelabro al sur, la fuente entre
//   la tienda y el altar…) y dentro de su zona;
// - las capas de las cubiertas (TB_CAPAS), el recorrido (TB_RECORRIDO: sus piezas, en el orden en que
//   se entraba) y lo que dice cada zona de quién entraba (TB_ZONAS.q): textos con sus referencias;
// - el campamento (TB_CAMPAMENTO): un lado por punto cardinal, tres tribus en cada uno, que las sumas
//   cuadren (cada división, los 603.550), el orden de salida, los levitas y que los enlaces al árbol
//   genealógico (id) sean personas de datos.js;
// - las vestiduras (TB_VESTIDURAS): cada prenda en un solo paso, con su dibujo (data-p) en
//   tabernaculo.html, las 12 piedras del pectoral y los textos con sus referencias;
// - lo que representaba (TB_SIGNIFICADO): las piezas existen, lo bíblico (b, bx) con sus referencias, lo de
//   las publicaciones (i) con su fuente, y que el tema de «Nueva luz» (cambio.nl) exista;
// - que las medidas que usa el dibujo (M('pieza', 'clave') en tabernaculo.html) existan.
// Termina con código 1 si encuentra errores.
const fs = require('fs');
const path = require('path');

const leer = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const D = new Function(leer('tabernaculo.js') + '\nreturn {TB_CODO, TB_LIBROS, TB_FUENTES, TB_ZONAS, TB_CAPAS, TB_RECORRIDO, TB_CAMPAMENTO, TB_VESTIDURAS, TB_SIGNIFICADO, TB_INICIO, TB_PIEZAS, TB_PLANO};')();
const IDS_DATOS = new Set([...leer('datos.js').matchAll(/\{id:'([\w-]+)'/g)].map(m => m[1]));
const {LIBROS} = new Function(leer('apocalipsis.js') + '\nreturn {LIBROS};')();
const HTML = leer('tabernaculo.html');
const errores = [];
const error = m => errores.push(m);

const CAPS = new Map(LIBROS.map(([nombre, , caps]) => [nombre, caps]));
const ZONAS = new Set(D.TB_ZONAS.map(z => z.id));
const PIEZA = new Map();

/* ---------- Referencias y fuentes ---------- */
const ABREV = Object.keys(D.TB_LIBROS).sort((a, b) => b.length - a.length).join('|');
// «Éx 25:10», «Éx 26:22, 23», «Éx 25:10-22; 37:1-9»: tras «; », un capítulo sin libro sigue con el mismo libro
const RE_REF = new RegExp(`(?<![\\p{L}\\d])(?:(${ABREV}) )?(\\d+):(\\d+)(?:[-–]\\d+)?(?:, \\d+(?:[-–]\\d+)?)*`, 'gu');
for (const [abr, [n, nombre]] of Object.entries(D.TB_LIBROS)){
  if (!CAPS.has(nombre)) error(`TB_LIBROS: «${nombre}» no está en LIBROS (apocalipsis.js)`);
  else if (LIBROS.findIndex(([x]) => x === nombre) + 1 !== n) error(`TB_LIBROS: «${abr}» debería ser el libro ${LIBROS.findIndex(([x]) => x === nombre) + 1}, no ${n}`);
}
function referencias(s, quien, obligatoria){
  if (typeof s !== 'string') return;
  let libro = null, fin = -1, hay = 0;
  for (const m of s.matchAll(RE_REF)){
    if (m[1]) libro = m[1];
    else if (!libro || fin < 0 || !/^; ?$/.test(s.slice(fin, m.index))) { error(`${quien}: «${m[0]}» sin libro en «${s}»`); continue; }
    hay++;
    const caps = CAPS.get(D.TB_LIBROS[libro][1]);
    if (+m[2] < 1 || +m[2] > caps) error(`${quien}: ${libro} no tiene capítulo ${m[2]} («${s}»)`);
    fin = m.index + m[0].length;
  }
  // Abreviaturas que no están en TB_LIBROS («Dt 4:2») no se enlazan: avisar
  for (const m of s.matchAll(/(?<![\p{L}\d])(\d?\p{Lu}\p{Ll}{0,3}) \d+:\d+/gu)) if (!D.TB_LIBROS[m[1]]) error(`${quien}: el libro «${m[1]}» no está en TB_LIBROS («${s}»)`);
  if (obligatoria && !hay) error(`${quien}: no tiene ninguna referencia bíblica («${s}»)`);
}
function fuenteValida(f, quien){
  if (!f) return error(`${quien}: falta la fuente (f)`);
  const [clave, p] = f.split('#');
  if (!D.TB_FUENTES[clave]) error(`${quien}: la fuente «${clave}» no está en TB_FUENTES`);
  if (p !== undefined && !/^p\d+$/.test(p)) error(`${quien}: «#${p}» no es un párrafo (#p10)`);
}
for (const [k, [t, u]] of Object.entries(D.TB_FUENTES)){
  if (!t || !/^https:\/\/wol\.jw\.org\/es\//.test(u)) error(`TB_FUENTES.${k}: falta el título o la dirección no es de wol.jw.org en español`);
}
const frase = (s, quien) => { if (typeof s !== 'string' || !s.trim()) error(`${quien}: vacío`); else if (!/[.)»]$/.test(s.trim())) error(`${quien}: no termina en punto: «${s.slice(-40)}»`); };

/* ---------- La portada ---------- */
{
  const i = D.TB_INICIO;
  if (!i.n) error('TB_INICIO: falta el nombre');
  (i.b || []).forEach((t, j) => { frase(t, `TB_INICIO.b[${j}]`); referencias(t, 'TB_INICIO.b'); });
  (i.d || []).forEach((d, j) => { frase(d.t, `TB_INICIO.d[${j}]`); referencias(d.t, 'TB_INICIO.d'); fuenteValida(d.f, `TB_INICIO.d[${j}]`); });
  referencias(i.r, 'TB_INICIO.r', true);
}

/* ---------- Las piezas ---------- */
for (const p of D.TB_PIEZAS){
  const q = p.id || '(sin id)';
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.id || '')) error(`${q}: el id debe ir en minúsculas, sin acentos y con guiones`);
  if (PIEZA.has(p.id)) error(`${q}: id repetido`);
  PIEZA.set(p.id, p);
  if (!ZONAS.has(p.z)) error(`${q}: la zona «${p.z}» no está en TB_ZONAS`);
  if (!p.n || !p.c) error(`${q}: falta el nombre (n) o el nombre corto (c)`);
  if (!Array.isArray(p.b) || !p.b.length) error(`${q}: falta lo que dice la Biblia (b)`);
  (p.b || []).forEach((t, j) => { frase(t, `${q}.b[${j}]`); referencias(t, `${q}.b`, true); });
  referencias(p.r, `${q}.r`, true);
  if (!Array.isArray(p.m)) error(`${q}: falta la lista de medidas (m)`);
  const claves = new Set();
  for (const x of p.m || []){
    const qm = `${q}.${x.k}`;
    if (!x.k || !x.t) error(`${qm}: falta la clave (k) o el título (t)`);
    if (claves.has(x.k)) error(`${qm}: clave repetida`);
    claves.add(x.k);
    if (typeof x.v !== 'number' || !(x.v > 0)) error(`${qm}: el valor (v) debe ser un número mayor que 0`);
    if ('u' in x && x.u !== '') error(`${qm}: u solo puede ser '' (un número de cosas)`);
    const tipos = ['r', 'ded', 'apx'].filter(c => x[c]);
    if (tipos.length !== 1) { error(`${qm}: debe tener una sola de r, ded o apx (tiene ${tipos.join(', ') || 'ninguna'})`); continue; }
    if (x.r) referencias(x.r, qm, true);
    if (x.ded){ frase(x.ded, `${qm}.ded`); referencias(x.ded, `${qm}.ded`); fuenteValida(x.f, qm); if (!x.bt) error(`${qm}: una medida deducida necesita bt (lo que dice la Biblia, sin la opción)`); }
    if (x.apx) frase(x.apx, `${qm}.apx`);
    if (x.bt){ frase(x.bt, `${qm}.bt`); referencias(x.bt, `${qm}.bt`); if (!/^La Biblia /.test(x.bt)) error(`${qm}: bt debe empezar con «La Biblia»`); }
  }
  for (const [t, r] of p.mat || []){ if (!t) error(`${q}.mat: material vacío`); referencias(r, `${q}.mat «${t}»`, true); }
  (p.ded || []).forEach((d, j) => {
    frase(d.t, `${q}.ded[${j}]`); referencias(d.t, `${q}.ded[${j}]`); fuenteValida(d.f, `${q}.ded[${j}]`);
    if (d.bt){ frase(d.bt, `${q}.ded[${j}].bt`); referencias(d.bt, `${q}.ded[${j}].bt`); if (!/^(La Biblia |De las )/.test(d.bt)) error(`${q}.ded[${j}]: bt debe decir lo que dice (o no dice) la Biblia`); }
  });
  (p.apx || []).forEach((t, j) => { frase(t, `${q}.apx[${j}]`); referencias(t, `${q}.apx[${j}]`); });
  if (p.etq !== null && (typeof p.etq !== 'object' || p.etq === undefined)) error(`${q}: etq debe ser null o un objeto`);
}

/* ---------- Las cuentas ---------- */
const V = (id, k) => {
  const x = PIEZA.get(id) && PIEZA.get(id).m.find(m => m.k === k);
  if (!x) { error(`falta la medida ${id}.${k}`); return NaN; }
  return x.v;
};
const igual = (a, b, que) => { if (!(Math.abs(a - b) < 1e-9)) error(`${que}: ${a} ≠ ${b}`); };
// El patio: 60 columnas cada 5 codos alrededor (100 + 50 + 100 + 50 = 300 codos)
const cada = V('patio', 'largo') / V('patio', 'columnas-sur');
igual(V('patio', 'columnas-sur'), V('patio', 'columnas-norte'), 'columnas del sur y del norte');
igual(V('patio', 'ancho') / V('patio', 'columnas-oeste'), cada, 'separación de las columnas del oeste');
igual(V('patio', 'ancho') / V('patio', 'columnas-este'), cada, 'separación de las columnas del este');
igual(2 * (V('patio', 'largo') + V('patio', 'ancho')) / cada, V('patio', 'columnas-sur') + V('patio', 'columnas-norte') + V('patio', 'columnas-oeste') + V('patio', 'columnas-este'), 'las columnas alrededor del patio');
igual(2 * V('patio', 'lado-entrada') + V('entrada-patio', 'largo'), V('patio', 'ancho'), 'el lado este (15 + 20 + 15)');
igual(2 * V('patio', 'lado-entrada') / cada + V('entrada-patio', 'columnas'), V('patio', 'columnas-este'), 'las columnas del este (3 + 4 + 3)');
igual(V('entrada-patio', 'alto'), V('patio', 'alto'), 'el alto de la entrada del patio');
// La tienda
igual(V('tienda', 'armazones-sur') * V('tienda', 'ancho-armazon'), V('tienda', 'largo'), 'el largo de la tienda (20 armazones de 1,5 codos)');
igual(V('tienda', 'armazones-sur'), V('tienda', 'armazones-norte'), 'armazones del sur y del norte');
igual(2 * (V('tienda', 'armazones-sur') + V('tienda', 'armazones-norte') + V('tienda', 'armazones-oeste') + V('tienda', 'armazones-esquina')) + V('cortina', 'columnas'), V('tienda', 'bases'), 'las bases de plata (2 por armazón y 4 de la cortina)');
igual(V('santo', 'largo') + V('santisimo', 'largo'), V('tienda', 'largo'), 'el Santo y el Santísimo');
for (const id of ['santo', 'santisimo']){ igual(V(id, 'ancho'), V('tienda', 'ancho'), `el ancho de ${id}`); igual(V(id, 'alto'), V('tienda', 'alto'), `el alto de ${id}`); }
igual(V('santo', 'largo'), 2 * V('santo', 'ancho'), 'el Santo, el doble de largo que de ancho');
// Las telas de lino: dos series de 20 codos; una llega de la entrada a la cortina
igual(V('cubiertas', 'telas-lino') / 2 * V('cubiertas', 'ancho-lino'), V('santo', 'largo'), 'una serie de telas de lino (5 × 4 codos) y el Santo');
igual(V('cubiertas', 'telas-lino') * V('cubiertas', 'ancho-lino'), V('tienda', 'largo') + V('tienda', 'alto'), 'las telas de lino: el techo y la parte de atrás');
// Las medidas de la Biblia
igual(V('altar', 'rejilla'), V('altar', 'alto') / 2, 'la rejilla, a media altura del altar');
igual(V('arca', 'largo-cubierta'), V('arca', 'largo'), 'el largo de la cubierta y del arca');
igual(V('arca', 'ancho-cubierta'), V('arca', 'ancho'), 'el ancho de la cubierta y del arca');
igual(V('mesa', 'panes'), 12, 'las roscas de pan');
igual(V('candelabro', 'lamparas'), V('candelabro', 'brazos') + 1, 'las lámparas (6 brazos y el eje)');

/* ---------- Las zonas, las capas y el recorrido ---------- */
for (const z of D.TB_ZONAS){
  if (!z.id || !z.n) error('TB_ZONAS: falta el id o el nombre');
  if (z.q !== undefined){ frase(z.q, `TB_ZONAS.${z.id}.q`); referencias(z.q, `TB_ZONAS.${z.id}.q`, true); }
}
{
  const ids = new Set();
  for (const c of D.TB_CAPAS){
    const q = `TB_CAPAS.${c.id || '(sin id)'}`;
    if (!/^[a-z]+$/.test(c.id || '')) error(`${q}: el id debe ir en minúsculas`);
    if (ids.has(c.id)) error(`${q}: id repetido`);
    ids.add(c.id);
    if (!c.c) error(`${q}: falta el nombre corto (c)`);
    frase(c.b, `${q}.b`); referencias(c.b, `${q}.b`, true);
  }
  if (D.TB_CAPAS.length !== 4) error(`TB_CAPAS: son 4 capas (Éx 26:1, 7, 14), no ${D.TB_CAPAS.length}`);
  // El dibujo pone cada capa en CAPA[id]
  for (const c of D.TB_CAPAS) if (!HTML.includes(`CAPA.${c.id}.add(`)) error(`TB_CAPAS.${c.id}: tabernaculo.html no la dibuja (falta CAPA.${c.id}.add)`);
}
{
  const orden = ['patio', 'santo', 'santisimo'];
  let antes = -1;
  const vistos = new Set();
  D.TB_RECORRIDO.forEach((s, j) => {
    const q = `TB_RECORRIDO[${j}] (${s.id})`;
    const p = PIEZA.get(s.id);
    if (!p) return error(`${q}: no es una pieza`);
    if (vistos.has(s.id)) error(`${q}: la pieza se repite`);
    vistos.add(s.id);
    if (!s.n) error(`${q}: falta el título (n)`);
    if (!Array.isArray(s.b) || !s.b.length) error(`${q}: falta lo que dice la Biblia (b)`);
    (s.b || []).forEach((t, k) => { frase(t, `${q}.b[${k}]`); referencias(t, `${q}.b[${k}]`, true); });
    if (s.q !== undefined){
      if (!Array.isArray(s.q) || s.q.length !== 2 || !s.q[0]) error(`${q}: q debe ser [título, texto]`);
      else { frase(s.q[1], `${q}.q`); referencias(s.q[1], `${q}.q`, true); }
    }
    // En el orden en que se entraba: del patio al Santo y al Santísimo (las piezas de la tienda, como
    // las entradas y la cortina, se comprueban abajo por dónde están)
    const i = orden.indexOf(p.z);
    if (i < 0) return;
    if (i < antes) error(`${q}: va antes en el recorrido (está en ${p.z}, después de ${orden[antes]})`);
    antes = Math.max(antes, i);
  });
  // Del este al oeste: cada paso, más al fondo que el anterior (o en la misma parte)
  const xDe = id => id === 'entrada-patio' ? V('patio', 'largo') / 2 : id === 'entrada-tienda' ? D.TB_PLANO.tienda : id === 'cortina' ? D.TB_PLANO.tienda - V('santo', 'largo') : D.TB_PLANO[id] ? D.TB_PLANO[id][0] : null;
  for (let j = 1; j < D.TB_RECORRIDO.length; j++){
    const a = xDe(D.TB_RECORRIDO[j - 1].id), b = xDe(D.TB_RECORRIDO[j].id);
    if (a !== null && b !== null && b > a + 1e-9 && PIEZA.get(D.TB_RECORRIDO[j].id).z !== PIEZA.get(D.TB_RECORRIDO[j - 1].id).z) error(`TB_RECORRIDO: «${D.TB_RECORRIDO[j].id}» está más cerca de la entrada que «${D.TB_RECORRIDO[j - 1].id}»`);
  }
}

/* ---------- El campamento ---------- */
{
  const C = D.TB_CAMPAMENTO, q = 'TB_CAMPAMENTO';
  (C.b || []).forEach((t, j) => { frase(t, `${q}.b[${j}]`); referencias(t, `${q}.b[${j}]`, true); });
  const lados = C.lados.map(l => l.id).join(' ');
  if (lados !== 'este sur oeste norte') error(`${q}.lados: deben ser este, sur, oeste y norte, en ese orden (Nú 2), no «${lados}»`);
  const sal = C.lados.map(l => l.sal).sort().join('');
  if (sal !== '1234') error(`${q}.lados: el orden de salida (sal) debe ser 1, 2, 3 y 4`);
  let total = 0;
  for (const l of C.lados){
    const ql = `${q}.${l.id}`;
    if (!l.n || !l.div) error(`${ql}: falta el nombre (n) o la división (div)`);
    referencias(l.rt, `${ql}.rt`, true);
    if (l.tribus.length !== 3) error(`${ql}: debe tener 3 tribus`);
    if (l.tribus[0] && l.tribus[0].t !== l.div) error(`${ql}: la primera tribu debe ser la que da nombre a la división (${l.div})`);
    const suma = l.tribus.reduce((n, t) => n + t.n, 0);
    if (suma !== l.tot) error(`${ql}: las tribus suman ${suma}, no ${l.tot}`);
    total += l.tot;
    for (const t of l.tribus){
      const qt = `${ql}.${t.t}`;
      if (!t.t || !t.jefe || !(t.n > 0)) error(`${qt}: falta el nombre, el jefe o el número`);
      referencias(t.r, `${qt}.r`, true);
      if (t.nota){ frase(t.nota, `${qt}.nota`); referencias(t.nota, `${qt}.nota`, true); }
      if (!IDS_DATOS.has(t.id)) error(`${qt}: «${t.id}» no es una persona de datos.js`);
    }
  }
  if (total !== C.total) error(`${q}: las divisiones suman ${total}, no ${C.total}`);
  referencias(C.rtotal, `${q}.rtotal`, true);
  const ladosLev = C.levitas.map(v => v.lado).sort().join(' ');
  if (ladosLev !== 'este norte oeste sur') error(`${q}.levitas: debe haber uno en cada lado (Nú 3:23, 29, 35, 38)`);
  for (const v of C.levitas){
    const qv = `${q}.levitas.${v.id}`;
    if (!v.t || !v.c) error(`${qv}: falta el nombre (t) o el nombre corto (c)`);
    frase(v.b, `${qv}.b`); referencias(v.b, `${qv}.b`, true);
    if (v.n !== undefined){ if (!v.jefe) error(`${qv}: falta el jefe`); referencias(v.rn, `${qv}.rn`, true); }
    if (v.pid && !IDS_DATOS.has(v.pid)) error(`${qv}: «${v.pid}» no es una persona de datos.js`);
    if (v.pid && !v.q) error(`${qv}: falta q (el nombre de la persona del enlace)`);
  }
  referencias(C.rLevitas, `${q}.rLevitas`, true);
  frase(C.notaLevitas, `${q}.notaLevitas`); referencias(C.notaLevitas, `${q}.notaLevitas`, true);
  const sumaLev = C.levitas.reduce((n, v) => n + (v.n || 0), 0);
  if (!C.notaLevitas.includes(String(sumaLev).replace(/\B(?=(\d{3})+(?!\d))/g, '.')))
    error(`${q}.notaLevitas: debe decir la suma de las familias (${sumaLev})`);
  for (const [t, r] of C.marcha){ frase(t, `${q}.marcha «${t}»`); referencias(r, `${q}.marcha «${t}»`, true); }
  (C.ded || []).forEach((d, j) => {
    frase(d.t, `${q}.ded[${j}]`); referencias(d.t, `${q}.ded[${j}]`); fuenteValida(d.f, `${q}.ded[${j}]`);
    if (!d.bt || !/^La Biblia /.test(d.bt)) error(`${q}.ded[${j}]: falta bt (lo que no dice la Biblia)`); else frase(d.bt, `${q}.ded[${j}].bt`);
  });
  (C.apx || []).forEach((t, j) => frase(t, `${q}.apx[${j}]`));
  referencias(C.r, `${q}.r`, true);
}

/* ---------- Las vestiduras ---------- */
{
  const V = D.TB_VESTIDURAS, q = 'TB_VESTIDURAS';
  (V.b || []).forEach((t, j) => { frase(t, `${q}.b[${j}]`); referencias(t, `${q}.b[${j}]`, true); });
  const ids = new Set();
  for (const p of V.partes){
    const qp = `${q}.${p.id || '(sin id)'}`;
    if (!/^[a-z]+(-[a-z]+)*$/.test(p.id || '')) error(`${qp}: el id debe ir en minúsculas, sin acentos y con guiones`);
    if (ids.has(p.id)) error(`${qp}: id repetido`);
    ids.add(p.id);
    if (!p.n || !p.c) error(`${qp}: falta el nombre (n) o el nombre corto (c)`);
    if (!Array.isArray(p.b) || !p.b.length) error(`${qp}: falta lo que dice la Biblia (b)`);
    (p.b || []).forEach((t, j) => { frase(t, `${qp}.b[${j}]`); referencias(t, `${qp}.b[${j}]`, true); });
    (p.ded || []).forEach((d, j) => {
      frase(d.t, `${qp}.ded[${j}]`); referencias(d.t, `${qp}.ded[${j}]`); fuenteValida(d.f, `${qp}.ded[${j}]`);
      if (!d.bt || !/^La Biblia /.test(d.bt)) error(`${qp}.ded[${j}]: falta bt (lo que no dice la Biblia)`); else { frase(d.bt, `${qp}.ded[${j}].bt`); referencias(d.bt, `${qp}.ded[${j}].bt`); }
    });
    if (p.d !== undefined){
      frase(p.d, `${qp}.d`); referencias(p.d, `${qp}.d`, true);
      if (V.partes.some(x => x !== p && x.d && x.d.replace(/ \(.*/, '') === p.d.replace(/ \(.*/, ''))) error(`${qp}.d: otra prenda dice lo mismo (el juego necesita una respuesta para cada una)`);
    }
    if (p.dentro !== undefined && !V.partes.some(x => x.id === p.dentro)) error(`${qp}: dentro («${p.dentro}») no es una prenda`);
    if (p.dentro === undefined && !HTML.includes(`g('${p.id}',`)) error(`${qp}: tabernaculo.html no la dibuja (falta g('${p.id}', …) en svgSacerdote)`);
  }
  const enPasos = V.pasos.flatMap(x => x.p);
  for (const id of ids) if (enPasos.filter(x => x === id).length !== 1) error(`${q}.pasos: «${id}» debe estar en un solo paso`);
  for (const id of enPasos) if (!ids.has(id)) error(`${q}.pasos: «${id}» no es una prenda`);
  V.pasos.forEach((x, j) => { frase(x.t, `${q}.pasos[${j}]`); referencias(x.t, `${q}.pasos[${j}]`, true); });
  if (V.piedras.length !== 4 || V.piedras.some(f => f.length !== 3)) error(`${q}.piedras: deben ser 4 filas de 3 (Éx 28:17-20)`);
  for (const pi of V.piedras.flat()) if (!pi.n || (pi.c !== null && !/^#[0-9a-f]{6}$/.test(pi.c))) error(`${q}.piedras: «${pi.n}» sin nombre o con un color que no es #rrggbb ni null`);
  referencias(V.rPiedras, `${q}.rPiedras`, true);
  for (const k of ['notaPiedras', 'sacerdotes', 'expiacion']){ frase(V[k], `${q}.${k}`); referencias(V[k], `${q}.${k}`, true); }
  (V.apx || []).forEach((t, j) => frase(t, `${q}.apx[${j}]`));
  referencias(V.r, `${q}.r`, true);
}

/* ---------- Lo que representaba ---------- */
{
  const S = D.TB_SIGNIFICADO, q = 'TB_SIGNIFICADO';
  S.b.forEach((t, j) => { frase(t, `${q}.b[${j}]`); referencias(t, `${q}.b[${j}]`, true); });
  S.i.forEach((x, j) => { frase(x.t, `${q}.i[${j}]`); referencias(x.t, `${q}.i[${j}]`); fuenteValida(x.f, `${q}.i[${j}]`); });
  frase(S.cambio.t, `${q}.cambio`); referencias(S.cambio.t, `${q}.cambio`); fuenteValida(S.cambio.f, `${q}.cambio`);
  if (!new RegExp(`\\{id:'${S.cambio.nl}'`).test(leer('nueva-luz.js'))) error(`${q}.cambio.nl: el tema «${S.cambio.nl}» no está en nueva-luz.js`);
  const vistos = new Set();
  for (const x of S.piezas){
    const qx = `${q}.${x.id}`;
    if (!PIEZA.has(x.id)) error(`${qx}: no es una pieza`);
    if (vistos.has(x.id)) error(`${qx}: repetida`);
    vistos.add(x.id);
    if (x.bx){ frase(x.bx, `${qx}.bx`); referencias(x.bx, `${qx}.bx`, true); }
    if (!x.i) error(`${qx}: falta lo que explican las publicaciones (i)`);
    else { frase(x.i, `${qx}.i`); referencias(x.i, `${qx}.i`); fuenteValida(x.f, qx); }
  }
  frase(S.sumo.bx, `${q}.sumo.bx`); referencias(S.sumo.bx, `${q}.sumo.bx`, true);
  referencias(S.r, `${q}.r`, true);
}

/* ---------- Dónde va cada cosa ---------- */
{
  const P = D.TB_PLANO, xE = P.tienda, xO = xE - V('tienda', 'largo'), xC = xE - V('santo', 'largo'), A = V('tienda', 'ancho');
  const L = V('patio', 'largo'), AP = V('patio', 'ancho');
  for (const id of Object.keys(P)) if (id !== 'tienda' && id !== 'persona' && !PIEZA.has(id)) error(`TB_PLANO.${id}: no es una pieza`);
  for (const p of D.TB_PIEZAS){
    if (!P[p.id]) continue;
    const [x, z] = P[p.id];
    if (p.z === 'santo' && !(x > xC && x < xE && Math.abs(z) < A / 2)) error(`TB_PLANO.${p.id}: no está dentro del Santo`);
    if (p.z === 'santisimo' && !(x > xO && x < xC && Math.abs(z) < A / 2)) error(`TB_PLANO.${p.id}: no está dentro del Santísimo`);
    if (p.z === 'patio' && !(x > xE && x < L / 2 && Math.abs(z) < AP / 2)) error(`TB_PLANO.${p.id}: no está en el patio, delante de la tienda`);
  }
  if (!(xO > -L / 2)) error('TB_PLANO.tienda: la tienda se sale del patio');
  if (P.mesa && !(P.mesa[1] < 0)) error('TB_PLANO.mesa: la mesa va en el lado norte (z < 0; Éx 26:35)');
  if (P.candelabro && !(P.candelabro[1] > 0)) error('TB_PLANO.candelabro: el candelabro va en el lado sur (z > 0; Éx 26:35)');
  if (P.fuente && P.altar && !(P.fuente[0] > xE && P.fuente[0] < P.altar[0])) error('TB_PLANO.fuente: la fuente va entre la tienda y el altar (Éx 30:18)');
  if (P['altar-incienso'] && P.mesa && !(P['altar-incienso'][0] < P.mesa[0])) error('TB_PLANO.altar-incienso: el altar del incienso va delante de la cortina, más al fondo que la mesa');
}

/* ---------- Lo que usa el dibujo ---------- */
for (const m of HTML.matchAll(/\bM\('([\w-]+)', '([\w-]+)'\)/g)){
  if (!PIEZA.has(m[1])) error(`tabernaculo.html usa M('${m[1]}', …): no existe la pieza`);
  else if (!PIEZA.get(m[1]).m.some(x => x.k === m[2])) error(`tabernaculo.html usa M('${m[1]}', '${m[2]}'): no existe la medida`);
}
for (const m of HTML.matchAll(/\bgrupo\('([\w-]+)'/g)) if (!PIEZA.has(m[1])) error(`tabernaculo.html: grupo('${m[1]}') no es una pieza`);
// Cada pieza tiene su grupo en el dibujo: grupo('id') o, el Santo y el Santísimo, piso('id', …)
for (const p of D.TB_PIEZAS) if (!HTML.includes(`grupo('${p.id}'`) && !HTML.includes(`piso('${p.id}'`)) error(`${p.id}: tabernaculo.html no la dibuja (falta grupo('${p.id}'))`);
for (const m of HTML.matchAll(/TB_PLANO\[?'?\.?([\w-]+)'?\]?/g)) if (m[1] !== 'TB_PLANO' && !(m[1] in D.TB_PLANO) && !['id', 'persona'].includes(m[1])) error(`tabernaculo.html usa TB_PLANO.${m[1]}: no existe`);

if (errores.length){
  console.log(`${errores.length} error(es) en tabernaculo.js:`);
  for (const e of errores) console.log(' - ' + e);
  process.exit(1);
}
console.log(`tabernaculo.js: bien (${D.TB_PIEZAS.length} piezas, ${D.TB_PIEZAS.reduce((n, p) => n + p.m.length, 0)} medidas, ${D.TB_CAPAS.length} capas, ${D.TB_RECORRIDO.length} pasos del recorrido, ${D.TB_CAMPAMENTO.lados.length * 3} tribus en el campamento, ${D.TB_VESTIDURAS.partes.length} prendas del sumo sacerdote).`);
