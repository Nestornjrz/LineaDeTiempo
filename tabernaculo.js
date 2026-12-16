/* ===================== EL TABERNÁCULO =====================
   Datos del modelo en 3D de tabernaculo.html: el patio, la tienda de reunión y sus muebles.
   Todo se mide en codos. Los nombres son los de la Traducción del Nuevo Mundo de 2019 («armazones»,
   «barras», «bases», «fuente», «hilo rojo escarlata», «pan de la presencia»), no los de la TNM antigua
   que usa Perspicacia («pedestales», «palangana», «pan de la proposición»…). Lo que la Biblia no dice
   sale de Perspicacia para comprender las Escrituras, sobre todo del artículo «Tabernáculo».

   TB_PIEZAS: una entrada por pieza (id estable; no lo cambies).
     z     zona (TB_ZONAS); n: nombre; c: nombre corto (en la lista y sobre la escena).
     b     lo que dice la Biblia, con palabras propias y con sus textos (párrafos).
     m     medidas. Cada una tiene una clave (k, la que usa el dibujo), un título (t) y su valor en
           codos (v). u:'' si es un número de cosas y no una medida; vt: cómo se dice (p. ej. «un palmo
           menor»). Y una de estas tres:
             r    la da la Biblia (el texto);
             ded  la deducen las publicaciones (la explicación, que solo se ve con «Mostrar lo que no
                  está en la Biblia»; f: la fuente; bt: lo que sí dice la Biblia, que se ve sin la opción);
             apx  no la da nadie: la eligió la app para poder dibujarlo (se ve siempre).
     mat   materiales: [texto, textos bíblicos].
     ded   otras deducciones de las publicaciones: {t, f, bt} (como en las medidas).
     apx   otras cosas que eligió la app para dibujarlo (se ven siempre).
     r     los textos bíblicos de la pieza.
     etq   si lleva su nombre sobre la escena: d, cuánto se mueve [x, y, z] desde lo alto del centro;
           max, a qué distancia de la cámara deja de verse; dentro, si está dentro de la tienda (no se
           ve con las cubiertas puestas; lo del Santo y el Santísimo, siempre).
   f es una clave de TB_FUENTES, con el párrafo si hace falta («it-tab#p10»).
   TB_ZONAS: q es quién entraba en esa parte (bíblico; se ve al entrar en ella caminando).
   TB_CAPAS: las cuatro capas que cubrían la tienda, de dentro hacia fuera (se quitan de una en una).
   TB_RECORRIDO: el recorrido guiado, en el orden en que se entraba: del patio al Santísimo. Cada paso
     lleva su pieza (id), su título (n), lo que dice la Biblia (b, con palabras propias) y, si hace falta,
     quién entraba o servía allí (q: [título, texto]). Solo lo que dice la Biblia: lo que explican las
     publicaciones no va aquí.
   TB_PLANO: dónde va cada cosa (x hacia el este, z hacia el sur; 0, 0 es el centro del patio).
   Después de cambiar este archivo, ejecuta node herramientas/validar-tabernaculo.cjs. */

const TB_CODO = 0.445;   // metros por codo (nota de la TNM en Éx 25:10 y apéndice B14)

const TB_LIBROS = {'Éx':[2, 'Éxodo'], 'Le':[3, 'Levítico'], 'Nú':[4, 'Números'], '1Re':[11, '1 Reyes'], '2Cr':[14, '2 Crónicas'], 'Eze':[26, 'Ezequiel'],
  'Hch':[44, 'Hechos'], 'Ro':[45, 'Romanos'], '1Co':[46, '1 Corintios'], 'Ef':[49, 'Efesios'], 'Heb':[58, 'Hebreos'], 'Ap':[66, 'Apocalipsis']};

const TB_WOL = 'https://wol.jw.org/es/wol/d/r4/lp-s/';
const TB_FUENTES = {
  'it-tab':        ['Perspicacia, «Tabernáculo»', TB_WOL + '1200004295'],
  'it-plano':      ['Perspicacia, vol. 1, págs. 538 y 539 (plano del tabernáculo)', TB_WOL + '1200001066'],
  'it-arca':       ['Perspicacia, «Arca del pacto»', TB_WOL + '1200000369'],
  'it-cubierta':   ['Perspicacia, «Cubierta propiciatoria»', TB_WOL + '1200003564'],
  'it-candelabro': ['Perspicacia, «Candelabro»', TB_WOL + '1200002677'],
  'it-altar':      ['Perspicacia, «Altar»', TB_WOL + '1200000210'],
  'b14':           ['Traducción del Nuevo Mundo, apéndice B14', TB_WOL + '1001070235'],
  'it-campamento': ['Perspicacia, «Campamento»', TB_WOL + '1200000872'],
  'it-efod':       ['Perspicacia, «Efod, I»', TB_WOL + '1200001389'],
  'it-pectoral':   ['Perspicacia, «Pectoral»', TB_WOL + '1200000818'],
  'it-urim':       ['Perspicacia, «Urim y Tumim»', TB_WOL + '1200004524'],
  'w23-10':        ['La Atalaya, octubre de 2023, «Aprecie el honor de adorar a Jehová en su templo espiritual»', TB_WOL + '2023606'],
  'w10-7':         ['La Atalaya, 15 de julio de 2010, recuadro «El espíritu revela el significado del templo espiritual»', TB_WOL + '2010524'],
};

const TB_ZONAS = [
  {id:'patio', n:'El patio', q:'Los israelitas presentaban sus ofrendas delante de Jehová, a la entrada de la tienda de reunión (Le 1:3).'},
  {id:'tienda', n:'La tienda de reunión'},
  {id:'santo', n:'El Santo', q:'Solo los sacerdotes entraban en el Santo, para realizar los servicios sagrados (Heb 9:6).'},
  {id:'santisimo', n:'El Santísimo', q:'En el Santísimo solo entraba el sumo sacerdote, una vez al año (Heb 9:7; Le 16:2, 34).'},
];

// Las capas que cubrían la tienda, de dentro hacia fuera
const TB_CAPAS = [
  {id:'lino', c:'Lino', b:'Las telas de lino, con querubines bordados: la capa de dentro, que la TNM llama «el tabernáculo» (Éx 26:1).'},
  {id:'pelo', c:'Pelo de cabra', b:'Las telas de pelo de cabra, encima de las de lino: la TNM llama a esta capa «la tienda» (Éx 26:7).'},
  {id:'carnero', c:'Pieles de carnero', b:'La cubierta de pieles de carnero teñidas de rojo, encima de la tienda (Éx 26:14).'},
  {id:'foca', c:'Pieles de foca', b:'La cubierta de pieles de foca, encima de la de pieles de carnero (Éx 26:14).'},
];

// El recorrido guiado: del patio al Santísimo, en el orden en que se entraba
const TB_RECORRIDO = [
  {id:'entrada-patio', n:'La entrada del patio',
   b:['La entrada del patio estaba en el lado este, por donde sale el sol, y se cerraba con una cortina tejida de colores (Éx 27:13-16).',
      'Enfrente del tabernáculo, al este, acampaban Moisés, Aarón y sus hijos, que cuidaban del santuario (Nú 3:38).',
      'El israelita que quería presentar una ofrenda quemada la llevaba delante de Jehová, a la entrada de la tienda de reunión, y ponía la mano sobre la cabeza del animal (Le 1:3, 4).']},
  {id:'altar', n:'El altar de la ofrenda quemada',
   b:['Estaba delante de la entrada de la tienda de reunión (Éx 40:6, 29).',
      'El animal se mataba delante de Jehová; los sacerdotes salpicaban su sangre en los lados del altar y hacían humear la ofrenda sobre él (Le 1:5, 9).',
      'Cada día se ofrecían dos carneros de un año, uno por la mañana y otro al anochecer (Éx 29:38, 39). El fuego del altar se mantenía siempre encendido: no debía apagarse (Le 6:12, 13).'],
   q:['Quién servía en el altar', 'Solo los sacerdotes, Aarón y sus hijos. Los demás levitas no podían acercarse al altar (Nú 18:3, 7).']},
  {id:'fuente', n:'La fuente de cobre',
   b:['Estaba entre la tienda de reunión y el altar, llena de agua para lavarse (Éx 40:30).',
      'Antes de entrar en la tienda de reunión o de acercarse al altar para servir, los sacerdotes tenían que lavarse las manos y los pies; así no morirían (Éx 30:19-21; 40:31, 32).']},
  {id:'entrada-tienda', n:'La entrada de la tienda',
   b:['La tienda de reunión miraba al este. Su entrada se cerraba con una cortina tejida de colores, colgada de cinco columnas (Éx 26:36, 37).',
      'Dentro estaba el primer compartimiento, el Santo, con el candelabro, la mesa y los panes (Heb 9:2).'],
   q:['Quién podía entrar', 'Los sacerdotes entraban regularmente en el Santo para realizar los servicios sagrados (Heb 9:6). Los hijos de Cohat, los levitas que transportaban las cosas del lugar santo, no podían verlas: Aarón y sus hijos tenían que cubrirlas antes (Nú 4:15, 20).']},
  {id:'mesa', n:'La mesa del pan de la presencia',
   b:['Estaba en el lado norte del Santo (Éx 40:22). Sobre ella estaba siempre, delante de Jehová, el pan de la presencia (Éx 25:30).',
      'Todos los sábados se colocaban los panes delante de Jehová. Eran para Aarón y sus hijos, que los comían en un lugar santo (Le 24:8, 9).']},
  {id:'candelabro', n:'El candelabro',
   b:['Estaba en el lado sur, enfrente de la mesa (Éx 40:24). Sus siete lámparas iluminaban la zona de enfrente (Éx 25:37).',
      'Las lámparas se mantenían encendidas desde la tarde hasta la mañana, con aceite puro de oliva que llevaban los israelitas (Éx 27:20, 21; Le 24:2-4). Aarón preparaba las lámparas por la mañana y las encendía al anochecer (Éx 30:7, 8).']},
  {id:'altar-incienso', n:'El altar del incienso',
   b:['Estaba delante de la cortina (Éx 40:26).',
      'Aarón quemaba en él incienso aromático cada mañana, mientras preparaba las lámparas, y al anochecer, cuando las encendía (Éx 30:7, 8).',
      'Una vez al año se hacía expiación por el altar, poniendo sangre sobre sus cuernos (Éx 30:10).']},
  {id:'cortina', n:'La cortina de separación',
   b:['Separaba el Santo del Santísimo. Detrás de ella estaba el arca del Testimonio (Éx 26:33).',
      'Aarón no podía entrar detrás de la cortina en cualquier momento, para que no muriera, porque Jehová aparecería en una nube encima de la cubierta del Arca (Le 16:2).'],
   q:['Quién podía entrar', 'Solo el sumo sacerdote, una vez al año, y siempre con la sangre que ofrecía por sí mismo y por los pecados del pueblo (Heb 9:7).']},
  {id:'arca', n:'El arca del Testimonio',
   b:['En el Santísimo estaba el arca del Testimonio, con su cubierta encima (Éx 26:34; 40:20, 21).',
      'El Día de Expiación, el día 10 del séptimo mes, el sumo sacerdote entraba con un braserillo de brasas y con incienso, para que la nube del incienso envolviera la cubierta. Después entraba con la sangre de un toro y la de un cabrito, y la salpicaba delante de la cubierta, en el lado este (Le 16:12-15; 23:27).',
      'Desde encima de la cubierta, entre los dos querubines, Jehová le hablaba a Moisés (Éx 25:22; Nú 7:89).']},
];

// El campamento de las tribus alrededor del tabernáculo (Números 1 a 3 y 10)
const TB_CAMPAMENTO = {
  b:['Cada israelita acampaba con su división de tres tribus, al lado del estandarte de su casa paterna, alrededor de la tienda de reunión y mirando hacia ella (Nú 2:2).',
     'En cada lado acampaba una división de tres tribus, que llevaba el nombre de la tribu que la encabezaba: las otras dos acampaban a un lado y al otro de ella (Nú 2:3-31).',
     'Entre las tribus y el tabernáculo acampaban los levitas, para que no hubiera indignación contra el pueblo de Israel: ellos cuidaban del tabernáculo y lo transportaban (Nú 1:50, 53).',
     'Se registraron por tribus los varones de 20 años o más que podían servir en el ejército: en total, 603.550. Los levitas no se registraron con ellos (Nú 1:3; 2:32, 33).'],
  // Las tribus, en el orden en que las nombra la Biblia: la que encabeza la división, la que acampaba a su
  // lado y la que acampaba al otro lado. sal: en qué lugar salía la división al ponerse en marcha.
  // id: la persona en datos.js (para el enlace al árbol genealógico).
  lados:[
    {id:'este', n:'Al este', div:'Judá', sal:1, tot:186400, rt:'Nú 2:9', tribus:[
      {t:'Judá', id:'juda', jefe:'Nahsón hijo de Aminadab', n:74600, r:'Nú 2:3, 4'},
      {t:'Isacar', id:'isacar', jefe:'Netanel hijo de Zuar', n:54400, r:'Nú 2:5, 6'},
      {t:'Zabulón', id:'zabulon', jefe:'Eliab hijo de Helón', n:57400, r:'Nú 2:7, 8'}]},
    {id:'sur', n:'Al sur', div:'Rubén', sal:2, tot:151450, rt:'Nú 2:16', tribus:[
      {t:'Rubén', id:'ruben', jefe:'Elizur hijo de Sedeur', n:46500, r:'Nú 2:10, 11'},
      {t:'Simeón', id:'simeon', jefe:'Selumiel hijo de Zurisadái', n:59300, r:'Nú 2:12, 13'},
      {t:'Gad', id:'gad-jacob', jefe:'Eliasaf hijo de Reuel', n:45650, r:'Nú 2:14, 15',
       nota:'En Nú 2:14 se le llama Eliasaf hijo de Reuel, y en Nú 1:14 y en Nú 10:20, Eliasaf hijo de Deuel.'}]},
    {id:'oeste', n:'Al oeste', div:'Efraín', sal:3, tot:108100, rt:'Nú 2:24', tribus:[
      {t:'Efraín', id:'efrain', jefe:'Elisamá hijo de Amihud', n:40500, r:'Nú 2:18, 19'},
      {t:'Manasés', id:'manases-jose', jefe:'Gamaliel hijo de Pedahzur', n:32200, r:'Nú 2:20, 21'},
      {t:'Benjamín', id:'benjamin', jefe:'Abidán hijo de Guideoní', n:35400, r:'Nú 2:22, 23'}]},
    {id:'norte', n:'Al norte', div:'Dan', sal:4, tot:157600, rt:'Nú 2:31', tribus:[
      {t:'Dan', id:'dan', jefe:'Ahiézer hijo de Amisadái', n:62700, r:'Nú 2:25, 26'},
      {t:'Aser', id:'aser', jefe:'Paguiel hijo de Ocrán', n:41500, r:'Nú 2:27, 28'},
      {t:'Neftalí', id:'neftali', jefe:'Ahirá hijo de Enán', n:53400, r:'Nú 2:29, 30'}]},
  ],
  total:603550, rtotal:'Nú 1:46; 2:32',
  // Los levitas, alrededor del tabernáculo: n son los varones de un mes de edad o más
  levitas:[
    {id:'sacerdotes', lado:'este', t:'Moisés y Aarón y sus hijos', c:'Moisés y Aarón', b:'cuidaban del santuario a favor de los israelitas (Nú 3:38).'},
    {id:'guersonitas', lado:'oeste', t:'Los guersonitas', c:'Guersonitas', pid:'guerson', q:'Guersón', jefe:'Eliasaf hijo de Lael', n:7500, rn:'Nú 3:22',
     b:'cuidaban del tabernáculo y la tienda, su cubierta, la cortina de la entrada, las cortinas del patio y la cortina de su entrada, y sus cuerdas (Nú 3:23-26).'},
    {id:'cohatitas', lado:'sur', t:'Los cohatitas', c:'Cohatitas', pid:'cohat', q:'Cohat', jefe:'Elizafán hijo de Uziel', n:8600, rn:'Nú 3:28',
     b:'cuidaban del Arca, la mesa, el candelabro, los altares, los utensilios del lugar santo y la cortina de separación (Nú 3:29-31).'},
    {id:'meraritas', lado:'norte', t:'Los meraritas', c:'Meraritas', pid:'merari', q:'Merarí', jefe:'Zuriel hijo de Abihail', n:6200, rn:'Nú 3:34',
     b:'cuidaban de los armazones del tabernáculo, sus barras, columnas y bases, y de las columnas del patio con sus bases, estacas y cuerdas (Nú 3:35-37).'},
  ],
  totalLevitas:22000, rLevitas:'Nú 3:39',
  notaLevitas:'Las tres familias suman 22.300, pero la Biblia da un total de 22.000 (Nú 3:22, 28, 34, 39) y no explica la diferencia.',
  // Al ponerse en marcha (Números 10)
  marcha:[
    ['El arca del pacto iba delante de ellos, buscando un sitio donde descansar.', 'Nú 10:33'],
    ['Primero salía la división de Judá.', 'Nú 10:14-16'],
    ['Se desmontaba el tabernáculo y salían los guersonitas y los meraritas, que lo transportaban.', 'Nú 10:17'],
    ['Después, la división de Rubén.', 'Nú 10:18-20'],
    ['Luego, los cohatitas, con los artículos del santuario; el tabernáculo tenía que estar montado para cuando llegaran.', 'Nú 10:21'],
    ['Después, la división de Efraín.', 'Nú 10:22-24'],
    ['Por último, la división de Dan, en la retaguardia de todos los campamentos.', 'Nú 10:25-27'],
  ],
  ded:[
    {t:'El pueblo, al parecer, acampaba a una distancia considerable del tabernáculo.', f:'it-campamento#p5', bt:'La Biblia no dice a qué distancia del tabernáculo acampaban las tribus.'},
    {t:'Con las mujeres, los niños, los ancianos, los levitas y la «vasta compañía mixta» de extranjeros, quizás eran más de 3.000.000 de personas. No se sabe qué superficie ocupaba el campamento.', f:'it-campamento#p6', bt:'La Biblia no dice cuántas personas había en total ni cuánto espacio ocupaba el campamento.'},
    {t:'Por lo general se piensa que el campamento era rectangular o cuadrado.', f:'it-campamento#p7', bt:'La Biblia no da la forma del campamento.'},
    {t:'La Biblia no dice cuántas señales o estandartes había ni cómo eran; es posible que hubiera unos para cada tribu y otros para las familias.', f:'it-campamento#p8', bt:'La Biblia no dice cómo eran los estandartes.'},
  ],
  apx:['La Biblia no da medidas ni distancias. Aquí cada tribu ocupa un espacio según el número de sus varones registrados, y todo está mucho más cerca del tabernáculo y más apretado de lo que estaría: cada tienda dibujada representa a muchas familias.',
       'Tampoco dice de qué lado de la tribu principal acampaba cada una de las otras dos: aquí, la que acampaba «a su lado» va a la izquierda, mirando desde el tabernáculo.',
       'Ni cómo eran los estandartes ni las tiendas: aquí, una tela clara en un palo y tiendas sencillas.'],
  r:'Nú 1:47-54; 2:1-34; 3:14-39; 10:11-28',
};

// Las vestiduras del sumo sacerdote (Éxodo 28 y 39; Levítico 8). Cada prenda (partes) tiene un id
// estable, que es también el de su dibujo en tabernaculo.html (data-p), lo que dice la Biblia (b, con
// palabras propias) y, si las hay, las deducciones de las publicaciones (ded); dentro: no se ve, va dentro
// de otra prenda (el Urim y el Tumim, en el pectoral); d: dónde iba, si lo dice la Biblia (lo usa el juego
// «¿Dónde va cada cosa?»; cada d es distinto). pasos: el orden en que
// Moisés vistió a Aarón (Le 8:6-9), con las prendas que se ponen en cada paso. piedras: las del pectoral,
// fila por fila, con un color aproximado (c) para el dibujo.
const TB_VESTIDURAS = {
  b:['Jehová mandó hacer prendas de vestir santas para Aarón, el sumo sacerdote, para darle gloria y esplendor. Las hicieron personas hábiles, a las que Jehová les había dado sabiduría (Éx 28:2-4).',
     'Se hicieron con oro, hilo azul, lana púrpura, hilo rojo escarlata y lino fino (Éx 28:5; 39:1).'],
  partes:[
    {id:'calzoncillos', n:'Los calzoncillos de lino', c:'Calzoncillos', d:'De las caderas a los muslos (Éx 28:42).',
     b:['Eran de lino fino retorcido y cubrían de las caderas a los muslos. Aarón y sus hijos tenían que llevarlos cuando entraban en la tienda de reunión o se acercaban al altar, para no ser culpables ni morir (Éx 28:42, 43; 39:28).']},
    {id:'tunica', n:'La túnica de lino', c:'Túnica',
     b:['Una túnica de lino fino tejida a cuadros, hecha por un tejedor (Éx 28:39; 39:27).']},
    {id:'banda', n:'La banda', c:'Banda',
     b:['Una banda tejida con lino fino retorcido, hilo azul, lana púrpura e hilo rojo escarlata (Éx 28:39; 39:29).']},
    {id:'tunica-azul', n:'La túnica sin mangas del efod', c:'Túnica sin mangas',
     b:['Era toda de hilo azul, tejida por un tejedor. Tenía una abertura arriba en el centro, como la de una coraza, con un borde alrededor para que no se rasgara (Éx 28:31, 32; 39:22, 23).']},
    {id:'granadas', n:'Las granadas y las campanillas', c:'Granadas y campanillas', d:'En todo el dobladillo de la túnica sin mangas (Éx 28:33).',
     b:['En todo el dobladillo de la túnica sin mangas se alternaban granadas de hilo azul, lana púrpura e hilo rojo escarlata y campanillas de oro puro: una campanilla, una granada, una campanilla, una granada (Éx 28:33, 34; 39:24-26).',
        'Su sonido tenía que oírse cuando Aarón entraba en el santuario delante de Jehová y cuando salía, para que no muriera (Éx 28:35).']},
    {id:'efod', n:'El efod', c:'Efod',
     b:['Se hizo con oro, hilo azul, lana púrpura, hilo rojo escarlata y lino fino retorcido, y estaba bordado. El oro se batía en láminas finas y se cortaba en hilos para tejerlos con los demás (Éx 28:6; 39:2, 3).',
        'Tenía dos piezas en los hombros, unidas a sus dos extremos superiores (Éx 28:7; 39:4).'],
     ded:[{t:'Al parecer era una especie de delantal, de dos partes, una delante y otra detrás, unidas por los hombros. Cubría un poco más abajo de la cintura, aunque tal vez no llegaba a las rodillas (aquí, así).', f:'it-efod#p3', bt:'La Biblia no dice qué forma tenía el efod ni hasta dónde llegaba.'}]},
    {id:'cinturon', n:'El cinturón del efod', c:'Cinturón', d:'Unido al efod, para sujetarlo en su sitio (Éx 28:8).',
     b:['Un cinturón tejido, unido al efod, que lo mantenía sujeto en su sitio. Se hizo con los mismos materiales que el efod (Éx 28:8; 39:5).']},
    {id:'onice', n:'Las piedras de ónice', c:'Piedras de ónice', d:'Sobre las piezas de los hombros del efod (Éx 28:12).',
     b:['En las piezas de los hombros del efod iban dos piedras de ónice en monturas de oro. Un artesano grabó en ellas los nombres de los hijos de Israel, como se graba un sello: seis en cada piedra, en el orden en que nacieron (Éx 28:9-11; 39:6).',
        'Así Aarón llevaba sus nombres sobre los hombros delante de Jehová, como recordatorio (Éx 28:12; 39:7).']},
    {id:'pectoral', n:'El pectoral de juicio', c:'Pectoral', d:'Sobre el corazón, unido al efod (Éx 28:28, 29).',
     b:['Lo hizo un bordador con los mismos materiales que el efod. Doblado, formaba un cuadrado de un palmo de largo y un palmo de ancho (Éx 28:15, 16; 39:8, 9).',
        'Tenía 12 piedras en monturas de oro, en cuatro filas de tres. Cada piedra llevaba grabado como un sello el nombre de uno de los 12 hijos de Israel, por las 12 tribus (Éx 28:17-21; 39:10-14).',
        'Colgaba de las monturas de las piedras de ónice con dos cordones de oro puro, que pasaban por dos anillos en sus esquinas de arriba. Abajo, un cordón azul unía otros dos anillos del pectoral a dos anillos del efod, encima del cinturón, para que no se moviera (Éx 28:22-28; 39:15-21).',
        'Cuando Aarón entraba en el Santo, llevaba sobre su corazón los nombres de los hijos de Israel, como recordatorio constante delante de Jehová (Éx 28:29).'],
     ded:[{t:'La tela medía un codo de largo y un palmo de ancho: doblada, formaba una bolsa cuadrada en la que se ponían el Urim y el Tumim.', f:'it-pectoral#p4', bt:'La Biblia dice que, al doblarse, formaba un cuadrado de un palmo (Éx 28:16), pero no cuánto medía la tela.'},
          {t:'Es posible que las piedras de cada fila se leyeran de derecha a izquierda, como se lee el hebreo, pero no puede saberse con certeza qué piedra correspondía a cada tribu.', f:'it-pectoral#p4', bt:'La Biblia no dice qué nombre llevaba cada piedra.'}]},
    {id:'urim', n:'El Urim y el Tumim', c:'Urim y Tumim', d:'Dentro del pectoral (Éx 28:30).', dentro:'pectoral',
     b:['Se ponían dentro del pectoral, sobre el corazón de Aarón cuando entraba delante de Jehová: eran los instrumentos para dictar los juicios de los israelitas (Éx 28:30; Le 8:8).'],
     ded:[{t:'No eran las piedras del pectoral ni las de ónice: Moisés le puso a Aarón el pectoral ya con sus piedras, y después puso en él el Urim y el Tumim.', f:'it-urim#p3', bt:'La Biblia no dice cómo eran el Urim y el Tumim.'},
          {t:'Se usaban cuando hacía falta una respuesta de Jehová en asuntos importantes para la nación. Puede que fueran suertes: las preguntas parecen hechas para responder «sí» o «no».', f:'it-urim#p6', bt:'La Biblia no dice cómo se usaban.'}]},
    {id:'turbante', n:'El turbante especial', c:'Turbante', d:'En la cabeza (Le 8:9).',
     b:['Un turbante especial de lino fino (Éx 28:39; 39:28).']},
    {id:'placa', n:'La placa brillante de oro', c:'Placa de oro', d:'En la parte delantera del turbante, sobre la frente (Éx 28:37, 38).',
     b:['Una placa de oro puro, la santa señal de dedicación, en la que se grabó como un sello: «La santidad le pertenece a Jehová». Iba atada con un cordón azul en la parte delantera del turbante, sobre la frente de Aarón (Éx 28:36-38; 39:30, 31; Le 8:9).']},
  ],
  pasos:[
    {t:'Moisés lavó con agua a Aarón (Le 8:6). Los sacerdotes llevaban calzoncillos de lino, de las caderas a los muslos (Éx 28:42).', p:['calzoncillos']},
    {t:'Le puso la túnica (Le 8:7).', p:['tunica']},
    {t:'Le colocó la banda (Le 8:7).', p:['banda']},
    {t:'Lo vistió con la túnica sin mangas (Le 8:7).', p:['tunica-azul', 'granadas']},
    {t:'Le puso el efod y se lo sujetó con el cinturón tejido (Le 8:7).', p:['efod', 'cinturon', 'onice']},
    {t:'Le colocó el pectoral y puso en él el Urim y el Tumim (Le 8:8).', p:['pectoral', 'urim']},
    {t:'Le puso el turbante especial en la cabeza y, en su parte delantera, la placa brillante de oro (Le 8:9).', p:['turbante', 'placa']},
  ],
  piedras:[
    [{n:'Rubí', c:'#b3122e'}, {n:'Topacio', c:'#e3ae3c'}, {n:'Esmeralda', c:'#1f8f4e'}],
    [{n:'Turquesa', c:'#3fb6b0'}, {n:'Zafiro', c:'#1f4fa8'}, {n:'Jaspe', c:'#a2452e'}],
    [{n:'Piedra léshem', c:null}, {n:'Ágata', c:'#9c7a5b'}, {n:'Amatista', c:'#7b4aa6'}],
    [{n:'Crisólito', c:'#a9c23a'}, {n:'Ónice', c:'#2b2626'}, {n:'Jade', c:'#4f9a6a'}],
  ],
  rPiedras:'Éx 28:17-20; 39:10-13',
  notaPiedras:'Una nota de la Traducción del Nuevo Mundo dice que no se sabe qué piedra era la léshem: podría ser ámbar, jacinto, ópalo o turmalina (Éx 28:19).',
  sacerdotes:'A los demás sacerdotes, los hijos de Aarón, también se les hicieron túnicas, bandas y turbantes de lino fino, y calzoncillos de lino, para darles gloria y esplendor (Éx 28:40, 42; 39:27, 28).',
  expiacion:'El Día de Expiación, para entrar en el Santísimo, el sumo sacerdote se ponía solo prendas de lino: la túnica, los calzoncillos, la banda y el turbante. Después se las quitaba en la tienda de reunión, se bañaba y se vestía (Le 16:4, 23, 24).',
  apx:['La Biblia da los materiales y el orden en que se ponían las prendas, pero no su forma ni su largo (solo la medida del pectoral): el dibujo es aproximado. El pectoral mide un palmo (unos 22 cm), para una persona de 1,70 m.',
       'Tampoco dice cómo eran los cuadros de la túnica ni los dibujos del efod y de la banda: aquí, cuadros y franjas de los colores de sus materiales.',
       'Los colores de las piedras son los de las piedras que hoy tienen esos nombres; no se sabe con seguridad cuáles eran ni qué nombre llevaba cada una. No se dibujan los nombres grabados.'],
  r:'Éx 28:1-43; 39:1-31; Le 8:6-9; 16:4, 23, 24',
};

// Lo que representaba el tabernáculo. b: lo que dice la Biblia (la carta a los Hebreos), que se ve
// siempre. i: lo que explican las publicaciones (solo con «Mostrar lo que no está en la Biblia»), con su
// fuente; cambio: la explicación anterior. piezas: lo de cada pieza (id de TB_PIEZAS), con lo que explica
// la propia Biblia (bx, se ve siempre) y lo que explican las publicaciones (i, con su fuente f). sumo: el
// sumo sacerdote (en la ficha de las vestiduras). Es la explicación de La Atalaya de octubre de 2023.
const TB_SIGNIFICADO = {
  b:['La Biblia dice que el servicio de los sacerdotes era «un reflejo y una sombra de cosas celestiales»; por eso Moisés tenía que hacerlo todo según el modelo que se le mostró en la montaña (Heb 8:5).',
     'Dice que la tienda es una representación simbólica para nuestros tiempos (Heb 9:9), y que Jesús es el sumo sacerdote que sirve en el lugar santo y en la tienda verdadera, la que levantó Jehová y no el hombre (Heb 8:1, 2).',
     'Cristo, como sumo sacerdote, entró en la tienda más importante y más perfecta, que no fue hecha por manos humanas. Entró una vez y para siempre, no con la sangre de cabras y de toros, sino con su propia sangre (Heb 9:11, 12).'],
  i:[{t:'El tabernáculo representaba el gran templo espiritual de Jehová. No es un edificio: es el sistema que Jehová estableció para que se le adore como él quiere, basado en el rescate, el sacrificio de Jesús.', f:'w23-10#p7'},
     {t:'Llegó a existir en el año 29, cuando Jesús se bautizó, fue ungido con espíritu santo y empezó a servir como sumo sacerdote (Heb 4:14; Hch 10:37, 38).', f:'w23-10#p13'}],
  cambio:{t:'Durante décadas se pensó que el gran templo espiritual era el templo de Ef 2:20-22: estaba en construcción, y los ungidos eran «piedras» que se preparaban en la Tierra para formar parte de él. Alrededor de 1971 se entendió que no está en construcción y que los ungidos sirven en el patio y en el Santo del templo espiritual.', f:'w10-7#p51', nl:'templo'},
  piezas:[
    {id:'altar',
     bx:'Jesús dijo que había venido a hacer la voluntad de Dios, y por esa voluntad los cristianos han sido santificados mediante su cuerpo, que fue ofrecido una vez y para siempre (Heb 10:5-10).',
     i:'Los sacrificios de animales representaban el sacrificio de Jesús, que limpia del pecado por completo. Al bautizarse, Jesús se presentó para hacer la voluntad de Dios, como si se ofreciera en un altar: el altar representa esa voluntad de Dios, que su Hijo diera su vida humana perfecta.', f:'w23-10#p19'},
    {id:'fuente',
     i:'La fuente les recuerda a los ungidos, y a todos los cristianos, que es importante mantenerse limpios en sentido moral y espiritual.', f:'w23-10#p26'},
    {id:'patio',
     i:'Los ungidos que todavía viven en la Tierra sirven en el patio interior del templo espiritual, y la gran muchedumbre adora a Jehová en la Tierra, en el patio exterior (Ap 7:9, 13-15). El tabernáculo tenía un solo patio; los templos que se construyeron después también tenían un patio exterior.', f:'w23-10#p26'},
    {id:'santo',
     i:'El Santo representa la relación especial con Jehová de los 144.000 cristianos ungidos, a los que Dios adopta como hijos mientras están en la Tierra (Ro 8:15-17; Ap 14:1).', f:'w23-10#p22'},
    {id:'cortina',
     bx:'Jesús abrió un camino nuevo al lugar santo a través de la cortina, «es decir, su carne» (Heb 10:19, 20).',
     i:'La cortina representa el cuerpo humano de Jesús, que le impedía entrar en el cielo. Al darlo en sacrificio, abrió el camino a la vida en el cielo para los ungidos, que también tienen que dejar su cuerpo de carne (1Co 15:50).', f:'w23-10#p22'},
    {id:'santisimo',
     bx:'Cristo no entró en un lugar santo hecho por manos humanas, que es una copia de la realidad, sino en el mismísimo cielo, para presentarse delante de Dios a favor nuestro (Heb 9:24).',
     i:'El Santísimo representa el cielo, donde vive Jehová. Allí entró Jesús después de resucitar, y allí se reúnen con él, con el tiempo, todos los cristianos ungidos.', f:'w23-10#p22'},
  ],
  sumo:{bx:'Jesús es un gran sumo sacerdote, que ha entrado en los cielos (Heb 4:14). Los sumos sacerdotes de Israel morían, y tenían que ofrecer sacrificios primero por sus propios pecados; él vive para siempre y se ofreció a sí mismo una vez y para siempre (Heb 7:23-27).'},
  r:'Heb 8:1-5; 9:1-28; 10:1-22',
};

const TB_INICIO = {
  n:'El tabernáculo',
  b:[
    'Jehová le mostró a Moisés el modelo del tabernáculo, y los israelitas lo hicieron en el desierto: un santuario que se podía desarmar y llevar de un lugar a otro, la tienda de reunión (Éx 25:8, 9, 40; 40:2).',
    'Se montó el primer día del primer mes del segundo año después de la salida de Egipto (Éx 40:17). Según la cronología de las publicaciones, fue en 1512 a.e.c.',
    'Tenía un patio cerrado por cortinas de lino. En el patio estaban el altar y la fuente y, al fondo, la tienda, dividida por una cortina en dos partes: el Santo y el Santísimo (Éx 26:33; 40:6-8, 33).',
    'Las medidas de la Biblia están en codos. Para pasarlas a metros, la app usa los 44,5 cm que da la nota de la Traducción del Nuevo Mundo (Éx 25:10).',
  ],
  d:[{t:'Perspicacia hace sus cálculos con el codo de 44,5 cm, pero dice que es posible que se usara el codo largo, de unos 51,8 cm (compárese con 2Cr 3:3; Eze 40:5).', f:'it-tab#p6'}],
  r:'Éx 25:8, 9, 40; 26:33; 40:1-38',
};

const TB_PIEZAS = [
  /* ---------- El patio ---------- */
  {id:'patio', z:'patio', n:'El patio', c:'El patio',
   b:['Alrededor del tabernáculo y del altar había un patio, cerrado por cortinas de lino fino retorcido colgadas de columnas (Éx 27:9-18; 40:33).',
      'La entrada estaba en el lado este, por donde sale el sol, con 15 codos de cortinas a cada lado (Éx 27:13-15).'],
   m:[
     {k:'largo', t:'Largo (lados norte y sur)', v:100, r:'Éx 27:9, 11, 18'},
     {k:'ancho', t:'Ancho (lados oeste y este)', v:50, r:'Éx 27:12, 13, 18'},
     {k:'alto', t:'Alto de las cortinas', v:5, r:'Éx 27:18'},
     {k:'columnas-sur', t:'Columnas del sur', v:20, u:'', r:'Éx 27:10'},
     {k:'columnas-norte', t:'Columnas del norte', v:20, u:'', r:'Éx 27:11'},
     {k:'columnas-oeste', t:'Columnas del oeste', v:10, u:'', r:'Éx 27:12'},
     {k:'columnas-este', t:'Columnas del este (3, las 4 de la entrada y 3)', v:10, u:'', r:'Éx 27:14-16'},
     {k:'lado-entrada', t:'Cortinas a cada lado de la entrada', v:15, r:'Éx 27:14, 15'},
   ],
   mat:[['Cortinas de lino fino retorcido', 'Éx 27:9, 18'], ['Bases de cobre', 'Éx 27:10, 17, 18'], ['Ganchos y abrazaderas de plata', 'Éx 27:10, 17'], ['Partes superiores de las columnas revestidas de plata', 'Éx 38:17'], ['Estacas de cobre', 'Éx 27:19']],
   ded:[{t:'Las columnas del patio eran de cobre.', f:'it-tab#p16',
         bt:'De las 4 columnas de la entrada, la Biblia dice que eran de cobre (Éx 38:19); de las demás dice «20 columnas y 20 bases hechas de cobre» (Éx 27:10), que puede referirse a las dos cosas o solo a las bases. Aquí son de cobre.'}],
   apx:['La Biblia no da la separación entre las columnas ni cómo se repartían en las esquinas. Aquí van cada 5 codos alrededor del patio (así salen justas las 60), con una sola columna en cada esquina.',
        'Tampoco da el grosor ni el alto de las columnas: aquí, el alto de las cortinas. No se dibujan las estacas ni las cuerdas (Éx 27:19; 35:18).'],
   r:'Éx 27:9-19; 38:9-20',
   etq:{d:[22, 0, 25], max:400}},

  {id:'entrada-patio', z:'patio', n:'La cortina de la entrada del patio', c:'Entrada del patio',
   b:['La entrada del patio, en el lado este, se cerraba con una cortina tejida de hilo azul, lana púrpura, hilo rojo escarlata y lino fino retorcido, del mismo alto que las cortinas del patio (Éx 27:16; 38:18).'],
   m:[
     {k:'largo', t:'Largo', v:20, r:'Éx 27:16; 38:18'},
     {k:'alto', t:'Alto', v:5, r:'Éx 38:18'},
     {k:'columnas', t:'Columnas', v:4, u:'', r:'Éx 27:16'},
   ],
   mat:[['Hilo azul, lana púrpura, hilo rojo escarlata y lino fino retorcido', 'Éx 27:16'], ['Columnas y bases de cobre', 'Éx 38:19'], ['Ganchos y abrazaderas de plata', 'Éx 38:19']],
   apx:['La Biblia dice de qué estaba tejida, pero no cómo era el dibujo: aquí, franjas de los cuatro colores.'],
   r:'Éx 27:16; 38:18, 19',
   etq:{d:[2, 0, 0], max:400}},

  {id:'altar', z:'patio', n:'El altar de la ofrenda quemada', c:'Altar',
   b:['Era cuadrado, de madera de acacia revestida de cobre, con un cuerno en cada esquina, de una sola pieza con el altar. Era como una caja hueca, hecha de tablones (Éx 27:1, 2, 8).',
      'Dentro tenía una rejilla, una red de cobre, a media altura. A la altura de la rejilla había cuatro anillos, en las esquinas, para meter las varas con las que se llevaba (Éx 27:4-7; 38:4, 5).',
      'Estaba delante de la entrada de la tienda de reunión (Éx 40:6, 29). También se le llama el altar de cobre (Éx 38:30).'],
   m:[
     {k:'largo', t:'Largo', v:5, r:'Éx 27:1'},
     {k:'ancho', t:'Ancho', v:5, r:'Éx 27:1'},
     {k:'alto', t:'Alto', v:3, r:'Éx 27:1'},
     {k:'rejilla', t:'Altura de la rejilla (a media altura)', v:1.5, r:'Éx 27:5'},
   ],
   mat:[['Madera de acacia revestida de cobre', 'Éx 27:1, 2'], ['Rejilla y anillos de cobre', 'Éx 27:4'], ['Varas de acacia revestidas de cobre', 'Éx 27:6'], ['Baldes, palas, tazones, tenedores y braserillos de cobre', 'Éx 27:3']],
   ded:[
     {t:'Al parecer no tenía tapa ni fondo (aquí, así).', f:'it-altar#p6', bt:'La Biblia dice que era como una caja hueca (Éx 27:8), pero no si tenía tapa o fondo.'},
     {t:'Como el altar tenía poca altura, es posible que alrededor se levantara un poco el suelo o que tuviera una rampa (no se dibuja).', f:'it-altar#p7', bt:'La Biblia no dice cómo se subía al altar.'},
     {t:'En el plano de Perspicacia, el altar está en la mitad este del patio, y la fuente, entre el altar y la tienda; aquí van más o menos así.', f:'it-plano', bt:'La Biblia no dice a qué distancia de la tienda estaba el altar: solo que estaba delante de su entrada (Éx 40:6, 29).'},
   ],
   apx:['La Biblia no da el largo de las varas ni dice en qué lados iban.'],
   r:'Éx 27:1-8; 38:1-7; 40:6, 29',
   etq:{max:200}},

  {id:'fuente', z:'patio', n:'La fuente de cobre', c:'Fuente',
   b:['Era una fuente para lavarse, de cobre, con su base de cobre. Tenía agua para que Aarón y sus hijos se lavaran las manos y los pies antes de entrar en la tienda de reunión o de acercarse al altar (Éx 30:18-21).',
      'Se hizo con los espejos de las mujeres que servían a la entrada de la tienda de reunión (Éx 38:8). Estaba entre la tienda y el altar (Éx 30:18; 40:7, 30).'],
   m:[],
   mat:[['Cobre: la fuente y su base', 'Éx 30:18; 38:8']],
   apx:['La Biblia no da su forma, sus medidas ni su peso: el dibujo es solo aproximado.'],
   r:'Éx 30:17-21; 38:8; 40:7, 30-32',
   etq:{max:150}},

  /* ---------- La tienda ---------- */
  {id:'tienda', z:'tienda', n:'La tienda de reunión', c:'La tienda',
   b:['Sus paredes eran armazones rectangulares de madera de acacia revestidos de oro, colocados de pie: 20 en el lado sur, 20 en el norte y 6 en la parte de atrás, la del oeste, más 2 que hacían de esquinas (Éx 26:15-25).',
      'Cada armazón tenía dos espigas y se apoyaba en dos bases de plata. Los armazones de cada lado se sujetaban con cinco barras; la barra central, a media altura, pasaba de un extremo al otro (Éx 26:17-19, 26-29).',
      'La entrada miraba al este (Éx 26:22; Nú 3:38).'],
   m:[
     {k:'largo', t:'Largo (20 armazones de 1,5 codos)', v:30, r:'Éx 26:16, 18'},
     {k:'alto', t:'Alto (el largo de un armazón)', v:10, r:'Éx 26:16'},
     {k:'ancho', t:'Ancho', v:10, ded:'los 6 armazones del oeste suman 9 codos, y cada armazón de esquina añadía medio codo por dentro: 10 codos.', f:'it-tab#p10',
      bt:'La Biblia no da el ancho de la tienda: dice que al oeste había 6 armazones y 2 más que hacían de esquinas (Éx 26:22-24).'},
     {k:'ancho-armazon', t:'Ancho de un armazón', v:1.5, r:'Éx 26:16'},
     {k:'grueso-armazon', t:'Grueso de un armazón', v:0.4, apx:'no lo dice la Biblia. Aquí, 0,4 codos.'},
     {k:'armazones-sur', t:'Armazones del sur', v:20, u:'', r:'Éx 26:18'},
     {k:'armazones-norte', t:'Armazones del norte', v:20, u:'', r:'Éx 26:20'},
     {k:'armazones-oeste', t:'Armazones del oeste', v:6, u:'', r:'Éx 26:22'},
     {k:'armazones-esquina', t:'Armazones de las esquinas', v:2, u:'', r:'Éx 26:23'},
     {k:'bases', t:'Bases de plata (2 por armazón y 4 de la cortina)', v:100, u:'', r:'Éx 26:19-25, 32; 38:27'},
     {k:'barras', t:'Barras en cada lado', v:5, u:'', r:'Éx 26:26, 27'},
   ],
   mat:[['Armazones y barras de acacia revestidos de oro', 'Éx 26:15, 26, 29'], ['Anillos de oro para las barras', 'Éx 26:29'], ['Bases de plata, de un talento cada una (34,2 kg)', 'Éx 26:19; 38:27']],
   ded:[
     {t:'Las paredes no eran tablas macizas, sino armazones parecidos a marcos de ventanas: unas tablas de ese tamaño habrían pesado demasiado y habrían tapado los querubines bordados de las telas de lino (aquí, así).', f:'it-tab#p12', bt:'La Biblia no dice cómo eran los armazones por dentro.'},
     {t:'Al parecer, los 30 codos de largo y los 10 de alto eran las medidas de dentro.', f:'it-tab#p10'},
     {t:'Las barras iban en tres filas: la de arriba y la de abajo, de dos barras cada una, porque solo de la central se dice que pasaba de un extremo al otro (aquí, así).', f:'it-tab#p14', bt:'La Biblia no dice cómo iban las cuatro barras que no son la central.'},
     {t:'Por el peso de la plata, las bases no serían gruesas, sino placas pesadas.', f:'it-tab#p15', bt:'La Biblia no da la forma de las bases.'},
     {t:'En el plano de Perspicacia, la tienda está en la mitad oeste del patio, centrada de norte a sur; aquí va así, a 20 codos de las cortinas del oeste.', f:'it-plano', bt:'La Biblia no dice en qué lugar del patio estaba la tienda.'},
   ],
   apx:['La Biblia no da la forma de los armazones de las esquinas (aquí cierran la esquina) ni dice si las barras iban por dentro o por fuera (aquí, por fuera).'],
   r:'Éx 26:15-30; 36:20-34',
   etq:{d:[0, 0.4, 0], max:400}},

  {id:'cubiertas', z:'tienda', n:'Las telas y las cubiertas', c:'Telas y cubiertas',
   b:['Sobre los armazones iban cuatro capas. La TNM llama «tabernáculo» a la de dentro, la de lino; «tienda», a la de pelo de cabra, y «cubierta», a las de pieles (Éx 26:1, 7, 14; 40:19).',
      'La de dentro eran 10 telas de lino fino retorcido, hilo azul, lana púrpura e hilo rojo escarlata, con querubines bordados, unidas en dos series de cinco con presillas de hilo azul y broches de oro (Éx 26:1-6).',
      'Encima iban 11 telas de pelo de cabra, unidas con broches de cobre: la sexta se doblaba en el frente, y lo que sobraba colgaba por detrás y por los lados (Éx 26:7-13). Y encima, una cubierta de pieles de carnero teñidas de rojo y otra de pieles de foca (Éx 26:14).'],
   m:[
     {k:'telas-lino', t:'Telas de lino', v:10, u:'', r:'Éx 26:1'},
     {k:'largo-lino', t:'Largo de cada tela de lino', v:28, r:'Éx 26:2'},
     {k:'ancho-lino', t:'Ancho de cada tela de lino', v:4, r:'Éx 26:2'},
     {k:'broches', t:'Broches de oro (y de cobre, en las de pelo de cabra)', v:50, u:'', r:'Éx 26:6, 11'},
     {k:'telas-pelo', t:'Telas de pelo de cabra', v:11, u:'', r:'Éx 26:7'},
     {k:'largo-pelo', t:'Largo de cada tela de pelo de cabra', v:30, r:'Éx 26:8'},
     {k:'ancho-pelo', t:'Ancho de cada tela de pelo de cabra', v:4, r:'Éx 26:8'},
     {k:'doblez', t:'Lo que cuelga al frente (la sexta tela, doblada)', v:2, apx:'la Biblia no dice cuánto se doblaba (Éx 26:9). Aquí, la mitad de su ancho.'},
   ],
   mat:[['Lino fino retorcido, hilo azul, lana púrpura e hilo rojo escarlata, con querubines bordados', 'Éx 26:1'], ['Presillas de hilo azul y broches de oro', 'Éx 26:4-6'], ['Pelo de cabra, con presillas y broches de cobre', 'Éx 26:7, 10, 11'], ['Pieles de carnero teñidas de rojo y pieles de foca', 'Éx 26:14']],
   ded:[
     {t:'Las telas de lino iban sobre el techo y colgaban por los lados, pero no llegaban al suelo: les faltaba por lo menos un codo (aquí, así).', f:'it-tab#p7', bt:'La Biblia no dice hasta dónde colgaban las telas de lino.'},
     {t:'La cubierta de pieles de foca al parecer llegaba hasta el suelo y se sujetaba a tierra con cuerdas y estacas.', f:'it-tab#p8', bt:'La Biblia no da las medidas de las cubiertas de pieles.'},
   ],
   apx:['Aquí las cubiertas de pieles se ven más cortas, para que se vean las capas.',
        'La Biblia no dice si el techo era plano (aquí, plano), ni de qué color eran el pelo de cabra y las pieles de foca (aquí, oscuro y gris), ni cómo eran los querubines bordados (aquí, un adorno de rombos).'],
   r:'Éx 26:1-14; 36:8-19; 40:19',
   etq:null},

  {id:'entrada-tienda', z:'tienda', n:'La cortina de la entrada de la tienda', c:'Entrada de la tienda',
   b:['La entrada de la tienda se cerraba con una cortina tejida de hilo azul, lana púrpura, hilo rojo escarlata y lino fino retorcido, colgada con ganchos de oro de cinco columnas de acacia revestidas de oro, sobre bases de cobre fundido (Éx 26:36, 37).',
      'Las partes superiores de las columnas y sus abrazaderas estaban revestidas de oro (Éx 36:38).'],
   m:[
     {k:'columnas', t:'Columnas', v:5, u:'', r:'Éx 26:37'},
     {k:'alto', t:'Alto', v:10, apx:'no lo dice la Biblia. Aquí, el alto de los armazones.'},
   ],
   mat:[['Hilo azul, lana púrpura, hilo rojo escarlata y lino fino retorcido', 'Éx 26:36'], ['Columnas de acacia revestidas de oro, con ganchos de oro', 'Éx 26:37'], ['Bases de cobre fundido', 'Éx 26:37']],
   apx:['La Biblia no da el grosor de las columnas ni dice cómo era el dibujo del tejido: aquí, franjas de los cuatro colores.'],
   r:'Éx 26:36, 37; 36:37, 38',
   etq:{d:[1.5, 0, 0], max:120}},

  {id:'cortina', z:'tienda', n:'La cortina de separación', c:'Cortina',
   b:['Una cortina de hilo azul, lana púrpura, hilo rojo escarlata y lino fino retorcido, con querubines bordados, separaba el Santo del Santísimo. Colgaba con ganchos de oro de cuatro columnas de acacia revestidas de oro, sobre cuatro bases de plata (Éx 26:31-33).',
      'Se colgaba debajo de los broches que unían las dos series de telas de lino (Éx 26:33).'],
   m:[
     {k:'columnas', t:'Columnas', v:4, u:'', r:'Éx 26:32'},
   ],
   mat:[['Hilo azul, lana púrpura, hilo rojo escarlata y lino fino retorcido, con querubines bordados', 'Éx 26:31'], ['Columnas de acacia revestidas de oro, con ganchos de oro', 'Éx 26:32'], ['Bases de plata', 'Éx 26:32']],
   ded:[{t:'Cada serie de telas de lino medía 20 codos: una cubría desde la entrada hasta los broches, y la otra, el techo del Santísimo y la parte de atrás. Así, la cortina quedaba a 20 codos de la entrada, justo debajo de la unión (aquí, así).', f:'it-tab#p11',
         bt:'La Biblia no dice a cuántos codos de la entrada estaba la cortina.'}],
   apx:['La Biblia no dice cómo eran los querubines bordados: aquí, un adorno de rombos.'],
   r:'Éx 26:31-33; 36:35, 36; 40:21',
   etq:{d:[0, 0.4, 0], max:90, dentro:true}},

  /* ---------- El Santo ---------- */
  {id:'santo', z:'santo', n:'El Santo', c:'El Santo',
   b:['La primera parte de la tienda, entre la entrada y la cortina. En ella estaban la mesa, en el lado norte; el candelabro, en el lado sur, y el altar del incienso, delante de la cortina (Éx 26:33-35; 40:22-27).'],
   m:[
     {k:'largo', t:'Largo', v:20, ded:'el Santo medía el doble de largo que de ancho.', f:'it-tab#p11', bt:'La Biblia no da las medidas del Santo: dice que la cortina se colgaba debajo de los broches de las telas de lino (Éx 26:33).'},
     {k:'ancho', t:'Ancho', v:10, ded:'el ancho de la tienda.', f:'it-tab#p10', bt:'La Biblia no da el ancho de la tienda.'},
     {k:'alto', t:'Alto', v:10, ded:'el alto de la tienda.', f:'it-tab#p10', bt:'La Biblia no da el alto de la tienda: da el largo de los armazones, 10 codos (Éx 26:16).'},
   ],
   r:'Éx 26:33-35; 40:22-27; Heb 9:2',
   etq:null},

  {id:'mesa', z:'santo', n:'La mesa del pan de la presencia', c:'Mesa',
   b:['Era de madera de acacia revestida de oro puro, con un borde de oro alrededor. Tenía una franja de un palmo menor de ancho, con su borde de oro, y cuatro anillos de oro en las esquinas, cerca de la franja, para las varas con las que se llevaba (Éx 25:23-28).',
      'Sobre la mesa se ponía siempre el pan de la presencia: 12 roscas de pan, en dos montones de seis (Éx 25:30; Le 24:5, 6).',
      'Estaba en el lado norte del Santo (Éx 26:35; 40:22).'],
   m:[
     {k:'largo', t:'Largo', v:2, r:'Éx 25:23'},
     {k:'ancho', t:'Ancho', v:1, r:'Éx 25:23'},
     {k:'alto', t:'Alto', v:1.5, r:'Éx 25:23'},
     {k:'franja', t:'Ancho de la franja', v:1 / 6, vt:'un palmo menor', r:'Éx 25:25'},
     {k:'panes', t:'Roscas de pan', v:12, u:'', r:'Le 24:5'},
   ],
   mat:[['Madera de acacia revestida de oro puro', 'Éx 25:23, 24'], ['Anillos de oro y varas de acacia revestidas de oro', 'Éx 25:26-28'], ['Platos, copas, jarras y tazones de oro puro', 'Éx 25:29']],
   apx:['La Biblia no da el tamaño de las roscas de pan ni dice hacia dónde iban las varas: el dibujo es aproximado. No se dibujan los utensilios.'],
   r:'Éx 25:23-30; 37:10-16; 40:22, 23; Le 24:5-9',
   etq:{max:70}},

  {id:'candelabro', z:'santo', n:'El candelabro', c:'Candelabro',
   b:['Era de oro puro, labrado a martillo, de una sola pieza: una base, un eje central y seis brazos, tres de cada lado, con copas en forma de flor de almendro, globos y flores. Tenía siete lámparas, que alumbraban la zona de enfrente (Éx 25:31-37).',
      'Se hizo con un talento de oro puro, contando sus utensilios (Éx 25:39). Estaba en el lado sur del Santo, enfrente de la mesa (Éx 26:35; 40:24).'],
   m:[
     {k:'brazos', t:'Brazos', v:6, u:'', r:'Éx 25:32'},
     {k:'lamparas', t:'Lámparas', v:7, u:'', r:'Éx 25:37'},
     {k:'oro', t:'Oro, con sus utensilios', v:1, u:'', vt:'un talento (34,2 kg)', r:'Éx 25:39'},
   ],
   mat:[['Oro puro, labrado a martillo', 'Éx 25:31, 36'], ['Despabiladeras y braserillos de oro puro', 'Éx 25:38']],
   ded:[
     {t:'Los brazos salían del eje y se doblaban hacia arriba (aquí, en arco). No se sabe qué flores eran.', f:'it-candelabro#p4', bt:'La Biblia no da la forma de los brazos.'},
     {t:'Es probable que estuviera puesto a lo largo del lado sur de la tienda (aquí, así).', f:'it-candelabro#p6', bt:'La Biblia dice que estaba en el lado sur, enfrente de la mesa (Éx 40:24), pero no hacia dónde miraba.'},
   ],
   apx:['La Biblia no da sus medidas: aquí mide 2,6 codos de alto. No se dibujan las copas, los globos ni las flores.'],
   r:'Éx 25:31-40; 37:17-24; 40:24, 25',
   etq:{max:70}},

  {id:'altar-incienso', z:'santo', n:'El altar del incienso', c:'Altar del incienso',
   b:['Era cuadrado, de madera de acacia, de una sola pieza con sus cuernos, revestido de oro puro por arriba, por los lados y en los cuernos, con un borde de oro alrededor. Debajo del borde, en dos lados opuestos, tenía anillos de oro para las varas (Éx 30:1-5).',
      'Estaba delante de la cortina, cerca del arca del Testimonio (Éx 30:6; 40:26). Aarón quemaba incienso en él cada mañana y al anochecer (Éx 30:7, 8). También se le llama el altar de oro (Éx 40:26).'],
   m:[
     {k:'largo', t:'Largo', v:1, r:'Éx 30:2'},
     {k:'ancho', t:'Ancho', v:1, r:'Éx 30:2'},
     {k:'alto', t:'Alto', v:2, r:'Éx 30:2'},
   ],
   mat:[['Madera de acacia revestida de oro puro', 'Éx 30:1, 3'], ['Anillos de oro y varas de acacia revestidas de oro', 'Éx 30:4, 5']],
   apx:['La Biblia no da el largo de las varas.'],
   r:'Éx 30:1-10; 37:25-28; 40:26, 27',
   etq:{max:70}},

  /* ---------- El Santísimo ---------- */
  {id:'santisimo', z:'santisimo', n:'El Santísimo', c:'El Santísimo',
   b:['La parte del fondo de la tienda, detrás de la cortina. En él estaba el arca del Testimonio (Éx 26:33, 34; 40:20, 21).'],
   m:[
     {k:'largo', t:'Largo', v:10, ded:'probablemente era un cubo de 10 codos de lado, como era un cubo el Santísimo del templo de Salomón (1Re 6:20).', f:'it-tab#p11', bt:'La Biblia no da las medidas del Santísimo.'},
     {k:'ancho', t:'Ancho', v:10, ded:'el ancho de la tienda.', f:'it-tab#p10', bt:'La Biblia no da el ancho de la tienda.'},
     {k:'alto', t:'Alto', v:10, ded:'el alto de la tienda.', f:'it-tab#p10', bt:'La Biblia no da el alto de la tienda: da el largo de los armazones, 10 codos (Éx 26:16).'},
   ],
   r:'Éx 26:33, 34; 40:20, 21; Heb 9:3-5',
   etq:null},

  {id:'arca', z:'santisimo', n:'El arca del Testimonio', c:'Arca',
   b:['Era un cofre de madera de acacia revestido de oro puro por dentro y por fuera, con un borde de oro alrededor. Tenía cuatro anillos de oro sobre sus cuatro patas, dos de un lado y dos del otro, para las varas con las que se llevaba; las varas no se sacaban de los anillos (Éx 25:10-15).',
      'Su tapa, la cubierta, era de oro puro. En sus dos extremos había dos querubines de oro labrado a martillo, uno frente al otro, con las alas extendidas hacia arriba cubriendo la cubierta y la cara mirando hacia ella (Éx 25:17-20).',
      'Dentro se guardaron las tablas del Testimonio (Éx 25:16; 40:20).'],
   m:[
     {k:'largo', t:'Largo', v:2.5, r:'Éx 25:10'},
     {k:'ancho', t:'Ancho', v:1.5, r:'Éx 25:10'},
     {k:'alto', t:'Alto', v:1.5, r:'Éx 25:10'},
     {k:'largo-cubierta', t:'Largo de la cubierta', v:2.5, r:'Éx 25:17'},
     {k:'ancho-cubierta', t:'Ancho de la cubierta', v:1.5, r:'Éx 25:17'},
   ],
   mat:[['Madera de acacia revestida de oro puro', 'Éx 25:10, 11'], ['Cubierta y querubines de oro puro', 'Éx 25:17, 18'], ['Anillos de oro y varas de acacia revestidas de oro', 'Éx 25:12, 13']],
   ded:[
     {t:'La cubierta era de oro macizo, no de madera revestida.', f:'it-arca', bt:'La Biblia dice que la cubierta era de oro puro (Éx 25:17), pero no si era maciza.'},
     {t:'No se sabe qué altura tenían las patas.', f:'it-arca#p5'},
     {t:'El frente del arca miraba al este (aquí, así).', f:'it-cubierta#p5', bt:'La Biblia no dice hacia dónde miraba el arca.'},
   ],
   apx:['La Biblia no dice cómo eran los querubines: aquí son solo una forma con las alas hacia arriba.',
        'Tampoco dice el largo de las varas ni en qué lados iban: aquí, en los lados cortos, de este a oeste, con el frente hacia el este.'],
   r:'Éx 25:10-22; 37:1-9; 40:20, 21',
   etq:{max:70}},
];

// Dónde va cada cosa en el modelo (en codos; x hacia el este, z hacia el sur; 0, 0 es el centro del
// patio). La Biblia no da estas distancias: la tienda, el altar y la fuente van más o menos como en el
// plano de Perspicacia (las fichas lo dicen) y los muebles de dentro, donde dice la Biblia.
const TB_PLANO = {
  tienda:0,                 // la entrada de la tienda (el fondo queda 30 codos al oeste)
  altar:[25, 0], fuente:[10, 0],
  mesa:[-12, -2.6], candelabro:[-12, 2.6], 'altar-incienso':[-18, 0],
  arca:[-25, 0],
  persona:[33, 7],
};
