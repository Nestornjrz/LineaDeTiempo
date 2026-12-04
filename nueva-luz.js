/* Datos de «Nueva luz» (nueva-luz.html): cómo las publicaciones de los testigos de Jehová han ido
   ajustando su explicación de algunas profecías y enseñanzas.

   TODO ESTO ES INTERPRETACIÓN. Lo que se explicaba antes, lo que se explica ahora y la razón del
   cambio son explicaciones de las publicaciones, no lo dice la Biblia. Por eso la página solo lo
   muestra con «Mostrar lo que no está en la Biblia». Lo único bíblico son los textos de cada tema
   (r), que se ven siempre.

   La fuente principal es el índice «Aclaración de creencias» de la Biblioteca en Línea
   (https://wol.jw.org/es/wol/d/r4/lp-s/1200277174) y los artículos a los que remite. Cada paso lleva
   la publicación que lo describe, que muchas veces es posterior (el artículo que hace el ajuste
   suele explicar lo que se creía antes). Los textos son paráfrasis; lo que va entre comillas es una
   cita corta de la publicación. El borrador con lo que falta confirmar está en
   notas/nueva-luz-tarjetas.md.

   NUEVA_LUZ: los temas, en el orden en que se muestran (agrupados por g).
     id    estable (minúsculas, sin acentos); no lo cambies
     n     nombre del tema; nc, el nombre corto para la línea de tiempo
     g     grupo (NL_GRUPOS)
     r     textos bíblicos del tema, con las abreviaturas de la TNM («Mt 24:45-51; Lu 12:42-48»)
     ap    (opcional) dónde está en «Apocalipsis en gráficos»: 's=<símbolo>' o 'c=<cumplimiento>'
     nota  (opcional) una aclaración que no es un paso
     p     los pasos, en orden:
       d     año en que se explicó (null si no se sabe: entonces va ver, p. ej. «Antes de 1995»)
       ver   (opcional) cómo se escribe el año («1964-1965», «c. 1971», «Hasta 2020»…)
       a     (opcional) true si el año es aproximado
       sub   (opcional) el aspecto del tema, si tiene varios (p. ej. «El “esclavo malo”»)
       c     resumen de una línea (para la línea de tiempo y el «antes y ahora»)
       t     la explicación de ese momento
       por   (opcional) por qué se ajustó, según la publicación
       vig   true si es la explicación vigente
       amplia  true si amplía la explicación anterior sin cambiarla
       f     fuentes: [texto, enlace?]. El enlace es una referencia del índice («177/6»), un número de
             documento de wol.jw.org («2020401») o una dirección completa.
   En los textos, las referencias bíblicas se escriben con las abreviaturas de la TNM («Heb 2:10-12»)
   y la página las convierte en enlaces.
   Después de cambiar este archivo, ejecuta: node herramientas/validar-nueva-luz.cjs */

const NL_GRUPOS = [
  {id:'mateo', n:'Profecías de Jesús (Mateo 24 y 25)'},
  {id:'profecias', n:'Otras profecías'},
  {id:'esperanza', n:'La esperanza y la resurrección'},
  {id:'conducta', n:'Conducta y adoración'},
];

// Libros que se citan: abreviatura de la TNM → [número en wol.jw.org, nombre]
const NL_LIBROS = {
  'Gé':[1, 'Génesis'], 'Éx':[2, 'Éxodo'], 'Le':[3, 'Levítico'], 'Dt':[5, 'Deuteronomio'], '2Re':[12, '2 Reyes'], 'Job':[18, 'Job'],
  'Pr':[20, 'Proverbios'], 'Is':[23, 'Isaías'], 'Eze':[26, 'Ezequiel'], 'Da':[27, 'Daniel'], 'Joe':[29, 'Joel'],
  'Miq':[33, 'Miqueas'], 'Sof':[36, 'Sofonías'], 'Ag':[37, 'Ageo'], 'Mal':[39, 'Malaquías'], 'Mt':[40, 'Mateo'],
  'Mr':[41, 'Marcos'], 'Lu':[42, 'Lucas'], 'Jn':[43, 'Juan'], 'Hch':[44, 'Hechos'], 'Ro':[45, 'Romanos'],
  '1Co':[46, '1 Corintios'], '2Co':[47, '2 Corintios'], 'Gál':[48, 'Gálatas'], 'Ef':[49, 'Efesios'],
  '1Te':[52, '1 Tesalonicenses'], 'Tit':[56, 'Tito'], 'Heb':[58, 'Hebreos'], 'Snt':[59, 'Santiago'], '1Pe':[60, '1 Pedro'],
  '2Pe':[61, '2 Pedro'], '1Jn':[62, '1 Juan'], 'Jud':[65, 'Judas'], 'Ap':[66, 'Apocalipsis'],
};

// Enlace de una fuente: referencia del índice «Aclaración de creencias», documento o dirección
const NL_INDICE = 'https://wol.jw.org/es/wol/d/r4/lp-s/1200277174';
const nlEnlace = u => !u ? null
  : /^\d+\/\d+$/.test(u) ? `https://wol.jw.org/es/wol/pc/r4/lp-s/1200277174/${u}`
  : /^\d+$/.test(u) ? `https://wol.jw.org/es/wol/d/r4/lp-s/${u}` : u;

const NUEVA_LUZ = [
  // ===================== Profecías de Jesús (Mateo 24 y 25) =====================
  {id:'ovejas-cabras', n:'Las «ovejas» y las «cabras»', nc:'Ovejas y cabras', g:'mateo', r:'Mt 25:31-46',
   p:[
    {d:1881, c:'Los «hermanos» de Jesús serían también los que vivieran en la Tierra; la separación, durante el Milenio.',
     t:'Los «hermanos» de Jesús serían los que reinarían en el cielo y también los que vivirían en la Tierra al llegar a la perfección. La separación de las ovejas y las cabras se haría durante el Reinado de Mil Años.',
     f:[['La Atalaya, 15 de marzo de 2015, «Apoyemos a los hermanos de Cristo», párr. 4', '132/0']]},
    {d:1884, c:'Las ovejas tienen la esperanza de vivir en la Tierra; no estaba claro cuándo empezaría la separación.',
     t:'Las ovejas son personas con la esperanza de vivir para siempre en la Tierra, y la parábola se cumpliría durante el gobierno de Cristo. Pero «no entendían con claridad» cuándo empezaría la separación.',
     f:[['La Atalaya, 1 de febrero de 1995, «Una gran muchedumbre de adoradores verdaderos, ¿de dónde vienen?», párr. 9 y 13', '28/0']]},
    {d:1923, c:'Los «hermanos» son solo los ungidos, y el juicio es antes del Milenio.',
     t:'En el discurso «Ovejas y cabras» (J. F. Rutherford, Los Ángeles) se explicó que los «hermanos» de Jesús son solo los ungidos, que las ovejas vivirán en la Tierra y que el juicio sería antes de que los ungidos subieran al cielo, es decir, antes del Milenio.',
     por:'Los hermanos de Jesús son los engendrados por espíritu (Heb 2:10-12), y no estarán en la Tierra durante el Milenio (Ap 20:6). Si unos los ayudan y otros no, el juicio tiene que ser mientras todavía hay ungidos en la Tierra.',
     f:[['La Atalaya, 15 de marzo de 2015, párr. 5', '132/0'], ['La Atalaya, 1 de febrero de 1995, párr. 14', '41/0']]},
    {d:null, ver:'Antes de 1995', c:'Jesús juzga desde 1914, según cómo responden las personas a la predicación.',
     t:'Se entendía que Jesús se sentó en su trono en 1914 y que desde entonces iba separando a las personas según cómo respondían a la predicación. Quien moría como «cabra» antes de la gran tribulación no resucitaría.',
     f:[['La Atalaya, 15 de octubre de 1995, párr. 4'], ['La Atalaya, 15 de julio de 2013, «¿Cuándo serán estas cosas?», párr. 10', '132/9']]},
    {d:1995, vig:true, c:'El juicio es futuro: Jesús juzgará cuando venga, durante la gran tribulación.',
     t:'El juicio es futuro: Jesús se sentará a juzgar cuando venga, durante la gran tribulación (en 2015 se precisó: «hacia el final de la gran tribulación»). Se es oveja o cabra según cómo se trate a los hermanos ungidos de Cristo que todavía están en la Tierra.',
     por:'«Sentarse» en el trono indica juzgar (Da 7). En 1914 Jesús no juzgó a todas las naciones: desde 1914 el juicio empezó por «la casa de Dios» (1Pe 4:17; Mal 3:1-3). Además, Mt 25:31-33 se parece a Mt 24:29-31.',
     f:[['La Atalaya, 15 de octubre de 1995, «¿Qué les depara el futuro a las ovejas y las cabras?»'],
        ['La Atalaya, 15 de julio de 2013, párr. 10-13', '132/9'], ['La Atalaya, 15 de marzo de 2015, párr. 7 y 9', '132/0']]},
   ]},

  {id:'esclavo', n:'El «esclavo fiel y prudente»', nc:'Esclavo fiel y prudente', g:'mateo', r:'Mt 24:45-51; Lu 12:42-48',
   p:[
    {d:1881, c:'El esclavo es colectivo: todo el cuerpo de Cristo ungido que está en la Tierra.',
     t:'En la Watch Tower de octubre y noviembre de 1881, Russell explicó que el «siervo fiel y prudente» es colectivo: todo el cuerpo de Cristo ungido que está en la Tierra («Creemos que cada miembro de este cuerpo de Cristo participa»).',
     f:[['Los testigos de Jehová, proclamadores del Reino de Dios, cap. 10, «Cómo reciben instrucción los siervos de Jehová»', '47/2']]},
    {d:null, ver:'Antes de 1927', c:'Los Estudiantes de la Biblia en general creían que el esclavo era Russell.',
     t:'Más de una década después de 1881, la esposa de Russell dijo en público que él era el «siervo fiel y prudente», y durante unos treinta años los Estudiantes de la Biblia en general lo creyeron. Russell no rechazó esa opinión, pero él mismo evitó aplicarse el pasaje: en 1906 escribió que no afirmaba tener poder ni autoridad sobrenaturales y que lo que explicaba no le había llegado por visiones ni sueños.',
     f:[['Los testigos de Jehová, proclamadores del Reino de Dios, cap. 10, «Cómo reciben instrucción los siervos de Jehová»', '47/2']]},
    {d:1927, c:'El esclavo vuelve a ser el conjunto de los ungidos que están en la Tierra, como en 1881.',
     t:'En la Watch Tower del 15 de febrero de 1927 se volvió a explicar lo de 1881: el esclavo es el conjunto de los cristianos ungidos que están en la Tierra. Como se resume en 2013: se entendía que Jesús lo nombró sobre sus domésticos en el Pentecostés del año 33 (los domésticos eran esos mismos ungidos, vistos uno por uno) y que en 1919 lo nombró «sobre todos sus bienes».',
     f:[['Los testigos de Jehová, proclamadores del Reino de Dios, cap. 10', '47/2'], ['La Atalaya, 1 de febrero de 1995, párr. 15', '47/0'], ['La Atalaya, 15 de julio de 2013, «¿Quién es “el esclavo fiel y discreto”?», párr. 3', '177/6']]},
    {d:2013, vig:true, c:'El esclavo es un grupo pequeño de ungidos que dan el alimento espiritual: hoy, el Cuerpo Gobernante.',
     t:'El esclavo es un grupo pequeño de hermanos ungidos que preparan y dan el alimento espiritual: hoy, el Cuerpo Gobernante. Jesús lo nombró en 1919 sobre sus domésticos (los ungidos y las otras ovejas). El nombramiento «sobre todos sus bienes» es futuro: será cuando Jesús venga como Juez durante la gran tribulación.',
     por:'No todos los ungidos participan en preparar el alimento; el modelo de la Biblia es alimentar a muchos por medio de unos pocos; la inspección fue de 1914 a 1919 (Mal 3:1-4); y «al llegar» (Mt 24:46) es la venida futura de Jesús, como en Mt 24:30, 42, 44.',
     f:[['La Atalaya, 15 de julio de 2013, párr. 8-19', '177/6']]},
    {d:null, ver:'Antes de 2013', sub:'El «esclavo malo»', c:'El esclavo malo era una clase de ungidos que se apartaron después de 1914.',
     t:'El «esclavo malo» era una clase de cristianos ungidos que se habían rebelado: «salió de entre los componentes del esclavo fiel». Después de 1914, algunos que esperaban ir al cielo ese año se amargaron, atacaron a sus antiguos hermanos y se unieron a grupos religiosos de la cristiandad: «Estos anteriores cristianos llegaron a asumir la identidad del “esclavo malo”». Otros ungidos los siguieron, y también «algunos de la clase de las “otras ovejas”».',
     f:[['La Atalaya, 1 de marzo de 2004, «¡“El esclavo fiel” supera la prueba!», párr. 2-4', '2004168'], ['La Atalaya, 1 de agosto de 1965, «¿Quiénes serán resucitados de entre los muertos?», párr. 32 y 33', '1965162']]},
    {d:2013, vig:true, sub:'El «esclavo malo»', c:'El esclavo malo no es un grupo de los últimos días: es una advertencia.',
     t:'El «esclavo malo» no es un grupo de los últimos días: es una advertencia al esclavo fiel de lo que le pasaría si se volviera malo. «¿Estaba prediciendo Jesús que habría un simbólico esclavo malo en los últimos días? No.» A los que han mostrado un espíritu parecido «se les podría llamar apóstatas», pero «no componen un “esclavo malo”».',
     por:'La expresión plantea una hipótesis (Lu 12:45, 48).',
     f:[['La Atalaya, 15 de julio de 2013, recuadro de la pág. 24', '178/0']]},
   ]},

  {id:'generacion', n:'«Esta generación»', nc:'«Esta generación»', g:'mateo', r:'Mt 24:32-36; Mr 13:30; Lu 21:32',
   p:[
    {d:null, ver:'Antes de 1995', c:'Los que tenían edad para entender lo que pasó en 1914; podía durar de 70 a 80 años.',
     t:'Era la generación de los que tenían edad para entender lo que pasó en 1914. Se razonaba que podía durar de setenta a ochenta años, y eso servía para calcular lo cerca que estaba el fin.',
     f:[['La Atalaya, 1 de junio de 1997, «Preguntas de los lectores», pág. 28'], ['La Atalaya, 1 de noviembre de 1995, párr. 6', '131/0']]},
    {d:1995, c:'La gente de la época que ve la señal y no cambia; no sirve para calcular fechas.',
     t:'«Esta generación» es la gente de la época que ve la señal y no cambia: en el siglo primero, los judíos que no creyeron; hoy, los pueblos que ven la señal pero no corrigen su camino. No sirve para calcular fechas (un artículo de 1997 aclara que esto no cambió lo que se enseña sobre 1914).',
     por:'El sentido de la palabra en los diccionarios; Jesús la usa en sentido negativo; y nadie sabe el día ni la hora (Mt 24:36).',
     f:[['La Atalaya, 1 de noviembre de 1995, «Salvados de una “generación inicua”», párr. 9-18', '131/2']]},
    {d:2008, c:'Los discípulos ungidos, que ven la señal y la entienden.',
     t:'La generación son los discípulos ungidos, que ven la señal y la entienden; hoy, los ungidos.',
     por:'Jesús habla de «ustedes» (Mt 24:32, 33) y hablaba en privado con sus apóstoles.',
     f:[['La Atalaya, 15 de febrero de 2008, «¿Qué significa para usted la presencia de Cristo?», párr. 10-15', '154/2']]},
    {d:2010, vig:true, c:'Ungidos cuyas vidas se traslapan: los que vieron 1914 y los que verán el comienzo de la gran tribulación.',
     t:'«Generación» abarca personas de distintas edades cuyas vidas se traslapan: los ungidos que vieron lo de 1914 y los ungidos que verán el comienzo de la gran tribulación. Tuvo principio y tendrá fin, pero no se puede calcular cuánto dura.',
     por:'El uso de la palabra en Éx 1:6.',
     f:[['La Atalaya, 15 de abril de 2010, «El espíritu santo y el propósito de Jehová», párr. 13 y 14', '154/0']]},
    {d:2014, vig:true, amplia:true, c:'Son dos grupos de ungidos; los ungidos después de morir el último del primer grupo no forman parte de ella.',
     t:'La generación «está compuesta por dos grupos de cristianos ungidos»: los que ya estaban ungidos en 1914 y vieron lo que pasó ese año, y los que fueron ungidos mientras todavía vivían algunos del primer grupo. Por eso, «no todos los ungidos de la actualidad forman parte de “esta generación”»: no lo son los ungidos después de la muerte del último del primer grupo. Los del segundo grupo ya son mayores, «aunque no todos morirán antes de que comience la gran tribulación». Amplía la explicación de 2010 sin cambiarla.',
     f:[['La Atalaya, 15 de enero de 2014, «¿Hasta cuándo pediremos “Venga tu reino”?», párr. 15 y 16', '2014047'], ['¡El Reino de Dios ya gobierna!, cap. 1, párr. 16-19 y nota', '1102014240']]},
   ]},

  {id:'gran-tribulacion', n:'La gran tribulación', nc:'La gran tribulación', g:'mateo', r:'Mt 24:8, 15-22, 29-31; Mr 13:14; Lu 21:20; Ap 17:16-18',
   p:[
    {d:null, ver:'Hasta 1969', c:'Empezó en 1914, se interrumpió en 1918 y terminará en Armagedón.',
     t:'La gran tribulación empezó en 1914 con la Primera Guerra Mundial, se interrumpió en 1918 para que se predicara y terminaría en Armagedón.',
     f:[['La Atalaya, 15 de febrero de 1994, «Dinos: ¿cuándo serán estas cosas?», párr. 5'], ['La Atalaya, 1 de mayo de 1999, «“Use discernimiento el lector”», párr. 10 y 11', '103/0']]},
    {d:1969, c:'Es futura: lo de 1914 fue el principio de los dolores. Empieza con el ataque a la religión falsa.',
     t:'No empezó en 1914: lo de 1914 fue el principio de los dolores (Mt 24:8). La gran tribulación es futura: empieza con el ataque a la religión falsa y termina en Armagedón. Se explicó en un discurso de F. W. Franz en la asamblea «Paz en la Tierra», de 1969, y se publicó en La Atalaya en 1970.',
     por:'El modelo del siglo primero: el ataque del ejército romano en el año 66 y su retirada.',
     f:[['La Atalaya, 1 de mayo de 1999, párr. 11 y 12', '103/0']]},
    {d:1994, vig:true, sub:'Las señales en el sol, la luna y las estrellas', c:'Las señales del cielo (Mt 24:29) ocurrirán durante la gran tribulación.',
     t:'Las señales en el sol, la luna y las estrellas (Mt 24:29) ya no se relacionan con hechos de la era espacial: ocurrirán durante la gran tribulación.',
     por:'Ocurren «inmediatamente después» de la tribulación, y es el lenguaje del día de Jehová (Joe 2:28-31; Sof 1:15; Is 13:9, 10).',
     f:[['La Atalaya, 15 de febrero de 1994, párr. 6-16', '130/0']]},
    {d:1996, vig:true, sub:'La «carne» que se salva', c:'La «carne» que se salva (Mt 24:22) son los cristianos que huyeron en el año 66.',
     t:'La «carne» que se salva (Mt 24:22) ya no son los judíos que sobrevivieron en el año 70, sino los cristianos que huyeron de Jerusalén en el 66.',
     por:'Aquellos judíos no se «salvaron», y los días se acortan «por causa de los escogidos».',
     f:[['La Atalaya, 15 de agosto de 1996, «¿Se salvará usted cuando Dios actúe?», párr. 10-22', '133/0']]},
    {d:1999, vig:true, sub:'La «cosa repugnante»', c:'La «cosa repugnante» estará en un lugar santo cuando ataque a Babilonia la Grande.',
     t:'La «cosa repugnante» (Mt 24:15) no está de pie en un lugar santo desde la Primera Guerra Mundial: lo estará cuando ataque a Babilonia la Grande.',
     por:'El paralelo con el ejército romano en el año 66, y Ap 17:16-18.',
     f:[['La Atalaya, 1 de mayo de 1999, párr. 9-17', '103/0']]},
    {d:2013, vig:true, sub:'Las «venidas» de Jesús', c:'Las «venidas» de Jesús en Mateo 24 y 25 son futuras: viene como Juez en la gran tribulación.',
     t:'Las «venidas» de Jesús en Mateo 24 y 25 (24:30, 42, 44, 46; 25:10, 19, 27, 31) son futuras: viene como Juez durante la gran tribulación. Antes, Mt 24:46 se fechaba en 1918.',
     por:'En todos esos pasajes se usa el mismo verbo griego.',
     f:[['La Atalaya, 15 de julio de 2013, «¿Cuándo serán estas cosas?», párr. 4-6 y 14-18', '185/0']]},
    {d:2024, vig:true, sub:'Quiénes pueden ponerse de parte de Jehová', c:'Quizás algunos se pongan de parte de Jehová después de la destrucción de Babilonia la Grande.',
     t:'Antes se decía que, al comenzar la gran tribulación, ya nadie podría ponerse de parte de Jehová. Ahora se explica que quizás algunos lo hagan después de la destrucción de Babilonia la Grande (no se sabe). El Diluvio ya no se ve como un modelo profético de la gran tribulación.',
     por:'La Biblia no dice que el Diluvio sea un modelo, y con Israel salió de Egipto una «multitud mezclada» (Éx 12:38).',
     f:[['La Atalaya, mayo de 2024, «¿Qué sabemos sobre los futuros juicios de Jehová?», párr. 3, 4 y 12-15', '242/0']]},
   ]},

  {id:'predicacion', n:'Hasta cuándo se predica', nc:'Hasta cuándo se predica', g:'mateo', r:'Mt 24:14; Ap 16:21', ap:'s=granizo',
   p:[
    {d:null, ver:'Antes de 1928', c:'Ya se había dado testimonio a todas las naciones con la Biblia traducida y repartida.',
     t:'«Por décadas» se pensó que ya se había dado testimonio a todas las naciones, porque las sociedades bíblicas habían traducido y repartido la Biblia.',
     f:[['La Atalaya, 1 de febrero de 2006, «“Testimonio a todas las naciones”», párr. 12', '37/0']]},
    {d:1920, vig:true, c:'La obra de Mt 24:14 se haría después de la guerra mundial, y son las buenas noticias del Reino del Mesías.',
     t:'La obra de Mt 24:14 se haría entre la guerra mundial y la gran tribulación, y las buenas noticias son las del Reino del Mesías (The Watch Tower, 1 de julio de 1920).',
     f:[['Los testigos de Jehová, proclamadores del Reino de Dios, cap. 18', '38/0']]},
    {d:1928, vig:true, c:'Repartir Biblias no cumple la predicación del Reino: hacen falta testigos que vayan a las casas.',
     t:'Repartir Biblias no cumplía la predicación del Reino: hacían falta testigos que fueran a las casas.',
     f:[['La Atalaya, 1 de febrero de 2006, párr. 13', '37/0']]},
    {d:null, ver:'Hasta 2025', c:'La predicación terminaría al destruirse Babilonia la Grande.',
     t:'La predicación terminaría al destruirse Babilonia la Grande, al comenzar la gran tribulación.',
     f:[['La Atalaya, agosto de 2025, «Preguntas de los lectores», pág. 31', '250/0']]},
    {d:2025, vig:true, c:'Se predica hasta justo antes de Armagedón; el granizo de Ap 16:21 sería un mensaje más fuerte.',
     t:'Se predicará hasta justo antes del fin, en Armagedón. El mensaje de las piedras de granizo (Ap 16:21) sería una proclamación más contundente durante la gran tribulación.',
     por:'«El fin» de Mt 24:14 es el fin definitivo (Ap 16:14, 16); el mensaje es olor de vida o de muerte según quien lo oye (2Co 2:15, 16); y con Israel salió una multitud mezclada (Éx 12:37, 38).',
     f:[['La Atalaya, agosto de 2025, «Preguntas de los lectores», pág. 31', '250/0']]},
   ]},

  {id:'virgenes-talentos', n:'Las diez vírgenes y los talentos', nc:'Vírgenes y talentos', g:'mateo', r:'Mt 25:1-30',
   p:[
    {d:1986, c:'Cada detalle de las vírgenes tiene significado; el novio llegó hacia el final de la Primera Guerra Mundial.',
     t:'Las vírgenes son la clase de la novia, y cada detalle tiene significado (las lámparas, el aceite, los recipientes). El novio «se demoró» en 1914 y llegó al templo hacia el final de la Primera Guerra Mundial; las vírgenes despertaron en 1919, y las necias fueron los que se apartaron después de la muerte de Russell.',
     f:[['Seguridad mundial bajo el «Príncipe de Paz», cap. 5', '115/0']]},
    {d:2015, vig:true, sub:'Las vírgenes', c:'La lección es mantenerse alerta; el novio llega en el futuro, durante la gran tribulación.',
     t:'La enseñanza principal es mantenerse alerta: ya no se busca un significado a cada detalle. El novio llega en el futuro, durante la gran tribulación, y las necias son una advertencia para los ungidos.',
     por:'Fijarse en los detalles puede hacer perder la lección principal, y en Mateo 24 y 25 la «venida» de Jesús es siempre la futura.',
     f:[['La Atalaya, 15 de marzo de 2015, «¿Logrará usted mantenerse alerta?», párr. 3-13', '195/0']]},
    {d:2015, vig:true, sub:'Los talentos', c:'El amo ajusta cuentas en la gran tribulación; el esclavo perezoso es una advertencia.',
     t:'El amo viene a ajustar cuentas durante la gran tribulación (antes: en 1919, y la recompensa era más trabajo en la Tierra). El esclavo perezoso es una advertencia, no un grupo de ungidos (antes: los ungidos que no predicaron hacia 1914).',
     por:'Que el amo venga y ajuste cuentas (Mt 25:19) es su venida como Juez, y las otras parábolas también son advertencias.',
     f:[['La Atalaya, 15 de marzo de 2015, «Qué aprendemos de la parábola de los talentos», párr. 11-15 y recuadro', '196/0']]},
   ]},

  // ===================== Otras profecías =====================
  {id:'babilonia', n:'Babilonia la Grande', nc:'Babilonia la Grande', g:'profecias', r:'Ap 17, 18; 1Te 5:3', ap:'s=babilonia',
   p:[
    {d:1879, c:'Las iglesias unidas al mundo son la Babilonia de Apocalipsis 17.',
     t:'Las iglesias unidas al mundo son la «iglesia ramera», la Babilonia de Apocalipsis 17. Los Estudiantes de la Biblia se separan de ellas.',
     f:[['La Atalaya, noviembre de 2016, «Se liberaron de la religión falsa», párr. 2', '20/0']]},
    {d:1963, vig:true, c:'Babilonia la Grande es el conjunto de todas las religiones falsas, no solo la cristiandad.',
     t:'The Watchtower mostró en 1963 (en español, La Atalaya de 1964) que Babilonia la Grande representa al conjunto de las religiones falsas de este mundo, «y no solo a la cristiandad»: «se amplió la aplicación del término “Babilonia la Grande”». Es el imperio mundial de la religión falsa.',
     por:'Un repaso de la historia religiosa y seglar mostró que la influencia de la antigua Babilonia había penetrado «no solo en la cristiandad, sino en todo lugar de la Tierra».',
     f:[['¡El Reino de Dios ya gobierna!, cap. 5, párr. 21', '99/0'], ['Los testigos de Jehová, proclamadores del Reino de Dios, cap. 10, «La luz se hace más brillante»', '99/4']]},
    {d:null, ver:'Hasta 2016', sub:'El cautiverio', c:'El pueblo de Dios estuvo cautivo de Babilonia poco tiempo, en 1918 y 1919.',
     t:'El pueblo de Dios estuvo cautivo de Babilonia la Grande poco tiempo, en 1918 y 1919, en parte por haber predicado con poco entusiasmo durante la Primera Guerra Mundial.',
     f:[['La Atalaya, marzo de 2016, «Preguntas de los lectores»', '199/0'], ['La Atalaya, noviembre de 2016, párr. 5', '20/0']]},
    {d:2016, vig:true, sub:'El cautiverio', c:'El cautiverio duró desde el siglo segundo hasta 1919.',
     t:'El cautiverio duró desde el siglo segundo hasta 1919. En 1914-1918 se predicó con entusiasmo: lo que hizo falta fue refinar al pueblo (Mal 3:1-3), no un cautiverio.',
     por:'Los huesos muy secos de Eze 37 indican mucho tiempo; el trigo y la mala hierba (Mt 13); y la apostasía anunciada (Hch 20:29, 30).',
     f:[['La Atalaya, marzo de 2016, «¿Cuánto tiempo tuvo Babilonia la Grande prisionero al pueblo de Dios?»', '199/0']]},
    {d:2025, vig:true, sub:'El «pensamiento» de Dios (Ap 17:17)', c:'El pensamiento que Dios pone en las naciones es que le den su autoridad a la bestia.',
     t:'El «pensamiento» que Dios pone en el corazón de las naciones (Ap 17:17) es que le den su autoridad a la bestia salvaje. Antes se explicaba que era que destruyeran la religión falsa.',
     por:'Es lo que dice el propio versículo (con Pr 21:1 e Is 44:28).',
     f:[['La Atalaya, noviembre de 2025, pág. 31', '252/0']]},
    {d:2026, vig:true, sub:'«Paz y seguridad»', c:'«Paz y seguridad» puede decirse antes o después de la destrucción de Babilonia: no se sabe.',
     t:'Antes se explicaba que las naciones dirían «paz y seguridad» antes de la destrucción de Babilonia la Grande, justo antes de que empezara la gran tribulación. Ahora se explica que puede ser antes o después de esa destrucción: no se sabe.',
     por:'La religión falsa ha fomentado las guerras (Ap 18:24); hay que ver quiénes son «ellos» en 1Te 5:3; y muchas profecías se entienden después de cumplirse (Jn 12:16).',
     f:[['La Atalaya, febrero de 2026, «¿Cuándo proclamarán las naciones “paz y seguridad”?», págs. 30 y 31', '257/0']]},
   ]},

  {id:'templo', n:'La inspección del templo espiritual', nc:'Inspección del templo', g:'profecias', r:'Mal 3:1-4; Heb 9:9, 24; Ef 2:20-22; Ap 11:1-12', ap:'s=dos-testigos',
   p:[
    {d:null, ver:'Antes de 1971', sub:'Qué es el templo', c:'Los ungidos eran «piedras» que se preparaban para un templo en construcción.',
     t:'El templo de Ef 2:20-22 era el gran templo espiritual, y los ungidos eran «piedras» que se iban preparando para él.',
     f:[['La Atalaya, 15 de julio de 2010, recuadro «El espíritu revela el significado del templo espiritual», pág. 22', '107/0']]},
    {d:1971, a:true, ver:'c. 1971', vig:true, sub:'Qué es el templo', c:'El gran templo espiritual no está en construcción: los ungidos sirven en sus patios.',
     t:'El gran templo espiritual no está en construcción: los ungidos que están en la Tierra sirven en sus patios. Fue alrededor de 1971 (el índice «Aclaración de creencias» pone 1972).',
     por:'Lo que dice Heb 9:9 del tabernáculo como ilustración, y que la resurrección de los ungidos empieza durante la presencia de Cristo (1Te 4:15-17).',
     f:[['La Atalaya, 15 de julio de 2010, pág. 22', '107/0']]},
    {d:null, ver:'Antes de 2013', sub:'La inspección', c:'Jesús inspeccionó el templo espiritual en 1918.',
     t:'Se pensaba que Jesús había inspeccionado el templo espiritual en 1918, por analogía con lo que hizo en la Tierra: limpió el templo tres años y medio después de ser ungido.',
     f:[['La Atalaya, 15 de junio de 1987, «Un tiempo de pruebas y zarandeos», párr. 18-20', '40/0'], ['La Atalaya, 15 de julio de 2013, nota del párr. 6', '180/0']]},
    {d:2013, vig:true, sub:'La inspección', c:'La inspección y limpieza fue de 1914 a principios de 1919.',
     t:'La inspección y la limpieza empezaron en 1914 y duraron hasta principios de 1919: «Antes pensábamos que la inspección de Jesús había tenido lugar en 1918».',
     por:'El artículo no explica por qué cambió la fecha, pero muestra que la inspección abarcó un espacio de tiempo: en el siglo primero Jesús limpió el templo dos veces (Mt 21:12, 13; Jn 2:14-17), la época de la cosecha empezó en 1914, y de 1914 a 1918 hubo pruebas y divisiones (la muerte de Russell en 1916 y, en 1917, la salida de Betel de cuatro de los siete miembros de la junta), «una limpieza en toda regla».',
     f:[['La Atalaya, 15 de julio de 2013, «Estoy con ustedes todos los días», párr. 5-9 y nota', '180/0'], ['La Atalaya, 15 de julio de 2013, «¿Quién es “el esclavo fiel y discreto”?», párr. 7 y 12', '177/6']]},
    {d:2014, vig:true, sub:'Apocalipsis 11', c:'Los 1.260 días de Ap 11 caben entre 1914 y 1919; los dos testigos, los que dirigían la obra.',
     t:'Los 1.260 días y los tres días y medio de Apocalipsis 11 caben en ese mismo periodo, entre 1914 y principios de 1919, sin fechas exactas (antes se fechaban de diciembre de 1914 a junio de 1918). Los dos testigos son los hermanos que dirigían la obra (antes: todos los ungidos), y los tres días y medio son un tiempo corto en la cárcel.',
     f:[['La Atalaya, 15 de noviembre de 2014, «Preguntas de los lectores», págs. 28-30', '2014847'], ['Apocalipsis... ¡se acerca su magnífica culminación!, cap. 25 (la explicación anterior)', '1101988025']]},
   ]},

  {id:'gog', n:'Gog de Magog', nc:'Gog de Magog', g:'profecias', r:'Eze 38, 39; Da 11:40-45; Ap 19:19; Ap 20:7-9', ap:'s=gog-magog',
   nota:'El ajuste de 2015 es sobre el Gog de Ezequiel 38. El «Gog y Magog» de Ap 20:8 (los que se rebelan al final de los 1.000 años) ya se explicaba como ahora en «Apocalipsis... ¡se acerca su magnífica culminación!», cap. 40.',
   p:[
    {d:1932, c:'Gog es uno de los príncipes de la organización de Satanás.',
     t:'El libro Vindicación (1932) explicaba que Gog era «uno de los príncipes en la organización de Satanás».',
     f:[['La Atalaya, 15 de febrero de 1954, «La sociedad del Nuevo Mundo atacada desde el Norte lejano»', '1953721']]},
    {d:1953, c:'Gog es Satanás después de ser expulsado del cielo; Magog, una «región degradada» de la parte invisible.',
     t:'En el discurso «La sociedad del nuevo mundo atacada desde el norte lejano» (asamblea de 1953) se identificó a Gog con Satanás: «Gog es una representación profética del gobernante de todos los siete príncipes demoníacos, a saber, Satanás el Diablo». Magog es una «región degradada de la parte invisible», y el ataque de Gog es el de Satanás contra el pueblo de Dios, por envidia de su prosperidad espiritual. Así se siguió explicando hasta 2015.',
     f:[['La Atalaya, 15 de febrero de 1954, «El ataque por Gog de Magog», párr. 6-11, 19 y 26-27', '1953722'],
        ['La Atalaya, 1 de febrero de 1962, «Valerosos ante el Armagedón del mundo», párr. 20', '1961921'],
        ['Los testigos de Jehová, proclamadores del Reino de Dios, cap. 17', '94/0'],
        ['La Atalaya, 1 de noviembre de 1993, «La victoria final de Miguel, el gran príncipe», párr. 19'], ['La adoración pura de Jehová restaurada al fin, págs. 238-240', '193/0']]},
    {d:2015, vig:true, c:'Gog es una coalición de naciones que atacará al pueblo de Dios en la gran tribulación.',
     t:'Gog es una coalición de naciones que atacará al pueblo de Dios durante la gran tribulación.',
     por:'El cuerpo de Gog será comida para las aves y será enterrado (Eze 39), así que no es un espíritu; y el ataque coincide con Da 11:40, 44, 45 y con Ap 17:14; 19:19.',
     f:[['La adoración pura de Jehová restaurada al fin, págs. 238-240', '193/0'], ['La Atalaya, 15 de mayo de 2015, «Preguntas de los lectores», págs. 29 y 30', '2015364']]},
    {d:2020, vig:true, amplia:true, c:'La coalición se forma después del estallido de la gran tribulación (Da 11:44, 45).',
     t:'Después del estallido de la gran tribulación, los reyes de la tierra forman una coalición, «Gog de la tierra de Magog»; Da 11:44, 45 podría describir ese ataque final contra el pueblo de Dios. Amplía la explicación de 2015 sin cambiarla.',
     f:[['La Atalaya, mayo de 2020, «¿Quién es “el rey del norte” hoy en día?», párr. 13-15', '2020401']]},
   ]},

  {id:'reyes', n:'El rey del norte y el rey del sur', nc:'Rey del norte y del sur', g:'profecias', r:'Da 11, 12',
   nota:'No cambió que en la Antigüedad el rey del norte fuera primero Siria y luego Roma, y el del sur, Egipto (La Atalaya, 1 de noviembre de 1993, párr. 2). La Atalaya de 2020 solo deja de aplicar la profecía a Aureliano y Zenobia (nota b).',
   p:[
    {d:1993, c:'Tras la caída de la Unión Soviética, quién es ahora el rey del norte «no puede asegurarse».',
     t:'Después de la caída de la Unión Soviética, quién es ahora el rey del norte «no puede asegurarse».',
     f:[['La Atalaya, 1 de noviembre de 1993, «Un rey profana el santuario de Jehová», párr. 12', '129/0']]},
    {d:null, ver:'Hasta 2020', sub:'Los siglos intermedios', c:'La rivalidad siguió a lo largo de los siglos: en el siglo III, Aureliano y Zenobia.',
     t:'La rivalidad entre los dos reyes seguía de forma continua a lo largo de los siglos: en el siglo III, el rey del norte fue el emperador Aureliano (270-275 e.c.) y el del sur, la reina Zenobia (267-272 e.c.), según el libro «Prestemos atención a las profecías de Daniel» (caps. 13, «Dos reyes en conflicto», y 14, «Los dos reyes cambian de identidad»).',
     f:[['La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», nota b', '2020400'],
        ['Prestemos atención a las profecías de Daniel, caps. 13 y 14', 'https://wol.jw.org/es/wol/publication/r4/lp-s/dp']]},
    {d:2018, vig:true, c:'El Cuerpo Gobernante identifica a Rusia y sus aliados como el rey del norte.',
     t:'En 2017 Rusia prohibió la obra, encarceló a hermanos, prohibió las publicaciones (incluida la Traducción del Nuevo Mundo) y se apoderó de la sucursal y de los Salones del Reino. «Tras estos sucesos, en el 2018 el Cuerpo Gobernante identificó a Rusia y sus aliados como el rey del norte».',
     f:[['La Atalaya, mayo de 2020, «¿Quién es “el rey del norte” hoy en día?», párr. 9', '2020401']]},
    {d:2020, vig:true, c:'Solo hay rey del norte y del sur cuando influyen en el pueblo de Dios; no los hubo entre el siglo II y el XIX.',
     t:'Para ser el rey del norte o el del sur, un gobierno tiene que influir directamente en el pueblo de Dios, mostrar con sus acciones que odia a Jehová y a su pueblo, y luchar contra el rey rival. Entre el siglo segundo y finales del siglo diecinueve no hubo un pueblo de Dios organizado, así que en ese tiempo no hubo reyes del norte y del sur. Desde 1870, el rey del sur es Gran Bretaña y después la alianza de Gran Bretaña y Estados Unidos, que seguirá existiendo hasta Armagedón; el rey del norte es Alemania (desde 1871), la Alemania nazi, la Unión Soviética y sus aliados después de la Segunda Guerra Mundial y, hoy, Rusia y sus aliados.',
     por:'Desde el año 33 el pueblo de Dios son los discípulos de Jesús, no Israel (Hch 2:1-4; Ro 9:6-8; Gál 6:15, 16), y el trigo y la mala hierba (Mt 13). El artículo dice que es «lógico cambiar nuestra manera de entender una parte de la profecía».',
     f:[['La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 3-16 y notas b y c', '2020400'],
        ['La Atalaya, mayo de 2020, «¿Quién es “el rey del norte” hoy en día?», párr. 3-12', '2020401']]},
   ]},

  {id:'ageo', n:'Las «cosas valiosas» de las naciones', nc:'Las cosas valiosas (Ag 2:7)', g:'profecias', r:'Ag 2:7-9; Is 2:2-4; Miq 4:1, 2',
   p:[
    {d:1886, ver:'1886 y 1931', sub:'Quiénes son', c:'«Las cosas deseables» de Ag 2:7 se aplicaban a Cristo.',
     t:'Publicaciones de 1886 y de 1931 aplicaban «las cosas deseables» de Ag 2:7 a Cristo.',
     f:[['La Atalaya, 1 de abril de 1954, «Llenando la Casa de gloria», párr. 22-24', '1953766']]},
    {d:1953, vig:true, sub:'Quiénes son', c:'Las «cosas deseables» son las personas de buena voluntad de las naciones que se unen a los ungidos.',
     t:'En el discurso «Llenando la casa de gloria» (26 de julio de 1953, estadio Yanqui de Nueva York) se explicó que las «cosas deseables» son las personas de buena voluntad de todas las naciones, aunque sean pobres o humildes, que aceptan el mensaje del Reino y se unen al resto ungido para proclamarlo: «son las cosas más selectas que las naciones tienen». Ante el público del estadio se dijo: «las cosas deseables de las naciones ya han venido». Se sigue explicando así: son personas de todas las naciones que vienen a adorar a Jehová.',
     f:[['La Atalaya, 1 de abril de 1954, «Llenando la Casa de gloria», párr. 32-35', '1953766'], ['Los testigos de Jehová, proclamadores del Reino de Dios, cap. 17', '93/0'],
        ['La Atalaya, 1 de noviembre de 1993, párr. 20'], ['La Atalaya, 1 de febrero de 2006, párr. 19', '37/0']]},
    {d:2006, sub:'Qué las atrae', c:'No las atrae la sacudida de las naciones, sino la predicación del Reino, que es lo que sacude a las naciones.',
     t:'«Las personas de buen corazón se sienten atraídas a la adoración verdadera, pero no porque se meza a las naciones». La predicación del Reino «cumple un propósito doble»: sacude a las naciones, que la ven como una amenaza, y atrae a esas personas, porque «lo que las atrae a Jehová y a su adoración es la misma actividad que sacude a las naciones».',
     f:[['La Atalaya, 15 de mayo de 2006, «Preguntas de los lectores», pág. 31', '2006368']]},
    {d:2021, vig:true, sub:'Qué las atrae', c:'La sacudida de las naciones hace que «las cosas valiosas» vengan a adorar a Jehová.',
     t:'«La sacudida simbólica que predijo Ageo produce un efecto positivo en algunas personas»: «las cosas valiosas» (las personas de buen corazón) vienen a adorar a Jehová. Una nota del artículo dice que es «un cambio en nuestra manera de explicar este pasaje» y remite a la explicación de 2006.',
     por:'Ag 2:7-9 leído junto con Is 2:2-4 y Miq 4:1, 2 («en los últimos días»).',
     f:[['La Atalaya, septiembre de 2021, «Sacudiré todas las naciones», párr. 7 y 10 y notas', '226/0']]},
   ]},

  // ===================== La esperanza y la resurrección =====================
  {id:'gran-muchedumbre', n:'La «gran muchedumbre» y las «otras ovejas»', nc:'Gran muchedumbre', g:'esperanza', r:'Ap 7:9-17; Jn 10:16; Ap 5:10; Ap 22:17; Jn 6:51-56', ap:'s=gran-muchedumbre',
   p:[
    {d:1884, sub:'Las otras ovejas', c:'Las otras ovejas (Jn 10:16) vivirán en la Tierra; se creía que se recogerían con los ungidos ya en el cielo.',
     t:'Se explicó que las «otras ovejas» de Jn 10:16 son personas que tendrán la oportunidad de vivir en la Tierra. Según la publicación, «lo que sí entendieron bien es que las otras ovejas no eran simplemente cristianos gentiles», como decían los comentaristas de la cristiandad; pero se pensaba que se recogerían después de que los ungidos recibieran su recompensa celestial.',
     f:[['La Atalaya, 1 de febrero de 1995, «Una gran muchedumbre de adoradores verdaderos, ¿de dónde vienen?», párr. 7 y 9', '27/0']]},
    {d:null, ver:'Antes de 1935', c:'La gran muchedumbre iría al cielo como una clase secundaria, sin reinar.',
     t:'La gran muchedumbre iría al cielo como una clase secundaria: cristianos menos fieles, que estarían «delante del trono» pero no reinarían. Los que vivirían en la Tierra aprenderían las normas de Jehová durante el Milenio.',
     f:[['La Atalaya, septiembre de 2019, «“¡Miren!, una gran muchedumbre”», párr. 4-8 y 11', '68/2'], ['¡El Reino de Dios ya gobierna!, cap. 2, nota']]},
    {d:1932, sub:'La clase de Jonadab', c:'Jonadab prefigura a un grupo que vivirá en la Tierra y será protegido en Armagedón.',
     t:'Se explicó que Jonadab (Jehonadab), que se unió a Jehú en su lucha contra la adoración falsa (2Re 10:15-17), representa a un grupo de hoy que vivirá en la Tierra y será protegido durante Armagedón: «Jehonadab representó o prefiguró a la clase de personas que ahora están en la Tierra». En 1935 se vio que ese grupo es la gran muchedumbre.',
     f:[['¡El Reino de Dios ya gobierna!, cap. 5, párr. 16', '60/0'], ['Apocalipsis... ¡se acerca su magnífica culminación!, cap. 20, párr. 4', '60/3']]},
    {d:1932, vig:true, sub:'La predicación', c:'La invitación a decir «¡Ven!» no se limita a los ungidos: las otras ovejas también predican.',
     t:'La Torre del Vigía de noviembre de 1932 animó a los ungidos a invitar a todos los que quisieran a participar en la proclamación de las buenas nuevas (Ap 22:17): «No tienen que ser ungidos por el Señor para declarar el mensaje del Señor». En 1934 se explicó que los que repiten la invitación fueron prefigurados por Jehonadab, y en 1935, que son la gran muchedumbre.',
     f:[['La Atalaya, 15 de febrero de 2010, «“El espíritu y la novia siguen diciendo: ‘¡Ven!’”», párr. 8-10', '62/0']]},
    {d:1934, vig:true, c:'Quien espera vivir en la Tierra debe bautizarse.',
     t:'Quien tiene la esperanza de vivir en la Tierra debe bautizarse.',
     f:[['La Atalaya, 15 de agosto de 2009, «La vida eterna en la Tierra: resurge la esperanza», párr. 17', '64/0']]},
    {d:1935, vig:true, c:'Son las otras ovejas que sobreviven a la gran tribulación y vivirán para siempre en la Tierra.',
     t:'En el discurso «La grande muchedumbre» (Washington) se explicó que son «otras ovejas» que sobreviven a la gran tribulación y vivirán para siempre en la Tierra. Miles dejaron de tomar el pan y el vino de la Conmemoración.',
     por:'«Delante del trono» tiene un sentido figurado; reinar en el cielo solo se promete a los 144.000 (Ap 5:10); las naciones se juzgan en la Tierra (Mt 25:31, 32); la muchedumbre «sale de la gran tribulación» (Ap 7:14); y hay que prepararse antes del Milenio (Lu 21:34-36).',
     f:[['La Atalaya, enero de 2021, «La gran muchedumbre de otras ovejas alaba a Dios y a Cristo», párr. 1-5', '68/0'], ['La Atalaya, septiembre de 2019, párr. 9-12', '68/2']]},
    {d:1937, vig:true, sub:'Las responsabilidades', c:'Las otras ovejas pueden ocupar puestos de responsabilidad en la congregación.',
     t:'«Cuando en 1937 empezó a aumentar la cantidad de estas personas» y se vio su celo, se les pidió que ayudaran a supervisar las congregaciones. Se recordó que la organización es de Jehová, no de un hombre, y que no debe haber división entre los ungidos y las otras ovejas, que forman «un solo rebaño» (Jn 10:16).',
     f:[['Los testigos de Jehová, proclamadores del Reino de Dios, cap. 15', '73/0'], ['La Atalaya, 15 de junio de 1987, «Pruebas y zarandeos en nuestros tiempos», párr. 9', '1987444']]},
    {d:1985, vig:true, sub:'Declarados justos', c:'Las otras ovejas son declaradas justas como amigos de Dios.',
     t:'Se entendió que, sobre la base del sacrificio de Jesús, «se declara justos como amigos de Dios a los cristianos de las otras ovejas» que tienen la esperanza de sobrevivir a Armagedón, y lo que significa ser declarados justos «para vida» (Ro 5:18; Snt 2:23).',
     f:[['La Atalaya, 1 de julio de 1995, «“El Israel de Dios” y la “gran muchedumbre”», párr. 5', '114/2'], ['La Atalaya, 15 de febrero de 2006, «Caminemos en la senda de la iluminación progresiva», párr. 18', '114/0']]},
    {d:null, ver:'Antes de 1986', sub:'Juan 6:53', c:'Lo que dice Jn 6:53 de comer la carne de Jesús y beber su sangre se aplicaba solo a los ungidos.',
     t:'Se entendía que Jn 6:53 se refería solo a los ungidos que van al cielo: «Por muchos años hemos explicado que estas palabras aplican solo a los cristianos ungidos».',
     f:[['La Atalaya, 15 de febrero de 1986, «Preguntas de los lectores»', '116/4']]},
    {d:1986, vig:true, sub:'Juan 6:53', c:'También la gran muchedumbre participa en sentido figurado de la carne y la sangre de Jesús: ejerce fe en su sacrificio.',
     t:'Tanto los ungidos como la gran muchedumbre deben participar en sentido figurado de la carne y la sangre de Jesús, es decir, ejercer fe en su sacrificio (Jn 6:51-56). «Esa provisión no es solo para los coherederos de Jesús».',
     por:'Un estudio más profundo mostró que Jn 6:53 «tiene una aplicación más amplia»: Jesús lo dijo en otro contexto y un año antes de instituir la Cena del Señor, que sí se relaciona con los ungidos.',
     f:[['La Atalaya, 15 de febrero de 1986, «El “pan de la vida” al alcance de todos», párr. 10 y 12', '116/2'],
        ['La Atalaya, 15 de febrero de 1986, «Preguntas de los lectores»', '116/4'],
        ['La Atalaya, 15 de junio de 1987, «Pruebas y zarandeos en nuestros tiempos», párr. 13', '116/0']]},
   ]},

  {id:'resurreccion', n:'Quiénes resucitarán', nc:'Quiénes resucitarán', g:'esperanza', r:'Jn 5:28, 29; Hch 24:15; Da 12:2; Mt 11:20-24; Jud 7',
   p:[
    {d:null, ver:'Antes de 1964', c:'Mt 11:20-24 indicaba destrucción eterna para Corazín, Betsaida y Capernaum.',
     t:'Se entendía que Mt 11:20-24 indicaba destrucción eterna para Corazín, Betsaida y Capernaum.',
     f:[['La Atalaya, 1 de junio de 1988, «Preguntas de los lectores»', '122/0']]},
    {d:1964, ver:'1964-1965', vig:true, c:'Todos los que están en el Hades resucitarán y serán juzgados según sus hechos.',
     t:'Todos los que están en el Hades o Seol serán resucitados y juzgados según sus hechos (Ap 20:13). En 1965 se entendió mejor la resurrección en la Tierra y quiénes se beneficiarían de ella.',
     f:[['La Atalaya, 1 de junio de 1988, «Preguntas de los lectores»', '122/0'], ['La Atalaya, 15 de mayo de 1986, párr. 18', '101/0']]},
    {d:1988, c:'Los de Sodoma y Gomorra no resucitarán.',
     t:'Los de Sodoma y Gomorra no resucitarán: lo que dijo Jesús en Mt 11:20-24 es una hipérbole, Jud 7 habla de un castigo eterno y su destrucción es un modelo del fin.',
     f:[['La Atalaya, 1 de junio de 1988, «Preguntas de los lectores»', '122/0']]},
    {d:2022, vig:true, sub:'Juan 5:29', c:'Jn 5:29 habla de lo que hicieron antes de morir, no de lo que harán al resucitar.',
     t:'En Jn 5:29, lo de hacer cosas buenas o malas se refiere a lo que hicieron antes de morir (antes: a lo que harían después de resucitar), y «juicio» no es necesariamente una condena.',
     por:'El verbo está en pasado, y la muerte borra el pecado (Ro 6:7).',
     f:[['La Atalaya, septiembre de 2022, «¿Está su nombre en el “libro de la vida”?», párr. 13-16 y nota', '234/0']]},
    {d:2022, vig:true, sub:'Daniel 12:2', c:'Da 12:2 es una resurrección literal en el nuevo mundo.',
     t:'Da 12:2 habla de una resurrección literal en el nuevo mundo (antes: de un despertar espiritual de los siervos de Dios en los últimos días).',
     por:'El «polvo» equivale a la Tumba (Job 17:16).',
     f:[['La Atalaya, septiembre de 2022, «Se lleva “a muchos a la justicia”», párr. 6 y nota', '233/0']]},
    {d:2024, vig:true, sub:'Sodoma y Gomorra', c:'Ya no se afirma que los de Sodoma y Gomorra no resucitarán: no se sabe.',
     t:'Ya no se afirma que los de Sodoma y Gomorra no resucitarán: «En el pasado, dijimos que esas personas no iban a resucitar». Tampoco se sabe de los del Diluvio, las naciones de Canaán, los 185.000 asirios ni Salomón. Sí se afirma que Judas Iscariote no resucitará (Mr 14:21).',
     por:'No sabemos si todos oyeron el mensaje (Gé 19:4; 2Pe 2:5, 7); Jud 7 habla de las ciudades como advertencia; y lo que dijo Jesús en Mt 10:15 y 11:24 puede entenderse al pie de la letra (como Mt 12:41).',
     f:[['La Atalaya, mayo de 2024, «Confiemos en “el Juez de toda la tierra” y en su misericordia», párr. 5-16', '245/0']]},
   ]},

  // ===================== Conducta y adoración =====================
  {id:'autoridades', n:'Las «autoridades superiores» y la neutralidad', nc:'Autoridades superiores', g:'conducta', r:'Ro 13:1-7; Tit 3:1; 1Pe 2:13, 17; Hch 5:29; Lu 20:25',
   p:[
    {d:1886, c:'Las autoridades superiores son las autoridades humanas; se las obedece salvo contra la ley de Dios.',
     t:'Russell explicó que las «autoridades superiores» son las autoridades humanas: hay que obedecer las leyes y pagar impuestos, salvo cuando choquen con las leyes de Dios.',
     f:[['La Atalaya, 1 de mayo de 1996, «Dios y el César», párr. 12', '29/0']]},
    {d:1914, ver:'1914-1915', c:'No se entendía bien la neutralidad; en 1915 se sugirió no alistarse.',
     t:'Los primeros Estudiantes de la Biblia pensaban que, si los reclutaban en tiempo de guerra, debían vestir el uniforme, llevar un arma e ir al frente y, «en el peor de los casos», «disparar al aire». No se entendía bien la neutralidad: algunos se alistaron y otros pidieron un servicio no combatiente. En septiembre de 1915, The Watch Tower sugirió no alistarse.',
     por:'Lo que dijo Jesús de los que toman la espada (Mt 26:52).',
     f:[['La Atalaya, agosto de 2016, pág. 32, nota', '33/0'], ['¡El Reino de Dios ya gobierna!, cap. 5, párr. 22'], ['La Atalaya, 15 de mayo de 1995, «Destellos de luz: grandes y pequeños (parte 2)», párr. 4', '1995365']]},
    {d:1929, c:'Las autoridades superiores son Jehová y Jesús.',
     t:'Las «autoridades superiores» son Jehová y Jesús.',
     por:'Había leyes que prohibían lo que Dios manda; así se mantuvo la neutralidad.',
     f:[['La Atalaya, 1 de mayo de 1996, párr. 13', '29/0'], ['¡El Reino de Dios ya gobierna!, cap. 5, párr. 23', '55/0']]},
    {d:1935, vig:true, sub:'La bandera', c:'Saludar la bandera es más que un formalismo: se la respeta, pero no se le rinde homenaje.',
     t:'Se comprendió que saludar la bandera era más que un formalismo: se la respeta, pero no se le rinde homenaje (Éx 20:4, 5; 1Jn 5:21).',
     f:[['La Atalaya, 15 de febrero de 2006, párr. 14'], ['La Atalaya, 1 de mayo de 1996, párr. 6', '70/0']]},
    {d:1939, vig:true, sub:'La guerra', c:'Durante la Segunda Guerra Mundial: no colaborar de ninguna forma con el ejército.',
     t:'Durante la Segunda Guerra Mundial se explicó que no hay que colaborar de ninguna forma con el ejército.',
     f:[['¡El Reino de Dios ya gobierna!, cap. 5, párr. 23', '77/0']]},
    {d:1962, vig:true, c:'Las autoridades superiores vuelven a ser los gobiernos humanos, con una sujeción relativa.',
     t:'Las «autoridades superiores» vuelven a ser los gobiernos humanos, pero la sujeción es relativa: no se les obedece si mandan desobedecer a Dios.',
     por:'Al traducir para la Traducción del Nuevo Mundo Ro 13, Tit 3:1 y 1Pe 2:13 se vio que se refieren a las autoridades humanas; y Lu 20:25 y Hch 5:29.',
     f:[['La Atalaya, 1 de mayo de 1996, párr. 14 y 15', '29/0'], ['¡El Reino de Dios ya gobierna!, cap. 5, párr. 24', '98/0']]},
    {d:1983, vig:true, sub:'Las armas', c:'No es aconsejable tener un arma de fuego para defenderse de otras personas.',
     t:'«No es aconsejable que los cristianos lleven, o tengan en su hogar o en otro sitio, un arma de fuego» para usarla contra agresores o intrusos, ni que aprendan artes marciales: el cristiano busca su protección en la paz y en la confianza en Jehová, y puede pedir protección a las autoridades (Ro 13:1, 4). Donde la ley lo permite, algunos tienen un arma para protegerse de los animales o para cazar, pero no por deporte. El artículo trata también los empleos en los que hay que llevar armas.',
     por:'El cristiano busca la paz (Is 2:4; 1Pe 3:11), y «el que se prepara para la violencia, invita la violencia». El artículo menciona también los accidentes con armas de defensa propia.',
     f:[['La Atalaya, 1 de noviembre de 1983, «“Busque la paz y vaya en pos de ella”», párr. 8-19', '1983528'],
        ['La Atalaya, 15 de febrero de 2006, «Caminemos en la senda de la iluminación progresiva», párr. 20', '112/0']]},
    {d:1996, vig:true, sub:'El servicio civil', c:'El servicio civil en lugar del militar es una decisión de conciencia.',
     t:'Hacer un servicio civil en lugar del militar es una decisión de conciencia de cada cristiano.',
     f:[['La Atalaya, 1 de mayo de 1996, «Paguemos al César las cosas del César», párr. 14-21', '136/2']]},
   ]},

  {id:'sangre', n:'La sangre', nc:'La sangre', g:'conducta', r:'Gé 9:3-6; Le 17:10-14; Dt 12:16, 23-25; Hch 15:28, 29',
   p:[
    {d:null, ver:'Antes de 1944', c:'Algunos Estudiantes de la Biblia pensaban que Hch 15:28, 29 era solo para los cristianos judíos.',
     t:'Algunos Estudiantes de la Biblia pensaban que la prohibición de comer sangre de Hch 15:28, 29 «era aplicable únicamente a los cristianos judíos». La publicación explica que Hch 21:25 muestra que el mandato se dio también a los creyentes de las naciones.',
     f:[['La Atalaya, 15 de mayo de 1995, «Destellos de luz: grandes y pequeños (parte 2)», párr. 10', '87/6']]},
    {d:1944, vig:true, c:'Aceptar una transfusión equivale a comer sangre.',
     t:'Se explicó que «recibir una transfusión de sangre equivalía, en realidad, a comer sangre» (en español salió en La Atalaya del 15 de abril de 1945).',
     por:'Las transfusiones se habían generalizado: los médicos las usaban desde el siglo diecinueve, en 1937 se crearon los bancos de sangre y la Segunda Guerra Mundial les dio un gran impulso.',
     f:[['¡El Reino de Dios ya gobierna!, cap. 11, párr. 14 y 15', '86/2']]},
    {d:1945, vig:true, amplia:true, c:'Se explica la postura: la ley dada a Noé, abstenerse de sangre y su único uso aprobado.',
     t:'Se explicó la postura con más detalle: la prohibición se dio a Noé (Gé 9:3-6), los cristianos deben abstenerse de sangre (Hch 15:28, 29) y su único uso aprobado era el sacrificio (Le 17:11, 12; Heb 9:22).',
     f:[['Los testigos de Jehová, proclamadores del Reino de Dios, cap. 13', '97/0'], ['La Atalaya, 15 de febrero de 2006, párr. 15']]},
    {d:2000, vig:true, c:'No a la sangre ni a sus cuatro componentes principales; las fracciones, a la conciencia.',
     t:'No se acepta la sangre completa ni sus cuatro componentes principales (glóbulos rojos, glóbulos blancos, plaquetas y plasma); las fracciones quedan a la conciencia de cada uno. Tampoco se guarda la propia sangre para transfundirla después, porque la sangre se debe derramar (Le 17:13; Dt 12:16, 24); otros procedimientos con la propia sangre quedan a la conciencia.',
     f:[['La Atalaya, 15 de junio de 2000, «Preguntas de los lectores»', '142/2'], ['La Atalaya, 15 de octubre de 2000, «Preguntas de los lectores»', '143/0']]},
   ]},

  {id:'celebraciones', n:'Las celebraciones y la cruz', nc:'Fiestas y la cruz', g:'conducta', r:'1Co 10:14; 1Jn 5:21; Jn 17:14-16',
   nota:'Entre 1928 y 1946 también se explicó por qué no celebrar la Pascua Florida, San Valentín, los cumpleaños y el Año Nuevo (¡El Reino de Dios ya gobierna!, cap. 10, recuadro «Razones para evitar otras fiestas»). La publicación no dice que antes se celebraran, así que no se presentan aquí como cambios.',
   p:[
    {d:1881, ver:'1881-1926', c:'Se sabía que la Navidad tenía raíces paganas, pero se seguía celebrando; la cruz era un buen símbolo.',
     t:'Ya se sabía que la Navidad tenía raíces paganas y que Jesús no nació el 25 de diciembre, pero se seguía celebrando (en Betel, hasta 1926). La cruz se veía como un símbolo adecuado: se usaba la insignia de la cruz y la corona, que salió en la portada de The Watch Tower desde 1891.',
     f:[['¡El Reino de Dios ya gobierna!, cap. 10, párr. 8 y 12', '53/0']]},
    {d:1927, vig:true, c:'La Navidad es una fiesta pagana que Cristo no mandó celebrar.',
     t:'La Navidad es una fiesta pagana que Cristo no mandó celebrar (The Golden Age, 14 de diciembre de 1927); en Betel ya no se celebró.',
     f:[['¡El Reino de Dios ya gobierna!, cap. 10, párr. 9', '53/0'], ['La Atalaya, mayo de 2023, cronología «Jehová purifica a su pueblo poco a poco»', '48/0']]},
    {d:1928, ver:'1928-1936', vig:true, c:'La insignia de la cruz se deja; en 1936: Jesús murió en un madero, no en una cruz.',
     t:'En 1928 se dijo que la insignia de la cruz y la corona era «innecesaria» e «inaceptable» (asamblea de Detroit); en 1933 se llamó ídolo a la cruz; en 1934 se explicó que era de origen pagano; y en 1936, que Jesús murió en un madero, no en una cruz (libro Riquezas).',
     por:'La idolatría (1Co 10:14) y el sentido de la palabra griega staurós.',
     f:[['¡El Reino de Dios ya gobierna!, cap. 10, párr. 12-14 y recuadro', '71/0']]},
   ]},
];
