/* Datos de «Apocalipsis en gráficos» (apocalipsis.html).
   Todo se basa en las publicaciones de los testigos de Jehová (wol.jw.org, en español) y las
   palabras de la Biblia son las de la Traducción del Nuevo Mundo (TNM).

   LO QUE DICE LA BIBLIA Y LO QUE NO. Cada dato separa tres cosas:
     b   lo que dice el texto bíblico (lo que ve u oye Juan), sin interpretar. Siempre se muestra.
     bx  cuando la propia Biblia explica un símbolo (p. ej., 1:20 o 17:18): {t, r}. Es bíblico
         y siempre se muestra.
     i   la explicación de las publicaciones: {t, f, u, cambio?, cuando?}. NO está en la Biblia:
         solo se muestra con «Mostrar lo que no está en la Biblia».
           t       la explicación, con nuestras palabras
           f       la publicación de donde sale (p. ej., «Magnífica culminación, cap. 16»)
           u       el artículo en wol.jw.org (un número de documento o una dirección completa)
           cambio  si la explicación se ajustó después de «Magnífica culminación», qué cambió y dónde
           cuando  cuándo se cumple, según las publicaciones (p. ej., «desde 1914»)

   Las referencias son [capítulo, versículo]. Las visiones (VISIONES) cubren todo el libro, de
   1:1 a 22:21, sin huecos ni solapes. La Biblia no numera las visiones: la división en 16 es la de
   «Apocalipsis... ¡se acerca su magnífica culminación!» (abreviado «Magnífica culminación») y
   «Toda Escritura es inspirada de Dios y provechosa»,
   y sirve para orientarse en el libro.
   Después de cambiar este archivo, ejecuta: node herramientas/validar-apocalipsis.cjs */

// Versículos de cada capítulo (1 a 22)
const AP_CAPS = [20, 29, 22, 11, 14, 17, 17, 13, 21, 11, 19, 17, 18, 20, 8, 21, 18, 24, 21, 15, 27, 21];

// Documentos de wol.jw.org que se citan más
const CULMINACION = cap => `https://wol.jw.org/es/wol/d/r4/lp-s/${1101988000 + cap}`;   // capítulos de «Apocalipsis... ¡se acerca su magnífica culminación!»
const WOL = doc => /^https?:/.test(doc) ? doc : `https://wol.jw.org/es/wol/d/r4/lp-s/${doc}`;
const TNM = (c, v) => `https://wol.jw.org/es/wol/b/r4/lp-s/nwt/66/${c}` + (v ? `#v=66:${c}:${v}` : '');
const FUENTES_AP = {
  culminacion: {n:'Apocalipsis... ¡se acerca su magnífica culminación!', u:'https://wol.jw.org/es/wol/publication/r4/lp-s/re'},
  todaEscritura: {n:'Toda Escritura es inspirada de Dios y provechosa, «Libro bíblico número 66: Revelación»', u:WOL('1101990127')},
  contenido: {n:'Traducción del Nuevo Mundo (edición de estudio), contenido de Apocalipsis', u:'https://wol.jw.org/es/wol/bibledocument/r4/lp-s/nwtsty/66/outline'},
};

// Datos generales del libro
const AP_LIBRO = {
  b: [
    {t:'El escritor se llama a sí mismo «Juan» (Jesucristo envió la revelación «a su esclavo Juan»)', r:'1:1, 4, 9; 22:8'},
    {t:'Recibió la revelación en «la isla llamada Patmos»', r:'1:9'},
    {t:'Va dirigido a «las siete congregaciones que están en la provincia de Asia»', r:'1:4, 11'},
  ],
  i: [
    {t:'Ese Juan es el apóstol Juan. La Biblia solo dice «Juan».', f:'Toda Escritura, «Libro bíblico número 66»', u:'1101990127'},
    {t:'Se escribió c. 96 e.c. (fecha aproximada), al final del reinado del emperador Domiciano, unos 26 años después de la destrucción de Jerusalén.', f:'Toda Escritura, «Libro bíblico número 66»', u:'1101990127'},
    {t:'Las visiones se cumplen sobre todo durante «el día del Señor» (1:10), que empezó en 1914, cuando Jesús comenzó a gobernar como Rey.', f:'Magnífica culminación, cap. 5', u:CULMINACION(5), cuando:'desde 1914'},
  ],
};

/* Las partes del libro: la introducción, las 16 visiones y la conclusión.
   n  título que describe lo que dice el texto (no es interpretación)
   b  lo que ve u oye Juan, en pocas palabras
   cl el capítulo de «Magnífica culminación» donde empieza la parte: su título es interpretación
   cc los capítulos de ese libro que tratan la parte
   ct el título del capítulo cl */
const VISIONES = [
  {id:'intro', de:[1,1], a:[1,9], n:'Introducción',
   b:'«Una revelación de Jesucristo, que Dios le dio» (1:1). Juan saluda a las siete congregaciones de la provincia de Asia y cuenta que estaba en la isla de Patmos.',
   cl:3, cc:'3-4', ct:'Cosas que tienen que suceder dentro de poco'},
  {id:'v1', num:1, de:[1,10], a:[3,22], n:'Jesús glorificado y las siete congregaciones',
   b:'Por inspiración, Juan llega a estar «en el día del Señor» (1:10). Ve a alguien «como un hijo del hombre» entre siete candelabros de oro, con siete estrellas en la mano derecha, que le da un mensaje para cada una de las siete congregaciones.',
   cl:5, cc:'5-13', ct:'Juan contempla a Jesús glorificado'},
  {id:'v2', num:2, de:[4,1], a:[5,14], n:'El trono de Dios y el Cordero',
   b:'Por una puerta abierta en el cielo, Juan ve un trono y a Alguien sentado en él, con 24 ancianos y cuatro seres vivientes alrededor. Nadie puede abrir el rollo de siete sellos, excepto el Cordero.',
   cl:14, cc:'14-15', ct:'La magnificencia del trono celestial de Jehová'},
  {id:'v3', num:3, de:[6,1], a:[6,17], n:'El Cordero abre seis sellos',
   b:'Al abrirse los cuatro primeros sellos salen cuatro jinetes. En el quinto se ven las almas de los asesinados debajo del altar, y en el sexto hay un gran terremoto.',
   cl:16, cc:'16-18', ct:'¡Cuatro jinetes al galope!'},
  {id:'v4', num:4, de:[7,1], a:[7,17], n:'Los 144.000 y la gran muchedumbre',
   b:'Cuatro ángeles sujetan los cuatro vientos de la tierra hasta que se sella a los esclavos de Dios: 144.000 de las tribus de Israel. Después, Juan ve una gran muchedumbre de todas las naciones de pie delante del trono y del Cordero.',
   cl:19, cc:'19-20', ct:'Se sella al Israel de Dios'},
  {id:'v5', num:5, de:[8,1], a:[9,21], n:'El séptimo sello y seis trompetas',
   b:'Al abrirse el séptimo sello hay silencio en el cielo. Siete ángeles reciben siete trompetas y tocan las seis primeras: granizo y fuego, una montaña en llamas, la estrella Ajenjo, oscuridad, langostas y ejércitos de caballería.',
   cl:21, cc:'21-23', ct:'Las plagas de Jehová sobre la cristiandad'},
  {id:'v6', num:6, de:[10,1], a:[11,19], n:'El rollo pequeño, los dos testigos y la séptima trompeta',
   b:'Un ángel fuerte le da a Juan un rollo pequeño: es dulce en la boca y amargo en el estómago. Se mide el santuario; dos testigos profetizan 1.260 días, los matan y vuelven a vivir. Suena la séptima trompeta: el reino del mundo pasa a ser el Reino de Dios y de su Cristo.',
   cl:24, cc:'24-26', ct:'Un mensaje dulce y amargo'},
  {id:'v7', num:7, de:[12,1], a:[12,17], n:'La mujer, el hijo y el dragón',
   b:'Una gran señal en el cielo: una mujer da a luz un hijo, un varón, y un gran dragón de color de fuego quiere devorarlo. Estalla una guerra en el cielo: Miguel y sus ángeles arrojan al dragón a la tierra.',
   cl:27, cc:'27', ct:'¡Nace el Reino de Dios!'},
  {id:'v8', num:8, de:[13,1], a:[13,18], n:'Dos bestias salvajes',
   b:'Del mar sube una bestia salvaje de diez cuernos y siete cabezas, y de la tierra, otra de dos cuernos como de cordero. La segunda manda hacer una imagen de la primera y obliga a llevar una marca. El número de la bestia es 666.',
   cl:28, cc:'28', ct:'La lucha contra dos bestias feroces'},
  {id:'v9', num:9, de:[14,1], a:[14,20], n:'El Cordero sobre el monte Sion y la cosecha',
   b:'El Cordero está de pie sobre el monte Sion con los 144.000. Unos ángeles anuncian buenas noticias eternas y la caída de Babilonia la Grande. Se siega la cosecha de la tierra, y la vid de la tierra se echa en el gran lagar de la ira de Dios.',
   cl:29, cc:'29-30', ct:'Se canta una canción nueva de victoria'},
  {id:'v10', num:10, de:[15,1], a:[16,21], n:'Los siete tazones de la furia de Dios',
   b:'Siete ángeles tienen las siete últimas plagas. Los que vencieron a la bestia cantan junto a un mar de vidrio. Se derraman uno a uno los siete tazones, y los reyes de la tierra se reúnen en Armagedón.',
   cl:31, cc:'31-32', ct:'Las obras de Jehová... grandes y maravillosas'},
  {id:'v11', num:11, de:[17,1], a:[17,18], n:'La gran prostituta y la bestia de color escarlata',
   b:'Una mujer, «Babilonia la Grande», va sentada sobre una bestia salvaje de color escarlata de siete cabezas y diez cuernos. Al final, los diez cuernos y la bestia odian a la prostituta y la queman con fuego.',
   cl:33, cc:'33-35', ct:'El juicio de la infame ramera'},
  {id:'v12', num:12, de:[18,1], a:[19,10], n:'Cae Babilonia la Grande; las bodas del Cordero',
   b:'Un ángel anuncia: «¡Ha caído! ¡Babilonia la Grande ha caído!». Se le dice al pueblo de Dios que salga de ella. Reyes y comerciantes lloran por la ciudad, y en el cielo alaban a Dios porque llegan las bodas del Cordero.',
   cl:36, cc:'36-38', ct:'La devastación de la gran ciudad'},
  {id:'v13', num:13, de:[19,11], a:[19,21], n:'El jinete del caballo blanco',
   b:'El jinete de un caballo blanco, llamado Fiel y Verdadero y «La Palabra de Dios», guerrea con justicia al frente de los ejércitos del cielo. La bestia y el falso profeta son arrojados vivos al lago de fuego.',
   cl:39, cc:'39', ct:'El Rey-Guerrero triunfa en Armagedón'},
  {id:'v14', num:14, de:[20,1], a:[20,10], n:'Satanás en el abismo y los 1.000 años',
   b:'Un ángel ata a Satanás y lo arroja al abismo durante 1.000 años; otros reinan con Cristo esos 1.000 años. Al final, Satanás es soltado, engaña a las naciones, «a Gog y a Magog», y es arrojado al lago de fuego.',
   cl:40, cc:'40', ct:'Se le aplasta la cabeza a la Serpiente'},
  {id:'v15', num:15, de:[20,11], a:[21,8], n:'El gran trono blanco y la nueva creación',
   b:'Los muertos son juzgados delante de un gran trono blanco; la muerte y la Tumba son arrojadas al lago de fuego. Juan ve un nuevo cielo y una nueva tierra: Dios estará con la gente, y ya no habrá muerte, ni llanto, ni dolor.',
   cl:41, cc:'41-42', ct:'El Día del Juicio de Dios... ¡su gozoso resultado!'},
  {id:'v16', num:16, de:[21,9], a:[22,5], n:'La Nueva Jerusalén',
   b:'Un ángel le muestra a Juan «la novia, la esposa del Cordero»: la ciudad santa, Jerusalén, que baja del cielo. De su calle principal sale un río de agua de vida, y a sus orillas hay árboles de vida.',
   cl:43, cc:'43', ct:'La ciudad esplendorosa'},
  {id:'concl', de:[22,6], a:[22,21], n:'Conclusión',
   b:'Jesús dice: «Vengo pronto». Juan avisa que nadie le añada ni le quite nada a la profecía, y el espíritu y la novia dicen: «¡Ven!».',
   cl:44, cc:'44', ct:'Apocalipsis y usted'},
];

/* Las series de siete (y los mensajes a las siete congregaciones). Cada elemento:
   k número, de/a pasaje, n nombre corto, b lo que dice el texto, ay (trompetas) el «ay» que es,
   i la explicación de las publicaciones (opcional). */
const SERIES = [
  {id:'congregaciones', n:'Las siete congregaciones', corto:'Congregaciones', abr:'Cong.', ico:'🕯',
   b:'Jesús le dicta a Juan un mensaje para cada congregación (1:11, 19, 20).',
   items:[
     {k:1, n:'Éfeso',      de:[2,1],  a:[2,7]},
     {k:2, n:'Esmirna',    de:[2,8],  a:[2,11]},
     {k:3, n:'Pérgamo',    de:[2,12], a:[2,17]},
     {k:4, n:'Tiatira',    de:[2,18], a:[2,29]},
     {k:5, n:'Sardis',     de:[3,1],  a:[3,6]},
     {k:6, n:'Filadelfia', de:[3,7],  a:[3,13]},
     {k:7, n:'Laodicea',   de:[3,14], a:[3,22]},
   ]},
  {id:'sellos', n:'Los siete sellos', corto:'Sellos', abr:'Sellos', ico:'📜',
   b:'El rollo que está en la mano derecha de Dios tiene siete sellos, y solo el Cordero puede abrirlos (5:1-7).',
   items:[
     {k:1, n:'Caballo blanco', de:[6,1], a:[6,2], b:'Aparece «un caballo blanco»; el jinete tiene un arco, recibe una corona y sale «venciendo»', i:{t:'Jesucristo, coronado Rey en el cielo en 1914, que sale a vencer.', f:'Magnífica culminación, cap. 16', u:CULMINACION(16), cuando:'desde 1914'}},
     {k:2, n:'Caballo de color de fuego', de:[6,3], a:[6,4], b:'Al jinete se le concede «quitar la paz de la tierra» y se le da «una gran espada»', i:{t:'La guerra: la Primera Guerra Mundial y las que vinieron después.', f:'Magnífica culminación, cap. 16', u:CULMINACION(16), cuando:'desde 1914'}},
     {k:3, n:'Caballo negro', de:[6,5], a:[6,6], b:'El jinete lleva una balanza; se oye: «Un litro de trigo por un denario»', i:{t:'El hambre.', f:'Magnífica culminación, cap. 16', u:CULMINACION(16), cuando:'desde 1914'}},
     {k:4, n:'Caballo pálido', de:[6,7], a:[6,8], b:'El jinete «se llamaba Muerte», y la Tumba lo sigue de cerca', i:{t:'La muerte prematura por la guerra, el hambre, las epidemias (como la gripe de 1918 y 1919) y otras causas.', f:'Magnífica culminación, cap. 16', u:CULMINACION(16), cuando:'desde 1914'}},
     {k:5, n:'Las almas debajo del altar', de:[6,9], a:[6,11], b:'Las almas de los que fueron asesinados por la palabra de Dios reciben una túnica larga blanca'},
     {k:6, n:'Un gran terremoto', de:[6,12], a:[6,17], b:'El sol se pone negro y la luna, roja como la sangre; la gente se pregunta quién podrá mantenerse en pie'},
     {k:7, n:'Silencio en el cielo', de:[8,1], a:[8,1], b:'Hubo «silencio en el cielo durante una media hora»; luego, siete ángeles reciben siete trompetas (8:2)'},
   ]},
  {id:'trompetas', n:'Las siete trompetas', corto:'Trompetas', abr:'Tromp.', ico:'📯',
   b:'Después de abrirse el séptimo sello, a los siete ángeles que están delante de Dios se les dan siete trompetas (8:1, 2). Un águila anuncia: «¡Ay! ¡Ay! ¡Ay de los habitantes de la tierra cuando suenen los toques de trompeta restantes» (8:13).',
   items:[
     {k:1, n:'Granizo y fuego', de:[8,7], a:[8,7], b:'Caen «granizo y fuego mezclados con sangre»; se quema la tercera parte de la tierra', i:{t:'Las cuatro primeras trompetas son mensajes de juicio de Jehová contra la cristiandad, que se proclaman desde 1922.', f:'Magnífica culminación, cap. 21', u:CULMINACION(21), cuando:'desde 1922'}},
     {k:2, n:'Una montaña en llamas', de:[8,8], a:[8,9], b:'Algo parecido a una gran montaña en llamas cae al mar; la tercera parte del mar se vuelve sangre', i:{t:'Un mensaje de juicio contra la cristiandad (ver la primera trompeta).', f:'Magnífica culminación, cap. 21', u:CULMINACION(21), cuando:'desde 1922'}},
     {k:3, n:'La estrella Ajenjo', de:[8,10], a:[8,11], b:'Cae una gran estrella sobre ríos y manantiales. «El nombre de la estrella es Ajenjo»', i:{t:'Un mensaje de juicio contra la cristiandad (ver la primera trompeta).', f:'Magnífica culminación, cap. 21', u:CULMINACION(21), cuando:'desde 1922'}},
     {k:4, n:'Oscuridad', de:[8,12], a:[8,12], b:'Se hiere la tercera parte del sol, de la luna y de las estrellas', i:{t:'Un mensaje de juicio contra la cristiandad (ver la primera trompeta).', f:'Magnífica culminación, cap. 21', u:CULMINACION(21), cuando:'desde 1922'}},
     {k:5, n:'Las langostas', de:[9,1], a:[9,11], ay:1, b:'Una estrella tiene la llave del abismo; salen langostas, y su rey se llama Abadón, en griego Apolión', i:{t:'Las langostas son los cristianos ungidos, liberados en 1919, que proclaman con valor los juicios de Dios. Ver «Langostas» en Símbolos.', f:'Magnífica culminación, cap. 22', u:CULMINACION(22), cuando:'desde 1919'}},
     {k:6, n:'Los ejércitos de caballería', de:[9,13], a:[9,21], ay:2, b:'Se suelta a cuatro ángeles atados junto al río Éufrates; ejércitos de caballería de «dos miríadas de miríadas»', i:{t:'Los ungidos y, con ellos, la gran muchedumbre, que llevan por toda la tierra los mensajes de juicio de Dios. Ver «Ejércitos de caballería» en Símbolos.', f:'Magnífica culminación, cap. 23', u:CULMINACION(23), cuando:'desde 1919'}},
     {k:7, n:'El Reino de Dios y de su Cristo', de:[11,15], a:[11,19], ay:3, b:'Voces en el cielo: «El reino del mundo ha llegado a ser el Reino de nuestro Señor y de su Cristo»', i:{t:'El tercer ay lo trae el Reino Mesiánico, que empezó a gobernar en 1914 y acabará con el sistema de Satanás.', f:'Magnífica culminación, cap. 26', u:CULMINACION(26), cuando:'desde 1914'}},
   ]},
  {id:'tazones', n:'Los siete tazones', corto:'Tazones', abr:'Tazones', ico:'🏺',
   b:'Juan ve en el cielo «otra señal, grande y maravillosa»: siete ángeles con siete plagas, «las últimas» (15:1). Reciben «siete tazones de oro que estaban llenos de la furia de Dios» (15:7) y los derraman (16:1).',
   items:[
     {k:1, n:'En la tierra', de:[16,2], a:[16,2], b:'Sale una úlcera dolorosa y maligna en los que tienen la marca de la bestia', i:{t:'Los tazones son declaraciones de juicio que se proclaman por medio de los cristianos ungidos. Aquí, la tierra es el sistema político.', f:'Magnífica culminación, cap. 32', u:CULMINACION(32), cuando:'desde 1922'}},
     {k:2, n:'En el mar', de:[16,3], a:[16,3], b:'El mar se convierte en sangre', i:{t:'Los tazones son declaraciones de juicio que se proclaman por medio de los cristianos ungidos. Aquí, el mar es la humanidad alejada de Dios.', f:'Magnífica culminación, cap. 32', u:CULMINACION(32), cuando:'desde 1922'}},
     {k:3, n:'En los ríos y los manantiales', de:[16,4], a:[16,7], b:'Los ríos y los manantiales se convierten en sangre', i:{t:'Los tazones son declaraciones de juicio que se proclaman por medio de los cristianos ungidos. Aquí, los ríos y los manantiales son las filosofías y las ideas del mundo.', f:'Magnífica culminación, cap. 32', u:CULMINACION(32), cuando:'desde 1922'}},
     {k:4, n:'En el sol', de:[16,8], a:[16,9], b:'Se le permite al sol quemar con fuego a la gente', i:{t:'Los tazones son declaraciones de juicio que se proclaman por medio de los cristianos ungidos. Aquí, el sol son los gobernantes.', f:'Magnífica culminación, cap. 32', u:CULMINACION(32), cuando:'desde 1922'}},
     {k:5, n:'Sobre el trono de la bestia', de:[16,10], a:[16,11], b:'El reino de la bestia salvaje se oscurece', i:{t:'Los tazones son declaraciones de juicio que se proclaman por medio de los cristianos ungidos. Aquí, el blanco es el trono de la bestia: la autoridad del sistema político de Satanás.', f:'Magnífica culminación, cap. 32', u:CULMINACION(32), cuando:'desde 1922'}},
     {k:6, n:'En el río Éufrates', de:[16,12], a:[16,16], b:'Sus aguas se secan; tres «mensajes inspirados impuros parecidos a ranas» reúnen a los reyes en Armagedón', i:{t:'Los tazones son declaraciones de juicio que se proclaman por medio de los cristianos ungidos. Aquí, que el Éufrates se seque indica que Babilonia la Grande pierde el apoyo de la gente.', f:'Magnífica culminación, cap. 32', u:CULMINACION(32), cuando:'desde 1922'}},
     {k:7, n:'En el aire', de:[16,17], a:[16,21], b:'Una voz dice: «¡Ya está hecho!»; hay un gran terremoto y caen del cielo grandes piedras de granizo de alrededor de un talento cada una', i:{t:'Los tazones son declaraciones de juicio que se proclaman por medio de los cristianos ungidos. Aquí, el aire es el espíritu del mundo; este tazón todavía no se ha derramado.', f:'Magnífica culminación, cap. 32', u:CULMINACION(32), cuando:'futuro'}},
   ]},
];

/* Diccionario de símbolos. Cada símbolo:
   id  estable (minúsculas, sin acentos); no lo cambies aunque cambie el nombre
   n   nombre, con las palabras de la TNM
   r   dónde aparece («6:1-8; 19:11, 12»); el primer pasaje decide en qué parte del libro va
   b   lo que dice el texto, sin interpretar
   bx  {t, r} solo si la propia Biblia lo explica (y entonces es bíblico)
   i   la explicación de las publicaciones (no está en la Biblia) */
const W22 = '2022401', W22B = '2022402';   // La Atalaya, mayo de 2022 (las bestias; las bodas y la Nueva Jerusalén)
const SIMBOLOS = [
  // ---- Capítulo 1
  {id:'siete-estrellas', n:'Las siete estrellas', r:'1:16, 20; 2:1; 3:1',
   b:'Jesús tiene siete estrellas en la mano derecha.',
   bx:{t:'Jesús le dice a Juan que «las siete estrellas representan a los ángeles de las siete congregaciones».', r:'1:20'},
   i:{t:'Los ancianos ungidos de las congregaciones y, por extensión, todos los ancianos. Que estén en la mano derecha de Jesús indica que él los dirige y los controla.', f:'Magnífica culminación, cap. 6; Guía de actividades, noviembre de 2019', u:CULMINACION(6)}},
  {id:'siete-candelabros', n:'Los siete candelabros de oro', r:'1:12, 13, 20; 2:1',
   b:'Juan ve siete candelabros de oro, y en medio de ellos a alguien «como un hijo del hombre».',
   bx:{t:'Jesús le dice a Juan que «los siete candelabros representan a las siete congregaciones».', r:'1:20'},
   i:{t:'Las congregaciones cristianas, con Jesús en medio de ellas.', f:'Magnífica culminación, cap. 6', u:CULMINACION(6)}},
  // ---- Capítulos 4 y 5
  {id:'veinticuatro-ancianos', n:'Los 24 ancianos', r:'4:4, 10; 5:8-10',
   b:'Alrededor del trono hay 24 tronos, y en ellos se sientan 24 ancianos con ropa blanca y coronas de oro.',
   i:{t:'Los cristianos ungidos (los 144.000) ya resucitados y en su puesto en el cielo. Las coronas indican que son reyes.', f:'Magnífica culminación, cap. 14', u:CULMINACION(14)}},
  {id:'seres-vivientes', n:'Los cuatro seres vivientes', r:'4:6-8; 5:8',
   b:'Cuatro seres vivientes llenos de ojos rodean el trono: uno parece un león; otro, un toro joven; otro tiene cara de hombre, y otro parece un águila en vuelo.',
   i:{t:'Son querubines. Sus caras muestran cualidades de Jehová: la justicia (el león), el poder (el toro), el amor (el hombre) y la sabiduría (el águila).', f:'Magnífica culminación, cap. 14', u:CULMINACION(14)}},
  {id:'siete-lamparas', n:'Las siete lámparas de fuego', r:'4:5',
   b:'Delante del trono arden siete lámparas de fuego.',
   bx:{t:'«Estas representan a los siete espíritus de Dios».', r:'4:5'},
   i:{t:'La plenitud del espíritu santo de Dios.', f:'Magnífica culminación, cap. 14', u:CULMINACION(14)}},
  {id:'rollo-sellos', n:'El rollo con siete sellos', r:'5:1-5, 7',
   b:'En la mano derecha del que está sentado en el trono hay un rollo escrito por los dos lados y sellado con siete sellos. Solo el Cordero es digno de abrirlo.',
   i:{t:'Contiene la información sobre el Reino de Dios y lo que logrará.', f:'Magnífica culminación, cap. 15', u:CULMINACION(15)}},
  {id:'leon-juda', n:'El León de la tribu de Judá', r:'5:5',
   b:'Uno de los ancianos le dice a Juan que «el León de la tribu de Judá» ha vencido y puede abrir el rollo.',
   i:{t:'Es Jesús.', f:'Magnífica culminación, cap. 15', u:CULMINACION(15)}},
  {id:'cordero', n:'El Cordero de siete cuernos y siete ojos', r:'5:6-13; 14:1; 17:14; 19:7; 21:22; 22:1',
   b:'En medio del trono está de pie un cordero que parece haber sido sacrificado, con siete cuernos y siete ojos.',
   bx:{t:'Los ojos «representan los siete espíritus de Dios».', r:'5:6'},
   i:{t:'El Cordero es Jesús, que dio su vida en sacrificio (Juan 1:29 lo llama «el Cordero de Dios»). Los siete cuernos indican el poder completo que Jehová le dio, y los siete ojos, que está lleno de espíritu santo.', f:'Magnífica culminación, cap. 15', u:CULMINACION(15)}},
  {id:'incienso', n:'Los tazones de incienso', r:'5:8; 8:3, 4',
   b:'Los 24 ancianos tienen arpas y tazones de oro llenos de incienso.',
   bx:{t:'«El incienso representa las oraciones de los santos».', r:'5:8'}},
  // ---- Capítulo 6: los cuatro jinetes
  {id:'caballo-blanco', n:'El caballo blanco y su jinete', r:'6:1, 2',
   b:'Su jinete tiene un arco, recibe una corona y sale «venciendo».',
   i:{t:'Jesucristo, coronado Rey en el cielo en 1914, que sale a vencer a sus enemigos.', f:'Magnífica culminación, cap. 16', u:CULMINACION(16), cuando:'desde 1914'}},
  {id:'caballo-fuego', n:'El caballo de color de fuego', r:'6:3, 4',
   b:'A su jinete se le concede «quitar la paz de la tierra», y se le da una gran espada.',
   i:{t:'La guerra: la Primera Guerra Mundial y las que vinieron después.', f:'Magnífica culminación, cap. 16', u:CULMINACION(16), cuando:'desde 1914'}},
  {id:'caballo-negro', n:'El caballo negro', r:'6:5, 6',
   b:'Su jinete lleva una balanza, y se oye: «Un litro de trigo por un denario».',
   i:{t:'El hambre.', f:'Magnífica culminación, cap. 16', u:CULMINACION(16), cuando:'desde 1914'}},
  {id:'caballo-palido', n:'El caballo pálido', r:'6:7, 8',
   b:'La Tumba sigue de cerca a su jinete, y se les da autoridad para matar con espada, con hambre, con plagas y con las fieras.',
   bx:{t:'El propio texto da el nombre del jinete: «se llamaba Muerte».', r:'6:8'},
   i:{t:'La muerte prematura por la guerra, el hambre, las epidemias (como la gripe de 1918 y 1919) y otras causas.', f:'Magnífica culminación, cap. 16', u:CULMINACION(16), cuando:'desde 1914'}},
  // ---- Capítulo 7
  {id:'cuatro-vientos', n:'Los cuatro vientos', r:'7:1-3',
   b:'Cuatro ángeles sujetan los cuatro vientos de la tierra para que no hagan daño hasta que se selle a los esclavos de Dios.',
   i:{t:'El juicio destructor de Dios, que se soltará en la gran tribulación.', f:'Magnífica culminación, cap. 19', u:CULMINACION(19)}},
  {id:'ciento-cuarenta-cuatro-mil', n:'Los 144.000 sellados', r:'7:3-8; 14:1-5',
   b:'Se sella en la frente a 144.000 esclavos de Dios, 12.000 de cada una de las 12 tribus de Israel. Más adelante están de pie con el Cordero sobre el monte Sion (14:1).',
   i:{t:'Los cristianos ungidos, el Israel espiritual. El número es literal, pero las tribus no son las del Israel literal. El sellado empezó en el Pentecostés del 33 e.c. y el sellado final termina antes de que se suelten los cuatro vientos.', f:'Magnífica culminación, cap. 19', u:CULMINACION(19)}},
  {id:'gran-muchedumbre', n:'La gran muchedumbre', r:'7:9-17',
   b:'Una gran muchedumbre que nadie puede contar, de todas las naciones, tribus, pueblos y lenguas, está de pie delante del trono y del Cordero, con túnicas blancas y hojas de palmera en las manos.',
   bx:{t:'Uno de los ancianos dice quiénes son: «Ellos son los que salen de la gran tribulación».', r:'7:14'},
   i:{t:'Los cristianos que tienen la esperanza de vivir para siempre en la Tierra. Están «delante del trono» en el sentido de que están a la vista de Dios, aquí en la Tierra, y sirven en el patio terrestre de su templo espiritual. Sus túnicas blancas indican que Dios los ve justos por su fe en el sacrificio de Jesús.', f:'Magnífica culminación, cap. 20', u:CULMINACION(20), cuando:'identificada en 1935',
      cambio:'El patio donde sirven ya no se compara con el patio de los gentiles del templo de Herodes: es el patio terrestre del templo espiritual (La Atalaya, 1 de mayo de 2002).'}},
  // ---- Capítulos 8 y 9
  {id:'estrella-caida', n:'La estrella caída con la llave del abismo', r:'9:1, 2',
   b:'Una estrella que había caído del cielo recibe la llave del hoyo del abismo y lo abre.',
   i:{t:'Jesucristo.', f:'Magnífica culminación, cap. 22', u:CULMINACION(22)}},
  {id:'langostas', n:'Las langostas', r:'9:3-11',
   b:'Del humo del abismo salen langostas que atormentan cinco meses a los que no tienen el sello de Dios en la frente.',
   bx:{t:'Su rey es «el ángel del abismo», que en hebreo se llama Abadón y en griego, Apolión.', r:'9:11'},
   i:{t:'Los cristianos ungidos, que proclaman con valor los juicios de Dios. Su rey, Abadón, es Jesús. Los cinco meses, lo que vive normalmente una langosta, indican que lo harían durante toda su vida.', f:'Magnífica culminación, cap. 22', u:CULMINACION(22), cuando:'desde 1919',
      cambio:'Desde 2020 las langostas de Joel 2 ya no se relacionan con estas: ahora se explican como el ejército babilonio. Las de Apocalipsis 9 siguen siendo los ungidos (La Atalaya, abril de 2020).'}},
  {id:'caballeria', n:'Los ejércitos de caballería', r:'9:13-19',
   b:'Se suelta a cuatro ángeles atados junto al gran río Éufrates. Juan oye que los ejércitos de caballería son «dos miríadas de miríadas»; los caballos tienen cabezas como de león y echan fuego, humo y azufre por la boca.',
   i:{t:'Los cuatro ángeles son los ungidos, liberados en 1919, que dirigen el ataque. La caballería son los ungidos y la gran muchedumbre: un número grande, pero indefinido. Lo que sale de la boca son los mensajes de juicio, y las colas, las publicaciones.', f:'Magnífica culminación, cap. 23', u:CULMINACION(23), cuando:'desde 1919'}},
  // ---- Capítulos 10 y 11
  {id:'rollito', n:'El rollo pequeño', r:'10:2, 8-11',
   b:'Un ángel fuerte tiene en la mano «un rollo pequeño» abierto. Juan se lo come: es dulce como la miel en la boca, pero le amarga el estómago. Luego se le dice que tiene que volver a profetizar.',
   i:{t:'El ángel fuerte es Jesús. El rollo pequeño es un mensaje que hay que predicar: es dulce porque viene de Dios y amargo porque anuncia juicios que no agradan.', f:'Magnífica culminación, cap. 24', u:CULMINACION(24), cuando:'desde 1919'}},
  {id:'dos-testigos', n:'Los dos testigos', r:'11:3-12',
   b:'Dos testigos profetizan 1.260 días vestidos de tela de saco. La bestia salvaje que sube del abismo los mata, sus cadáveres quedan tres días y medio en la calle de la gran ciudad, y después vuelven a vivir y suben al cielo.',
   bx:{t:'Están «representados por los dos olivos y los dos candelabros».', r:'11:4'},
   i:{t:'Los hermanos ungidos que dirigían al pueblo de Dios cuando el Reino empezó a gobernar. Predicaron unos tres años y medio desde finales de 1914, Su muerte simbólica fue un tiempo corto en la cárcel; a principios de 1919 los liberaron (volvieron a vivir) y fueron nombrados como «el esclavo fiel y prudente» (Mateo 24:45). La gran ciudad es la cristiandad, y la bestia del abismo, el sistema político de Satanás.', f:'La Atalaya, 15 de noviembre de 2014, págs. 28-30', u:'2014847', cuando:'1914-1919',
      cambio:'El libro «Magnífica culminación» (cap. 25) decía que eran todos los ungidos y que los 1.260 días iban de diciembre de 1914 a junio de 1918. Desde 2014 se explica que eran los hermanos que dirigían la obra, y que los tres días y medio son un tiempo corto en prisión.'}},
  {id:'cuarenta-dos-meses', n:'Los 42 meses y los 1.260 días', r:'11:2, 3; 13:5',
   b:'Las naciones pisotean la ciudad santa 42 meses, y los dos testigos profetizan 1.260 días. A la bestia del mar también se le da autoridad para actuar 42 meses (13:5).',
   i:{t:'Un periodo literal de tres años y medio durante el cual se persiguió al pueblo de Dios, que empezó a finales de 1914.', f:'Magnífica culminación, caps. 25 y 28; La Atalaya, 15 de noviembre de 2014', u:'2014847', cuando:'desde finales de 1914'}},
  // ---- Capítulo 12
  {id:'mujer-cielo', n:'La mujer vestida con el sol', r:'12:1, 2, 5, 6, 13-17',
   b:'Una gran señal en el cielo: una mujer vestida con el sol, con la luna debajo de los pies y una corona de 12 estrellas, está a punto de dar a luz.',
   i:{t:'La «Jerusalén de arriba» (Gálatas 4:26): la parte celestial de la organización de Jehová.', f:'Magnífica culminación, cap. 27', u:CULMINACION(27)}},
  {id:'hijo-varon', n:'El hijo varón', r:'12:5',
   b:'La mujer da a luz un hijo, un varón, que pastoreará a todas las naciones con vara de hierro, y se lo llevan hasta Dios y su trono.',
   i:{t:'El Reino de Dios, con Jesús como Rey, que nació en el cielo en 1914.', f:'Magnífica culminación, cap. 27', u:CULMINACION(27), cuando:'1914'}},
  {id:'dragon', n:'El gran dragón de color de fuego', r:'12:3, 4, 7-9, 13-17; 13:2, 4; 20:2',
   b:'Un gran dragón de color de fuego, con siete cabezas y diez cuernos, arrastra con la cola la tercera parte de las estrellas y quiere devorar al hijo de la mujer.',
   bx:{t:'Es «el gran dragón, la serpiente original, al que llaman Diablo y Satanás».', r:'12:9; 20:2'},
   i:{t:'Sus cabezas y sus cuernos indican que Satanás es quien está detrás de la bestia política (13:2). Las estrellas que arrastra son los ángeles que se hicieron demonios.', f:'Magnífica culminación, cap. 27', u:CULMINACION(27)}},
  {id:'miguel', n:'Miguel y sus ángeles', r:'12:7-9',
   b:'Estalla una guerra en el cielo: Miguel y sus ángeles luchan contra el dragón, y el dragón y sus ángeles son arrojados a la tierra.',
   i:{t:'Miguel es Jesucristo en el cielo. Echó a Satanás del cielo después de empezar a gobernar como Rey en 1914.', f:'Magnífica culminación, cap. 27', u:CULMINACION(27), cuando:'después de 1914'}},
  {id:'tiempo-tiempos', n:'Un tiempo y tiempos y medio tiempo', r:'12:6, 14',
   b:'La mujer huye al desierto, donde la alimentan 1.260 días (12:6), «por un tiempo y tiempos y medio tiempo», lejos de la serpiente (12:14).',
   i:{t:'Un tiempo de recuperación para el pueblo de Dios en la tierra, de la primavera de 1919 al otoño de 1922.', f:'Magnífica culminación, cap. 27', u:CULMINACION(27), cuando:'1919-1922'}},
  {id:'rio-serpiente', n:'El río que echa la serpiente', r:'12:15, 16',
   b:'La serpiente echa por la boca agua como un río detrás de la mujer, pero la tierra abre la boca y se traga el río.',
   i:{t:'La persecución contra el pueblo de Dios. La «tierra» que se traga el río son elementos de este mundo, por ejemplo tribunales, que a veces lo han protegido.', f:'Magnífica culminación, cap. 27', u:CULMINACION(27)}},
  // ---- Capítulo 13
  {id:'bestia-mar', n:'La bestia salvaje que sube del mar', r:'13:1-10',
   b:'Del mar sube una bestia salvaje con diez cuernos y siete cabezas. Parece un leopardo, con patas de oso y boca de león, y el dragón le da su poder, su trono y gran autoridad.',
   i:{t:'Todo el sistema político mundial de Satanás: los gobiernos que han dominado a la humanidad. El mar es la humanidad alejada de Dios. Las siete cabezas son las siete potencias mundiales de la Biblia: Egipto, Asiria, Babilonia, Medopersia, Grecia, Roma y la angloamericana. El número diez indica la totalidad.', f:'La Atalaya, mayo de 2022; Magnífica culminación, cap. 28', u:W22}},
  {id:'herida-muerte', n:'La cabeza herida de muerte', r:'13:3, 12, 14',
   b:'Una de las cabezas de la bestia parece herida de muerte, pero la herida se cura, y toda la tierra sigue a la bestia con admiración.',
   i:{t:'La Primera Guerra Mundial dejó muy dañada a la séptima cabeza, la potencia angloamericana; la curación es su recuperación después de la guerra.', f:'Magnífica culminación, cap. 28', u:CULMINACION(28)}},
  {id:'bestia-dos-cuernos', n:'La bestia de dos cuernos', r:'13:11-17',
   b:'De la tierra sube otra bestia salvaje con dos cuernos como de cordero, pero habla como un dragón. Hace grandes señales, incluso hace bajar fuego del cielo a la tierra.',
   i:{t:'La potencia mundial angloamericana, a la que también se llama «el falso profeta» (16:13; 19:20). El fuego que hace bajar del cielo son las bombas atómicas de la Segunda Guerra Mundial.', f:'La Atalaya, mayo de 2022', u:W22,
      cambio:'El libro «Magnífica culminación» (cap. 28) comparaba el fuego del cielo con el de Elías. En 2022 se explicó que son las bombas atómicas.'}},
  {id:'imagen-bestia', n:'La imagen de la bestia', r:'13:14, 15; 14:9; 20:4',
   b:'La bestia de dos cuernos les dice a los que viven en la tierra que le hagan una imagen a la bestia, y le da aliento a la imagen para que hable.',
   i:{t:'La Sociedad de Naciones y, después, la Organización de las Naciones Unidas, promovidas por la potencia angloamericana.', f:'La Atalaya, mayo de 2022; Magnífica culminación, cap. 28', u:W22, cuando:'después de la Primera Guerra Mundial'}},
  {id:'marca-bestia', n:'La marca de la bestia', r:'13:16, 17; 14:9-11; 20:4',
   b:'Se obliga a todos a ser marcados en la mano derecha o en la frente, para que nadie pueda comprar o vender sin la marca.',
   i:{t:'Apoyar del todo al sistema político con lo que uno piensa y con lo que hace. Es lo contrario de la neutralidad cristiana.', f:'La Atalaya, mayo de 2022', u:W22}},
  {id:'seiscientos-sesenta-seis', n:'El número 666', r:'13:18',
   b:'El que tenga inteligencia, que calcule el número de la bestia: su número es 666.',
   bx:{t:'El texto dice que «es un número humano».', r:'13:18'},
   i:{t:'El seis está por debajo del siete, que indica algo completo. El 666 indica lo muy imperfecto que es el gobierno humano a los ojos de Dios.', f:'Magnífica culminación, cap. 28', u:CULMINACION(28)}},
  // ---- Capítulo 14
  {id:'cosecha-tierra', n:'La cosecha de la tierra', r:'14:14-16',
   b:'Alguien parecido a un hijo del hombre, sentado en una nube y con una hoz afilada, siega la tierra porque su cosecha está madura.',
   i:{t:'Jesús recoge a los que se salvarán: primero completa a los 144.000 y después reúne a la gran muchedumbre.', f:'Magnífica culminación, cap. 30', u:CULMINACION(30), cuando:'desde 1919'}},
  {id:'vid-tierra', n:'La vid de la tierra', r:'14:17-20',
   b:'Otro ángel corta los racimos de la vid de la tierra y los arroja al gran lagar de la furia de Dios. Del lagar sale sangre en una distancia de 1.600 estadios.',
   i:{t:'La vid es el sistema visible de gobierno de Satanás sobre la humanidad. Pisarla en el lagar es su destrucción en la guerra de Dios. Los 1.600 estadios (4 × 4 × 10 × 10) indican que la destrucción alcanzará toda la Tierra.', f:'Magnífica culminación, cap. 30', u:CULMINACION(30), cuando:'futuro'}},
  // ---- Capítulos 15 y 16
  {id:'siete-tazones', n:'Los siete tazones de la furia de Dios', r:'15:7; 16:1-21',
   b:'A los siete ángeles se les dan siete tazones de oro llenos de la furia de Dios, y se les dice que los derramen sobre la tierra.',
   i:{t:'Declaraciones de los juicios de Dios, que los ángeles derraman por medio de los cristianos ungidos. Los seis primeros se están proclamando ahora; el séptimo se derramará cuando los gobernantes estén reunidos para Armagedón.', f:'Magnífica culminación, caps. 31 y 32', u:CULMINACION(32), cuando:'desde 1922'}},
  {id:'ranas', n:'Los mensajes parecidos a ranas', r:'16:13, 14',
   b:'De la boca del dragón, de la bestia y del falso profeta salen tres «mensajes inspirados impuros parecidos a ranas».',
   bx:{t:'Esos mensajes «son mensajes inspirados por demonios», que reúnen a los reyes de toda la tierra para la guerra del gran día de Dios.', r:'16:14'},
   i:{t:'La propaganda que reúne a los gobernantes del mundo contra Jehová.', f:'Magnífica culminación, cap. 32', u:CULMINACION(32)}},
  {id:'armagedon', n:'Armagedón', r:'16:14, 16',
   b:'Los reyes son reunidos en «el lugar que en hebreo se llama Armagedón», para la guerra del gran día de Dios el Todopoderoso.',
   i:{t:'No es un lugar literal: es la situación mundial en la que las naciones se ponen contra Jehová y en la que él les hace la guerra. El nombre significa «montaña de Meguidó».', f:'Magnífica culminación, cap. 32; Glosario de la Traducción del Nuevo Mundo', u:CULMINACION(32), cuando:'futuro'}},
  {id:'granizo', n:'El gran granizo', r:'16:21',
   b:'Al derramarse el séptimo tazón caen del cielo sobre la gente grandes piedras de granizo, de alrededor de un talento cada una, y la gente blasfema contra Dios por esa plaga.',
   i:{t:'Un mensaje de juicio muy fuerte. La predicación sigue hasta justo antes de Armagedón, y este mensaje puede llegar a ser más fuerte todavía.', f:'La Atalaya, agosto de 2025, pág. 31', u:'2025527', cuando:'futuro',
      cambio:'Antes se explicaba que la predicación terminaría al destruirse Babilonia la Grande. Desde 2025 se explica que seguirá hasta justo antes de Armagedón y que algunos podrán responder después de la caída de Babilonia.'}},
  // ---- Capítulos 17 y 18
  {id:'babilonia', n:'Babilonia la Grande, la gran prostituta', r:'17:1-6, 18; 14:8; 18:2-24; 19:2',
   b:'Una mujer vestida de púrpura y escarlata, con una copa de oro en la mano, va sentada sobre una bestia de color escarlata. En la frente tiene escrito: «Babilonia la Grande, la madre de las prostitutas». Una voz del cielo dice: «Sálganse de ella, pueblo mío» (18:4).',
   bx:{t:'El ángel le dice a Juan que «la mujer que viste representa a la gran ciudad que gobierna como reina sobre los reyes de la tierra».', r:'17:18'},
   i:{t:'El imperio mundial de la religión falsa, en todas sus formas. Su «inmoralidad sexual» es su relación con los gobiernos.', f:'La Atalaya, mayo de 2022; Magnífica culminación, cap. 33', u:W22}},
  {id:'aguas', n:'Las muchas aguas', r:'17:1, 15',
   b:'La gran prostituta se sienta sobre muchas aguas.',
   bx:{t:'Las aguas «representan pueblos, multitudes, naciones y lenguas».', r:'17:15'},},
  {id:'bestia-escarlata', n:'La bestia salvaje de color escarlata', r:'17:3, 7, 8, 11-17',
   b:'Una bestia salvaje de color escarlata, llena de nombres blasfemos, con siete cabezas y diez cuernos. La bestia «era pero ya no es», y está a punto de subir del abismo.',
   i:{t:'La Sociedad de Naciones, que dejó de funcionar durante la Segunda Guerra Mundial (estuvo en el «abismo») y volvió a «subir» como la Organización de las Naciones Unidas en 1945. Es la misma que la imagen de la bestia.', f:'La Atalaya, noviembre de 2025, pág. 31; Magnífica culminación, cap. 34', u:'2025646', cuando:'desde 1919'}},
  {id:'siete-cabezas', n:'Las siete cabezas: montañas y reyes', r:'17:9, 10',
   b:'La bestia tiene siete cabezas; cinco reyes han caído, uno es y el otro todavía no ha llegado.',
   bx:{t:'«Las 7 cabezas representan 7 montañas» y «Hay 7 reyes».', r:'17:9, 10'},
   i:{t:'Las siete potencias mundiales: las cinco que habían caído cuando Juan escribía (Egipto, Asiria, Babilonia, Medopersia y Grecia), la que «es» (Roma) y la que llegaría después (la angloamericana).', f:'Magnífica culminación, cap. 35', u:CULMINACION(35)}},
  {id:'octavo-rey', n:'El octavo rey', r:'17:11',
   b:'La bestia que era pero ya no es.',
   bx:{t:'La bestia «también es un octavo rey; surge de los 7».', r:'17:11'},
   i:{t:'La Organización de las Naciones Unidas.', f:'Magnífica culminación, cap. 35', u:CULMINACION(35)}},
  {id:'diez-cuernos', n:'Los diez cuernos', r:'17:12-17',
   b:'Los diez cuernos reciben autoridad como reyes una hora junto con la bestia. Con la bestia odiarán a la prostituta, la dejarán desnuda y la quemarán con fuego, porque Dios les pone en el corazón llevar a cabo su pensamiento.',
   bx:{t:'«Los 10 cuernos que viste representan 10 reyes».', r:'17:12'},
   i:{t:'Todos los gobiernos actuales que apoyan a la bestia. El pensamiento que Dios les pone en el corazón (17:17) es darle su autoridad a la bestia de color escarlata (la ONU). Lo harán de repente, poco antes de que empiece la gran tribulación; después, la bestia y los cuernos destruirán a Babilonia la Grande.', f:'La Atalaya, noviembre de 2025, pág. 31', u:'2025646', cuando:'futuro',
      cambio:'Antes se explicaba que el pensamiento de Dios era que destruyeran a la religión falsa. Desde noviembre de 2025 se explica que es que le den su autoridad a la bestia.'}},
  // ---- Capítulo 19
  {id:'bodas-cordero', n:'La boda del Cordero y su esposa', r:'19:7-9; 21:2, 9',
   b:'En el cielo se alaba a Dios porque ha llegado la boda del Cordero y su esposa se ha preparado, vestida de lino de calidad, brillante y limpio.',
   bx:{t:'Dice que «el lino de calidad representa los actos justos de los santos».', r:'19:8'},
   i:{t:'La esposa son los 144.000 cristianos ungidos. La boda será después de Armagedón.', f:'La Atalaya, mayo de 2022; Magnífica culminación, cap. 38', u:W22B, cuando:'después de Armagedón'}},
  {id:'jinete-caballo-blanco', n:'El jinete del caballo blanco (cap. 19)', r:'19:11-16, 19-21',
   b:'Juan ve el cielo abierto y un caballo blanco. Su jinete juzga y hace la guerra con justicia; de su boca sale una espada larga y afilada, y los ejércitos del cielo lo siguen.',
   bx:{t:'El propio texto da sus nombres: «Fiel y Verdadero», «La Palabra de Dios» y «Rey de reyes y Señor de señores».', r:'19:11, 13, 16'},
   i:{t:'Jesús como Rey guerrero en Armagedón. Los ejércitos del cielo son los ángeles y los ungidos que ya están en el cielo, y la espada, su autoridad para juzgar.', f:'Magnífica culminación, cap. 39', u:CULMINACION(39), cuando:'futuro'}},
  {id:'lago-fuego', n:'El lago de fuego', r:'19:20; 20:10, 14, 15; 21:8',
   b:'La bestia y el falso profeta son arrojados vivos al lago de fuego que arde con azufre; después, el Diablo, y también la muerte y la Tumba.',
   bx:{t:'«El lago de fuego representa la muerte segunda».', r:'20:14; 21:8'},
   i:{t:'La destrucción para siempre, sin esperanza de resurrección. No es un lugar de tormento.', f:'Magnífica culminación, cap. 40', u:CULMINACION(40)}},
  // ---- Capítulo 20
  {id:'abismo-mil-anos', n:'El abismo y los 1.000 años', r:'20:1-3, 7',
   b:'Un ángel con la llave del abismo y una gran cadena ata al dragón por 1.000 años y lo arroja al abismo para que ya no engañe a las naciones.',
   bx:{t:'«Atrapó al dragón, la serpiente original, que es el Diablo y Satanás».', r:'20:2'},
   i:{t:'El ángel es Jesús. El abismo es un estado de inactividad, como de muerte.', f:'Magnífica culminación, cap. 40', u:CULMINACION(40), cuando:'después de Armagedón'}},
  {id:'reinan-mil-anos', n:'Los que reinan 1.000 años', r:'20:4-6',
   b:'Juan ve tronos y a los que se sientan en ellos. De los que fueron ejecutados por dar testimonio de Jesús dice: «Estos llegaron a vivir y reinaron con el Cristo por 1.000 años».',
   bx:{t:'El texto llama a esto «la primera resurrección».', r:'20:5, 6'},
   i:{t:'Los 144.000, que reinan con Cristo desde el cielo durante el Milenio. La primera resurrección es la de ellos, a la vida en el cielo.', f:'Magnífica culminación, cap. 40; La Atalaya, mayo de 2022', u:CULMINACION(40)}},
  {id:'gog-magog', n:'Gog y Magog', r:'20:7-9',
   b:'Al terminar los 1.000 años, Satanás es soltado y sale a engañar a las naciones, «a Gog y a Magog», para reunirlas para la guerra; baja fuego del cielo y las consume.',
   i:{t:'Los seres humanos que se rebelan al final de los 1.000 años. Se les llama así porque muestran la misma actitud que el Gog de Ezequiel 38.', f:'La Atalaya, 15 de mayo de 2015, págs. 29-30', u:'2015364', cuando:'al final del Milenio',
      cambio:'Desde 2015, el Gog de Ezequiel 38 ya no se identifica con Satanás, sino con una coalición de naciones. El libro «Magnífica culminación» (cap. 40) ya explicaba como ahora el «Gog y Magog» de Apocalipsis 20.'}},
  // ---- Capítulos 21 y 22
  {id:'nuevo-cielo-tierra', n:'El nuevo cielo y la nueva tierra', r:'21:1-5',
   b:'Juan ve un nuevo cielo y una nueva tierra, y el mar ya no existe. Dios estará con la gente, y ya no habrá muerte, ni tristeza, ni llanto, ni dolor.',
   i:{t:'El nuevo cielo es el Reino de Dios, y la nueva tierra, una nueva sociedad humana. El mar que desaparece es la humanidad rebelde.', f:'Magnífica culminación, cap. 42', u:CULMINACION(42)}},
  {id:'nueva-jerusalen', n:'La Nueva Jerusalén', r:'21:2, 9-27; 22:1-5',
   b:'La ciudad santa, la Nueva Jerusalén, baja del cielo, de Dios. Tiene 12 puertas y 12 cimientos con los nombres de los 12 apóstoles del Cordero, y no necesita sol ni luna.',
   bx:{t:'El ángel le dice a Juan: «te voy a mostrar a la novia, la esposa del Cordero», y le muestra la ciudad santa, Jerusalén.', r:'21:9, 10'},
   i:{t:'Los 144.000 como gobierno junto con Jesús. Que baje del cielo indica que durante el Milenio dirigirá su atención a la Tierra.', f:'Magnífica culminación, caps. 42 y 43; La Atalaya, mayo de 2022', u:W22B, cuando:'en el Milenio'}},
  {id:'rio-agua-vida', n:'El río de agua de vida', r:'22:1, 17',
   b:'Un río de agua de vida, claro como el cristal, sale del trono de Dios y del Cordero por el centro de la calle principal de la ciudad.',
   i:{t:'Todo lo que Dios da por medio de Jesús para que la humanidad llegue a la vida perfecta.', f:'Magnífica culminación, cap. 43; La Atalaya, mayo de 2022', u:CULMINACION(43), cuando:'en el Milenio'}},
  {id:'arboles-vida', n:'Los árboles de vida', r:'22:2, 14, 19',
   b:'A los dos lados del río hay árboles de vida que dan fruto cada mes, y sus hojas son para curar a las naciones.',
   i:{t:'Representan lo que Dios dará para curar a la humanidad durante el Milenio. El libro «Magnífica culminación» lo explica con cautela: dice que los árboles «podrían representar» a los 144.000.', f:'Magnífica culminación, cap. 43', u:CULMINACION(43), cuando:'en el Milenio'}},
];
