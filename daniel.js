/* ===================== DANIEL EN GRÁFICOS =====================
   Datos de daniel.html. Todo el contenido sale de las publicaciones de los testigos de Jehová
   (wol.jw.org): sobre todo «Prestemos atención a las profecías de Daniel» (1999), con los ajustes
   de La Atalaya (15 de junio de 2012 y mayo de 2020), y «Apocalipsis... ¡se acerca su magnífica
   culminación!». Las citas bíblicas son literales de la Traducción del Nuevo Mundo (2019).

   EL CUADRO DE CORRESPONDENCIAS
   Cada columna es una profecía y cada fila, un gobierno. Poner en la misma fila los símbolos de
   profecías distintas es interpretación de las publicaciones (la Biblia solo identifica algunos:
   el rey de Babilonia en Da 2:37, 38; el reino del Dios del cielo en Da 2:44; Media y Persia en
   Da 8:20; Grecia en Da 8:21, 22, y Persia en Da 11:2), así que las
   filas solo se ven con «Mostrar lo que no está en la Biblia». Sin esa opción, cada profecía se
   muestra sola, en el orden del texto.

   DN_LIBROS   abreviatura → [número del libro, nombre] (los mismos números que LIBROS de apocalipsis.js).

   DN_COLUMNAS las profecías, en orden:
     id      'da2', 'da7', 'da8', 'da11', 'ap'.
     n       el nombre («Daniel 7»); s, lo que se ve, con las palabras de la TNM («Las cuatro bestias»).
     r       los versículos de la profecía.
     cuando  {b, r}: cuándo la recibió, con una cita literal (bíblico).
     exp     {b, r}: quién la explica o lo que dice de ella el propio texto (bíblico).
     nl      opcional: id del tema de nueva-luz.js con los ajustes de esa profecía.

   DN_FILAS    los gobiernos, en orden (las filas solo se ven con la interpretación):
     id      'egipto', 'asiria'… ('gobiernos', todos los gobiernos humanos, que solo salen en
             Apocalipsis; 'norte', los reyes del norte del tiempo del fin que no son potencias
             mundiales; 'reino', Dios y su Reino).
     n       el nombre; nc, el nombre corto para la cabecera de la fila.
     an      cuándo, según las publicaciones (texto corto).
     p       opcional: id de la potencia en PEOPLE (datos.js), para enlazar con la línea de tiempo.
     g       el grupo de filas: 'pot' (las siete potencias), 'fin' (otros gobiernos) o 'reino'.
     i       lo que dicen las publicaciones de la fila en conjunto {t, f, u}.

   DN_CELDAS   los símbolos. Puede haber varios en la misma fila y columna, y filas sin nada en
               una columna (Daniel 2 empieza en Babilonia).
     f, c    la fila y la columna.
     o       el orden en que aparece en el texto de esa profecía (1, 2, 3… dentro de la columna).
     s       el nombre del símbolo con las palabras del texto («Un león con alas de águila»).
     b, r    lo que dice el texto: cita literal y corta de la TNM, entre «», y su referencia (bíblico).
     bx      opcional: {t, r}, lo que explica la propia Biblia (cita literal + referencia).
     i       la interpretación de las publicaciones: c (resumen para la celda, 50 letras como
             mucho), t (la explicación), f (la publicación), u (número de documento de wol o
             dirección de jw.org) y, si se ajustó después del libro, cambio (qué cambió y desde
             cuándo). Solo se ve con «Mostrar lo que no está en la Biblia».
     nb      true si la propia Biblia dice qué gobierno es (en bx): esa celda lleva 📖 en el cuadro.
     gr      opcional: el nombre de un grupo de símbolos que el texto no distingue entre sí («Las 7
             cabezas»). Van seguidos, dicen lo mismo en b, r y bx, y sin la interpretación se
             muestran como uno solo.
     m       opcional, en Daniel 2: el material ('oro', 'plata', 'cobre', 'hierro', 'barro', 'piedra').
     ap      opcional: id del símbolo en apocalipsis.js (enlace a «Apocalipsis en gráficos»).
     nl      opcional: id del tema de nueva-luz.js, si no es el de la columna.

   «LOS DOS REYES» (DN_DA11, DN_REYES y DN_REYES_HUECOS) se explica más abajo, sobre sus datos.

   Después de cambiar este archivo, ejecuta: node herramientas/validar-daniel.cjs */

const DN_LIBROS = {
  'Da':[27, 'Daniel'], 'Mt':[40, 'Mateo'], 'Ap':[66, 'Apocalipsis'],
};

const DN_COLUMNAS = [
  {id:'da2', n:'Daniel 2', s:'La estatua del sueño', r:'Da 2:31-45', nl:'imagen-daniel',
   cuando:{b:'«En el segundo año de su reinado, Nabucodonosor tuvo varios sueños»', r:'Da 2:1'},
   exp:{b:'«Este es el sueño, y ahora le diremos su interpretación al rey»', r:'Da 2:36'}},
  {id:'da7', n:'Daniel 7', s:'Las cuatro bestias', r:'Da 7:1-28',
   cuando:{b:'«En el primer año del rey Belsasar de Babilonia, Daniel tuvo un sueño y visiones»', r:'Da 7:1'},
   exp:{b:'«Estas cuatro bestias enormes son cuatro reyes que surgirán de la tierra»', r:'Da 7:17'}},
  {id:'da8', n:'Daniel 8', s:'El carnero y el macho de las cabras', r:'Da 8:1-27',
   cuando:{b:'«En el tercer año del reinado del rey Belsasar, yo, Daniel, tuve una visión»', r:'Da 8:1'},
   exp:{b:'«Gabriel, haz que él entienda lo que vio»', r:'Da 8:16'}},
  {id:'da11', n:'Daniel 11', s:'El rey del norte y el rey del sur', r:'Da 11:1–12:1', nl:'reyes',
   cuando:{b:'«En el tercer año del rey Ciro de Persia, Daniel […] recibió una revelación»', r:'Da 10:1'},
   exp:{b:'«El mensaje era verdadero y trataba de un gran conflicto»', r:'Da 10:1'}},
  {id:'ap', n:'Apocalipsis 13 y 17', s:'Las bestias salvajes', r:'Ap 13:1-18; Ap 17:3-18',
   cuando:{b:'«Yo, Juan, […] estuve en la isla llamada Patmos»', r:'Ap 1:9'},
   exp:{b:'«Yo te contaré el misterio de la mujer y de la bestia salvaje que la lleva»', r:'Ap 17:7'}},
];

const DN_FILAS = [
  {id:'egipto', n:'Egipto', nc:'Egipto', g:'pot', p:'potencia-egipto', an:'Hasta 1513 a.e.c.',
   i:{t:'Solo sale en Apocalipsis, como la primera de las 7 cabezas. La estatua de Daniel 2 «solo simboliza a las cinco [potencias] que gobernaron desde los días de Daniel en adelante y que tuvieron una relación destacada con el pueblo de Dios», y las bestias de Daniel 7 también son potencias de esos días en adelante; Egipto y Asiria fueron antes.',
      f:'La Atalaya, 15 de junio de 2012, «Preguntas de los lectores», pág. 19; La Atalaya, mayo de 2022, recuadro «Cuatro bestias enormes»', u:'2012447'}},
  {id:'asiria', n:'Asiria', nc:'Asiria', g:'pot', p:'potencia-asiria', an:'Hasta 632 a.e.c.',
   i:{t:'Solo sale en Apocalipsis, como la segunda de las 7 cabezas, por la misma razón que Egipto: las profecías de Daniel empiezan en Babilonia, en los días de Daniel.',
      f:'La Atalaya, 15 de junio de 2012, «Preguntas de los lectores», pág. 19, y «Jehová es “un Revelador de secretos”», párr. 8', u:'2012447'}},
  {id:'babilonia', n:'Babilonia', nc:'Babilonia', g:'pot', p:'potencia-babilonia', an:'607–539 a.e.c.',
   i:{t:'Es la primera potencia de Daniel 2 y Daniel 7: al destruir Jerusalén en 607 a.e.c. derribó el reino típico de Dios, y desde entonces las potencias de la estatua podían dominar sin su interferencia. En Daniel 8 (en el tercer año de Belsasar) no tiene un símbolo propio: según el libro sobre Daniel, es una de las bestias que no pudieron hacer frente al carnero (Da 8:4).',
      f:'Prestemos atención a las profecías de Daniel, cap. 4, párr. 8, y cap. 10, párr. 7', u:'1101999023'}},
  {id:'medopersia', n:'Medopersia', nc:'Medopersia', g:'pot', p:'potencia-medopersia', an:'539–331 a.e.c.',
   i:{t:'Sale en las cuatro profecías: la plata, el oso, el carnero (la propia Biblia la nombra en Da 8:20) y la 4.ª cabeza. Liberó al pueblo de Dios de Babilonia, pero en los días de Ester estuvo a punto de exterminarlo.',
      f:'La Atalaya, 15 de junio de 2012, «Jehová es “un Revelador de secretos”», párr. 12 y 13', u:'2012442'}},
  {id:'grecia', n:'Grecia', nc:'Grecia', g:'pot', p:'potencia-grecia', an:'331–30 a.e.c.',
   i:{t:'Sale en las cuatro profecías: el cobre, el leopardo, el macho de las cabras (la propia Biblia la nombra en Da 8:21) y la 5.ª cabeza. Según el libro sobre Daniel, tanto las cuatro cabezas del leopardo como los cuatro cuernos del macho son los cuatro generales que se repartieron el imperio de Alejandro.',
      f:'Prestemos atención a las profecías de Daniel, cap. 9, párr. 14, y cap. 10, párr. 12; La Atalaya, 15 de junio de 2012, «Jehová es “un Revelador de secretos”», párr. 14 y 15', u:'1101999028'}},
  {id:'roma', n:'Roma', nc:'Roma', g:'pot', p:'potencia-roma', an:'Desde 30 a.e.c.',
   i:{t:'Sale en Daniel 2 (las piernas de hierro), Daniel 7 (la cuarta bestia y sus 10 cuernos) y Apocalipsis (la 6.ª cabeza, la que «es»). En Daniel 8 no tiene símbolo: el cuerno pequeño salió de uno de los cuatro cuernos, el que Roma conquistó, pero no es Roma, porque dejó de existir antes del tiempo del fin. La séptima potencia sale de ella: el hierro de las piernas llega hasta los pies, y el cuerno pequeño sale de la cuarta bestia.',
      f:'Prestemos atención a las profecías de Daniel, cap. 10, párr. 16; La Atalaya, 15 de junio de 2012, «Preguntas de los lectores», pág. 19', u:'1101999029'}},
  {id:'angloamericana', n:'Potencia angloamericana', nc:'Angloamericana', g:'pot', p:'potencia-angloamericana', an:'Desde 1914',
   i:{t:'Las profecías la describen de varias maneras: los pies de hierro y barro (Da 2), el cuerno pequeño que sale de la cuarta bestia (Da 7), la séptima cabeza y la bestia de dos cuernos (Ap 13), el falso profeta (Ap 19:20) y el rey del sur (Da 11). El libro sobre Daniel también la ve en el cuerno pequeño de Da 8, y La Atalaya de mayo de 2022 le aplica Da 8:24. Gran Bretaña salió de Roma, pero la potencia mundial se formó en la Primera Guerra Mundial, cuando se alió con Estados Unidos. Es la última potencia mundial.',
      f:'La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», recuadro; La Atalaya, 15 de junio de 2012, «Preguntas de los lectores», pág. 19; La Atalaya, julio de 2022, «El Reino de Dios ya está gobernando», párr. 9 y 11; Traducción del Nuevo Mundo, apéndice B9; Prestemos atención a las profecías de Daniel, cap. 10, párr. 18; La Atalaya, mayo de 2022, «El mensaje de Apocalipsis para los enemigos de Dios», párr. 9', u:'2020400'}},
  {id:'gobiernos', n:'Todos los gobiernos humanos', nc:'Todos los gobiernos', g:'fin', an:'Toda la historia',
   i:{t:'Solo Apocalipsis habla de todos los gobiernos: la bestia salvaje que sube del mar representa a todos los que han dominado a la humanidad, y los 10 cuernos de Apocalipsis 17, a los gobiernos que al final apoyan a la ONU. La estatua de Daniel 2 solo representa a cinco potencias; que en Armagedón se destruirán todos los gobiernos lo muestra la profecía paralela de Apocalipsis (Ap 16:14; 19:19-21).',
      f:'La Atalaya, mayo de 2022, «El mensaje de Apocalipsis para los enemigos de Dios», párr. 6 y 7; La Atalaya, 15 de junio de 2012, recuadro «¿Quiénes son “todos estos reinos”?», pág. 17; La Atalaya, noviembre de 2025, «Preguntas de los lectores»', u:'2022401'}},
  {id:'norte', n:'Los reyes del norte del tiempo del fin', nc:'Reyes del norte', g:'fin', an:'Desde 1871',
   i:{t:'Solo salen en Daniel 11, y no son potencias mundiales: el Imperio alemán (desde 1871), la Alemania nazi, la Unión Soviética y sus aliados después de la Segunda Guerra Mundial y, hoy, Rusia y sus aliados. Para ser el rey del norte o el del sur, un gobierno tiene que influir directamente en el pueblo de Dios, mostrar con sus acciones que odia a Jehová y a su pueblo, y luchar contra el rey rival. Entre el siglo II y finales del XIX no hubo rey del norte ni rey del sur.',
      f:'La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 3-16; La Atalaya, mayo de 2020, «¿Quién es “el rey del norte” hoy en día?», párr. 3-9', u:'2020400'}},
  {id:'onu', n:'La Sociedad de Naciones y la ONU', nc:'ONU', g:'fin', an:'Desde 1919',
   i:{t:'La Sociedad de Naciones (creada en 1919, empezó a funcionar en enero de 1920) y, desde 1945, las Naciones Unidas: la imagen de la bestia, la bestia de color rojo escarlata, el «octavo rey» de Apocalipsis y, en Daniel 11, «la cosa repugnante y devastadora». No es una potencia mundial: su fuerza depende de los gobiernos que la apoyan.',
      f:'La Atalaya, julio de 2022, «El Reino de Dios ya está gobernando», párr. 13; La Atalaya, noviembre de 2025, «Preguntas de los lectores»; La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 17 y 18', u:'2022480'}},
  {id:'reino', n:'Dios y su Reino', nc:'Dios y su Reino', g:'reino', an:'El Reino, desde 1914',
   i:{t:'Las profecías terminan con el Reino de Dios, que acaba con los gobiernos humanos: la piedra (Da 2), el que es parecido a un hijo del hombre y los santos (Da 7), Miguel, «el gran príncipe» (Da 12:1), que es Jesucristo, y el Cordero, que vence a los reyes (Ap 17:14). En Daniel 8, el «Príncipe de príncipes» es Jehová (el título le corresponde solo a él), y el cuerno pequeño será destrozado sin manos humanas, en Armagedón.',
      f:'Prestemos atención a las profecías de Daniel, caps. 4, 9 y 10; Apocalipsis... ¡se acerca su magnífica culminación!, cap. 35; La Atalaya, mayo de 2020, «¿Quién es “el rey del norte” hoy en día?», párr. 17 y 18', u:'1101999029'}},
];

const DN_CELDAS = [
  // ===== Daniel 2: la estatua del sueño de Nabucodonosor =====
  {f:'babilonia', c:'da2', o:1, m:'oro', nb:true, s:'La cabeza de oro',
   b:'«La cabeza de la estatua estaba hecha de oro fino»', r:'Da 2:32',
   bx:{t:'«Tú, oh, rey […] tú mismo eres la cabeza de oro»', r:'Da 2:37, 38'},
   i:{c:'Babilonia (607-539 a.e.c.)',
      t:'El Imperio babilónico: no solo Nabucodonosor, sino toda la dinastía que gobernó Babilonia hasta la muerte de Belsasar, en 539 a.e.c. Las palabras de Da 2:37, 38 se le aplicaron después de que Jehová lo usó para destruir Jerusalén en 607 a.e.c.: con eso dejó de existir el reino de Judá, que representaba la soberanía de Dios en la Tierra, y desde entonces las potencias de la estatua podían dominar sin su interferencia. Es de oro, el metal más precioso, porque tuvo la distinción de derribar ese reino.',
      f:'Prestemos atención a las profecías de Daniel, cap. 4, párr. 8 y 9', u:'1101999023'}},
  {f:'medopersia', c:'da2', o:2, m:'plata', s:'El pecho y los brazos de plata',
   b:'«el pecho y los brazos eran de plata»', r:'Da 2:32',
   bx:{t:'«después de ti surgirá otro reino inferior a ti»', r:'Da 2:39'},
   i:{c:'Medopersia (539-331 a.e.c.)',
      t:'El Imperio medopersa: la línea de reyes persas que empezó con Ciro y terminó con Darío III, derrotado por Alejandro Magno en 331 a.e.c. Fue inferior a Babilonia, como la plata al oro, porque no tuvo la distinción de derribar el reino de Judá; en cambio, liberó a los judíos que estaban cautivos en Babilonia.',
      f:'Prestemos atención a las profecías de Daniel, cap. 4, párr. 10, 12, 13 y 16', u:'1101999023'}},
  {f:'grecia', c:'da2', o:3, m:'cobre', s:'El vientre y los muslos de cobre',
   b:'«el vientre y los muslos, de cobre»', r:'Da 2:32',
   bx:{t:'«Luego surgirá un tercer reino, uno de cobre, que gobernará toda la tierra»', r:'Da 2:39'},
   i:{c:'Grecia (331-30 a.e.c.)',
      t:'Grecia, desde que Alejandro Magno venció a los persas en Gaugamela, en 331 a.e.c. Su imperio fue mayor que los anteriores, pero fue inferior a Medopersia, como el cobre a la plata, porque no tuvo el privilegio de liberar al pueblo de Jehová. Cuando murió Alejandro, su imperio se dividió entre cuatro de sus generales; el último de esos reinos, el de los Tolomeos en Egipto, cayó ante Roma en el año 30 a.e.c.',
      f:'Prestemos atención a las profecías de Daniel, cap. 4, párr. 17-20', u:'1101999023'}},
  {f:'roma', c:'da2', o:4, m:'hierro', s:'Las piernas de hierro',
   b:'«sus piernas, de hierro»', r:'Da 2:33',
   bx:{t:'«El cuarto reino será fuerte como el hierro»', r:'Da 2:40'},
   i:{c:'Roma',
      t:'El Imperio romano, más fuerte que los anteriores: destrozó a Grecia, absorbió lo que quedaba de Medopersia y Babilonia, ejecutó a Jesús en el año 33, persiguió a sus discípulos y destruyó Jerusalén en el año 70. El hierro de las piernas se extiende hasta los pies: eso indica que la séptima potencia, la angloamericana, saldría de Roma, no que la derrotaría.',
      f:'Prestemos atención a las profecías de Daniel, cap. 4, párr. 21 y 22; La Atalaya, 15 de junio de 2012, «Preguntas de los lectores», pág. 19', u:'1101999023',
      cambio:'El libro sobre Daniel (1999, cap. 4, párr. 24, y cuadro de la pág. 56) decía que las piernas de hierro representaban «tanto al Imperio romano como a la potencia mundial binaria angloamericana», a la que hacía empezar en 1763. La Atalaya del 15 de junio de 2012 actualizó ese párrafo y ese cuadro: la potencia angloamericana sale de las piernas de hierro, se formó en la Primera Guerra Mundial y es la que representan los pies.'}},
  {f:'angloamericana', c:'da2', o:5, m:'barro', s:'Los pies y los dedos de hierro y barro',
   b:'«sus pies eran en parte de hierro y en parte de barro» … «los dedos de los pies eran en parte de hierro y en parte de barro»', r:'Da 2:33, 42',
   bx:{t:'«el reino estará dividido, pero tendrá algo de la dureza del hierro» … «el reino será en parte fuerte y en parte frágil»', r:'Da 2:41, 42'},
   i:{c:'La potencia angloamericana',
      t:'La potencia mundial formada por el Reino Unido y Estados Unidos, que surgió en la Primera Guerra Mundial. Daniel habla de un solo «reino», no de varios. Es fuerte como el hierro, como se vio en las dos guerras mundiales, pero el barro, «el pueblo» (Da 2:43; según la nota, «la descendencia de la humanidad», es decir, la gente común), la debilita: con sindicatos, campañas a favor de los derechos civiles y movimientos independentistas, no la deja actuar con toda la fuerza del hierro. El número de dedos no tiene importancia, porque Daniel no lo da; lo que se destaca es que también son de hierro y barro. Es la última potencia mundial: ninguna la reemplazará, y será la dominante cuando la piedra golpee los pies.',
      f:'La Atalaya, 15 de junio de 2012, «Jehová revela “las cosas que tienen que suceder dentro de poco”», párr. 7-11, y «Preguntas de los lectores», pág. 19 y nota a; La Atalaya, julio de 2022, «El Reino de Dios ya está gobernando», párr. 9-11; La Atalaya, agosto de 2023, «Las profecías bíblicas: mucho que aprender», párr. 12 y 13', u:'2012443',
      cambio:'El libro sobre Daniel (1999, cap. 4, párr. 26-28) decía que los pies y los diez dedos representaban a todos los gobiernos que existen a la vez en el tiempo del fin, en un mundo dividido políticamente. En la asamblea «Venga tu reino» de 2011 se explicó que los pies son la potencia angloamericana, y La Atalaya del 15 de junio de 2012 lo desarrolló y explicó que el número de dedos no importa.'}},
  {f:'reino', c:'da2', o:6, m:'piedra', nb:true, s:'La piedra que se cortó de la montaña',
   b:'«se cortó una piedra, aunque no con manos humanas. Y esta golpeó los pies de hierro y barro de la estatua» … «la piedra que golpeó la estatua se convirtió en una gran montaña y llenó toda la tierra»', r:'Da 2:34, 35',
   bx:{t:'«el Dios del cielo establecerá un reino que nunca será destruido» … «Este reino hará añicos y pondrá fin a todos esos reinos»', r:'Da 2:44'},
   i:{c:'El Reino de Dios (desde 1914)',
      t:'El Reino mesiánico de Dios, con Jesucristo como Rey. Cuando terminaron «los tiempos señalados de las naciones», en octubre de 1914, la piedra se cortó de la «montaña» de la soberanía universal de Jehová, no con manos humanas, sino por el poder de Dios. Pronto golpeará los pies de la estatua, en Armagedón, y no quedará ni rastro de los reinos que la forman; después, como la montaña que llena la tierra, el Reino gobernará toda la Tierra. «Todos esos reinos» (Da 2:44) son solo los gobiernos que forman las partes de la estatua; que en Armagedón se destruirán todos los gobiernos del mundo lo muestra la profecía paralela de Apocalipsis (Ap 16:14; 19:19-21).',
      f:'Prestemos atención a las profecías de Daniel, cap. 4, párr. 33 y 35; La Atalaya, 15 de junio de 2012, recuadro «¿Quiénes son “todos estos reinos”?», pág. 17; La Atalaya, agosto de 2023, «Las profecías bíblicas: mucho que aprender», párr. 13', u:'1101999023',
      cambio:'El libro sobre Daniel (1999) decía que los diez dedos representaban a todos los gobiernos del tiempo del fin. Desde 2012 se explica que «todos esos reinos» de Da 2:44 son solo los gobiernos que forman las partes de la estatua, y que la destrucción de todos los demás la muestra Apocalipsis.'}},

  // ===== Daniel 7: las cuatro bestias =====
  {f:'babilonia', c:'da7', o:1, s:'Un león con alas de águila',
   b:'«La primera era como un león y tenía alas de águila» … «le arrancaron las alas»', r:'Da 7:4',
   bx:{t:'«Estas cuatro bestias enormes son cuatro reyes que surgirán de la tierra»', r:'Da 7:17'},
   i:{c:'Babilonia',
      t:'La misma potencia que la cabeza de oro: Babilonia (607-539 a.e.c.). Como un león, devoró con ferocidad a las naciones, incluido el pueblo de Dios, y, como con alas de águila, avanzó con rapidez. Hacia el final del reinado de Belsasar perdió su rapidez de conquista y su supremacía sobre las naciones: le arrancaron las alas, y con un corazón de hombre se volvió débil.',
      f:'Prestemos atención a las profecías de Daniel, cap. 9, párr. 8 y 9', u:'1101999028'}},
  {f:'medopersia', c:'da7', o:2, s:'Un oso',
   b:'«vi una segunda bestia, que era como un oso» … «tenía tres costillas en la boca»', r:'Da 7:5',
   bx:{t:'«Estas cuatro bestias enormes son cuatro reyes que surgirán de la tierra»', r:'Da 7:17'},
   i:{c:'Medopersia',
      t:'El mismo rey que el pecho y los brazos de plata: la línea de gobernantes medopersas (539-331 a.e.c.). Que estuviera levantado sobre uno de sus lados quizás indica que estaba listo para atacar, o que los reyes persas dominarían sobre el único rey medo, Darío. Las tres costillas podrían ser las tres direcciones en las que conquistó (Babilonia al norte, Asia Menor y Tracia al oeste, y Egipto al sur) o destacar su hambre insaciable de conquista. Se le dijo: «Vamos, come mucha carne»; así, devoró a Babilonia y así pudo liberar al pueblo de Jehová.',
      f:'Prestemos atención a las profecías de Daniel, cap. 9, párr. 10-12', u:'1101999028'}},
  {f:'grecia', c:'da7', o:3, s:'Un leopardo con cuatro alas y cuatro cabezas',
   b:'«Era como un leopardo, pero en la espalda tenía cuatro alas como las de un ave. Esta bestia tenía cuatro cabezas»', r:'Da 7:6',
   bx:{t:'«Estas cuatro bestias enormes son cuatro reyes que surgirán de la tierra»', r:'Da 7:17'},
   i:{c:'Grecia',
      t:'Lo mismo que el vientre y los muslos de cobre: la línea de gobernantes macedonios, o griegos, que empezó con Alejandro Magno. Las cuatro alas indican que haría sus conquistas a gran velocidad. Las cuatro cabezas son los cuatro generales que, después de la muerte de Alejandro (323 a.e.c.), se quedaron con su imperio: Seleuco, Tolomeo, Lisímaco y Casandro.',
      f:'Prestemos atención a las profecías de Daniel, cap. 9, párr. 13 y 14; La Atalaya, 15 de junio de 2012, «Jehová es “un Revelador de secretos”», párr. 15', u:'1101999028'}},
  {f:'roma', c:'da7', o:4, s:'La cuarta bestia, con grandes dientes de hierro',
   b:'«Era espantosa, terrorífica y extremadamente fuerte, y tenía grandes dientes de hierro»', r:'Da 7:7',
   bx:{t:'«La cuarta bestia es un cuarto reino que aparecerá en la tierra. Será diferente de todos los demás reinos»', r:'Da 7:23'},
   i:{c:'Roma',
      t:'La potencia mundial romana. Fue quedándose con los cuatro reinos en que se dividió el imperio griego, y para el año 30 a.e.c. ya era la siguiente potencia mundial; con su poder militar llegó a dominar desde las islas británicas hasta el golfo Pérsico. La visión encaja también con la potencia que saldría de ella, el cuerno pequeño.',
      f:'La Atalaya, 15 de junio de 2012, «Jehová revela “las cosas que tienen que suceder dentro de poco”», párr. 3, y «Jehová es “un Revelador de secretos”», párr. 19; Prestemos atención a las profecías de Daniel, cap. 9, párr. 15', u:'2012443'}},
  {f:'roma', c:'da7', o:5, s:'Los 10 cuernos',
   b:'«tenía 10 cuernos»', r:'Da 7:7',
   bx:{t:'«Los 10 cuernos son 10 reyes que saldrán de ese reino»', r:'Da 7:24'},
   i:{c:'Los gobiernos que salieron de Roma',
      t:'A partir del siglo V, el Imperio romano empezó a fragmentarse. Los diez cuernos son los gobiernos que surgieron de él; como en la Biblia el número diez suele indicar un grupo completo, son todos esos gobiernos.',
      f:'La Atalaya, 15 de junio de 2012, «Jehová revela “las cosas que tienen que suceder dentro de poco”», párr. 3 y nota a; Prestemos atención a las profecías de Daniel, cap. 9, párr. 17', u:'2012443'}},
  {f:'angloamericana', c:'da7', o:6, s:'El cuerno pequeño',
   b:'«entre ellos salía otro cuerno, uno pequeño, y delante de él se arrancaron 3 de los primeros cuernos»', r:'Da 7:8',
   bx:{t:'«después de ellos saldrá otro rey, que será diferente de los primeros y humillará a 3 reyes»', r:'Da 7:24'},
   i:{c:'Gran Bretaña y la potencia angloamericana',
      t:'Gran Bretaña, que había sido parte del Imperio romano. Hasta el siglo XVII fue una potencia relativamente insignificante, pero fue sacando una por una de sus posiciones a las tres regiones del antiguo imperio que eran más influyentes: España, los Países Bajos y Francia (los 3 cuernos). Para 1870 era el mayor imperio del mundo, y en la Primera Guerra Mundial formó con Estados Unidos la potencia angloamericana, que es este cuerno en su última etapa. El cuerno «les hacía la guerra a los santos» (Da 7:21), los cristianos ungidos: según el libro sobre Daniel, los persiguió durante la Primera Guerra Mundial, y el «tiempo, tiempos y la mitad de un tiempo» (Da 7:25), tres tiempos y medio, fue de diciembre de 1914 a junio de 1918, cuando encarcelaron a los que dirigían la predicación. Son las mismas fechas que daba «Magnífica culminación» para los 1.260 días en que los testigos predican «vestidos de saco» (Ap 11:3), y La Atalaya del 15 de noviembre de 2014 ya no da esas fechas.',
      f:'La Atalaya, 15 de junio de 2012, «Jehová revela “las cosas que tienen que suceder dentro de poco”», párr. 4 y 5; La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 7 y recuadro; Prestemos atención a las profecías de Daniel, cap. 9, párr. 21-31', u:'2012443',
      cambio:'El libro sobre Daniel (1999, cap. 9, y cuadro de la pág. 139) decía que, al humillar a los tres cuernos, Gran Bretaña ya era la séptima potencia mundial, desde 1763. Desde 2012 se explica que a mediados del siglo XVIII todavía no era la séptima cabeza: la potencia angloamericana surgió en la Primera Guerra Mundial.'}},
  {f:'reino', c:'da7', o:7, s:'Alguien parecido a un hijo del hombre',
   b:'«vi venir con las nubes de los cielos a alguien parecido a un hijo del hombre, y le dieron acceso al Anciano de Días» … «recibió dominio, honra y un reino»', r:'Da 7:13, 14',
   i:{c:'Jesucristo recibe el Reino (1914)',
      t:'El Anciano de Días, que juzga a las bestias y les quita su dominio, es Jehová Dios. El que es parecido a un hijo del hombre es Jesucristo resucitado y glorificado: él mismo se llamaba «el Hijo del Hombre» (Mt 26:64). Cuando en 1914 se cumplieron «los tiempos señalados de las naciones», recibió el Reino como heredero del rey David: el Reino mesiánico se estableció en el cielo, y ningún otro gobernante ocupará su lugar.',
      f:'Prestemos atención a las profecías de Daniel, cap. 9, párr. 33, 36 y 37; La Atalaya, julio de 2022, «El Reino de Dios ya está gobernando», párr. 3', u:'1101999028'}},
  {f:'reino', c:'da7', o:8, s:'Los santos del Supremo',
   b:'«llegó el tiempo fijado para que los santos tomaran posesión del reino»', r:'Da 7:22',
   bx:{t:'«los santos del Supremo recibirán el reino y poseerán el reino para siempre» … «Su reino es un reino eterno»', r:'Da 7:18, 27'},
   i:{c:'Jesús y los 144.000',
      t:'Jesucristo es el santo principal; los demás santos que reciben el Reino son los 144.000 cristianos ungidos, que resucitan como espíritus inmortales para gobernar con él desde el cielo. Mientras están en la Tierra, son los santos a los que acosa el cuerno pequeño.',
      f:'Prestemos atención a las profecías de Daniel, cap. 9, párr. 27 y 38', u:'1101999028'}},

  // ===== Daniel 8: el carnero y el macho de las cabras =====
  {f:'medopersia', c:'da8', o:1, nb:true, s:'El carnero de dos cuernos',
   b:'«había un carnero de pie delante de la corriente de agua, y tenía dos cuernos» … «el más alto había crecido más tarde»', r:'Da 8:3',
   bx:{t:'«El carnero de dos cuernos que viste representa a los reyes de Media y Persia»', r:'Da 8:20'},
   i:{c:'Medopersia',
      t:'Los dos cuernos son los medos y los persas. El más alto, que creció después, son los persas: al principio predominaban los medos, hasta que en 550 a.e.c. Ciro, el gobernante de Persia, venció al rey medo Astiages. Las cornadas al oeste, al norte y al sur son sus conquistas: Babilonia y Asiria al norte, Asia Menor al oeste y Egipto al sur.',
      f:'Prestemos atención a las profecías de Daniel, cap. 10, párr. 4-8', u:'1101999029'}},
  {f:'grecia', c:'da8', o:2, nb:true, s:'El macho de las cabras y su gran cuerno',
   b:'«vi a un macho de las cabras que venía desde el oeste» … «este macho tenía un cuerno prominente entre los ojos»', r:'Da 8:5',
   bx:{t:'«El macho peludo de las cabras representa al rey de Grecia, y el gran cuerno que estaba entre sus ojos representa al primer rey»', r:'Da 8:21'},
   i:{c:'Grecia; el gran cuerno, Alejandro Magno',
      t:'El primer rey de Grecia fue Alejandro Magno. En 334 a.e.c. salió del oeste y, avanzando tan rápido que parecía no tocar el suelo, derribó al carnero: acabó con el dominio de Medopersia. El gran cuerno se rompió cuando estaba en la cumbre de su poder: Alejandro murió a los 32 años, en 323 a.e.c.',
      f:'Prestemos atención a las profecías de Daniel, cap. 10, párr. 11 y 12; La Atalaya, 15 de junio de 2012, «Jehová es “un Revelador de secretos”», párr. 15', u:'1101999029'}},
  {f:'grecia', c:'da8', o:3, nb:true, s:'Los cuatro cuernos',
   b:'«el gran cuerno se rompió, y cuatro cuernos prominentes salieron en su lugar»', r:'Da 8:8',
   bx:{t:'«de la nación de este rey saldrán cuatro reinos, pero no tendrán su mismo poder»', r:'Da 8:22'},
   i:{c:'Los reinos de cuatro generales',
      t:'Con el tiempo, cuatro de los generales de Alejandro se repartieron su imperio: Seleuco (Mesopotamia y Siria), Tolomeo (Egipto y Palestina), Lisímaco (Asia Menor y Tracia) y Casandro (Macedonia y Grecia).',
      f:'Prestemos atención a las profecías de Daniel, cap. 10, párr. 12, y cap. 9, párr. 14', u:'1101999029'}},
  {f:'angloamericana', c:'da8', o:4, s:'El cuerno pequeño',
   b:'«de uno de ellos salió otro cuerno, uno pequeño, que creció mucho» … «hizo que algunos del ejército y algunas de las estrellas cayeran a la tierra»', r:'Da 8:9, 10',
   i:{c:'La potencia angloamericana',
      t:'Salió del más occidental de los cuatro cuernos, el de Macedonia y Grecia, que Roma conquistó; pero no es Roma, porque Roma dejó de existir antes del «tiempo fijado del fin» (Da 8:19). Es Gran Bretaña, que fue provincia romana y cuya cultura viene de la de Grecia y Roma, y después la potencia angloamericana: el «rey de aspecto feroz» que surge «en la parte final del reinado de ellos» (Da 8:23). El ejército y las estrellas que hace caer son los cristianos ungidos, «el pueblo formado por los santos» (Da 8:24), a los que persiguió en la Segunda Guerra Mundial; según el libro sobre Daniel, las 2.300 tardes y mañanas (Da 8:14) fueron de junio de 1938 a octubre de 1944. «Causará gran destrucción» (Da 8:24, nota): las dos bombas atómicas con las que terminó la Segunda Guerra Mundial, fruto del trabajo de científicos británicos y estadounidenses.',
      f:'Prestemos atención a las profecías de Daniel, cap. 10, párr. 16-22 y 25-28; La Atalaya, 15 de junio de 2012, «Jehová revela “las cosas que tienen que suceder dentro de poco”», nota c; La Atalaya, mayo de 2022, «El mensaje de Apocalipsis para los enemigos de Dios», párr. 9', u:'1101999029',
      cambio:'El libro sobre Daniel (1999, cap. 10, párr. 18) decía que el Imperio británico era la séptima potencia mundial desde 1763. Desde 2012 se explica que la potencia angloamericana surgió en la Primera Guerra Mundial (La Atalaya, 15 de junio de 2012, que actualiza el libro).'}},
  {f:'reino', c:'da8', o:5, s:'El Príncipe del ejército, el Príncipe de príncipes',
   b:'«Llegó incluso a desafiar al Príncipe del ejército» … «Hasta se levantará contra el Príncipe de príncipes, pero será destrozado sin intervención de manos humanas»', r:'Da 8:11, 25',
   i:{c:'Jehová Dios',
      t:'El título «Príncipe de príncipes» le corresponde solo a Jehová Dios, el Jefe de todos los príncipes angélicos, incluido Miguel. Al perseguir a los santos, el cuerno pequeño (la potencia angloamericana) se levantó contra él, pero nadie puede hacerle frente: pronto será destrozado, no por manos humanas, sino por el poder de Dios en Armagedón (Da 2:44), y así quedará vindicada la soberanía de Jehová.',
      f:'Prestemos atención a las profecías de Daniel, cap. 10, párr. 23, 24 y 30; La Atalaya, 1 de septiembre de 2007, «Puntos sobresalientes del libro de Daniel», pág. 20', u:'1101999029'}},

  // ===== Daniel 11 y 12:1: el rey del norte y el rey del sur =====
  {f:'medopersia', c:'da11', o:1, nb:true, s:'Tres reyes más en Persia, y el cuarto',
   b:'«Surgirán tres reyes más en Persia, y el cuarto acumulará mayores riquezas que todos los demás»', r:'Da 11:2',
   bx:{t:'«en el primer año de Darío el medo» … «Surgirán tres reyes más en Persia»', r:'Da 11:1, 2'},
   i:{c:'Ciro, Cambises II, Darío I y Jerjes I',
      t:'El ángel sitúa el comienzo del mensaje en el primer año de Darío el medo (539/538 a.e.c.). Los tres reyes que siguen son Ciro el Grande, Cambises II y Darío I (Histaspes); la profecía no tiene en cuenta el breve reinado de Bardiya (o de un suplantador llamado Gaumata), que solo duró siete meses. El cuarto es Jerjes I, el rey Asuero de Ester: en 480 a.e.c. lanzó contra Grecia una enorme expedición, pero los griegos lo derrotaron en Salamina y, al año siguiente, en Platea. Ninguno de los siete reyes persas que lo sucedieron invadió territorio griego.',
      f:'Prestemos atención a las profecías de Daniel, cap. 13, párr. 3-7', u:'1101999032'}},
  {f:'grecia', c:'da11', o:2, s:'Un rey poderoso; su reino, hacia los cuatro vientos',
   b:'«surgirá un rey poderoso que gobernará con gran poder y hará lo que quiera» … «su reino será fragmentado y esparcido hacia los cuatro vientos de los cielos»', r:'Da 11:3, 4',
   i:{c:'Alejandro Magno; su reino, entre 4 generales',
      t:'Alejandro subió al trono de Macedonia en 336 a.e.c. y llegó a ser «un rey poderoso», Alejandro Magno: venció a Darío III en Gaugamela y Grecia se convirtió en la potencia mundial. Murió en Babilonia en 323 a.e.c., antes de cumplir 33 años. Su imperio no pasó a su familia: su hermano Filipo III Arrideo, su hijo Alejandro IV y su hijo ilegítimo Heracles fueron asesinados (el último, en 309 a.e.c.). Para 301 a.e.c., tras la batalla de Ipsos, cuatro de sus generales gobernaban el imperio: Casandro (Macedonia y Grecia), Lisímaco (Asia Menor y Tracia), Seleuco I Nicátor (Mesopotamia y Siria) y Tolomeo Lago (Egipto y Palestina).',
      f:'Prestemos atención a las profecías de Daniel, cap. 13, párr. 8-11', u:'1101999032'}},
  {f:'grecia', c:'da11', o:3, s:'El rey del sur y el rey del norte',
   b:'«el rey del sur, es decir, uno de sus príncipes, se volverá fuerte» … «la hija del rey del sur irá adonde está el rey del norte para establecer el pacto»', r:'Da 11:5-19',
   i:{c:'Seléucidas de Siria y Tolomeos de Egipto',
      t:'De los cuatro reinos, solo dos siguieron teniendo un papel destacado: el de Seleuco I Nicátor en Siria (la dinastía seléucida) y el de Tolomeo I en Egipto (la dinastía tolemaica). Con ellos empieza la lucha entre «el rey del norte» y «el rey del sur», títulos que se daban a los gobernantes que estaban al norte y al sur del pueblo de Daniel. Según el cuadro del libro: Da 11:5, Seleuco I y Tolomeo I; 11:6, Antíoco II y Tolomeo II (y su hija Berenice); 11:7-9, Seleuco II y Tolomeo III; 11:10-12, Antíoco III y Tolomeo IV; 11:13-19, Antíoco III y Tolomeo V (después, Seleuco IV y Antíoco IV en el norte, y Tolomeo VI en el sur). El «comandante» que humilla a Antíoco III (Da 11:18) es Roma. Antíoco IV, que murió en 163 a.e.c., fue el último rey sirio que hizo de rey del norte; los Tolomeos siguieron siendo el rey del sur hasta 30 a.e.c., cuando Egipto pasó a ser provincia romana.',
      f:'Prestemos atención a las profecías de Daniel, cap. 13, párr. 12-36 y cuadro «Los reyes de Daniel 11:5-19»; cap. 14, párr. 1-4; La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 4', u:'1101999032'}},
  {f:'roma', c:'da11', o:4, s:'Alguien que hará pasar un exactor',
   b:'«En su lugar surgirá alguien que hará pasar un exactor por el reino espléndido»', r:'Da 11:20',
   i:{c:'Augusto, primer emperador romano',
      t:'El que ocupa el lugar de Antíoco IV es Octavio, César Augusto, el primer emperador romano: desde entonces el rey del norte es el Imperio romano, en la persona de sus emperadores. «El reino espléndido» incluía la Tierra Hermosa, la provincia romana de Judea. En 2 a.e.c. Augusto hizo pasar un exactor al ordenar un censo, y por ese decreto José y María viajaron a Belén, donde nació Jesús. Augusto murió en agosto del año 14, a los 76 años, de una enfermedad: no asesinado ni en una guerra.',
      f:'Prestemos atención a las profecías de Daniel, cap. 14, párr. 4-6 y recuadro «Se honra a uno y se desprecia al otro»', u:'1101999034'}},
  {f:'roma', c:'da11', o:5, s:'Alguien despreciado',
   b:'«En su lugar surgirá alguien despreciado, y no le darán la majestad del reino» … «lo mismo le pasará al Líder del pacto»', r:'Da 11:21-24',
   i:{c:'Tiberio; en su reinado muere Jesús',
      t:'Tiberio, hijastro de Augusto. Augusto lo detestaba y no quería que fuera el siguiente césar; lo adoptó en el año 4, cuando ya no quedaban otros posibles sucesores. Al morir Augusto, Tiberio manipuló al Senado hasta que este le dio el mando: así se apoderó del reino «con halagos». En su reinado se destruyó al «Líder del pacto»: a Jesús, la descendencia prometida a Abrahán, Poncio Pilato lo entregó para que lo ejecutaran en el año 33. Se hizo poderoso «mediante una nación pequeña», la guardia pretoriana, y murió en marzo del 37, considerado un tirano. Según el libro, sus sucesores (de Calígula a Adriano) siguieron siendo el rey del norte, aunque la profecía no los menciona. Según La Atalaya de 2020, desde algún momento del siglo II hasta finales del XIX no hubo rey del norte ni rey del sur, porque no existía un grupo organizado de siervos de Dios: el texto pasa de Tiberio (Da 11:24) al Imperio alemán (Da 11:25, en 1871).',
      f:'Prestemos atención a las profecías de Daniel, cap. 14, párr. 7-15; La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 5, 6 y 9, y nota b', u:'1101999034',
      cambio:'Hasta 2020, el libro de Daniel (cap. 14) aplicaba Da 11:25, 26 al emperador romano Aureliano, como rey del norte, y a la reina Zenobia de Palmira, como rey del sur (siglo III). Desde La Atalaya de mayo de 2020 (nota b), «ya no parece apropiado» decirlo: entre el siglo II y finales del XIX no hubo rey del norte ni rey del sur.'}},
  {f:'norte', c:'da11', o:6, s:'El rey del norte que no se mantiene en pie',
   b:'«él reunirá fuerzas y valor para ir contra el rey del sur con un gran ejército» … «los que comen sus manjares lo harán caer»', r:'Da 11:25-30',
   i:{c:'El Imperio alemán (1871-1918)',
      t:'En 1871, un año después de que Charles Russell y sus compañeros formaran su grupo de estudio de la Biblia, reapareció el rey del norte: Alemania. Ese año se estableció el Imperio alemán, con Guillermo I como emperador y Bismarck como canciller. Llegó a ser una potencia colonial y desafió la supremacía de Gran Bretaña (Da 11:25). Antes de la Primera Guerra Mundial, Alemania y Gran Bretaña se decían que deseaban la paz, pero era mentira (11:27), y Alemania acumuló riquezas hasta ser la segunda economía del mundo (11:28). Luchó contra el rey del sur y fue derrotada (11:29, 30a). «Los que comen sus manjares» fueron funcionarios de alto rango del imperio, como los generales y asesores militares del emperador, que ayudaron a derrocar la monarquía; y su ejército fue arrasado (11:26). En esa guerra, tanto el gobierno alemán como el británico persiguieron a los siervos de Dios que se negaron a combatir.',
      f:'La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 9-12', u:'2020400',
      cambio:'El libro de Daniel (1999) aplicaba Da 11:25, 26 a Aureliano y Zenobia, y el Imperio alemán empezaba en Da 11:27 (cuadro «Los reyes del capítulo 11 de Daniel»). Desde La Atalaya de mayo de 2020 empieza en Da 11:25.'}},
  {f:'angloamericana', c:'da11', o:7, s:'El rey del sur, con un ejército inmensamente grande',
   b:'«el rey del sur se preparará para la guerra con un ejército inmensamente grande y poderoso» … «En el tiempo del fin, el rey del sur se envolverá en un conflicto con él»', r:'Da 11:25, 40',
   i:{c:'Gran Bretaña; luego, aliada con Estados Unidos',
      t:'Para 1870, Gran Bretaña tenía el ejército más poderoso y era el mayor imperio del mundo; fue el rey del sur hasta bien entrada la Primera Guerra Mundial. Durante esa guerra, Estados Unidos y Gran Bretaña formaron una poderosa alianza militar, y así llegó a existir la potencia mundial de Gran Bretaña y Estados Unidos, que reunió «un ejército inmensamente grande y poderoso» (Da 11:25). A lo largo de los últimos días, esa alianza ha sido el rey del sur, y hoy lo es «la potencia mundial formada por el Reino Unido y Estados Unidos». Daniel 11:40-45 se centra en el rey del norte, pero este no acabará con el rey del sur: el rey del sur todavía existirá cuando Jehová y Jesús eliminen a todos los gobiernos humanos en Armagedón.',
      f:'La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 7 y 8; La Atalaya, mayo de 2020, «¿Quién es “el rey del norte” hoy en día?», párr. 10-12; La Atalaya, agosto de 2023, «Las profecías bíblicas: mucho que aprender», párr. 15', u:'2020400',
      cambio:'Hasta 2020, el libro de Daniel (cap. 14) aplicaba Da 11:25, 26 a la reina Zenobia de Palmira como rey del sur (siglo III). Desde La Atalaya de mayo de 2020 (nota b), el rey del sur de Da 11:25 es Gran Bretaña y, después, su alianza con Estados Unidos.'}},
  {f:'norte', c:'da11', o:8, s:'Brazos que profanan el santuario',
   b:'«Se alzarán brazos procedentes de él, y ellos profanarán el santuario, la fortaleza, y quitarán el sacrificio constante»', r:'Da 11:30, 31',
   i:{c:'La Alemania nazi (1933-1945)',
      t:'En la década de 1930 y sobre todo durante la Segunda Guerra Mundial, el rey del norte atacó al pueblo de Dios sin compasión: cuando el partido nazi ascendió al poder, Hitler y quienes lo apoyaban prohibieron la obra, mataron a cientos de siervos de Jehová y enviaron a miles a los campos de concentración. Profanar «el santuario» y quitar «el sacrificio constante» significa que prohibió la predicación. Hitler llegó a jurar que exterminaría al pueblo de Dios en Alemania. Según el libro de Daniel, los «brazos» son las fuerzas militares con las que el rey del norte combatió al rey del sur en la Segunda Guerra Mundial; Alemania se rindió el 7 de mayo de 1945.',
      f:'La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 13; Prestemos atención a las profecías de Daniel, cap. 15, párr. 16-22', u:'2020400'}},
  {f:'onu', c:'da11', o:9, s:'La cosa repugnante y devastadora',
   b:'«Y pondrán la cosa repugnante y devastadora»', r:'Da 11:31',
   i:{c:'La ONU (antes, la Sociedad de Naciones)',
      t:'El rey del norte y el rey del sur han cooperado para colocar «la cosa repugnante y devastadora»: la Organización de las Naciones Unidas. Es «la cosa repugnante» porque promete hacer algo que solo el Reino de Dios puede lograr: traer la paz mundial. Y es «devastadora» porque desempeñará un papel central en destruir todas las religiones falsas. Antes fue la Sociedad de Naciones, que quedó inactiva durante la Segunda Guerra Mundial; después de la guerra se creó la ONU (24 de octubre de 1945). Es el mismo «octavo rey» de Apocalipsis 17:11.',
      f:'La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 17 y 18, y gráfico «Reyes rivales en el tiempo del fin»; Prestemos atención a las profecías de Daniel, cap. 15, párr. 24', u:'2020400'}},
  {f:'norte', c:'da11', o:10, s:'El rey que glorifica al dios de las fortalezas',
   b:'«No mostrará respeto por el Dios de sus padres» … «le dará gloria al dios de las fortalezas»', r:'Da 11:32-39',
   i:{c:'La Unión Soviética y sus aliados (1945-1991)',
      t:'Después de la Segunda Guerra Mundial, el gobierno comunista de la Unión Soviética tomó el control de los extensos territorios que le había arrebatado a Alemania. Igual que el gobierno nazi, la Unión Soviética y sus aliados se opusieron ferozmente a quienes ponían la adoración del Dios verdadero por encima de la obediencia absoluta al Estado, y así se convirtieron en el rey del norte: prohibieron la predicación y enviaron a miles de siervos de Jehová al destierro. No mostró respeto por «el Dios de sus padres»: intentó acabar con las religiones (ya en 1918 había dado una orden que llevó a enseñar el ateísmo en las escuelas). Dio gloria al «dios de las fortalezas»: gastó enormes cantidades de dinero en su ejército y produjo miles de armas nucleares. Según el libro de Daniel, los que «actúan perversamente contra el pacto» (Da 11:32) son los líderes de la cristiandad que buscaron la amistad del gobierno soviético. Cuando la Unión Soviética cayó en 1991, el pueblo de Dios recibió «un poco de ayuda» (Da 11:34): un periodo de libertad.',
      f:'La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 14-16 y nota f; La Atalaya, mayo de 2020, «¿Quién es “el rey del norte” hoy en día?», párr. 3; Prestemos atención a las profecías de Daniel, cap. 16, párr. 2-4', u:'2020400'}},
  {f:'norte', c:'da11', o:11, s:'El rey del norte en el tiempo del fin',
   b:'«También invadirá la Tierra Hermosa» … «llegará a su fin, y no tendrá quien lo ayude»', r:'Da 11:40-45',
   i:{c:'Hoy, Rusia y sus aliados',
      t:'Tras la caída de la Unión Soviética, poco a poco Rusia y sus aliados se convirtieron en el rey del norte: han prohibido la predicación y perseguido a cientos de miles de hermanos, sus actos demuestran que odian a Jehová y a su pueblo, y luchan contra el rey del sur. Daniel 11:40-43 da una visión general del tiempo del fin: los dos reyes siguen luchando por controlar el mundo (la OTAN, la carrera armamentista, la guerra cibernética). El rey del norte ha invadido una y otra vez «la Tierra Hermosa», hoy el lugar simbólico donde el pueblo de Dios adora y predica: lo hicieron la Alemania nazi, la Unión Soviética y, en 2017, Rusia y sus aliados, que prohibieron la obra y las publicaciones (incluida la Traducción del Nuevo Mundo). «Tras estos sucesos, en el 2018 el Cuerpo Gobernante identificó a Rusia y sus aliados como el rey del norte». Es posible que Da 11:44, 45 describa el ataque final contra el pueblo de Dios: después del estallido de la gran tribulación, los reyes de la tierra formarán una coalición, Gog de Magog, y su ataque desatará Armagedón. Entonces el rey del norte «llegará a su fin», igual que las otras naciones de Gog de Magog.',
      f:'La Atalaya, mayo de 2020, «¿Quién es “el rey del norte” hoy en día?», párr. 3-9 y 13-16; La Atalaya, agosto de 2023, «Las profecías bíblicas: mucho que aprender», párr. 15 y 16', u:'2020401',
      cambio:'El libro de Daniel (1999) asignaba Da 11:32-43 al bloque comunista en la Guerra Fría, decía que el rey del norte de Da 11:44, 45 estaba «todavía por surgir» y que Gog de Magog era Satanás. Desde La Atalaya del 15 de mayo de 2015, Gog es una coalición de naciones; en 2018 el Cuerpo Gobernante identificó a Rusia y sus aliados como el rey del norte, y La Atalaya de mayo de 2020 explicó Da 11:40-45 como ahora.'}},
  {f:'reino', c:'da11', o:12, s:'Miguel, el gran príncipe',
   b:'«Durante ese tiempo se levantará Miguel, el gran príncipe que está de pie a favor de tu pueblo»', r:'Da 12:1',
   i:{c:'Jesucristo, Rey desde 1914',
      t:'Miguel es otro nombre que recibe nuestro Rey, Cristo Jesús. Ha estado «de pie» a favor del pueblo de Dios desde 1914, cuando se estableció su Reino en los cielos. En el futuro cercano «se levantará», es decir, destruirá a sus enemigos en la guerra de Armagedón, que será el final del peor «tiempo de angustia» de la historia; en Apocalipsis, el periodo que culmina en Armagedón se llama «la gran tribulación». Los que sirven a Jehová y a Jesús sobrevivirán: su nombre estará «anotado en el libro».',
      f:'La Atalaya, mayo de 2020, «¿Quién es “el rey del norte” hoy en día?», párr. 17 y 18', u:'2020401'}},

  // ===== Apocalipsis 13 y 17: las bestias salvajes =====
  {f:'gobiernos', c:'ap', o:1, ap:'bestia-mar', s:'La bestia salvaje que sube del mar',
   b:'«vi una bestia salvaje que subía del mar. Tenía 10 cuernos y 7 cabezas» … «parecía un leopardo, pero sus pies eran como de oso y su boca como de león»', r:'Ap 13:1, 2',
   i:{c:'Todos los gobiernos de la historia',
      t:'La bestia salvaje que sube del mar representa a todos los gobiernos que han dominado a la humanidad a lo largo de la historia. Parece un leopardo, con pies de oso y boca de león, y tiene 10 cuernos: lo que en Daniel 7 son cuatro bestias distintas, aquí es una sola. Sus 7 cabezas son las siete potencias mundiales.',
      f:'La Atalaya, mayo de 2022, «El mensaje de Apocalipsis para los enemigos de Dios», párr. 6 y 7 y nota b', u:'2022401'}},
  {f:'egipto', c:'ap', o:2, gr:'Las 7 cabezas', ap:'siete-cabezas', s:'Una de las 7 cabezas',
   b:'«Tenía 10 cuernos y 7 cabezas» … «tenía 7 cabezas y 10 cuernos»', r:'Ap 13:1; 17:3',
   bx:{t:'«Las 7 cabezas representan 7 montañas» … «Hay 7 reyes: 5 han caído, uno es y el otro todavía no ha llegado; pero cuando llegue tiene que quedarse por poco tiempo»', r:'Ap 17:9, 10'},
   i:{c:'1.ª cabeza: Egipto',
      t:'Las 7 cabezas de la bestia que sube del mar (y de su imagen, la bestia de color rojo escarlata) son las siete potencias mundiales que han tenido un papel destacado y un gran impacto en el pueblo de Dios; cuando Juan escribía, cinco ya habían caído. La primera es Egipto, la primera gran potencia que trató con hostilidad al pueblo de Dios: el faraón mandó matar a los niños varones de Israel, pero Jehová frustró su ataque y liberó a su pueblo.',
      f:'La Atalaya, 15 de junio de 2012, «Jehová es “un Revelador de secretos”», párr. 6 y 7; La Atalaya, mayo de 2022, «El mensaje de Apocalipsis para los enemigos de Dios», párr. 7', u:'2012442'}},
  {f:'asiria', c:'ap', o:3, gr:'Las 7 cabezas', ap:'siete-cabezas', s:'Una de las 7 cabezas',
   b:'«Tenía 10 cuernos y 7 cabezas» … «tenía 7 cabezas y 10 cuernos»', r:'Ap 13:1; 17:3',
   bx:{t:'«Las 7 cabezas representan 7 montañas» … «Hay 7 reyes: 5 han caído, uno es y el otro todavía no ha llegado; pero cuando llegue tiene que quedarse por poco tiempo»', r:'Ap 17:9, 10'},
   i:{c:'2.ª cabeza: Asiria',
      t:'Una de las siete potencias mundiales que han tenido un gran impacto en el pueblo de Dios. La segunda es Asiria: Jehová se valió de ella para castigar al reino de diez tribus, pero después atacó Jerusalén, quizás para eliminar el linaje real del que vendría Jesús; Jehová salvó a sus siervos enviando un ángel que destruyó a los invasores.',
      f:'La Atalaya, 15 de junio de 2012, «Jehová es “un Revelador de secretos”», párr. 8', u:'2012442'}},
  {f:'babilonia', c:'ap', o:4, gr:'Las 7 cabezas', ap:'siete-cabezas', s:'Una de las 7 cabezas',
   b:'«Tenía 10 cuernos y 7 cabezas» … «tenía 7 cabezas y 10 cuernos»', r:'Ap 13:1; 17:3',
   bx:{t:'«Las 7 cabezas representan 7 montañas» … «Hay 7 reyes: 5 han caído, uno es y el otro todavía no ha llegado; pero cuando llegue tiene que quedarse por poco tiempo»', r:'Ap 17:9, 10'},
   i:{c:'3.ª cabeza: Babilonia',
      t:'Una de las siete potencias mundiales que han tenido un gran impacto en el pueblo de Dios. La tercera es Babilonia, la misma que la cabeza de oro de la estatua de Daniel 2: Jehová permitió que conquistara Jerusalén y se llevara cautivos a sus habitantes, y así se cortó la sucesión de reyes que se sentaban en el trono de Jehová en Jerusalén.',
      f:'La Atalaya, 15 de junio de 2012, «Jehová es “un Revelador de secretos”», párr. 9 y nota b', u:'2012442'}},
  {f:'medopersia', c:'ap', o:5, gr:'Las 7 cabezas', ap:'siete-cabezas', s:'Una de las 7 cabezas',
   b:'«Tenía 10 cuernos y 7 cabezas» … «tenía 7 cabezas y 10 cuernos»', r:'Ap 13:1; 17:3',
   bx:{t:'«Las 7 cabezas representan 7 montañas» … «Hay 7 reyes: 5 han caído, uno es y el otro todavía no ha llegado; pero cuando llegue tiene que quedarse por poco tiempo»', r:'Ap 17:9, 10'},
   i:{c:'4.ª cabeza: Medopersia',
      t:'Una de las siete potencias mundiales que han tenido un gran impacto en el pueblo de Dios. La cuarta es Medopersia: conquistó Babilonia y dejó que los israelitas volvieran a su tierra, pero, más tarde, por un plan de Hamán, el primer ministro de Persia, estuvo a punto de exterminar a los judíos de todo su imperio (libro de Ester).',
      f:'La Atalaya, 15 de junio de 2012, «Jehová es “un Revelador de secretos”», párr. 12 y 13', u:'2012442'}},
  {f:'grecia', c:'ap', o:6, gr:'Las 7 cabezas', ap:'siete-cabezas', s:'Una de las 7 cabezas',
   b:'«Tenía 10 cuernos y 7 cabezas» … «tenía 7 cabezas y 10 cuernos»', r:'Ap 13:1; 17:3',
   bx:{t:'«Las 7 cabezas representan 7 montañas» … «Hay 7 reyes: 5 han caído, uno es y el otro todavía no ha llegado; pero cuando llegue tiene que quedarse por poco tiempo»', r:'Ap 17:9, 10'},
   i:{c:'5.ª cabeza: Grecia',
      t:'Una de las siete potencias mundiales que han tenido un gran impacto en el pueblo de Dios. La quinta es Grecia: en el siglo II a.e.c., Antíoco IV, uno de los herederos del imperio de Alejandro, levantó un altar pagano en el templo de Jerusalén y decretó la pena de muerte para todo el que practicara la religión judía.',
      f:'La Atalaya, 15 de junio de 2012, «Jehová es “un Revelador de secretos”», párr. 14-16', u:'2012442'}},
  {f:'roma', c:'ap', o:7, gr:'Las 7 cabezas', ap:'siete-cabezas', s:'Una de las 7 cabezas',
   b:'«Tenía 10 cuernos y 7 cabezas» … «tenía 7 cabezas y 10 cuernos»', r:'Ap 13:1; 17:3',
   bx:{t:'«Las 7 cabezas representan 7 montañas» … «Hay 7 reyes: 5 han caído, uno es y el otro todavía no ha llegado; pero cuando llegue tiene que quedarse por poco tiempo»', r:'Ap 17:9, 10'},
   i:{c:'6.ª cabeza: Roma',
      t:'Una de las siete potencias mundiales que han tenido un gran impacto en el pueblo de Dios. La sexta, la que «es» cuando Juan recibe la revelación, es Roma: Satanás se valió de sus dirigentes para ejecutar a Jesús, y Roma trató varias veces de acabar con la congregación cristiana.',
      f:'La Atalaya, 15 de junio de 2012, «Jehová es “un Revelador de secretos”», párr. 17 y 18; Apocalipsis... ¡se acerca su magnífica culminación!, cap. 35, párr. 2', u:'2012442'}},
  {f:'angloamericana', c:'ap', o:8, gr:'Las 7 cabezas', ap:'siete-cabezas', s:'Una de las 7 cabezas',
   b:'«Tenía 10 cuernos y 7 cabezas» … «tenía 7 cabezas y 10 cuernos»', r:'Ap 13:1; 17:3',
   bx:{t:'«Las 7 cabezas representan 7 montañas» … «Hay 7 reyes: 5 han caído, uno es y el otro todavía no ha llegado; pero cuando llegue tiene que quedarse por poco tiempo»', r:'Ap 17:9, 10'},
   i:{c:'7.ª cabeza: la potencia angloamericana',
      t:'La séptima y última cabeza es la potencia mundial formada por el Reino Unido y Estados Unidos, la que gobierna en el tiempo del fin, «en el día del Señor» (Ap 1:10). Surgió en la Primera Guerra Mundial, cuando las dos naciones formaron una alianza especial, y enseguida atacó al pueblo de Dios (Ap 13:7): prohibió algunas de sus publicaciones y encarceló a los que dirigían la predicación. Comparada con el largo dominio de Roma, se queda «poco tiempo», y no aparecerá ninguna otra cabeza antes de que la bestia sea destruida.',
      f:'La Atalaya, mayo de 2022, «El mensaje de Apocalipsis para los enemigos de Dios», párr. 8; La Atalaya, 15 de junio de 2012, «Jehová revela “las cosas que tienen que suceder dentro de poco”», párr. 5, 6 y 19; Apocalipsis... ¡se acerca su magnífica culminación!, cap. 35, párr. 7', u:'2022401'}},
  {f:'angloamericana', c:'ap', o:9, ap:'bestia-dos-cuernos', s:'La bestia salvaje de dos cuernos',
   b:'«vi otra bestia salvaje que subía de la tierra. Tenía dos cuernos como de cordero, pero empezó a hablar como un dragón» … «hasta hace bajar fuego del cielo a la tierra»', r:'Ap 13:11, 13',
   i:{c:'La potencia angloamericana',
      t:'La misma potencia que la séptima cabeza, pero en un papel especial. Los dos cuernos indican que es una potencia doble: el Reino Unido y Estados Unidos. Sube de la tierra porque es una potencia que ya existía. Apocalipsis la llama también «el falso profeta» (Ap 16:13; 19:20). Hizo «bajar fuego del cielo» con las dos bombas atómicas que terminaron la Segunda Guerra Mundial, resultado del trabajo conjunto de científicos británicos y estadounidenses; Daniel lo anunció: «Causará gran destrucción» (Da 8:24, nota). Es la que les dice a los habitantes de la tierra que le hagan una imagen a la bestia.',
      f:'La Atalaya, mayo de 2022, «El mensaje de Apocalipsis para los enemigos de Dios», párr. 9; La Atalaya, 15 de junio de 2012, «Jehová revela “las cosas que tienen que suceder dentro de poco”», párr. 12; Apocalipsis... ¡se acerca su magnífica culminación!, cap. 28, párr. 25 y 26', u:'2022401',
      cambio:'El libro «Magnífica culminación» (cap. 28, párr. 27) comparaba el fuego del cielo con el que hizo bajar Elías. Desde 2022 se explica que son las bombas atómicas.'}},
  {f:'onu', c:'ap', o:10, ap:'imagen-bestia', s:'La imagen de la bestia salvaje',
   b:'«que le hagan una imagen a la bestia salvaje» … «se le permitió darle aliento de vida a la imagen de la bestia salvaje, para que la imagen de la bestia salvaje hablara»', r:'Ap 13:14, 15',
   i:{c:'La Sociedad de Naciones y la ONU',
      t:'Una organización fundada a instancias de Gran Bretaña y Estados Unidos para unir y representar a los gobiernos del mundo: la Sociedad de Naciones, que apareció después de la Primera Guerra Mundial, desapareció cuando estalló la Segunda y volvió a surgir con el nombre de Naciones Unidas. Es una imagen de la bestia de siete cabezas y promueve que se la adore. Apocalipsis 17 la presenta como una bestia salvaje de color rojo escarlata.',
      f:'La Atalaya, 15 de junio de 2012, «Jehová revela “las cosas que tienen que suceder dentro de poco”», párr. 13; La Atalaya, mayo de 2022, «El mensaje de Apocalipsis para los enemigos de Dios», párr. 10; Apocalipsis... ¡se acerca su magnífica culminación!, cap. 28, párr. 29 y 30', u:'2012443'}},
  {f:'onu', c:'ap', o:11, ap:'bestia-escarlata', s:'La bestia salvaje de color rojo escarlata',
   b:'«una bestia salvaje de color rojo escarlata que estaba llena de nombres blasfemos» … «era pero ya no es, y aun así está a punto de subir del abismo»', r:'Ap 17:3, 8',
   i:{c:'La Sociedad de Naciones y la ONU',
      t:'La imagen de la bestia de Apocalipsis 13, con otro símbolo. Representa a la organización que se creó en 1919 para promover la paz mundial con el nombre de Sociedad de Naciones y que hoy es la Organización de las Naciones Unidas. «Era»: funcionó desde enero de 1920; «ya no es»: durante la Segunda Guerra Mundial cayó en un abismo de inactividad; «está a punto de subir del abismo»: en 1945 volvió a surgir como la ONU. Sobre ella va sentada la gran prostituta, Babilonia la Grande, que trata de influir en ella y controlarla; pero la bestia acabará destruyéndola.',
      f:'La Atalaya, noviembre de 2025, «Preguntas de los lectores», pág. 31; La Atalaya, mayo de 2022, «El mensaje de Apocalipsis para los enemigos de Dios», párr. 10 y recuadro; Apocalipsis... ¡se acerca su magnífica culminación!, cap. 34, párr. 4-6', u:'2025646'}},
  {f:'onu', c:'ap', o:12, ap:'octavo-rey', s:'Un octavo rey',
   b:'«la bestia salvaje que era pero ya no es»', r:'Ap 17:11',
   bx:{t:'«ella también es un octavo rey; surge de los 7 y se encamina a la destrucción»', r:'Ap 17:11'},
   i:{c:'La ONU, que no es una potencia mundial',
      t:'La Sociedad de Naciones y, desde 1945, las Naciones Unidas. No es una octava cabeza de la bestia ni una potencia mundial: es solo una imagen de la bestia, y su fuerza y su influencia dependen de los gobiernos que la apoyan. «Surge de los 7» porque le dan existencia y autoridad las potencias, sobre todo la séptima cabeza, la angloamericana, que impulsó la Sociedad de Naciones y es la principal promotora de la ONU. Se la llama rey porque ha recibido autoridad para realizar una acción que cambiará el curso de la historia.',
      f:'La Atalaya, 15 de junio de 2012, «Jehová revela “las cosas que tienen que suceder dentro de poco”», párr. 14; La Atalaya, julio de 2022, «El Reino de Dios ya está gobernando», párr. 13; Apocalipsis... ¡se acerca su magnífica culminación!, cap. 35, párr. 8', u:'2012443'}},
  {f:'gobiernos', c:'ap', o:13, ap:'diez-cuernos', s:'Los 10 cuernos',
   b:'«le entregan su poder y autoridad a la bestia salvaje»', r:'Ap 17:13',
   bx:{t:'«Los 10 cuernos que viste representan 10 reyes que todavía no han recibido un reino, pero sí recibirán autoridad como reyes por una hora junto con la bestia salvaje»', r:'Ap 17:12'},
   i:{c:'Los gobiernos que apoyan a la ONU',
      t:'Todos los gobiernos que apoyan a la bestia de color rojo escarlata. Gobiernan con ella poco tiempo, «por una hora», antes de Armagedón. Jehová pondrá en su corazón entregarle de repente su autoridad a la bestia (Ap 17:17); con esa autoridad, la bestia y los cuernos destruirán a Babilonia la Grande, la religión falsa. Cuando eso pase, la gran tribulación estará a punto de empezar.',
      f:'La Atalaya, noviembre de 2025, «Preguntas de los lectores», pág. 31; Apocalipsis... ¡se acerca su magnífica culminación!, cap. 35, párr. 12', u:'2025646',
      cambio:'Antes se explicaba que el pensamiento que Dios les pone en el corazón era destruir la religión falsa. Desde noviembre de 2025 se explica que es entregarle su autoridad a la bestia.'}},
  {f:'reino', c:'ap', o:14, ap:'cordero', s:'El Cordero',
   b:'«Lucharán contra el Cordero, pero el Cordero los vencerá porque es Señor de señores y Rey de reyes»', r:'Ap 17:14',
   i:{c:'Jesucristo, el Rey del Reino de Dios',
      t:'El Cordero es Jesucristo. Los 10 cuernos se oponen a él porque quieren conservar su soberanía en vez de aceptar el Reino de Dios. Como no pueden alcanzarlo en el cielo, atacan a sus hermanos ungidos que siguen en la Tierra; pero el Cordero los vencerá, y con él vencerán «los que son llamados, escogidos y fieles», los ungidos, al mantenerse íntegros. Es lo mismo que anuncia Daniel 2:44: el Reino de Dios hará añicos a esos reinos.',
      f:'Apocalipsis... ¡se acerca su magnífica culminación!, cap. 35, párr. 13 y 14', u:'1101988035'}},
];

/* ===================== LOS DOS REYES (Daniel 11:1–12:1) =====================
   La pestaña «Los dos reyes» de daniel.html: el texto de Daniel 11:1–12:1 por pasajes, en el orden
   del texto, y, con «Mostrar lo que no está en la Biblia», quién es cada rey según las publicaciones
   y cuándo, en una línea de años. Se puede ver la explicación actual (La Atalaya de mayo de 2020) o
   la del libro «Prestemos atención a las profecías de Daniel» (1999).

   DN_DA11     el texto de Daniel 11:1–12:1 en la TNM (2019), versículo por versículo ('11:1'…'12:1'),
               copiado de wol.jw.org sin las notas ni las referencias. Bíblico.

   DN_REYES    los pasajes, en el orden del texto:
     id      'da11-5', 'da11-30b'… (estable).
     r       los versículos («Da 11:29, 30a»; a y b son la primera y la segunda parte del versículo).
     vs      [primer versículo, último versículo] de DN_DA11 que se muestran completos.
     b       una cita literal y corta del pasaje, entre «» (bíblico; tiene que estar en DN_DA11).
     i       la explicación actual de las publicaciones:
             norte, sur  quién es el rey del norte y el del sur en el pasaje (null si no hay).
             otro        si el pasaje no habla de los dos reyes, de quién habla (Darío, Alejandro…).
             de, a       años con signo (negativo = a.e.c.). a: null = hasta hoy. de: null = en el futuro.
             fut         true si llega al futuro (Armagedón).
             aprox       alguna de las dos fechas es aproximada o deducida (se explica en t).
             fecha       opcional: cómo se escribe la fecha, si no basta con de y a.
             ded         opcional: {q:'norte'|'sur', t}: esa identificación es una deducción, y por qué.
             t, f, u     lo que pasó, la publicación y el documento de wol.
             cambio      opcional: lo que se decía antes y desde cuándo se explica como ahora.
     antes   opcional, si el libro de 1999 lo explicaba de otra manera: los mismos campos (norte, sur,
             otro, de, a, fut, aprox, fecha, t, f, u). Esas filas llevan 🔄.
     s99     opcional: una explicación que solo da el libro de 1999 (las publicaciones más recientes no
             la dan): {t, f, u}. Se ve en las dos vistas, con la etiqueta «Solo lo explica el libro de 1999».

   DN_REYES_HUECOS  los periodos sin rey del norte o sin rey del sur, que solo se ven con la interpretación:
     tras    el id del pasaje después del cual se muestran.
     sin     'norte', 'sur' o 'ambos'.
     modo    'ahora' o 'antes' si solo vale en una de las dos explicaciones (si no, en las dos).
     tipo    'sin': no hubo rey; 'calla': el libro no dice quién fue el rey o el texto no habla de él.
     n       el título que se ve en la tabla y en la ficha.
     de, a, aprox, fecha, t, f, u   como en «i». */

const DN_DA11 = {
  '11:1':'”Y yo, en el primer año de Darío el medo, me puse de pie para apoyarlo y fortalecerlo.',
  '11:2':'Lo que te voy a decir es verdad: ”¡Mira! Surgirán tres reyes más en Persia, y el cuarto acumulará mayores riquezas que todos los demás. Y, cuando se vuelva fuerte debido a sus riquezas, movilizará todo contra el reino de Grecia.',
  '11:3':'”Y surgirá un rey poderoso que gobernará con gran poder y hará lo que quiera.',
  '11:4':'Sin embargo, cuando haya surgido, su reino será fragmentado y esparcido hacia los cuatro vientos de los cielos, pero no será para sus descendientes ni será tan poderoso como cuando él gobernaba. Su reino será arrancado de raíz y pasará a otros que no son estos.',
  '11:5':'”Y el rey del sur, es decir, uno de sus príncipes, se volverá fuerte. Pero otro se impondrá y gobernará con gran poder, con una autoridad mucho mayor que la del anterior.',
  '11:6':'”Años después, ellos harán una alianza, y la hija del rey del sur irá adonde está el rey del norte para establecer el pacto. Pero ella no conservará el poder de su brazo. Y él no se mantendrá en pie, ni tampoco su brazo. Ella será entregada, ella y los que la llevaron, y el que causó su nacimiento, y el que la hizo fuerte en esos tiempos.',
  '11:7':'Y en lugar de él surgirá un brote de las raíces de ella. Entonces él saldrá al ejército y saldrá contra la fortaleza del rey del norte, los atacará y vencerá.',
  '11:8':'También se llevará a Egipto los dioses de ellos, sus imágenes de metal, sus valiosos objetos de plata y de oro, y cautivos. Y durante algunos años se mantendrá alejado del rey del norte,',
  '11:9':'quien saldrá contra el reino del rey del sur, pero regresará a su propia tierra.',
  '11:10':'”Sin embargo, sus hijos se prepararán para la guerra y reunirán un ejército grande y numeroso. Él avanzará y se extenderá como una inundación. Pero volverá atrás y luchará hasta llegar a su fortaleza.',
  '11:11':'”El rey del sur se enojará y saldrá a luchar contra él, es decir, contra el rey del norte. Este reunirá a una gran multitud, pero esta caerá en manos del otro.',
  '11:12':'Y se llevarán a la multitud. El corazón de él se enorgullecerá, y él hará caer a decenas de miles; pero no aprovechará su fuerte posición.',
  '11:13':'”Y el rey del norte regresará y reunirá a una multitud más grande que la primera. Al cabo de cierto tiempo, después de algunos años, saldrá con un ejército enorme y con muchos recursos.',
  '11:14':'En esos tiempos se levantarán muchos contra el rey del sur. ”Y los violentos de tu pueblo serán empujados a tratar de hacer realidad una visión, pero tropezarán.',
  '11:15':'”Entonces el rey del norte saldrá, levantará una rampa de ataque y capturará una ciudad fortificada. Y los brazos del sur no resistirán, ni tampoco sus mejores hombres. No tendrán fuerzas para resistir.',
  '11:16':'El que sale contra él hará lo que quiera, y nadie podrá hacerle frente. Se plantará en la Tierra Hermosa y tendrá en su mano la capacidad de exterminar.',
  '11:17':'Estará resuelto a salir con todas las fuerzas de su reino, y habrá un pacto con él; y él hará lo que se proponga. En cuanto a la hija de las mujeres, a él se le permitirá destruirla. Ella no resistirá y no continuará siendo de él.',
  '11:18':'Y él dirigirá su atención hacia las tierras costeras y conquistará muchas. Pero un comandante pondrá fin a las humillaciones que este le causó, y esas humillaciones acabarán. Y hará que sus humillaciones se vuelvan sobre él.',
  '11:19':'Entonces él dirigirá su atención a las fortalezas de su propio país, pero tropezará y caerá, y no lo encontrarán.',
  '11:20':'”En su lugar surgirá alguien que hará pasar un exactor por el reino espléndido, pero a los pocos días será destruido, aunque no será con furia ni en una guerra.',
  '11:21':'”En su lugar surgirá alguien despreciado, y no le darán la majestad del reino. Llegará en un tiempo de seguridad y se apoderará del reino con halagos.',
  '11:22':'A causa de él, los brazos de la inundación serán arrasados y destruidos, y lo mismo le pasará al Líder del pacto.',
  '11:23':'Y, debido a la alianza que ellos hicieron con él, este actuará con engaños, se alzará y se volverá poderoso mediante una nación pequeña.',
  '11:24':'Durante un tiempo de seguridad entrará en las regiones más ricas de la provincia y hará lo que no hicieron sus padres ni los padres de ellos. Repartirá el botín, los despojos y las riquezas entre ellos. También tramará planes malvados contra fortalezas, pero solo durante un tiempo.',
  '11:25':'”Y él reunirá fuerzas y valor para ir contra el rey del sur con un gran ejército, y el rey del sur se preparará para la guerra con un ejército inmensamente grande y poderoso. Pero él no se mantendrá en pie, porque tramarán planes malvados contra él.',
  '11:26':'Y los que comen sus manjares lo harán caer. ”Su ejército será arrasado y muchos caerán muertos.',
  '11:27':'”En cuanto a estos dos reyes, su corazón se inclinará a hacer lo que es malo, y ellos se sentarán a una misma mesa diciéndose mentiras el uno al otro. Pero nada tendrá éxito, porque el fin es todavía para el tiempo fijado.',
  '11:28':'”Y él regresará a su país con una gran cantidad de riquezas, y su corazón estará en contra del pacto santo. Hará lo que se proponga y regresará a su país.',
  '11:29':'”Al tiempo fijado volverá a ir contra el sur. Pero esta vez no será como antes,',
  '11:30':'porque las naves de Kitim irán contra él, y él será humillado. ”Entonces regresará y descargará su furia contra el pacto santo y hará lo que se proponga. Él regresará y prestará atención a los que dejan el pacto santo.',
  '11:31':'Se alzarán brazos procedentes de él, y ellos profanarán el santuario, la fortaleza, y quitarán el sacrificio constante. ”Y pondrán la cosa repugnante y devastadora.',
  '11:32':'”Con halagos él llevará a la apostasía a los que actúan perversamente contra el pacto. Pero el pueblo que conoce a su Dios vencerá y hará lo que se proponga.',
  '11:33':'Y los perspicaces de entre la gente harán entender a muchos. Durante unos días se les hará tropezar con espada y con fuego, con cautiverio y con saqueo.',
  '11:34':'Pero, cuando se les haga tropezar, recibirán un poco de ayuda. Muchos se les unirán con halagos.',
  '11:35':'Y se hará tropezar a algunos de los perspicaces para hacer una refinación debido a ellos y para hacer una purificación y un blanqueamiento hasta el tiempo del fin; porque esto es todavía para el tiempo fijado.',
  '11:36':'”El rey hará lo que quiera; se ensalzará y se engrandecerá por encima de todos los dioses, y dirá cosas sorprendentes contra el Dios de dioses. Y tendrá éxito hasta que la furia llegue a su fin, porque lo que está decidido tiene que suceder.',
  '11:37':'No mostrará respeto por el Dios de sus padres, ni mostrará respeto por el deseo de las mujeres ni por ningún otro dios, sino que se engrandecerá por encima de todos.',
  '11:38':'En cambio, le dará gloria al dios de las fortalezas. Con oro, plata, piedras preciosas y cosas valiosas le dará gloria a un dios que sus padres no conocieron.',
  '11:39':'Hará lo que se proponga contra las fortalezas más reforzadas, junto con un dios extranjero. Les dará gloria a los que lo apoyen y hará que ellos gobiernen a muchos. Repartirá el suelo a cambio de un precio.',
  '11:40':'”En el tiempo del fin, el rey del sur se envolverá en un conflicto con él. Entonces el rey del norte arremeterá contra él con carros, jinetes y muchas naves. Invadirá los países y pasará como una inundación.',
  '11:41':'También invadirá la Tierra Hermosa. Se hará tropezar a muchos países. Pero estos son los que se librarán de su mano: Edom, Moab y la parte principal de los ammonitas.',
  '11:42':'Él seguirá extendiendo su mano contra los países, y la tierra de Egipto no se librará.',
  '11:43':'Controlará los tesoros escondidos de oro y plata y todas las cosas valiosas de Egipto. Y los libios y los etíopes seguirán sus pasos.',
  '11:44':'”Pero lo inquietarán informes desde el este y desde el norte, y saldrá furioso a aniquilar y destruir a muchos.',
  '11:45':'Colocará sus tiendas reales entre el gran mar y la santa montaña de la Tierra Hermosa. Y llegará a su fin, y no tendrá quien lo ayude.',
  '12:1':'”Durante ese tiempo se levantará Miguel, el gran príncipe que está de pie a favor de tu pueblo. Y habrá un tiempo de angustia como el que no habrá habido desde que comenzó a existir una nación hasta ese tiempo. Durante ese tiempo se salvará tu pueblo, todo el que esté anotado en el libro.',
};

const DN_REYES = [
  {id:'da11-1', r:'Da 11:1', vs:['11:1', '11:1'],
   b:'«en el primer año de Darío el medo, me puse de pie para apoyarlo y fortalecerlo»',
   i:{norte:null, sur:null, otro:'Darío el medo', de:-539, a:-538,
      t:'El ángel sitúa el comienzo del mensaje en el primer año de Darío el medo (539/538 a.e.c.). Según el libro de Daniel, el ángel no apoyó a Darío, sino a Miguel, el príncipe del pueblo de Daniel, en su lucha contra el demonio que era el príncipe de Medopersia.',
      f:'Prestemos atención a las profecías de Daniel, cap. 13, párr. 3', u:'1101999032'}},

  {id:'da11-2', r:'Da 11:2', vs:['11:2', '11:2'],
   b:'«Surgirán tres reyes más en Persia, y el cuarto acumulará mayores riquezas que todos los demás»',
   i:{norte:null, sur:null, otro:'Ciro el Grande, Cambises II, Darío I y Jerjes I (Persia)', de:-539, a:-475,
      t:'Los tres reyes son Ciro el Grande, Cambises II y Darío I; el cuarto, Jerjes I, el rey Asuero de Ester. En 480 a.e.c. Jerjes lanzó contra Grecia una enorme expedición, pero los griegos lo vencieron en Salamina y, en 479 a.e.c., en Platea. Murió a fines de 475 a.e.c.',
      f:'Prestemos atención a las profecías de Daniel, cap. 13, párr. 4-7; «Toda Escritura es inspirada de Dios y provechosa», Estudio 3, sobre la muerte de Jerjes', u:'1101999032'}},

  {id:'da11-3', r:'Da 11:3', vs:['11:3', '11:3'],
   b:'«surgirá un rey poderoso que gobernará con gran poder y hará lo que quiera»',
   i:{norte:null, sur:null, otro:'Alejandro Magno (Grecia)', de:-336, a:-323,
      t:'Alejandro Magno subió al trono de Macedonia en 336 a.e.c., venció a Darío III en Gaugamela, y Grecia se convirtió en la potencia mundial. Murió en Babilonia en 323 a.e.c.',
      f:'Prestemos atención a las profecías de Daniel, cap. 13, párr. 8 y 9', u:'1101999032'}},

  {id:'da11-4', r:'Da 11:4', vs:['11:4', '11:4'],
   b:'«su reino será fragmentado y esparcido hacia los cuatro vientos de los cielos»',
   i:{norte:null, sur:null, otro:'Los cuatro generales de Alejandro', de:-323, a:-301,
      t:'El reino no pasó a su familia: su hermano y sus hijos fueron asesinados (en 317, 311 y 309 a.e.c.). Para 301 a.e.c., tras la batalla de Ipsos, cuatro de sus generales gobernaban el imperio: Casandro, Lisímaco, Seleuco I Nicátor y Tolomeo Lago.',
      f:'Prestemos atención a las profecías de Daniel, cap. 13, párr. 9-11', u:'1101999032'}},

  {id:'da11-5', r:'Da 11:5', vs:['11:5', '11:5'],
   b:'«el rey del sur, es decir, uno de sus príncipes, se volverá fuerte. Pero otro se impondrá»',
   i:{norte:'Seleuco I Nicátor (Siria)', sur:'Tolomeo I (Egipto)', de:-305, a:-281,
      t:'De los cuatro reinos, solo dos siguieron teniendo un papel destacado. Tolomeo I, que se proclamó rey en 305 a.e.c., fue el primer rey del sur; Seleuco I Nicátor, rey de Siria, prevaleció sobre él y gobernó con gran poder. Fue asesinado en 281 a.e.c. Los títulos «rey del norte» y «rey del sur» se daban a los gobernantes que estaban al norte y al sur del pueblo de Daniel. Al principio del conflicto, Judá estaba bajo el rey del sur, y lo estuvo hasta 198 a.e.c.',
      f:'Prestemos atención a las profecías de Daniel, cap. 13, párr. 12-17', u:'1101999032'}},

  {id:'da11-6', r:'Da 11:6', vs:['11:6', '11:6'],
   b:'«la hija del rey del sur irá adonde está el rey del norte para establecer el pacto»',
   i:{norte:'Antíoco II', sur:'Tolomeo II', de:-250, a:-246,
      t:'En 250 a.e.c. los dos reyes hicieron un acuerdo: Antíoco II se divorció de Laodice y se casó con Berenice, hija de Tolomeo II. Cuando Tolomeo II murió (246 a.e.c.), Antíoco II volvió con Laodice; ella hizo matar a Berenice y a su hijo, y envenenó a Antíoco II.',
      f:'Prestemos atención a las profecías de Daniel, cap. 13, párr. 18-20', u:'1101999032'}},

  {id:'da11-7', r:'Da 11:7-9', vs:['11:7', '11:9'],
   b:'«surgirá un brote de las raíces de ella»',
   i:{norte:'Seleuco II', sur:'Tolomeo III', de:-246, a:-242, aprox:true,
      t:'Tolomeo III, hermano de Berenice, vengó su muerte: tomó la parte fortificada de Antioquía, mató a Laodice y volvió a Egipto con los dioses que los persas se habían llevado y con un gran botín. Seleuco II entró en el reino del rey del sur, pero fue derrotado y, alrededor de 242 a.e.c., volvió a Antioquía.',
      f:'Prestemos atención a las profecías de Daniel, cap. 13, párr. 21-23', u:'1101999032'}},

  {id:'da11-10', r:'Da 11:10-12', vs:['11:10', '11:12'],
   b:'«sus hijos se prepararán para la guerra y reunirán un ejército grande y numeroso»',
   i:{norte:'Seleuco III y Antíoco III', sur:'Tolomeo IV', de:-223, a:-217, aprox:true,
      t:'Seleuco III fue asesinado antes de cumplir tres años de reinado, y su hermano Antíoco III atacó al rey del sur y conquistó ciudades de Judá. En 217 a.e.c., en Rafia, Tolomeo IV derrotó a su ejército, pero no aprovechó la victoria. (La fecha de inicio es aproximada: 223 a.e.c. es el comienzo del reinado de Antíoco III según Perspicacia, «Frigia»; el reinado de Seleuco III, anterior, no tiene fecha en las publicaciones.)',
      f:'Prestemos atención a las profecías de Daniel, cap. 13, párr. 24-26; Perspicacia para comprender las Escrituras, «Frigia»', u:'1101999032'}},

  {id:'da11-13', r:'Da 11:13-19', vs:['11:13', '11:19'],
   b:'«el rey del norte regresará y reunirá a una multitud más grande que la primera»',
   i:{norte:'Antíoco III (Antíoco el Grande)', sur:'Tolomeo V', de:-201, a:-187, aprox:true,
      t:'Unos dieciséis años después de Rafia, Antíoco III volvió con un ejército mayor. En 198 a.e.c. tomó Sidón, y Judá («la Tierra Hermosa») pasó del rey del sur al del norte. Presionado por Roma, casó a su hija Cleopatra I con Tolomeo V (193 a.e.c.), pero ella se puso de parte de su esposo. Roma, «un comandante», lo venció (Magnesia, 190 a.e.c.); murió en 187 a.e.c. Le sucedieron Seleuco IV y Antíoco IV; a Tolomeo V, Tolomeo VI. (La fecha de inicio es aproximada: se deduce de «dieciséis años o más» después de Rafia, en 217 a.e.c.)',
      f:'Prestemos atención a las profecías de Daniel, cap. 13, párr. 27-36 y cuadro «Los reyes de Daniel 11:5-19»', u:'1101999032'}},

  {id:'da11-20', r:'Da 11:20', vs:['11:20', '11:20'],
   b:'«surgirá alguien que hará pasar un exactor por el reino espléndido»',
   i:{norte:'Augusto (el Imperio romano)', sur:null, de:-30, a:14, aprox:true,
      t:'Octavio, César Augusto, el primer emperador romano, ocupó el lugar de Antíoco IV: el rey del norte pasó a ser el Imperio romano. En 2 a.e.c. ordenó un censo («un exactor»), y por ese decreto Jesús nació en Belén. Murió en agosto del año 14 de una enfermedad, no asesinado ni en una guerra. (La fecha de inicio es aproximada: el libro no dice en qué año pasa a ser el rey del norte; 30 a.e.c. es el año en que Egipto pasa a Roma.)',
      f:'Prestemos atención a las profecías de Daniel, cap. 14, párr. 4-6 y recuadro «Se honra a uno y se desprecia al otro»', u:'1101999034'}},

  {id:'da11-21', r:'Da 11:21-24', vs:['11:21', '11:24'],
   b:'«surgirá alguien despreciado, y no le darán la majestad del reino»',
   i:{norte:'Tiberio', sur:null, de:14, a:37,
      t:'Tiberio, el hijastro al que Augusto despreciaba, se apoderó del reino manipulando al Senado. En su reinado se destruyó al «Líder del pacto»: Jesús fue ejecutado en el año 33. Se hizo poderoso mediante la guardia pretoriana y murió en marzo del 37, considerado un tirano.',
      f:'Prestemos atención a las profecías de Daniel, cap. 14, párr. 7-15', u:'1101999034'}},

  {id:'da11-25', r:'Da 11:25, 26', vs:['11:25', '11:26'],
   b:'«el rey del sur se preparará para la guerra con un ejército inmensamente grande y poderoso»',
   i:{norte:'El Imperio alemán', sur:'Gran Bretaña; en la Primera Guerra Mundial, su alianza con Estados Unidos', de:1871, a:1918,
      t:'En 1871, un año después de que Charles Russell y sus compañeros formaran su grupo de estudio de la Biblia, reapareció el rey del norte: el Imperio alemán, que desafió la supremacía de Gran Bretaña. Para 1870, Gran Bretaña tenía el ejército más poderoso y era el mayor imperio del mundo. En la Primera Guerra Mundial, Gran Bretaña y Estados Unidos formaron una poderosa alianza militar, que reunió «un ejército inmensamente grande y poderoso». Funcionarios de alto rango del imperio («los que comen sus manjares») ayudaron a derrocar la monarquía, y el ejército alemán fue arrasado.',
      f:'La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 7-10 y nota b', u:'2020400',
      cambio:'El libro de Daniel (1999) aplicaba estos versículos al emperador romano Aureliano (rey del norte) y a la reina Zenobia de Palmira (rey del sur), en el siglo III. Desde La Atalaya de mayo de 2020 (nota b) «ya no parece apropiado» decirlo: entre el siglo II y finales del XIX no hubo rey del norte ni rey del sur.'},
   antes:{norte:'Aureliano, emperador romano', sur:'Zenobia, reina de Palmira', de:269, a:275,
      t:'Según el libro, «el emperador romano Aureliano personificó al rey del norte», y «Septimia Zenobia, reina de la colonia romana de Palmira, representó al rey del sur». En 269 el ejército de Palmira invadió Egipto. Aureliano derrotó a Zenobia en 272, Palmira se entregó y, en 274, Zenobia desfiló en la procesión triunfal de Aureliano en Roma. En 275, cuando Aureliano se disponía a lanzar una ofensiva contra los persas, unos oficiales, entre ellos «los que comían de su mesa», tramaron su asesinato y lo mataron. La primera confrontación con el rey del sur que predice la profecía después de Tiberio «no se produjo hasta el siglo III».',
      f:'Prestemos atención a las profecías de Daniel, cap. 14, párr. 15-20 y recuadro «Zenobia, la reina guerrera de Palmira»', u:'1101999034'}},

  {id:'da11-27', r:'Da 11:27, 28', vs:['11:27', '11:28'],
   b:'«se sentarán a una misma mesa diciéndose mentiras el uno al otro»',
   i:{norte:'El Imperio alemán', sur:'Gran Bretaña', de:1871, a:1914,
      t:'Antes de la Primera Guerra Mundial, Alemania y Gran Bretaña se decían que deseaban la paz, pero era mentira: en 1914 estalló la guerra. En las décadas anteriores, Alemania había acumulado riquezas y era la segunda economía del mundo. Según el libro de Daniel, se sentaron «a una misma mesa» al hacerse miembros del Tribunal Permanente de Arbitraje de La Haya (conferencias de 1898 y 1907).',
      f:'La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 11; Prestemos atención a las profecías de Daniel, cap. 15, párr. 2-9', u:'2020400'}},

  {id:'da11-29', r:'Da 11:29, 30a', vs:['11:29', '11:30'],
   b:'«las naves de Kitim irán contra él, y él será humillado»',
   i:{norte:'El Imperio alemán', sur:'Gran Bretaña y, después, su alianza con Estados Unidos', de:1914, a:1918,
      t:'Alemania decidió luchar contra el rey del sur, pero fue derrotada. Según el libro de Daniel, «las naves de Kitim» fueron sobre todo las de Gran Bretaña, reforzadas después por Estados Unidos, que le declaró la guerra a Alemania en 1917; Alemania admitió su derrota en noviembre de 1918. En esa guerra, tanto el gobierno alemán como el británico persiguieron a los siervos de Dios que se negaron a combatir.',
      f:'La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 11 y 12; Prestemos atención a las profecías de Daniel, cap. 15, párr. 10-15', u:'2020400'}},

  {id:'da11-30b', r:'Da 11:30b, 31a', vs:['11:30', '11:31'],
   b:'«profanarán el santuario, la fortaleza, y quitarán el sacrificio constante»',
   i:{norte:'Alemania; desde 1933, la Alemania nazi', sur:'La alianza de Gran Bretaña y Estados Unidos', de:1918, a:1945,
      t:'Después de la derrota de 1918 vinieron en Alemania años de inestabilidad y la Gran Depresión, y Hitler fue nombrado canciller en enero de 1933. En la década de 1930 y sobre todo en la Segunda Guerra Mundial, el rey del norte atacó al pueblo de Dios: prohibió la obra y la predicación (eso es quitar «el sacrificio constante»), mató a cientos de siervos de Jehová y envió a miles a campos de concentración. Según el libro de Daniel, los «brazos» son las fuerzas militares con las que el rey del norte combatió al rey del sur. Alemania se rindió el 7 de mayo de 1945.',
      f:'La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 13; Prestemos atención a las profecías de Daniel, cap. 15, párr. 16-22', u:'2020400'}},

  {id:'da11-31b', r:'Da 11:31b', vs:['11:31', '11:31'],
   b:'«Y pondrán la cosa repugnante y devastadora»',
   i:{norte:'La Unión Soviética y sus aliados', sur:'La alianza de Gran Bretaña y Estados Unidos', de:1945, a:null,
      ded:{q:'norte', t:'La Atalaya de mayo de 2020 dice que los dos reyes cooperaron para colocar «la cosa repugnante», pero no dice quién era el rey del norte en ese momento. Que fuera la Unión Soviética se deduce de su gráfico «Reyes rivales en el tiempo del fin», que pone la ONU en 1945, cuando la Unión Soviética ya ocupaba ese papel (Da 11:32-39), y del libro de Daniel, que la cuenta entre los miembros de la ONU.'},
      t:'Los dos reyes cooperaron para colocar «la cosa repugnante y devastadora»: la Organización de las Naciones Unidas, fundada el 24 de octubre de 1945. Antes había sido la Sociedad de Naciones, inactiva durante la Segunda Guerra Mundial. Es «repugnante» porque promete la paz mundial, que solo el Reino de Dios puede traer, y «devastadora» porque tendrá un papel central en destruir las religiones falsas.',
      f:'La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 17 y 18, y gráfico «Reyes rivales en el tiempo del fin»; Prestemos atención a las profecías de Daniel, cap. 15, párr. 24', u:'2020400'},
   antes:{norte:'El III Reich de Hitler', sur:'La potencia angloamericana', de:1945, a:null,
      t:'En el cuadro del libro, Da 11:30b, 31 es el III Reich de Hitler, y el rey del sur, la potencia angloamericana. «La cosa repugnante» es la ONU: al fundarse, el 24 de octubre de 1945, «la cosa repugnante que el ángel había predicho —las Naciones Unidas— estaba ‘puesta en el lugar’». El libro no dice quién la pone.',
      f:'Prestemos atención a las profecías de Daniel, cap. 15, párr. 23-25 y cuadro de la pág. 268', u:'1101999035'}},

  {id:'da11-32', r:'Da 11:32-35', vs:['11:32', '11:35'],
   b:'«el pueblo que conoce a su Dios vencerá y hará lo que se proponga»',
   i:{norte:'La Unión Soviética y sus aliados', sur:'La alianza de Gran Bretaña y Estados Unidos', de:1945, a:1991,
      t:'Después de la Segunda Guerra Mundial, la Unión Soviética y sus aliados se convirtieron en el rey del norte: prohibieron la predicación y enviaron a miles de testigos al destierro, pero no pudieron detener la obra. Según el libro de Daniel, los que «actúan perversamente contra el pacto» son los líderes de la cristiandad, que buscaron la amistad del gobierno soviético. Cuando la Unión Soviética cayó en 1991, el pueblo de Dios recibió «un poco de ayuda»: un periodo de libertad para predicar.',
      f:'La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 14, 15 y nota f; «¿Quién es “el rey del norte” hoy en día?», párr. 3; Prestemos atención a las profecías de Daniel, cap. 16, párr. 3-10', u:'2020400'}},

  {id:'da11-36', r:'Da 11:36-39', vs:['11:36', '11:39'],
   b:'«No mostrará respeto por el Dios de sus padres»',
   i:{norte:'La Unión Soviética y sus aliados', sur:'La alianza de Gran Bretaña y Estados Unidos', de:1945, a:1991,
      t:'La Unión Soviética intentó acabar con las religiones (ya en 1918 había hecho que se enseñara el ateísmo en las escuelas). Dio gloria al «dios de las fortalezas»: gastó enormes cantidades de dinero en su ejército y produjo miles de armas nucleares. Con el tiempo, los dos reyes acumularon armamento suficiente para aniquilar a miles de millones de personas.',
      f:'La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 16', u:'2020400'}},

  {id:'da11-40', r:'Da 11:40, 41a', vs:['11:40', '11:41'],
   b:'«En el tiempo del fin, el rey del sur se envolverá en un conflicto con él»',
   i:{norte:'Rusia y sus aliados', sur:'La alianza de Gran Bretaña y Estados Unidos', de:1991, a:null, aprox:true,
      t:'Tras la caída de la Unión Soviética (1991), poco a poco Rusia y sus aliados se convirtieron en el rey del norte. El pasaje da una visión general del tiempo del fin: los dos reyes siguen luchando por controlar el mundo (la OTAN, la carrera armamentista, guerras en África, Asia y América Latina, la guerra cibernética). El rey del norte ha invadido una y otra vez «la Tierra Hermosa», hoy el lugar simbólico donde el pueblo de Dios adora y predica: lo hicieron la Alemania nazi, la Unión Soviética y, en 2017, Rusia, que prohibió la obra y las publicaciones. En 2018 el Cuerpo Gobernante identificó a Rusia y sus aliados como el rey del norte. (La fecha es aproximada: La Atalaya dice que Da 11:40–12:1 trata del periodo que empieza en la década de 1990, pero también lo llama una visión general del tiempo del fin, con ejemplos de antes.)',
      f:'La Atalaya, mayo de 2020, «¿Quién es “el rey del norte” hoy en día?», párr. 3-9; «“El rey del norte” en el tiempo del fin», párr. 3; La Atalaya, agosto de 2023, «Las profecías bíblicas: mucho que aprender», párr. 15 y 16', u:'2020401',
      cambio:'El libro de Daniel (1999) aplicaba estos versículos al bloque comunista en la Guerra Fría. Desde La Atalaya de mayo de 2020 se explican como una visión general del tiempo del fin, y el rey del norte de hoy son Rusia y sus aliados (identificados así en 2018).'},
   antes:{norte:'El bloque comunista', sur:'La potencia angloamericana', de:1948, a:1989,
      t:'El conflicto es la Guerra Fría, «que se extendió de 1948 a 1989». El «empuje» del rey del sur incluye el tratado de paz punitivo que impuso al rey del norte de entonces tras la Primera Guerra Mundial, y después la OTAN y el espionaje; el rey del norte respondió con expansionismo y guerras en África, Asia y América Latina. «Entrará en la tierra de la Decoración [la heredad espiritual del pueblo de Jehová]»: persiguió a los cristianos verdaderos.',
      f:'Prestemos atención a las profecías de Daniel, cap. 16, párr. 2 y 15, 16', u:'1101999036'}},

  {id:'da11-41b', r:'Da 11:41b-43', vs:['11:41', '11:43'],
   b:'«estos son los que se librarán de su mano: Edom, Moab y la parte principal de los ammonitas»',
   i:{norte:'Rusia y sus aliados', sur:'La alianza de Gran Bretaña y Estados Unidos', de:1991, a:null, aprox:true,
      t:'La Atalaya de mayo de 2020 trata Da 11:40-43 como una visión general del tiempo del fin, pero no explica quiénes son Edom, Moab y Ammón, ni Egipto, los libios y los etíopes.',
      f:'La Atalaya, mayo de 2020, «¿Quién es “el rey del norte” hoy en día?», párr. 5', u:'2020401'},
   antes:{norte:'El bloque comunista', sur:'La potencia angloamericana («Egipto»)', de:1948, a:1989,
      t:'El rey del norte seguía siendo el bloque comunista, y «Egipto», el rey del sur.',
      f:'Prestemos atención a las profecías de Daniel, cap. 16, párr. 17-19', u:'1101999036'},
   s99:{t:'«En la antigüedad, Edom, Moab y Ammón estaban ubicados entre los dominios del rey del sur egipcio y los del rey del norte sirio.» «En tiempos modernos, representan a las naciones y organizaciones que el rey del norte no fue capaz de conquistar, aunque lo intentó.» «Egipto» es el rey del sur, que no se libró de los efectos: sufrió «una notable derrota en Vietnam». Los libios y los etíopes «bien pudieran prefigurar a las naciones que, en sentido geográfico, son vecinas del “Egipto” moderno (el rey del sur)» y que a veces han seguido al rey del norte. Controlar «los tesoros escondidos» de Egipto: el rey del norte ha influido mucho en la manera en que el rey del sur ha usado sus recursos económicos.',
      f:'Prestemos atención a las profecías de Daniel, cap. 16, párr. 17-19', u:'1101999036'}},

  {id:'da11-44', r:'Da 11:44, 45', vs:['11:44', '11:45'],
   b:'«lo inquietarán informes desde el este y desde el norte, y saldrá furioso a aniquilar y destruir a muchos»',
   i:{norte:'Rusia y sus aliados, con las naciones de Gog de Magog', sur:'La alianza de Gran Bretaña y Estados Unidos', de:null, a:null, fut:true,
      t:'Futuro. Es posible que describa el ataque final contra el pueblo de Dios: después del estallido de la gran tribulación, los reyes de la tierra formarán una coalición, «Gog de la tierra de Magog». Antes, los siervos de Jehová proclamarán un severo mensaje de condena, como una tormenta de granizo (Ap 16:21): «Es posible que este mensaje severo y el ataque final de los enemigos de Dios sean los mismos acontecimientos que menciona Daniel 11:44, 45». Los «muchos» que el rey del norte quiere destruir parecen ser los siervos de Jehová. El ataque desatará Armagedón: el rey del norte «llegará a su fin», igual que las otras naciones de Gog de Magog. El rey del sur tampoco desaparece a manos del rey del norte: seguirá existiendo hasta Armagedón.',
      f:'La Atalaya, mayo de 2020, «¿Quién es “el rey del norte” hoy en día?», párr. 10 y 13-16', u:'2020401',
      cambio:'El libro de Daniel (1999) decía que el rey del norte de estos versículos estaba «todavía por surgir», que los informes «desde el naciente» podrían ser el acto de Jehová de poner en el corazón de los gobernantes destruir a Babilonia la Grande, y que Gog era Satanás. Desde La Atalaya del 15 de mayo de 2015, Gog es una coalición de naciones, y desde la de mayo de 2020 el rey del norte de estos versículos es el de hoy.'},
   antes:{norte:'Todavía por surgir', sur:'La potencia angloamericana', de:null, a:null, fut:true,
      t:'La disolución de la Unión Soviética, en diciembre de 1991, «supuso un serio revés para el rey del norte». ¿Quién lo sería en Da 11:44, 45? «Solo el tiempo responderá estas preguntas». De los informes «desde el naciente» dice que la expresión «bien pudiera aludir al acto de Jehová de poner en el corazón de los líderes humanos» el deseo de destruir a la gran ramera religiosa, Babilonia la Grande; pero «el contenido exacto de los informes “desde el naciente y desde el norte” lo determinará únicamente Dios». El ataque contra el pueblo de Dios es el de Gog, que según el libro es Satanás.',
      f:'Prestemos atención a las profecías de Daniel, cap. 16, párr. 20-27 y cuadro de la pág. 284', u:'1101999036'}},

  {id:'da12-1', r:'Da 12:1', vs:['12:1', '12:1'],
   b:'«se levantará Miguel, el gran príncipe que está de pie a favor de tu pueblo»',
   i:{norte:null, sur:null, otro:'Miguel: Jesucristo, Rey desde 1914', de:1914, a:null, fut:true,
      t:'Miguel es Jesucristo. Está «de pie» a favor del pueblo de Dios desde 1914, cuando se estableció su Reino en los cielos, y «se levantará» para destruir a sus enemigos en Armagedón, al final del «tiempo de angustia» (la gran tribulación). Se salvará «todo el que esté anotado en el libro»: los que sirven a Jehová y a Jesús.',
      f:'La Atalaya, mayo de 2020, «¿Quién es “el rey del norte” hoy en día?», párr. 17 y 18', u:'2020401'}},
];

const DN_REYES_HUECOS = [
  {tras:'da11-13', sin:'norte', tipo:'sin', n:'Sin rey del norte', de:-163, a:-30, aprox:true,
   t:'En 168 a.e.c. Roma obligó a Antíoco IV a salir de Egipto, y eso puso fin a la confrontación entre el rey del norte sirio y el rey del sur egipcio. Antíoco IV fue el último rey sirio que hizo de rey del norte: después de su muerte (163 a.e.c.), los reyes seléucidas que siguieron gobernando Siria ya no ocupan esa posición, porque Roma domina; Siria fue provincia romana desde 64 a.e.c. Los Tolomeos siguen siendo el rey del sur hasta 30 a.e.c. El siguiente rey del norte es Augusto (Da 11:20), cuando Roma ya ha subyugado a Siria y a Egipto. (El final es aproximado: el libro no da el año exacto en que Augusto pasa a ser el rey del norte.)',
   f:'Prestemos atención a las profecías de Daniel, cap. 14, párr. 1-4', u:'1101999034'},
  {tras:'da11-13', sin:'sur', modo:'ahora', tipo:'sin', n:'Sin rey del sur', de:-30, a:1870,
   t:'En 30 a.e.c. Egipto pasó a ser provincia romana y dejó de ser el rey del sur. El libro de Daniel (1999) ponía después a la reina Zenobia de Palmira como rey del sur en el siglo III (Da 11:25, 26), pero desde La Atalaya de mayo de 2020 ya no se dice eso: entre el siglo II y finales del XIX no hubo rey del norte ni rey del sur. El siguiente rey del sur es Gran Bretaña, que para 1870 era el mayor imperio del mundo. (Ninguna de las dos publicaciones lo dice todo de una vez: el periodo sale de juntar lo que dicen las dos.)',
   f:'Prestemos atención a las profecías de Daniel, cap. 14, párr. 3 y 15; La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 5, 7 y nota b', u:'2020400'},
  {tras:'da11-13', sin:'sur', modo:'antes', tipo:'calla', n:'El libro no nombra ningún rey del sur', de:-30, a:269,
   t:'En 30 a.e.c. Egipto pasó a ser provincia romana y dejó de ser el rey del sur. El libro no nombra a ningún rey del sur hasta Zenobia: la primera confrontación del rey del norte romano con el rey del sur que predice la profecía «no se produjo hasta el siglo III».',
   f:'Prestemos atención a las profecías de Daniel, cap. 14, párr. 3 y 15', u:'1101999034'},
  {tras:'da11-21', sin:'ambos', modo:'ahora', tipo:'sin', n:'Sin rey del norte ni rey del sur', de:100, a:1871, aprox:true, fecha:'Del siglo II a 1871',
   t:'En algún momento del siglo II, la congregación cayó en manos de cristianos falsos, y hasta finales del siglo XIX no hubo un grupo organizado de siervos de Dios a los que atacar: por eso en ese tiempo no hubo rey del norte ni rey del sur. Ya no se dice que el emperador Aureliano fuera el rey del norte ni que la reina Zenobia fuera el rey del sur, como decía el libro de Daniel. El rey del norte reaparece en 1871 con el Imperio alemán. (La fecha de inicio es aproximada: las publicaciones solo dicen «el siglo segundo».)',
   f:'La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 5, 6 y 9, y nota b', u:'2020400'},
  {tras:'da11-21', sin:'norte', modo:'antes', tipo:'calla', n:'Los sucesores de Tiberio, de los que el texto no habla', de:37, a:269, fecha:'Del 37 al siglo III',
   t:'Según el libro, «entre los sucesores de Tiberio que personificaron al rey del norte figuraron Cayo César (Calígula), Claudio I, Nerón, Vespasiano, Tito, Domiciano, Nerva, Trajano y Adriano». El texto de Daniel no habla de ellos: pasa de Tiberio (Da 11:21-24) a la confrontación del siglo III (Da 11:25).',
   f:'Prestemos atención a las profecías de Daniel, cap. 14, párr. 15', u:'1101999034'},
  {tras:'da11-25', sin:'ambos', modo:'antes', tipo:'calla', n:'El libro no dice quiénes fueron los reyes', de:275, a:1871, aprox:true, fecha:'Del siglo III a 1871',
   t:'Después de Aureliano, «otros gobernantes romanos lo reemplazaron». El libro repasa la historia de esos siglos (la caída de Roma en 476 y el Sacro Imperio Romano, que según algunos historiadores empezó con Carlomagno en el año 800 y terminó en 1806), pero no dice quiénes fueron el rey del norte y el rey del sur. En el siglo XIX, «el nuevo rey del norte, Alemania, se había presentado en la escena mundial»; Gran Bretaña, un imperio desde el siglo XVII, aparece como rey del sur a finales del siglo XIX.',
   f:'Prestemos atención a las profecías de Daniel, cap. 14, párr. 20-27; cap. 15, párr. 2', u:'1101999034'},
];
