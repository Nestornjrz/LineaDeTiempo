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

   «LA ESTATUA» (DN_ESTATUA), «EL GRAN ÁRBOL» (DN_DA4 y DN_ARBOL), «LA ESCRITURA EN LA PARED» (DN_DA5 y DN_PARED), «LAS BESTIAS» (DN_DA7 y DN_BESTIAS), «EL CARNERO Y EL MACHO» (DN_DA8
   y DN_CARNERO), «LAS 70 SEMANAS» (DN_DA9 y DN_SEMANAS), «EL TIEMPO DEL FIN» (DN_DA12 y DN_FIN), «LOS DOS REYES» (DN_DA11, DN_REYES y DN_REYES_HUECOS), «CONEXIONES» (DN_HILO_GRUPOS, DN_HILO_COLS y
   DN_HILOS) y el juego de juegos.html (DN_JUEGO) se explican más abajo, sobre sus datos.

   Después de cambiar este archivo, ejecuta: node herramientas/validar-daniel.cjs */

const DN_LIBROS = {
  'Nú':[4, 'Números'], '2Cr':[14, '2 Crónicas'], 'Ne':[16, 'Nehemías'], 'Sl':[19, 'Salmos'], 'Is':[23, 'Isaías'], 'Jer':[24, 'Jeremías'], 'Eze':[26, 'Ezequiel'], 'Da':[27, 'Daniel'], 'Job':[18, 'Job'], 'Mt':[40, 'Mateo'],
  'Lu':[42, 'Lucas'], 'Jn':[43, 'Juan'], 'Heb':[58, 'Hebreos'], 'Ap':[66, 'Apocalipsis'],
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
   bx:{t:'«en la parte final del reinado de ellos, cuando los ofensores completen sus actos, surgirá un rey de aspecto feroz»', r:'Da 8:23'},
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

/* ===================== LA ESTATUA (Daniel 2) =====================
   La pestaña «La estatua» de daniel.html: el dibujo de la estatua del sueño de Nabucodonosor, parte
   por parte, con los símbolos de Daniel 2 de DN_CELDAS (lo que dice el texto, b; lo que explica la
   propia Biblia, bx, y la explicación de las publicaciones, i). Aquí solo van las fechas, que son
   interpretación, y la explicación del libro «Prestemos atención a las profecías de Daniel» (1999)
   donde era distinta. Las fechas son las del cuadro de la pág. 56 de ese libro y las del apéndice B9
   de la TNM («Las potencias mundiales predichas por Daniel»), las mismas que las potencias de datos.js.

   DN_ESTATUA  las partes, en el orden del texto (de la cabeza a los pies, y la piedra):
     id      el símbolo de DN_CELDAS ('da2-1'…).
     tr      los tramos de años de la explicación actual: [{de, a, fut, siempre, aprox, fecha, n}]
             de, a, aprox y fecha como en DN_REYES; fut: hasta Armagedón (sin fecha); siempre: no
             termina; n: el nombre del tramo, si hay más de uno.
     nf      opcional: una nota sobre las fechas.
     antes   opcional: la explicación del libro de 1999, si era distinta: c (qué representaba), tr
             (sus tramos), ded (si la fecha se deduce: por qué), t, f, u y nf. */

const DN_ESTATUA = [
  {id:'da2-1', tr:[{de:-607, a:-539}]},
  {id:'da2-2', tr:[{de:-539, a:-331}]},
  {id:'da2-3', tr:[{de:-331, a:-30}]},
  {id:'da2-4', tr:[{de:-30, a:1914, aprox:'fin', fecha:'Desde 30 a.e.c.'}],
   nf:'Las publicaciones no dan una fecha de fin para Roma: la séptima potencia mundial salió de ella (el hierro de las piernas llega hasta los pies) y se formó en la Primera Guerra Mundial. Por eso la barra se difumina hasta 1914, como en la línea de tiempo.',
   antes:{c:'Roma y la potencia angloamericana',
     tr:[{n:'Roma', de:-30, a:1914, aprox:'fin', fecha:'Roma, desde 30 a.e.c.'},
         {n:'La potencia angloamericana', de:1763, fut:true, fecha:'la potencia angloamericana, desde 1763'}],
     nf:'El libro no da una fecha de fin para Roma.',
     t:'Las piernas de hierro representaban «tanto al Imperio romano como a la potencia mundial binaria angloamericana». Gran Bretaña había sido una provincia del Imperio romano, y para el año 1763 ya era el Imperio británico; en 1776, trece colonias americanas se independizaron y formaron los Estados Unidos. Con el tiempo, la alianza angloamericana llegó a ser la séptima potencia mundial de las profecías bíblicas. El cuadro del libro la pone «desde 1763».',
     f:'Prestemos atención a las profecías de Daniel, cap. 4, párr. 24, y cuadro de la pág. 56', u:'1101999023'}},
  {id:'da2-5', tr:[{de:1914, fut:true}],
   antes:{c:'Todos los gobiernos del tiempo del fin',
     tr:[{de:1914, fut:true, fecha:'En el tiempo del fin'}],
     ded:'El libro no da un año para los pies: dice que son los gobiernos del «tiempo del fin». La barra empieza en 1914, cuando empezó el tiempo del fin según las publicaciones.',
     t:'Los pies y los dedos de hierro mezclado con barro representaban «la manifestación final de la gobernación humana», la que existiría en «el tiempo del fin». Los diez dedos eran todas las potencias y gobiernos que existen a la vez, porque en la Biblia el diez a veces significa lo completo en sentido terrenal. Algunos gobiernos son autoritarios, como el hierro; el barro, «la prole de la humanidad» (Da 2:43), es la gente común, que reclama voz y voto. «Cuando le llegue el fin a la imagen, el mundo estará verdaderamente fragmentado en sentido político.»',
     f:'Prestemos atención a las profecías de Daniel, cap. 4, párr. 26-28, y cuadro de la pág. 56', u:'1101999023'}},
  {id:'da2-6', tr:[{de:1914, siempre:true, fecha:'Desde 1914; golpeará la estatua en Armagedón'}],
   antes:{c:'El Reino de Dios, que acabará con todos los gobiernos',
     tr:[{de:1914, siempre:true, fecha:'Desde 1914; golpeará la estatua en Armagedón'}],
     t:'Como ahora, la piedra era el Reino mesiánico de Dios: en octubre de 1914, al terminar «los tiempos señalados de las naciones», se cortó de la «montaña» de la soberanía universal de Jehová. Pero, como los dedos eran todos los gobiernos del tiempo del fin, al golpear los pies la piedra haría pedazos «a todos los reinos que esta representa»: a todos los gobiernos humanos.',
     f:'Prestemos atención a las profecías de Daniel, cap. 4, párr. 33-35', u:'1101999023'}},
];

/* ===================== EL GRAN ÁRBOL (Daniel 4) =====================
   La pestaña «El gran árbol» de daniel.html, como «Las bestias»: el sueño del árbol (Da 4:10-18) y
   cómo se cumplió en Nabucodonosor (Da 4:28-37), con un dibujo por fila y, arriba, los siete tiempos
   en cuadros. Daniel 4 no está en el cuadro de las profecías: todas las filas son propias. Lo que
   explica Daniel (Da 4:19-27) va en bx. El cumplimiento mayor (la soberanía de Jehová, de 607 a.e.c.
   a 1914) es interpretación, del libro «Prestemos atención a las profecías de Daniel» (cap. 6) y de
   Perspicacia («Tiempos señalados de las naciones»); las fechas tienen que coincidir con
   'siete-tiempos' de datos.js.

   DN_DA4   el texto de Daniel 4 en la TNM (2019), como DN_DA7.
   DN_ARBOL las filas, como DN_SEMANAS (g: 'sueno' o 'cumple'). */

const DN_DA4 = {
  '4:1':'“Del rey Nabucodonosor a gente de todo pueblo, nación e idioma que vive en toda la tierra: ¡Que su paz sea abundante!',
  '4:2':'Me complace proclamar los milagros y las cosas impresionantes que el Dios Altísimo ha hecho conmigo.',
  '4:3':'¡Qué grandes son sus milagros y qué poderosas son las cosas impresionantes que hace! Su reino es un reino eterno, y su dominio dura generación tras generación.',
  '4:4':'”Yo, Nabucodonosor, estaba tranquilo en mi casa y disfrutaba de prosperidad en mi palacio.',
  '4:5':'Tuve un sueño que me dio miedo. Mientras estaba acostado en la cama, las imágenes y visiones de mi cabeza me asustaron.',
  '4:6':'Así que di la orden de que trajeran ante mí a todos los sabios de Babilonia para que me revelaran la interpretación del sueño.',
  '4:7':'”Entonces entraron los sacerdotes-magos, los adivinos, los caldeos y los astrólogos. Cuando les conté el sueño, no pudieron revelarme su interpretación.',
  '4:8':'Por fin vino ante mí Daniel, llamado Beltsasar por el nombre de mi dios y en quien está el espíritu de los dioses santos. Así que le conté el sueño:',
  '4:9':'”‘Oh, Beltsasar, jefe de los sacerdotes-magos, sé bien que el espíritu de los dioses santos está en ti y que no hay ningún secreto que se te resista. Explícame las visiones que tuve en mi sueño y su interpretación.',
  '4:10':'”’En las visiones que tuve en mi cabeza mientras estaba en la cama, vi un árbol altísimo en medio de la tierra.',
  '4:11':'El árbol creció y se hizo fuerte, y su copa llegó a los cielos. Podía verse desde todos los rincones de la tierra.',
  '4:12':'Su follaje era hermoso, tenía mucho fruto y en él había comida para todos. Los animales del campo buscaban su sombra y las aves del cielo vivían en sus ramas. Todo ser vivo comía de él.',
  '4:13':'”’Mientras veía las visiones de mi cabeza acostado en la cama, vi a un vigilante, un santo, que bajaba de los cielos.',
  '4:14':'Y gritó: “¡Corten el árbol, córtenle las ramas, quítenle las hojas y esparzan su fruto! Que los animales huyan de debajo de él y los pájaros de sus ramas.',
  '4:15':'Pero dejen el tocón con sus raíces en la tierra, con una atadura de hierro y de cobre, entre la hierba del campo. Que lo moje el rocío del cielo y que esté con los animales entre la vegetación de la tierra.',
  '4:16':'Que se le cambie el corazón: en vez del de un ser humano, que se le dé el de un animal, y que pasen siete tiempos por él.',
  '4:17':'Esto es por decreto de los vigilantes, y este veredicto es anunciado por los santos, para que todo el que vive sepa que el Altísimo es Gobernante en el reino de la humanidad y que él se lo da a quien él quiere, y sobre él coloca incluso al hombre más humilde”.',
  '4:18':'”’Este fue el sueño que tuve yo, el rey Nabucodonosor. Ahora, oh, Beltsasar, dime su interpretación, porque ninguno de los otros sabios de mi reino puede revelarme la interpretación. Pero tú sí puedes, porque el espíritu de dioses santos está en ti’.',
  '4:19':'”Entonces Daniel, llamado Beltsasar, se inquietó por un momento y sus pensamientos empezaron a asustarlo. ”El rey le dijo: ‘Oh, Beltsasar, no dejes que el sueño y su interpretación te asusten’. ”Beltsasar respondió: ‘Oh, mi señor, que el sueño se cumpla en los que te odian y su interpretación en tus enemigos.',
  '4:20':'”’El árbol que viste, que se hizo grande y fuerte, cuya copa llegó a los cielos, el que se veía desde toda la tierra,',
  '4:21':'que tenía un follaje hermoso, mucho fruto y comida para todos, bajo el que vivían los animales del campo y en cuyas ramas residían las aves del cielo,',
  '4:22':'ese árbol eres tú, oh, rey, porque te has hecho grande y fuerte, tu grandeza ha crecido y ha llegado a los cielos, y tu dominio ha alcanzado todos los rincones de la tierra.',
  '4:23':'”’Y el rey vio a un vigilante, un santo, que bajaba de los cielos diciendo: “Corten el árbol y acaben con él, pero dejen el tocón con sus raíces en la tierra, con una atadura de hierro y de cobre, entre la hierba del campo. Que lo moje el rocío del cielo y que esté con los animales del campo hasta que pasen siete tiempos por él”.',
  '4:24':'Oh, rey, esta es la interpretación, y este es el decreto del Altísimo que tiene que sucederle a mi señor el rey.',
  '4:25':'Te echarán de entre los hombres, vivirás con los animales del campo y comerás hierba como los toros. El rocío del cielo te mojará, y pasarán siete tiempos por ti, hasta que sepas que el Altísimo es Gobernante en el reino de la humanidad y que él se lo da a quien él quiere.',
  '4:26':'”’Pero, como dijeron que se dejara el tocón del árbol con sus raíces, recuperarás tu reino cuando reconozcas que los cielos están gobernando.',
  '4:27':'Por lo tanto, oh, rey, acepta mi consejo, por favor. Apártate de tus pecados haciendo lo que está bien; apártate de tu maldad mostrándoles compasión a los pobres. Quizás se prolongue tu prosperidad’”.',
  '4:28':'Todo esto le sucedió al rey Nabucodonosor.',
  '4:29':'Doce meses después, él estaba caminando en la azotea del palacio real de Babilonia.',
  '4:30':'El rey decía: “¿No es esta Babilonia la Grande, la que yo mismo he construido para la casa real con mi propia fuerza y poder, y para la gloria de mi majestad?”.',
  '4:31':'Mientras el rey todavía tenía estas palabras en la boca, se oyó una voz de los cielos que dijo: “Oh, rey Nabucodonosor, a ti se te dice: ‘El reino se te ha quitado',
  '4:32':'y se te echa de entre la humanidad. Vivirás con los animales del campo y comerás hierba como los toros. Pasarán siete tiempos por ti, hasta que sepas que el Altísimo es Gobernante en el reino de la humanidad y que él se lo da a quien él quiere’”.',
  '4:33':'En ese momento, esas palabras se cumplieron en Nabucodonosor. Él fue echado de entre la humanidad y empezó a comer hierba como los toros. Su cuerpo se mojaba con el rocío del cielo, el cabello le creció tan largo como plumas de águila y sus uñas eran como garras de pájaro.',
  '4:34':'“Cuando terminó ese periodo, yo, Nabucodonosor, levanté la mirada hacia los cielos y recobré el juicio. Y alabé al Altísimo; alabé y le di gloria al que vive para siempre, porque su dominio es un dominio eterno y su reino dura generación tras generación.',
  '4:35':'Comparados con él, todos los habitantes de la tierra no son nada, y él actúa según su propia voluntad con el ejército de los cielos y los habitantes de la tierra. Y no hay nadie que pueda impedírselo o que pueda decirle: ‘¿Qué has hecho?’.',
  '4:36':'”En ese momento recobré el juicio y recuperé la gloria de mi reino, mi majestad y mi esplendor. Mis altos funcionarios y mis nobles acudieron a mí con gran interés; se me devolvió el reino, y mi grandeza aumentó todavía más.',
  '4:37':'”Ahora yo, Nabucodonosor, alabo, ensalzo y le doy gloria al Rey de los cielos, porque todas sus obras son verdad y sus caminos son justos, y porque puede humillar a los que se comportan con orgullo”.',
};

const DN_ARBOL = [
  // El sueño (Da 4:10-18)
  {id:'da4-arbol', g:'sueno', s:'Un árbol altísimo en medio de la tierra',
   b:'«vi un árbol altísimo en medio de la tierra. El árbol creció y se hizo fuerte, y su copa llegó a los cielos»', r:'Da 4:10-12',
   bx:{t:'«ese árbol eres tú, oh, rey, porque te has hecho grande y fuerte»', r:'Da 4:22'},
   i:{c:'La soberanía de Jehová',
      t:'Daniel le dijo a Nabucodonosor que el árbol era él. Pero el sueño también tiene un cumplimiento mayor: el árbol representa la soberanía de Jehová, su derecho a gobernar, en especial sobre la Tierra. Durante un tiempo, Jehová la ejerció por medio de los reyes de la línea de David, que gobernaban en Jerusalén.',
      f:'Prestemos atención a las profecías de Daniel, cap. 6, párr. 10 y 24; Perspicacia para comprender las Escrituras, «Tiempos señalados de las naciones»', u:'1101999025'}},
  {id:'da4-vigilante', g:'sueno', s:'Un vigilante, un santo, baja de los cielos',
   b:'«vi a un vigilante, un santo, que bajaba de los cielos»', r:'Da 4:13',
   i:{c:'Un ángel',
      t:'El vigilante, «un santo», es un ángel justo que representa a Dios (Sl 103:20, 21).',
      f:'Prestemos atención a las profecías de Daniel, cap. 6, párr. 8', u:'1101999025'}},
  {id:'da4-cortar', g:'sueno', m:'otro', s:'«¡Corten el árbol!»',
   b:'«¡Corten el árbol, córtenle las ramas, quítenle las hojas y esparzan su fruto!»', r:'Da 4:14',
   tr:[{de:-607, a:-607, fecha:'607 a.e.c.'}],
   i:{c:'La destrucción de Jerusalén (607 a.e.c.)',
      t:'En el cumplimiento mayor, el árbol se cortó en 607 a.e.c., cuando Babilonia destruyó Jerusalén: Jehová permitió que se acabara el reino de la línea de David, la forma visible en que ejercía su soberanía sobre la Tierra.',
      f:'Prestemos atención a las profecías de Daniel, cap. 6, párr. 24; Perspicacia para comprender las Escrituras, «Tiempos señalados de las naciones»', u:'1101999025'}},
  {id:'da4-tocon', g:'sueno', s:'El tocón, con una atadura de hierro y de cobre',
   b:'«dejen el tocón con sus raíces en la tierra, con una atadura de hierro y de cobre, entre la hierba del campo»', r:'Da 4:15',
   bx:{t:'«como dijeron que se dejara el tocón del árbol con sus raíces, recuperarás tu reino cuando reconozcas que los cielos están gobernando»', r:'Da 4:26'},
   i:{c:'El Reino volvería a brotar',
      t:'El tocón con sus raíces muestra que el árbol volvería a brotar. La atadura impedía que brotara mientras pasaban los siete tiempos: Jehová no permitiría que su gobierno sobre la Tierra volviera a tener un rey hasta que terminaran. Al final de ese periodo, Jehová soltó la atadura y le dio el reino a su Hijo.',
      f:'Perspicacia para comprender las Escrituras, «Tiempos señalados de las naciones»; Prestemos atención a las profecías de Daniel, cap. 6, párr. 29', u:'1200000316'}},
  {id:'da4-corazon', g:'sueno', s:'Un corazón de animal',
   b:'«Que se le cambie el corazón: en vez del de un ser humano, que se le dé el de un animal»', r:'Da 4:16',
   i:{c:'La locura de Nabucodonosor',
      t:'En Nabucodonosor se cumplió cuando perdió la razón y vivió como un animal: su corazón humano se cambió por el de un toro (Da 4:33). El libro sobre Daniel no explica qué representa el corazón de animal en el cumplimiento mayor.',
      f:'Prestemos atención a las profecías de Daniel, cap. 6, párr. 9 y 18', u:'1101999025'}},
  {id:'da4-siete', g:'sueno', m:'otro', s:'Siete tiempos',
   b:'«que pasen siete tiempos por él»', r:'Da 4:16',
   bx:{t:'«pasarán siete tiempos por ti, hasta que sepas que el Altísimo es Gobernante en el reino de la humanidad»', r:'Da 4:25'},
   tr:[{de:-607, a:1914, fecha:'De 607 a.e.c. a 1914'}],
   i:{c:'2.520 años: de 607 a.e.c. a 1914',
      t:'En Nabucodonosor, los siete tiempos fueron siete años. En la Biblia, tres tiempos y medio son 1.260 días (Ap 12:6, 14), así que cada tiempo es un año de 360 días, y siete tiempos son 2.520 días. Contando un día por un año (Nú 14:34; Eze 4:6), en el cumplimiento mayor son 2.520 años: desde octubre de 607 a.e.c., cuando se destruyó Jerusalén, hasta octubre de 1914. Jesús los llamó «los tiempos señalados de las naciones», en los que Jerusalén sería pisoteada por las naciones (Lu 21:24).',
      f:'Prestemos atención a las profecías de Daniel, cap. 6, párr. 25-28; Perspicacia para comprender las Escrituras, «Tiempos señalados de las naciones»; La Atalaya, 1 de octubre de 2014, «¿Cuándo comenzó a gobernar el Reino de Dios? (Primera parte)»', u:'1101999025'}},
  {id:'da4-humilde', g:'sueno', m:'piedra', s:'El Altísimo le da el reino al hombre más humilde',
   b:'«el Altísimo es Gobernante en el reino de la humanidad y que él se lo da a quien él quiere, y sobre él coloca incluso al hombre más humilde»', r:'Da 4:17',
   tr:[{de:1914, siempre:true, fecha:'Desde 1914'}],
   i:{c:'Jesucristo, Rey desde 1914',
      t:'El hombre más humilde es Jesucristo. Cuando terminaron los siete tiempos, en 1914, Jehová le dio la gobernación: Jesús empezó a gobernar en el cielo como Rey del Reino de Dios.',
      f:'Prestemos atención a las profecías de Daniel, cap. 6, párr. 29', u:'1101999025'}},
  // El sueño se cumple en Nabucodonosor (Da 4:28-37)
  {id:'da4-locura', g:'cumple', s:'Nabucodonosor come hierba como los toros',
   b:'«Él fue echado de entre la humanidad y empezó a comer hierba como los toros»', r:'Da 4:29-33',
   i:{c:'Siete años de locura',
      t:'Doce meses después del sueño, mientras se jactaba de Babilonia, Nabucodonosor perdió la razón durante siete años. El libro sobre Daniel compara sus síntomas con los de una enfermedad mental descrita por los médicos, en la que la persona cree ser un animal, y menciona un texto cuneiforme fragmentario que parece hablar de un trastorno mental del rey.',
      f:'Prestemos atención a las profecías de Daniel, cap. 6, párr. 15-18, 22 y 23', u:'1101999025'}},
  {id:'da4-vuelve', g:'cumple', s:'Recobra el juicio y se le devuelve el reino',
   b:'«levanté la mirada hacia los cielos y recobré el juicio. Y alabé al Altísimo» … «se me devolvió el reino»', r:'Da 4:34-37',
   tr:[{de:1914, a:1914, fecha:'En el cumplimiento mayor, 1914'}],
   i:{c:'En el cumplimiento mayor, 1914',
      t:'Cuando pasaron los siete años, Nabucodonosor reconoció al Altísimo y recuperó su reino, aunque eso no lo convirtió en adorador de Jehová. Igual que el tocón quedó libre de su atadura, en el cumplimiento mayor Jehová soltó la atadura en 1914 y le dio el Reino a su Hijo.',
      f:'Prestemos atención a las profecías de Daniel, cap. 6, párr. 19-21 y 29', u:'1101999025'}},
];

/* ===================== LA ESCRITURA EN LA PARED (Daniel 5) =====================
   La pestaña «La escritura en la pared» de daniel.html, como «Las bestias»: el banquete de Belsasar
   (Da 5:1-9), Daniel lee la escritura (Da 5:10-28) y esa misma noche (Da 5:29-31), con un dibujo por
   fila y, arriba, las cuatro palabras de la pared. Daniel 5 no es una visión ni está en el cuadro de
   las profecías: todas las filas son propias. Lo que explica Daniel de cada palabra (Da 5:26-28) va
   en bx. Quién era Belsasar, la fecha (539 a.e.c.) y cómo cayó Babilonia son interpretación, del libro
   «Prestemos atención a las profecías de Daniel» (cap. 7) y de Perspicacia («Belsasar», «Mené» y
   «Darío»); las fechas tienen que coincidir con las de datos.js (Nabucodonosor, la caída de Babilonia
   y las potencias Babilonia y Medopersia).

   DN_DA5   el texto de Daniel 5 en la TNM (2019), como DN_DA7.
   DN_PARED las filas, como DN_ARBOL (g: 'banquete', 'daniel' o 'noche'). */

const DN_DA5 = {
  '5:1':'El rey Belsasar organizó un gran banquete para mil de sus nobles y estuvo bebiendo vino enfrente de ellos.',
  '5:2':'Bajo los efectos del vino, Belsasar ordenó que le llevaran los recipientes de oro y plata que su padre Nabucodonosor había sacado del templo de Jerusalén. El rey quería beber de ellos junto con sus nobles, sus concubinas y sus esposas secundarias.',
  '5:3':'Así que le llevaron los recipientes de oro que se habían sacado del templo de la casa de Dios en Jerusalén, y el rey, sus nobles, sus concubinas y sus esposas secundarias bebieron de ellos.',
  '5:4':'Bebieron vino y alabaron a dioses de oro y plata, de cobre, hierro, madera y piedra.',
  '5:5':'En ese momento aparecieron los dedos de la mano de un hombre y comenzaron a escribir sobre el enlucido de la pared del palacio del rey, enfrente del candelabro, y el rey veía la mano que estaba escribiendo.',
  '5:6':'Entonces el rey se puso pálido y sus pensamientos lo aterrorizaron; sus caderas empezaron a temblar y sus rodillas a chocar una contra otra.',
  '5:7':'El rey gritó que reunieran a los adivinos, los caldeos y los astrólogos. Les dijo a los sabios de Babilonia: “A cualquiera que lea esta escritura y me diga su interpretación, haré que lo vistan de púrpura, que le pongan un collar de oro en el cuello y que sea el tercer gobernante en el reino”.',
  '5:8':'Entonces entraron todos los sabios del rey, pero ninguno fue capaz de leer la escritura ni de revelarle su interpretación al rey.',
  '5:9':'De modo que el rey Belsasar se asustó muchísimo y su cara palideció, y sus nobles estaban desconcertados.',
  '5:10':'Cuando la reina se enteró de las palabras del rey y sus nobles, entró en el salón de banquetes. La reina dijo: “¡Oh, rey, vive eternamente! No dejes que tus pensamientos te aterroricen ni que tu cara palidezca.',
  '5:11':'En tu reino hay un hombre que tiene el espíritu de dioses santos. En los días de tu padre se vio que tenía iluminación y entendimiento y una sabiduría como la sabiduría de los dioses. Tu padre, el rey Nabucodonosor, lo nombró jefe de los sacerdotes-magos, los adivinos, los caldeos y los astrólogos; eso hizo tu padre, oh, rey.',
  '5:12':'Daniel, a quien el rey llamó Beltsasar, tenía un espíritu extraordinario y tenía conocimiento y entendimiento para interpretar sueños, aclarar enigmas y resolver problemas complicados. Así pues, manda llamar a Daniel, y él te dirá la interpretación”.',
  '5:13':'De modo que llevaron a Daniel ante el rey. El rey le preguntó a Daniel: “¿Eres tú Daniel, uno de los desterrados de Judá que mi padre el rey trajo de Judá?',
  '5:14':'Me han dicho que tienes el espíritu de los dioses y que en ti hay iluminación, entendimiento y extraordinaria sabiduría.',
  '5:15':'Ante mí han traído a los sabios y a los adivinos para que lean esta escritura y me revelen su interpretación, pero ninguno es capaz de darme la interpretación del mensaje.',
  '5:16':'Sin embargo, he oído que tú puedes dar interpretaciones y resolver problemas complicados. Pues bien, si eres capaz de leer la escritura y revelarme su interpretación, haré que te vistan de púrpura, que te pongan un collar de oro en el cuello y que seas el tercer gobernante en el reino”.',
  '5:17':'Entonces Daniel le respondió al rey: “Puedes quedarte con tus regalos y darles tus premios a otros. Aun así, le leeré la escritura al rey y le revelaré su interpretación.',
  '5:18':'Oh, rey, el Dios Altísimo le dio a tu padre Nabucodonosor el reino, la grandeza, la honra y la majestad.',
  '5:19':'Y, debido a la grandeza que le dio, gente de todo pueblo, nación e idioma temblaba de miedo ante él. Mataba o dejaba vivir a quien quería y engrandecía o humillaba a quien quería.',
  '5:20':'Pero, cuando su corazón se volvió arrogante y su espíritu se endureció hasta el punto de actuar con insolencia, se le quitó el trono de su reino y su dignidad.',
  '5:21':'Se le echó de entre la humanidad, se le cambió el corazón al de un animal y empezó a vivir con los asnos salvajes. Comió hierba como los toros y su cuerpo se mojó con el rocío del cielo, hasta que se dio cuenta de que el Dios Altísimo es Gobernante en el reino de la humanidad y que sobre él coloca a quien él quiere.',
  '5:22':'”Pero tú, su hijo Belsasar, aunque sabías todo esto, no humillaste tu corazón.',
  '5:23':'Al contrario, desafiaste al Señor de los cielos. Hiciste que te trajeran los recipientes de su casa y luego bebiste vino de ellos con tus nobles, tus concubinas y tus esposas secundarias. Y alabaste a dioses de plata y oro, de cobre, hierro, madera y piedra, dioses que no ven ni oyen ni saben nada. Pero no le diste gloria al Dios que tiene en sus manos tu aliento y todos tus caminos.',
  '5:24':'Por eso él envió la mano que escribió estas palabras.',
  '5:25':'Y esto es lo que se escribió: MENÉ, MENÉ, TEQUEL y PARSÍN.',
  '5:26':'”Esta es la interpretación de las palabras: MENÉ: Dios ha numerado los días de tu reino y le ha puesto fin.',
  '5:27':'”TEQUEL: has sido pesado en la balanza y se ha visto que no pesas lo suficiente.',
  '5:28':'”PERÉS: tu reino ha sido dividido y entregado a los medos y los persas”.',
  '5:29':'Entonces Belsasar dio la orden y vistieron a Daniel de púrpura, le pusieron un collar de oro en el cuello y anunciaron con un heraldo que él sería el tercer gobernante en el reino.',
  '5:30':'Esa misma noche mataron a Belsasar, el rey caldeo.',
  '5:31':'Y Darío el medo recibió el reino; tenía unos 62 años de edad.',
};

const DN_PARED = [
  // El banquete de Belsasar (Da 5:1-9)
  {id:'da5-banquete', g:'banquete', m:'oro', s:'Un gran banquete para mil nobles',
   b:'«El rey Belsasar organizó un gran banquete para mil de sus nobles y estuvo bebiendo vino enfrente de ellos»', r:'Da 5:1',
   tr:[{de:-539, a:-539, fecha:'Noche del 5 al 6 de octubre de 539 a.e.c.'}],
   i:{c:'Belsasar, corregente de Babilonia',
      t:'Belsasar era el hijo mayor de Nabonido, el rey de Babilonia, y gobernaba con él como corregente: por eso solo podía ofrecer el tercer puesto en el reino (Da 5:16). El banquete fue la noche del 5 al 6 de octubre de 539 a.e.c. Nabonido había sido derrotado por las fuerzas de Medopersia y se había refugiado en Borsippa, y el ejército de Ciro estaba acampado a las afueras de la ciudad. Aun así, Belsasar y sus nobles se sentían seguros detrás de las murallas de Babilonia.',
      f:'Prestemos atención a las profecías de Daniel, cap. 7, párr. 2-4 y 9; Perspicacia para comprender las Escrituras, «Belsasar»', u:'1101999026'}},
  {id:'da5-recipientes', g:'banquete', s:'Los recipientes del templo de Jerusalén',
   b:'«Belsasar ordenó que le llevaran los recipientes de oro y plata que su padre Nabucodonosor había sacado del templo de Jerusalén» … «Bebieron vino y alabaron a dioses de oro y plata, de cobre, hierro, madera y piedra»', r:'Da 5:2-4',
   i:{c:'Un insulto a Jehová',
      t:'Los recipientes del templo estaban destinados solo a la adoración pura (Is 52:11). Belsasar no los pidió porque faltaran copas: al beber de ellos mientras alababa a sus dioses, quería ensalzar a sus dioses falsos por encima de Jehová. Fue un acto deliberado de desprecio contra el Dios de los judíos.',
      f:'Prestemos atención a las profecías de Daniel, cap. 7, párr. 5 y 6; Perspicacia para comprender las Escrituras, «Belsasar»', u:'1101999026'}},
  {id:'da5-mano', g:'banquete', s:'Los dedos de una mano escriben en la pared',
   b:'«aparecieron los dedos de la mano de un hombre y comenzaron a escribir sobre el enlucido de la pared del palacio del rey, enfrente del candelabro»', r:'Da 5:5, 6',
   bx:{t:'«Por eso él envió la mano que escribió estas palabras»', r:'Da 5:24'},
   i:{c:'Un mensaje de Jehová',
      t:'La mano apareció junto a una parte bien iluminada de la pared y escribió un mensaje enigmático en el enlucido. Los arqueólogos han descubierto que las paredes de los palacios de Babilonia eran de ladrillo con una capa de enlucido. Belsasar, que quería parecer grande ante sus nobles, temblaba tanto que le chocaban las rodillas.',
      f:'Prestemos atención a las profecías de Daniel, cap. 7, párr. 7 y 8, y nota b', u:'1101999026'}},
  {id:'da5-sabios', g:'banquete', s:'Ningún sabio puede leer la escritura',
   b:'«entraron todos los sabios del rey, pero ninguno fue capaz de leer la escritura ni de revelarle su interpretación al rey»', r:'Da 5:7-9',
   i:{c:'La religión de Babilonia, un engaño',
      t:'No se sabe por qué no pudieron leerla. Quizás no conocían las letras, o, como el arameo y el hebreo se escribían sin vocales, no supieron qué palabras eran ni qué querían decir. Su fracaso mostró que eran unos charlatanes y que el venerado sistema religioso de Babilonia era un engaño.',
      f:'Prestemos atención a las profecías de Daniel, cap. 7, párr. 10-12; Perspicacia para comprender las Escrituras, «Mené»', u:'1101999026'}},
  // Daniel lee la escritura (Da 5:10-28)
  {id:'da5-reina', g:'daniel', s:'La reina recomienda a Daniel',
   b:'«En tu reino hay un hombre que tiene el espíritu de dioses santos» … «manda llamar a Daniel, y él te dirá la interpretación»', r:'Da 5:10-12',
   i:{c:'Probablemente la reina madre',
      t:'La reina era probablemente la reina madre, no la esposa de Belsasar; algunos estudiosos creen que era Nitocris, hija de Nabucodonosor. Recordaba a Daniel de los tiempos de Nabucodonosor. Al parecer, Belsasar no lo conocía: quizás Daniel había perdido su puesto en el gobierno cuando murió Nabucodonosor.',
      f:'Prestemos atención a las profecías de Daniel, cap. 7, párr. 13; Perspicacia para comprender las Escrituras, «Belsasar»', u:'1101999026'}},
  {id:'da5-regalos', g:'daniel', s:'«Puedes quedarte con tus regalos»',
   b:'«Puedes quedarte con tus regalos y darles tus premios a otros. Aun así, le leeré la escritura al rey y le revelaré su interpretación»', r:'Da 5:13-17',
   i:{c:'Daniel, con más de 90 años',
      t:'Daniel tenía seguramente más de 90 años y llevaba unas ocho décadas desterrado, pero seguía sirviendo fielmente a Jehová. No dejó que los halagos ni la oferta de riquezas y poder lo influyeran: le dio al rey el mensaje de Jehová con valor y sin suavizarlo.',
      f:'Prestemos atención a las profecías de Daniel, cap. 7, párr. 13-15', u:'1101999026'}},
  {id:'da5-nabucodonosor', g:'daniel', m:'oro', s:'Lo que le pasó a Nabucodonosor',
   b:'«cuando su corazón se volvió arrogante y su espíritu se endureció hasta el punto de actuar con insolencia, se le quitó el trono de su reino y su dignidad»', r:'Da 5:18-21',
   tr:[{de:-624, a:-582, fecha:'Reinó de 624 a 582 a.e.c.'}],
   i:{c:'Nabucodonosor, el «padre» de Belsasar',
      t:'Daniel le recuerda a Belsasar lo que cuenta Daniel 4: Jehová humilló a Nabucodonosor cuando se volvió orgulloso. El texto llama a Nabucodonosor «padre» de Belsasar. Según las publicaciones, Belsasar era hijo de Nabonido y quizás nieto de Nabucodonosor por su madre; o Nabucodonosor era su «padre» en el sentido de que había reinado antes que él.',
      f:'Prestemos atención a las profecías de Daniel, cap. 7, párr. 2 y 15; Perspicacia para comprender las Escrituras, «Belsasar»', u:'1101999026'}},
  {id:'da5-reproche', g:'daniel', s:'«No humillaste tu corazón»',
   b:'«Pero tú, su hijo Belsasar, aunque sabías todo esto, no humillaste tu corazón» … «no le diste gloria al Dios que tiene en sus manos tu aliento y todos tus caminos»', r:'Da 5:22-24',
   i:{c:'Belsasar no aprendió la lección',
      t:'Belsasar sabía lo que le había pasado a Nabucodonosor, pero no aprendió la lección: fue más lejos que él y desafió a Jehová. Daniel le dijo sin miedo, delante de sus nobles, que sus dioses no ven ni oyen ni saben nada, y que es Jehová quien le da el aliento.',
      f:'Prestemos atención a las profecías de Daniel, cap. 7, párr. 15 y 16', u:'1101999026'}},
  {id:'da5-mene', g:'daniel', m:'oro', s:'MENÉ, MENÉ',
   b:'«MENÉ, MENÉ»', r:'Da 5:25',
   bx:{t:'«MENÉ: Dios ha numerado los días de tu reino y le ha puesto fin»', r:'Da 5:26'},
   tr:[{de:-607, a:-539, fecha:'De 607 a 539 a.e.c.'}],
   i:{c:'Los días de Babilonia, contados',
      t:'Literalmente, las cuatro palabras significan «una mina, una mina, un siclo y medios siclos»: unidades de peso, de mayor a menor valor. Pero, según las vocales que se le pongan, MENÉ también puede leerse «contado» o «numerado». Jehová había numerado los días de Babilonia como potencia mundial: de los 70 años que iba a durar el destierro de los judíos ya habían pasado 68 (Jer 29:10). Quizás MENÉ se escribió dos veces porque anunciaba el fin de los dos reyes, Nabonido y Belsasar.',
      f:'Prestemos atención a las profecías de Daniel, cap. 7, párr. 18 y 19; Perspicacia para comprender las Escrituras, «Mené»', u:'1101999026'}},
  {id:'da5-tequel', g:'daniel', s:'TEQUEL',
   b:'«TEQUEL»', r:'Da 5:25',
   bx:{t:'«TEQUEL: has sido pesado en la balanza y se ha visto que no pesas lo suficiente»', r:'Da 5:27'},
   i:{c:'Belsasar, pesado en la balanza',
      t:'TEQUEL significa «siclo», pero sus letras también pueden leerse «pesado». Se escribió una sola vez, quizás porque iba dirigido sobre todo a Belsasar, que había faltado al respeto a Jehová. Para Jehová, las naciones son como una capa de polvo en los platillos de una balanza (Is 40:15).',
      f:'Prestemos atención a las profecías de Daniel, cap. 7, párr. 20', u:'1101999026'}},
  {id:'da5-peres', g:'daniel', m:'plata', s:'PARSÍN',
   b:'«PARSÍN»', r:'Da 5:25',
   bx:{t:'«PERÉS: tu reino ha sido dividido y entregado a los medos y los persas»', r:'Da 5:28'},
   tr:[{de:-539, a:-331, fecha:'De 539 a 331 a.e.c.'}],
   i:{c:'Medopersia',
      t:'PARSÍN significa literalmente «medios siclos», pero sus letras también pueden leerse «divisiones» y «persas»: un triple juego de palabras. Daniel la leyó en singular, PERÉS, quizás porque hablaba con un solo rey. Babilonia pasó a manos de los medos y los persas, la potencia mundial que en la estatua de Daniel 2 es el pecho y los brazos de plata.',
      f:'Prestemos atención a las profecías de Daniel, cap. 7, párr. 21', u:'1101999026'}},
  // Esa misma noche (Da 5:29-31)
  {id:'da5-purpura', g:'noche', s:'Daniel, el tercer gobernante del reino',
   b:'«vistieron a Daniel de púrpura, le pusieron un collar de oro en el cuello y anunciaron con un heraldo que él sería el tercer gobernante en el reino»', r:'Da 5:29',
   i:{c:'Daniel acepta los honores',
      t:'Esta vez Daniel no rechazó los honores, porque reflejaban la honra que se le debía a Jehová. Quizás Belsasar esperaba suavizar la sentencia honrando al profeta de Jehová, pero ya era demasiado tarde. Era un puesto muy alto: por encima solo estaban los dos reyes, Nabonido y Belsasar.',
      f:'Prestemos atención a las profecías de Daniel, cap. 7, párr. 9 y 22', u:'1101999026'}},
  {id:'da5-muerte', g:'noche', m:'oro', s:'Esa misma noche mataron a Belsasar',
   b:'«Esa misma noche mataron a Belsasar, el rey caldeo»', r:'Da 5:30',
   tr:[{de:-539, a:-539, fecha:'Octubre de 539 a.e.c.'}],
   i:{c:'Babilonia cae ante Ciro (539 a.e.c.)',
      t:'Mientras se celebraba el banquete, se cumplía lo que Isaías había profetizado casi 200 años antes: Jehová ungiría a Ciro para conquistar Babilonia, sus aguas «se secarían» y sus puertas quedarían abiertas (Is 44:27; 45:1-3). Los ejércitos de Ciro desviaron el Éufrates, avanzaron por el lecho del río y entraron por las puertas, que los guardias habían dejado abiertas. Babilonia cayó casi sin resistencia (Jer 51:30). El libro sobre Daniel añade que la antigua Babilonia es un símbolo de Babilonia la Grande, el imperio mundial de la religión falsa, que también «cayó» de repente, en 1919, cuando el pueblo de Jehová quedó libre de su cautiverio (Ap 17:5; 18:4).',
      f:'Prestemos atención a las profecías de Daniel, cap. 7, párr. 23-26; Perspicacia para comprender las Escrituras, «Belsasar»; La Atalaya, marzo de 2016, «¿Cuánto tiempo tuvo Babilonia la Grande prisionero al pueblo de Dios?»', u:'1101999026',
      cambio:'El libro sobre Daniel (1999) decía que el pueblo de Dios fue desterrado a Babilonia la Grande en 1918. La Atalaya de marzo de 2016 explica que ese cautiverio duró desde el siglo segundo hasta 1919, como en «Nueva luz».'}},
  {id:'da5-dario', g:'noche', m:'plata', s:'Darío el medo recibe el reino',
   b:'«Y Darío el medo recibió el reino; tenía unos 62 años de edad»', r:'Da 5:31',
   tr:[{de:-539, a:-539, fecha:'En 539 a.e.c.'}],
   i:{c:'Un rey medo, bajo Ciro',
      t:'Darío el medo sucedió a Belsasar cuando las fuerzas de Ciro conquistaron Babilonia; más adelante se le llama «Darío hijo de Asuero», «un descendiente de los medos» (Da 9:1). La historia no lo menciona con ese nombre. Muchas obras lo identifican con Gubaru, el gobernador de Babilonia después de la conquista, que pudo gobernar como virrey de Ciro, pero Perspicacia dice que esas pruebas no son determinantes.',
      f:'Perspicacia para comprender las Escrituras, «Darío», núm. 1', u:'1200001124'}},
];

/* ===================== LAS CUATRO BESTIAS (Daniel 7) =====================
   La pestaña «Las bestias» de daniel.html: la visión de Daniel 7 en el orden del texto, con un
   dibujo por fila. Primero lo que sale del mar (Da 7:2-8) y después el juicio (Da 7:9-14, 18-27).
   Sin «Mostrar lo que no está en la Biblia», el texto y lo que explica el propio ángel; con esa
   opción, qué es cada cosa según las publicaciones y, si la tiene, una barra en la línea de años
   (la misma de «La estatua»). Se puede ver la explicación actual o la del libro de 1999, que
   fechaba el cuerno pequeño (la potencia angloamericana) desde 1763.

   DN_DA7      el texto de Daniel 7 en la TNM (2019), versículo por versículo ('7:1'…'7:28'),
               copiado de wol.jw.org sin las notas ni las referencias. Bíblico.

   DN_BESTIAS  las filas, en el orden del texto:
     id      el símbolo de DN_CELDAS ('da7-1'…) o, si no está en el cuadro, un id propio ('da7-mar'…).
     g       'mar' (lo que sale del mar) o 'juicio'.
     s, b, r, bx, i   solo en las filas que no están en DN_CELDAS, como en DN_CELDAS: el nombre, la
             cita literal (tiene que estar en DN_DA7), lo que explica el ángel y la interpretación.
     tr      opcional: los tramos de años, como en DN_ESTATUA; {arm:true} es una marca en Armagedón.
     nf      opcional: una nota sobre las fechas.
     antes   opcional: la explicación del libro de 1999, si era distinta (como en DN_ESTATUA). */

const DN_DA7 = {
  '7:1':'En el primer año del rey Belsasar de Babilonia, Daniel tuvo un sueño y visiones en su cabeza mientras estaba acostado en la cama. Luego puso por escrito el sueño; dejó un registro completo del asunto.',
  '7:2':'Daniel declaró: “En las visiones que tuve durante la noche, vi que los cuatro vientos de los cielos estaban agitando el inmenso mar.',
  '7:3':'Y cuatro bestias enormes salieron del mar. Cada una era diferente de las otras.',
  '7:4':'”La primera era como un león y tenía alas de águila. Me quedé mirando hasta que le arrancaron las alas; la alzaron de la tierra, hicieron que se levantara sobre dos patas como un hombre y le dieron un corazón de hombre.',
  '7:5':'”Y vi una segunda bestia, que era como un oso. Estaba levantada sobre uno de sus lados y tenía tres costillas en la boca, entre los dientes. Y se le dijo: ‘Vamos, come mucha carne’.',
  '7:6':'”Después de esto seguí mirando y vi otra bestia. Era como un leopardo, pero en la espalda tenía cuatro alas como las de un ave. Esta bestia tenía cuatro cabezas y recibió autoridad para gobernar.',
  '7:7':'”Después seguí mirando y en las visiones de la noche vi una cuarta bestia. Era espantosa, terrorífica y extremadamente fuerte, y tenía grandes dientes de hierro. Devoraba y trituraba, y lo que quedaba lo aplastaba con sus patas. Era diferente de todas las bestias anteriores y tenía 10 cuernos.',
  '7:8':'Mientras observaba los cuernos, vi que entre ellos salía otro cuerno, uno pequeño, y delante de él se arrancaron 3 de los primeros cuernos. Y vi que este cuerno tenía ojos como los de un ser humano y una boca que hablaba con arrogancia.',
  '7:9':'”Seguí mirando hasta que se colocaron tronos y el Anciano de Días se sentó. Su ropa era blanca como la nieve, y su cabello era como la lana limpia. Su trono eran llamas de fuego, y las ruedas eran un fuego ardiente.',
  '7:10':'Un río de fuego fluía y salía de delante de él. Había mil millares que le servían y diez mil veces diez mil que estaban de pie ante él. El Tribunal tomó asiento y se abrieron libros.',
  '7:11':'”Entonces me quedé mirando debido a las palabras que el cuerno decía con arrogancia. Miré hasta que mataron a la bestia y destruyeron su cuerpo, y la echaron en el fuego.',
  '7:12':'Pero a las demás bestias les quitaron su dominio y les alargaron la vida durante un tiempo y una época.',
  '7:13':'”Seguí mirando y en las visiones de la noche vi venir con las nubes de los cielos a alguien parecido a un hijo del hombre, y le dieron acceso al Anciano de Días y lo llevaron ante su presencia.',
  '7:14':'Y recibió dominio, honra y un reino para que gente de todo pueblo, nación e idioma le sirviera. Su dominio es un dominio eterno, que nunca acabará, y su reino no será destruido.',
  '7:15':'”En cuanto a mí, Daniel, yo me sentía muy angustiado porque las visiones de mi cabeza me asustaron.',
  '7:16':'Me acerqué a uno de los que estaban allí de pie para preguntarle el verdadero significado de todo esto. Así que él me respondió y me reveló la interpretación de todo aquello:',
  '7:17':'”‘Estas cuatro bestias enormes son cuatro reyes que surgirán de la tierra.',
  '7:18':'Pero los santos del Supremo recibirán el reino y poseerán el reino para siempre, sí, para siempre jamás’.',
  '7:19':'”Entonces quise saber más acerca de la cuarta bestia, la que era diferente de todas las demás, pues era extremadamente espantosa, tenía dientes de hierro y garras de cobre, devoraba y trituraba, y aplastaba con sus patas lo que quedaba.',
  '7:20':'También quise saber más acerca de los 10 cuernos de su cabeza y del otro cuerno que salió y delante del cual cayeron 3, el cuerno que tenía ojos y una boca que hablaba con arrogancia y que parecía más grande que los otros.',
  '7:21':'”Seguí mirando mientras aquel cuerno les hacía la guerra a los santos y los iba venciendo,',
  '7:22':'hasta que vino el Anciano de Días y dictó sentencia a favor de los santos del Supremo, y llegó el tiempo fijado para que los santos tomaran posesión del reino.',
  '7:23':'”Esto es lo que él dijo: ‘La cuarta bestia es un cuarto reino que aparecerá en la tierra. Será diferente de todos los demás reinos; devorará toda la tierra, la aplastará y la triturará.',
  '7:24':'Los 10 cuernos son 10 reyes que saldrán de ese reino. Y después de ellos saldrá otro rey, que será diferente de los primeros y humillará a 3 reyes.',
  '7:25':'Hablará en contra del Altísimo y continuamente acosará a los santos del Supremo. Tratará de cambiar los tiempos y la ley, y ellos serán entregados en sus manos por un tiempo, tiempos y la mitad de un tiempo.',
  '7:26':'Pero el Tribunal se sentó y le quitaron su dominio para acabar con él y destruirlo completamente.',
  '7:27':'”’Y el reino, el dominio y la grandeza de los reinos que hay bajo todos los cielos fueron dados al pueblo que forman los santos del Supremo. Su reino es un reino eterno y todos los gobiernos les servirán y los obedecerán’.',
  '7:28':'”Aquí termina el relato. En cuanto a mí, Daniel, mis pensamientos me inquietaron muchísimo, de modo que me puse pálido, pero guardé el asunto en mi corazón”.',
};

const DN_BESTIAS = [
  // Lo que sale del mar (Da 7:2-8)
  {id:'da7-mar', g:'mar', s:'El inmenso mar agitado por los cuatro vientos',
   b:'«los cuatro vientos de los cielos estaban agitando el inmenso mar» … «cuatro bestias enormes salieron del mar»', r:'Da 7:2, 3',
   bx:{t:'«Estas cuatro bestias enormes son cuatro reyes que surgirán de la tierra»', r:'Da 7:17'},
   i:{c:'La humanidad alejada de Dios',
      t:'El mar agitado representa a los pueblos, las multitudes, las naciones y las lenguas (Ap 17:15): la gente alejada de Dios, que es como el mar agitado que no se puede calmar (Is 57:20). De ella salen los gobiernos, igual que la bestia salvaje de Apocalipsis sube del mar (Ap 13:1, 2). El libro sobre Daniel no explica los cuatro vientos.',
      f:'Prestemos atención a las profecías de Daniel, cap. 9, párr. 5', u:'1101999028'}},
  {id:'da7-1', g:'mar', tr:[{de:-607, a:-539}]},
  {id:'da7-2', g:'mar', tr:[{de:-539, a:-331}]},
  {id:'da7-3', g:'mar', tr:[{de:-331, a:-30}]},
  {id:'da7-4', g:'mar', tr:[{de:-30, a:1914, aprox:'fin', fecha:'Desde 30 a.e.c.'}],
   nf:'Las publicaciones no dan una fecha de fin para Roma: la séptima potencia mundial salió de ella (el cuerno pequeño sale de la cuarta bestia) y se formó en la Primera Guerra Mundial. Por eso la barra se difumina hasta 1914, como en la línea de tiempo.'},
  {id:'da7-5', g:'mar', tr:[{de:401, a:1914, aprox:true, fecha:'Desde el siglo V'}],
   nf:'La Atalaya dice que el Imperio romano empezó a fragmentarse «a partir del siglo V», pero no da fechas para estos gobiernos: la barra se difumina por los dos lados.'},
  {id:'da7-6', g:'mar',
   tr:[{n:'Gran Bretaña', de:1600, a:1914, aprox:'ini', fecha:'Gran Bretaña, desde el siglo XVII'},
       {n:'La potencia angloamericana', de:1914, fut:true, fecha:'la potencia angloamericana, desde 1914'}],
   nf:'La Atalaya no da un año para el comienzo del cuerno: dice que Gran Bretaña «hasta el siglo XVII» había sido una potencia relativamente insignificante y que después fue sacando de su posición a España, a los Países Bajos y a Francia. La barra de Gran Bretaña empieza difuminada en 1600.',
   antes:{c:'La potencia angloamericana',
     tr:[{n:'La potencia angloamericana', de:1763, fut:true, fecha:'La potencia angloamericana, desde 1763'}],
     t:'Los 3 cuernos humillados eran España, los Países Bajos y Francia. En el siglo XVI, Inglaterra era una potencia secundaria; en 1588 venció a la Armada Invencible de Felipe II; en el siglo XVII se impuso a la flota holandesa, la mayor de su tiempo, y el Tratado de París de 1763 reconoció a Gran Bretaña como la potencia europea predominante fuera de Europa. La victoria sobre Napoleón en 1815 confirmó su supremacía. El cuadro de la pág. 139 pone a la potencia mundial angloamericana «desde 1763», y el libro dice que ella es el cuerno que tiene ojos.',
     f:'Prestemos atención a las profecías de Daniel, cap. 9, párr. 21, 22 y 25, y cuadro de la pág. 139', u:'1101999028'}},

  // El juicio (Da 7:9-14, 18-27)
  {id:'da7-juicio', g:'juicio', s:'El Anciano de Días se sienta a juzgar',
   b:'«se colocaron tronos y el Anciano de Días se sentó» … «Su trono eran llamas de fuego» … «El Tribunal tomó asiento y se abrieron libros»', r:'Da 7:9, 10',
   bx:{t:'«vino el Anciano de Días y dictó sentencia a favor de los santos del Supremo»', r:'Da 7:22'},
   i:{c:'Jehová juzga a los gobiernos',
      t:'El Anciano de Días es Jehová Dios, que siempre ha existido (Sl 90:2). Se sienta como Juez del Tribunal celestial para juzgar a las bestias. Los libros que se abren muestran que él conoce toda la historia humana, como si estuviera escrita en un libro. El libro sobre Daniel no dice cuándo ocurre esta escena, ni explica el río de fuego ni los millares que le sirven.',
      f:'Prestemos atención a las profecías de Daniel, cap. 9, párr. 3 y 33', u:'1101999028'}},
  {id:'da7-fuego', g:'juicio', s:'La bestia echada al fuego', tr:[{arm:true, fecha:'En la guerra del gran día de Dios (Armagedón)'}],
   b:'«mataron a la bestia y destruyeron su cuerpo, y la echaron en el fuego»', r:'Da 7:11',
   bx:{t:'«el Tribunal se sentó y le quitaron su dominio para acabar con él y destruirlo completamente»', r:'Da 7:26'},
   i:{c:'El fin del cuerno y de los gobiernos humanos',
      t:'A la bestia la matan por las palabras arrogantes del cuerno pequeño (Da 7:11), y el Tribunal le quita al cuerno su dominio (Da 7:26): el cuerno «correrá la misma suerte que el Imperio romano». En «la guerra del gran día de Dios el Todopoderoso», en Armagedón (Ap 16:14, 16), desaparecerán todos los gobiernos humanos.',
      f:'Prestemos atención a las profecías de Daniel, cap. 9, párr. 34 y 35', u:'1101999028'}},
  {id:'da7-demas', g:'juicio', s:'Las demás bestias',
   b:'«a las demás bestias les quitaron su dominio y les alargaron la vida durante un tiempo y una época»', r:'Da 7:12',
   i:{c:'Las potencias anteriores duran un tiempo más',
      t:'Las potencias anteriores perdieron su dominio, pero siguieron existiendo como territorios con sus pueblos, como Persia (hoy Irán) y Grecia. Según el libro sobre Daniel, lo que queda de esas potencias forma parte de las Naciones Unidas, y esos reinos también desaparecerán cuando sea destruida la última potencia mundial.',
      f:'Prestemos atención a las profecías de Daniel, cap. 9, párr. 35', u:'1101999028'}},
  {id:'da7-7', g:'juicio', tr:[{de:1914, siempre:true}]},
  {id:'da7-8', g:'juicio'},
];

/* ===================== EL CARNERO Y EL MACHO DE LAS CABRAS (Daniel 8) =====================
   La pestaña «El carnero y el macho» de daniel.html, como «Las bestias»: la visión de Daniel 8 en el
   orden del texto (Da 8:3-14), con un dibujo por fila; lo que explica Gabriel (Da 8:19-26) va en bx.
   Lo que solo explica el libro de 1999 (el sacrificio constante y las 2.300 tardes y mañanas: las
   publicaciones posteriores no lo vuelven a explicar) va en s99 y se ve en las dos vistas.

   DN_DA8      el texto de Daniel 8 en la TNM (2019), como DN_DA7.
   DN_CARNERO  las filas, como DN_BESTIAS (g: 'vision' o 'tiempo'), y además:
     m       opcional, en las filas propias: el color de la barra ('cobre'…; si no, el de la fila del cuadro).
     s99     opcional: lo que solo explica el libro de 1999: c, t, f, u y tr. */

const DN_DA8 = {
  '8:1':'En el tercer año del reinado del rey Belsasar, yo, Daniel, tuve una visión después de la que ya había tenido.',
  '8:2':'Tuve la visión y, mientras miraba, estaba en el castillo de Susa, que está en la provincia de Elam. Tuve la visión, y yo estaba al lado de la corriente de agua del Ulái.',
  '8:3':'Cuando levanté la vista, resulta que había un carnero de pie delante de la corriente de agua, y tenía dos cuernos. Los dos cuernos eran altos, pero uno era más alto que el otro, y el más alto había crecido más tarde.',
  '8:4':'Vi al carnero dando cornadas hacia el oeste, hacia el norte y hacia el sur. Ningún animal salvaje podía hacerle frente y nadie podía librar a otros de su poder. Hizo lo que quiso y se engrandeció.',
  '8:5':'Seguí mirando y entonces vi a un macho de las cabras que venía desde el oeste cruzando la superficie de toda la tierra sin tocar el suelo. Y este macho tenía un cuerno prominente entre los ojos.',
  '8:6':'Iba hacia el carnero de dos cuernos que yo había visto de pie delante de la corriente de agua. Corría hacia él con toda su furia.',
  '8:7':'Lo vi lanzarse contra el carnero lleno de furia. Golpeó al carnero y le rompió los dos cuernos, de modo que el carnero quedó incapaz de hacerle frente. Tiró al carnero al suelo y lo pisoteó, y nadie pudo librarlo de su poder.',
  '8:8':'Entonces el macho de las cabras se engrandeció muchísimo, pero, tan pronto como se volvió poderoso, el gran cuerno se rompió, y cuatro cuernos prominentes salieron en su lugar orientados hacia los cuatro vientos de los cielos.',
  '8:9':'Y de uno de ellos salió otro cuerno, uno pequeño, que creció mucho hacia el sur, hacia el este y hacia la Tierra Hermosa.',
  '8:10':'Creció tanto que llegó al ejército de los cielos e hizo que algunos del ejército y algunas de las estrellas cayeran a la tierra, y los pisoteó.',
  '8:11':'Llegó incluso a desafiar al Príncipe del ejército, y se le quitó el sacrificio constante al Príncipe y se derribó su santuario bien establecido.',
  '8:12':'Y, debido a la ofensa, un ejército fue entregado junto con el sacrificio constante, y el cuerno siguió echando por tierra la verdad. Así lo hizo y tuvo éxito.',
  '8:13':'También oí a un santo hablando, y otro santo le preguntó al que estaba hablando: “¿Cuánto durará la visión sobre el sacrificio constante y la ofensa que causa devastación y el pisoteo del lugar santo y del ejército?”.',
  '8:14':'Entonces él me dijo: “Hasta que pasen 2.300 tardes y mañanas; entonces el lugar santo de veras recobrará su debida condición”.',
  '8:15':'De repente, mientras yo, Daniel, miraba la visión y trataba de entenderla, vi enfrente de mí a alguien con apariencia de hombre.',
  '8:16':'Entonces oí la voz de un hombre en medio del Ulái que gritó: “Gabriel, haz que él entienda lo que vio”.',
  '8:17':'Así que él vino adonde yo estaba, pero, cuando se acercó, yo estaba tan aterrado que caí rostro a tierra. Me dijo: “Entiende, oh, hijo del hombre, que la visión es para el tiempo del fin”.',
  '8:18':'Pero, mientras me hablaba, me quedé profundamente dormido con la cara en el suelo. Por lo tanto, él me tocó e hizo que me pusiera de pie donde yo estaba.',
  '8:19':'Luego me dijo: “Mira, te voy a hacer entender lo que sucederá en la parte final del tiempo de la ira, porque sucederá en el tiempo fijado del fin.',
  '8:20':'”El carnero de dos cuernos que viste representa a los reyes de Media y Persia.',
  '8:21':'El macho peludo de las cabras representa al rey de Grecia, y el gran cuerno que estaba entre sus ojos representa al primer rey.',
  '8:22':'En lugar del cuerno que se rompió salieron cuatro. Pues bien, de la nación de este rey saldrán cuatro reinos, pero no tendrán su mismo poder.',
  '8:23':'”Y en la parte final del reinado de ellos, cuando los ofensores completen sus actos, surgirá un rey de aspecto feroz que entiende declaraciones ambiguas.',
  '8:24':'Se volverá muy poderoso, pero no por su propio poder. Causará daño de un modo extraordinario y tendrá éxito en lo que haga. Hará daño a los poderosos y también al pueblo formado por los santos.',
  '8:25':'Con astucia recurrirá a los engaños para tener éxito, se engrandecerá en su corazón y causará daño a muchos durante un tiempo de seguridad. Hasta se levantará contra el Príncipe de príncipes, pero será destrozado sin intervención de manos humanas.',
  '8:26':'”Lo que se dijo en la visión acerca de las tardes y las mañanas es cierto, pero tú debes mantener la visión en secreto, porque se refiere a días todavía muy lejanos”.',
  '8:27':'Yo, Daniel, quedé agotado y estuve enfermo durante varios días. Luego me levanté y reanudé mi trabajo para el rey; pero la visión me dejó aturdido y nadie podía entenderla.',
};

const DN_CARNERO = [
  {id:'da8-1', g:'vision', tr:[{de:-539, a:-331}],
   nf:'El libro sobre Daniel dice que en 550 a.e.c. Ciro, el gobernante de Persia, venció al rey medo Astiages. La barra empieza en 539 a.e.c., cuando Medopersia llegó a ser la potencia mundial, como en la línea de tiempo.'},
  {id:'da8-2', g:'vision',
   tr:[{n:'Grecia', de:-331, a:-30, fecha:'Grecia, 331–30 a.e.c.'},
       {n:'Alejandro Magno, el gran cuerno', de:-336, a:-323, fecha:'Alejandro Magno, 336–323 a.e.c.'}]},
  {id:'da8-choque', g:'vision', m:'cobre', s:'El macho derriba al carnero',
   b:'«Golpeó al carnero y le rompió los dos cuernos» … «Tiró al carnero al suelo y lo pisoteó»', r:'Da 8:6, 7',
   tr:[{de:-334, a:-331, fecha:'De 334 a 331 a.e.c.'}],
   i:{c:'Alejandro vence a Medopersia',
      t:'En 334 a.e.c., Alejandro Magno salió del oeste y avanzó contra el Imperio persa tan rápido que parecía no tocar el suelo. En 331 a.e.c. venció a Darío III, el último rey persa, y así Grecia se convirtió en la nueva potencia mundial: el carnero ya no pudo hacerle frente.',
      f:'Prestemos atención a las profecías de Daniel, cap. 10, párr. 11, y cap. 4, párr. 18', u:'1101999029'}},
  {id:'da8-3', g:'vision', tr:[{de:-323, a:-30, aprox:'ini', fecha:'Después de 323 a.e.c.; el último cayó en 30 a.e.c.'}],
   nf:'El libro sobre Daniel no da un año en que se establecieron los cuatro reinos: dice que «con el tiempo» cuatro de los generales de Alejandro se repartieron su imperio. La barra empieza difuminada en la muerte de Alejandro (323 a.e.c.) y termina cuando cayó el último de esos reinos, el de los Tolomeos en Egipto (30 a.e.c.).'},
  {id:'da8-4', g:'vision', tr:[{de:1914, fut:true, fecha:'La potencia angloamericana, desde 1914'}],
   nf:'Según el libro sobre Daniel, el cuerno sale del más occidental de los cuatro, el reino de Casandro (Macedonia y Grecia), que conquistó Roma, y llega hasta Gran Bretaña, pero no da un año para su comienzo. La barra empieza en 1914, cuando surgió la potencia angloamericana según las publicaciones actuales.',
   antes:{c:'La potencia angloamericana',
     tr:[{de:1763, fut:true, fecha:'La potencia angloamericana, desde 1763'}],
     t:'En 1763, el Imperio británico ya había derrotado a España y a Francia, y después llegó a dominar los mares: según el libro, demostró ser la séptima potencia mundial y, con Estados Unidos, formó la potencia angloamericana, que es el cuerno pequeño. El ejército y las estrellas que hace caer son los cristianos ungidos que quedan en la Tierra, «el pueblo formado por los santos» (Da 8:24).',
     f:'Prestemos atención a las profecías de Daniel, cap. 10, párr. 16-20', u:'1101999029'}},
  {id:'da8-5', g:'vision', tr:[{arm:true, fecha:'El cuerno será destrozado en Armagedón'}]},
  {id:'da8-santuario', g:'vision', s:'Se le quita el sacrificio constante',
   b:'«se le quitó el sacrificio constante al Príncipe y se derribó su santuario bien establecido» … «el cuerno siguió echando por tierra la verdad»', r:'Da 8:11, 12',
   s99:{c:'La persecución en la Segunda Guerra Mundial',
     tr:[{de:1939, a:1945, fecha:'Durante la Segunda Guerra Mundial (1939-1945)'}],
     t:'El santuario, o lugar santo, son los cristianos ungidos que quedan en la Tierra, y el sacrificio constante es su «sacrificio de alabanza» (Heb 13:15), la predicación. Durante la Segunda Guerra Mundial, la persecución empezó en los países con regímenes nazis y fascistas y se extendió después a los dominios británicos y a Estados Unidos: el cuerno pequeño, la potencia angloamericana, restringió mucho la predicación. Por ejemplo, en 1938 había 39 sucursales, y en 1943, solo 21.',
     f:'Prestemos atención a las profecías de Daniel, cap. 10, párr. 21, 22 y 27', u:'1101999029'}},
  {id:'da8-dias', g:'tiempo', s:'Las 2.300 tardes y mañanas',
   b:'«¿Cuánto durará la visión sobre el sacrificio constante y la ofensa que causa devastación y el pisoteo del lugar santo y del ejército?» … «Hasta que pasen 2.300 tardes y mañanas; entonces el lugar santo de veras recobrará su debida condición»', r:'Da 8:13, 14',
   bx:{t:'«Lo que se dijo en la visión acerca de las tardes y las mañanas es cierto»', r:'Da 8:26'},
   s99:{c:'De junio de 1938 a octubre de 1944',
     tr:[{de:1938, a:1944, fecha:'Del 1 o el 15 de junio de 1938 al 8 o el 22 de octubre de 1944'}],
     t:'Es un periodo profético de 2.300 días, que, con años de 360 días, son seis años, cuatro meses y veinte días. Según el libro, empezó el 1 o el 15 de junio de 1938, cuando La Atalaya en inglés publicó las dos partes del artículo «Organización», y terminó el 8 o el 22 de octubre de 1944: el artículo «Organizados para la obra final» (The Watchtower, 15 de octubre de 1944) mostró que el lugar santo, los cristianos ungidos, había recobrado su debida condición teocrática. El libro da las mismas fechas en el capítulo 17.',
     f:'Prestemos atención a las profecías de Daniel, cap. 10, párr. 24-29, y cap. 17', u:'1101999029'}},
];

/* ===================== LAS 70 SEMANAS (Daniel 9) =====================
   La pestaña «Las 70 semanas» de daniel.html, como «Las bestias»: Daniel 9 en el orden del texto (la
   oración de Daniel y las 70 semanas), con un dibujo por fila y, arriba, las 70 semanas en cuadros.
   Daniel 9 no está en el cuadro de las profecías (no habla de gobiernos): todas las filas son propias.
   Las fechas son las del libro «Prestemos atención a las profecías de Daniel» (cap. 11) y de
   Perspicacia («Setenta semanas»), y tienen que coincidir con '70-semanas' y '70-anos-desolacion' de
   datos.js.

   DN_DA9      el texto de Daniel 9 en la TNM (2019), como DN_DA7.
   DN_SEMANAS  las filas, como DN_BESTIAS (g: 'oracion' o 'semanas'), y además:
     m       opcional: el color de la barra: 's7', 's62' o 's1' (las 7, las 62 y la última semana,
             como los cuadros de arriba), 's70' (las 70), 'otro', o un material ('hierro': Roma). */

const DN_DA9 = {
  '9:1':'En el primer año de Darío hijo de Asuero —un descendiente de los medos al que habían hecho rey sobre el reino de los caldeos—,',
  '9:2':'en el primer año de su reinado, yo, Daniel, deduje por los libros el número de años que, según las palabras de Jehová al profeta Jeremías, duraría la desolación de Jerusalén: serían 70 años.',
  '9:3':'Así que recurrí a Jehová, el Dios verdadero, y le supliqué en oración junto con ayuno, tela de saco y cenizas.',
  '9:4':'Le oré a Jehová mi Dios e hice una confesión. Dije: “Oh, Jehová, el Dios verdadero, grande e imponente, el que cumple su pacto y les muestra amor leal a los que lo aman y obedecen sus mandamientos,',
  '9:5':'hemos pecado, hemos hecho lo que está mal, hemos actuado con maldad y nos hemos rebelado; nos hemos desviado de tus mandamientos y de tus decisiones judiciales.',
  '9:6':'No les hemos hecho caso a tus siervos los profetas, que hablaron en tu nombre con nuestros reyes, nuestros príncipes, nuestros antepasados y todo el pueblo.',
  '9:7':'Oh, Jehová, la justicia es tuya, pero, como hoy se puede ver, la vergüenza es nuestra, de los hombres de Judá, de los habitantes de Jerusalén y de todo Israel, de los que están cerca y de los que están lejos, en todas las tierras adonde los dispersaste por haberte sido infieles.',
  '9:8':'”Oh, Jehová, la vergüenza es nuestra, de nuestros reyes, de nuestros príncipes y de nuestros antepasados, porque hemos pecado contra ti.',
  '9:9':'La misericordia y el perdón son de Jehová nuestro Dios, pues nosotros nos hemos rebelado contra él.',
  '9:10':'No hemos obedecido la voz de Jehová nuestro Dios; no hemos seguido las leyes que él nos dio por medio de sus siervos los profetas.',
  '9:11':'Todo Israel ha pasado por alto tu Ley y se ha desviado desobedeciendo tu voz, de modo que derramaste sobre nosotros la maldición y el juramento que se mencionan en la Ley de Moisés, el siervo del Dios verdadero, porque hemos pecado contra ti.',
  '9:12':'Él cumplió las palabras que había dicho contra nosotros y contra los gobernantes que nos gobernaron al traer gran calamidad sobre nosotros. Nunca ha ocurrido nada igual bajo los cielos como lo que ocurrió en Jerusalén.',
  '9:13':'Toda esta calamidad nos ha caído encima, tal como está escrito en la Ley de Moisés. Pero nosotros no hemos suplicado el favor de Jehová nuestro Dios alejándonos de nuestros errores y demostrando que entendemos tu verdad.',
  '9:14':'”Así que Jehová se mantuvo atento y nos envió esta calamidad, porque Jehová nuestro Dios es justo en todo lo que ha hecho; pero nosotros no hemos obedecido su voz.',
  '9:15':'”Pues bien, oh, Jehová nuestro Dios, el que sacó a su pueblo de la tierra de Egipto con mano poderosa y se hizo un nombre que dura hasta hoy, hemos pecado y hemos actuado con maldad.',
  '9:16':'Por favor, Jehová, de acuerdo con todos tus actos justos, aleja tu furia e ira de tu ciudad, de Jerusalén, tu santa montaña; porque, debido a nuestros pecados y los errores de nuestros antepasados, Jerusalén y tu pueblo son objeto de burla por parte de todos los que nos rodean.',
  '9:17':'Y ahora, oh, Dios nuestro, escucha la oración de tu siervo y sus súplicas. Por causa de ti mismo, oh, Jehová, haz que tu rostro brille sobre tu santuario, que está desolado.',
  '9:18':'¡Oh, Dios mío, inclina tu oído y escucha! Abre tus ojos y mira nuestra desolación y la ciudad que lleva tu nombre; porque no te suplicamos debido a nuestros actos justos, sino debido a tu gran misericordia.',
  '9:19':'Oh, Jehová, escucha. Oh, Jehová, perdona. ¡Oh, Jehová, presta atención y actúa! No tardes, oh, Dios mío, por causa de ti mismo, porque tu ciudad y tu pueblo llevan tu nombre”.',
  '9:20':'Mientras yo todavía estaba hablando, orando, confesando mi pecado y el pecado de mi pueblo Israel y suplicándole a Jehová mi Dios por la santa montaña de mi Dios,',
  '9:21':'mientras todavía estaba orando, Gabriel, el hombre al que yo había visto antes en la visión, vino adonde yo estaba más o menos a la hora de la ofrenda de la tarde, cuando me encontraba muy agotado.',
  '9:22':'Y él me ayudó a entender al decir: “Oh, Daniel, he venido a ayudarte a comprender y entender.',
  '9:23':'Cuando empezaste a suplicar, se emitió un mensaje y he venido a informártelo, porque tú eres muy valioso. De modo que analiza el asunto y entiende la visión.',
  '9:24':'”Sobre tu pueblo y sobre tu ciudad santa se han fijado 70 semanas para poner fin a la ofensa, para acabar con el pecado, para hacer expiación por el error, para traer justicia eterna, para confirmar la visión y la profecía, y para ungir el Santo de los Santos.',
  '9:25':'Debes saber y comprender que, desde el momento en que se emita la orden de restaurar y reconstruir Jerusalén hasta que aparezca el Mesías, el Líder, tienen que pasar 7 semanas y también 62 semanas. Será restaurada y reconstruida, con una plaza y con un foso, pero en tiempos de angustia.',
  '9:26':'”Y después de las 62 semanas el Mesías será eliminado, sin nada para él. ”El pueblo de un líder que viene destruirá la ciudad y el lugar santo. Y será eliminado por una inundación. Y habrá guerra hasta el fin; lo que se decidió es devastación.',
  '9:27':'”Él mantendrá el pacto en vigor para muchos durante una semana y hará que terminen el sacrificio y la ofrenda a la mitad de la semana. ”Y sobre el ala de cosas repugnantes estará el que causa devastación, y lo que se decidió también será derramado sobre el que está devastado, hasta el exterminio”.',
};

const DN_SEMANAS = [
  // La oración de Daniel (Da 9:1-23)
  {id:'da9-anos', g:'oracion', m:'otro', s:'Los 70 años de la desolación de Jerusalén',
   b:'«deduje por los libros el número de años que, según las palabras de Jehová al profeta Jeremías, duraría la desolación de Jerusalén: serían 70 años»', r:'Da 9:2',
   tr:[{de:-607, a:-537}],
   i:{c:'De 607 a 537 a.e.c.',
      t:'Los 70 años de desolación empezaron en 607 a.e.c., cuando Babilonia destruyó Jerusalén y el país quedó desolado, y terminaron en 537 a.e.c., cuando los judíos volvieron a su tierra gracias al decreto de Ciro (2Cr 36:21-23). Daniel oró en el primer año de Darío el medo, después de la caída de Babilonia (539 a.e.c.), cuando entendió que esos 70 años estaban por terminar.',
      f:'Toda Escritura es inspirada de Dios y provechosa, «Libro bíblico número 14: 2 Crónicas», párr. 33 y 35; Prestemos atención a las profecías de Daniel, cap. 11, párr. 2-4', u:'1101990075'}},
  {id:'da9-oracion', g:'oracion', m:'otro', s:'Daniel ora y confiesa el pecado del pueblo',
   b:'«le supliqué en oración junto con ayuno, tela de saco y cenizas» … «Oh, Jehová, escucha. Oh, Jehová, perdona»', r:'Da 9:3-19',
   tr:[{de:-539, a:-539, aprox:true, fecha:'Poco después de 539 a.e.c.'}],
   i:{c:'Después de la caída de Babilonia',
      t:'Daniel oró en el primer año de Darío el medo, cuando Babilonia ya había caído (539 a.e.c.) y Ciro reinaba en Persia; el libro no da el año exacto. Con ayuno, tela de saco y cenizas, reconoció los pecados de su pueblo, apeló a la misericordia y a la justicia de Jehová, y le pidió que actuara por su nombre y por su santuario desolado.',
      f:'Prestemos atención a las profecías de Daniel, cap. 11, párr. 2-9', u:'1101999030'}},
  {id:'da9-gabriel', g:'oracion', s:'Gabriel llega a la hora de la ofrenda de la tarde',
   b:'«Gabriel, el hombre al que yo había visto antes en la visión, vino adonde yo estaba más o menos a la hora de la ofrenda de la tarde»', r:'Da 9:20-23',
   i:{c:'Jehová escuchó su oración',
      t:'Gabriel llegó mientras Daniel todavía estaba orando: era el mismo ángel que le había explicado la visión del carnero y el macho de las cabras (Da 8:15-17). En Babilonia no había altar ni se ofrecían sacrificios, pero era propio que un judío fiel orara a las horas en que la Ley mandaba presentar las ofrendas. Que Jehová enviara a Gabriel mostró que había escuchado su oración con agrado.',
      f:'Prestemos atención a las profecías de Daniel, cap. 11, párr. 10-12', u:'1101999030'}},
  // Las 70 semanas (Da 9:24-27)
  {id:'da9-sem70', g:'semanas', m:'s70', s:'70 semanas',
   b:'«se han fijado 70 semanas para poner fin a la ofensa, para acabar con el pecado, para hacer expiación por el error, para traer justicia eterna, para confirmar la visión y la profecía»', r:'Da 9:24',
   tr:[{de:-455, a:36, fecha:'De 455 a.e.c. a 36 e.c.'}],
   i:{c:'490 años: de 455 a.e.c. a 36 e.c.',
      t:'Si fueran semanas de siete días, serían solo 490 días, poco más de un año y cuatro meses. Son semanas de años, como traducen algunas versiones: 70 semanas son 490 años, de 455 a.e.c. a 36 e.c. Lo que dice el versículo se cumplió con la muerte del Mesías, su resurrección y la presentación del valor de su sacrificio en el cielo. Y, al cumplirse lo que se había profetizado de él, quedó confirmado que la visión y la profecía venían de Dios.',
      f:'Prestemos atención a las profecías de Daniel, cap. 11, párr. 14, 15, 25 y 28; Perspicacia para comprender las Escrituras, «Setenta semanas»', u:'1101999030'}},
  {id:'da9-santo', g:'semanas', m:'otro', s:'Ungir el Santo de los Santos',
   b:'«para ungir el Santo de los Santos»', r:'Da 9:24',
   tr:[{de:29, a:29, fecha:'Otoño de 29 e.c.'}],
   i:{c:'El santuario celestial (29 e.c.)',
      t:'No es el Santísimo del templo de Jerusalén, sino el santuario celestial, donde Jesús presentó el valor de su sacrificio. Fue ungido cuando Jesús se bautizó, en el otoño del año 29.',
      f:'Prestemos atención a las profecías de Daniel, cap. 11, párr. 27; Perspicacia para comprender las Escrituras, «Setenta semanas»', u:'1101999030'}},
  {id:'da9-orden', g:'semanas', m:'s7', s:'La orden de restaurar y reconstruir Jerusalén',
   b:'«desde el momento en que se emita la orden de restaurar y reconstruir Jerusalén»', r:'Da 9:25',
   tr:[{de:-455, a:-455, fecha:'Nisán de 455 a.e.c.'}],
   i:{c:'Artajerjes autoriza a Nehemías (455 a.e.c.)',
      t:'El decreto de Ciro (537 a.e.c.) era para reconstruir el templo, y la carta que Artajerjes le dio a Esdras en su séptimo año no autorizaba reconstruir la ciudad. La orden fue la que el rey persa Artajerjes le dio a Nehemías en el mes de nisán de su año 20, en 455 a.e.c., para reconstruir Jerusalén y sus murallas (Ne 2:1-8). Ese mismo año, Nehemías llegó a Jerusalén y empezó la obra.',
      f:'Prestemos atención a las profecías de Daniel, cap. 11, párr. 16-20; Perspicacia para comprender las Escrituras, «Setenta semanas»', u:'1101999030'}},
  {id:'da9-sem7', g:'semanas', m:'s7', s:'7 semanas: reconstruida en tiempos de angustia',
   b:'«tienen que pasar 7 semanas» … «Será restaurada y reconstruida, con una plaza y con un foso, pero en tiempos de angustia»', r:'Da 9:25',
   tr:[{de:-455, a:-406}],
   i:{c:'49 años: de 455 a 406 a.e.c.',
      t:'Las primeras 7 semanas son 49 años. En ese tiempo se reconstruyó Jerusalén: para 406 a.e.c., la obra estaba prácticamente terminada. Fueron tiempos de angustia, porque había problemas entre los propios judíos, y los samaritanos y otros pueblos se oponían a la obra.',
      f:'Prestemos atención a las profecías de Daniel, cap. 11, párr. 21; Perspicacia para comprender las Escrituras, «Setenta semanas»', u:'1101999030'}},
  {id:'da9-sem62', g:'semanas', m:'s62', s:'62 semanas: hasta que aparezca el Mesías',
   b:'«hasta que aparezca el Mesías, el Líder, tienen que pasar 7 semanas y también 62 semanas»', r:'Da 9:25',
   tr:[{de:-406, a:29}],
   i:{c:'Jesús es ungido en el otoño de 29 e.c.',
      t:'Las 62 semanas son 434 años más: en total, 69 semanas, o 483 años desde 455 a.e.c., que llegan hasta el año 29. En el otoño de ese año, Jesús se bautizó y Dios lo ungió con espíritu santo, que bajó sobre él como una paloma (Lu 3:21, 22; Jn 1:32-34): así llegó a ser el Mesías, el Ungido, justo cuando terminaban las 69 semanas.',
      f:'Prestemos atención a las profecías de Daniel, cap. 11, párr. 21 y 22; Perspicacia para comprender las Escrituras, «Setenta semanas»', u:'1101999030'}},
  {id:'da9-eliminado', g:'semanas', m:'s1', s:'El Mesías será eliminado',
   b:'«después de las 62 semanas el Mesías será eliminado, sin nada para él»', r:'Da 9:26',
   tr:[{de:33, a:33, fecha:'Primavera de 33 e.c.'}],
   i:{c:'Jesús muere en el año 33',
      t:'A la mitad de la última semana, unos tres años y medio después de su bautismo, el Mesías fue «cortado»: Jesús murió en la Pascua del año 33, en la primavera (Perspicacia da como posible fecha el 1 de abril). El libro sobre Daniel y Perspicacia no explican qué significa «sin nada para él».',
      f:'Prestemos atención a las profecías de Daniel, cap. 11, párr. 23 y 24; Perspicacia para comprender las Escrituras, «Setenta semanas»', u:'1101999030'}},
  {id:'da9-destruccion', g:'semanas', m:'hierro', s:'El pueblo de un líder destruirá la ciudad',
   b:'«El pueblo de un líder que viene destruirá la ciudad y el lugar santo. Y será eliminado por una inundación. Y habrá guerra hasta el fin»', r:'Da 9:26',
   tr:[{de:66, a:70, fecha:'De 66 a 70 e.c.'}],
   i:{c:'Roma destruye Jerusalén (70 e.c.)',
      t:'Como la nación judía rechazó al Mesías, quedó condenada a la desolación. En 66 e.c., las legiones romanas de Cestio Galo rodearon Jerusalén, y en 70 e.c. los ejércitos romanos, al mando de Tito, llegaron como una inundación y destruyeron la ciudad y el templo.',
      f:'Prestemos atención a las profecías de Daniel, cap. 11, párr. 29 y 30; Perspicacia para comprender las Escrituras, «Setenta semanas»', u:'1101999030'}},
  {id:'da9-pacto', g:'semanas', m:'s1', s:'El pacto en vigor durante una semana',
   b:'«Él mantendrá el pacto en vigor para muchos durante una semana»', r:'Da 9:27',
   tr:[{de:29, a:36, fecha:'Del otoño de 29 al otoño de 36 e.c.'}],
   i:{c:'La última semana: de 29 a 36 e.c.',
      t:'Es la última de las 70 semanas. El pacto de la Ley terminó con la muerte de Cristo, en el 33, pero el pacto que Jehová hizo con Abrahán siguió en vigor para los judíos hasta el final de esa semana: hasta el año 36, cuando Pedro le predicó a Cornelio, el primer gentil (no judío) que se hizo cristiano. Según Perspicacia, fue alrededor del otoño de ese año.',
      f:'Prestemos atención a las profecías de Daniel, cap. 11, párr. 26; Perspicacia para comprender las Escrituras, «Setenta semanas»', u:'1101999030'}},
  {id:'da9-sacrificio', g:'semanas', m:'s1', s:'Terminan el sacrificio y la ofrenda',
   b:'«hará que terminen el sacrificio y la ofrenda a la mitad de la semana»', r:'Da 9:27',
   tr:[{de:33, a:33, fecha:'Primavera de 33 e.c.'}],
   i:{c:'El sacrificio de Jesús (33 e.c.)',
      t:'A la mitad de la última semana, en el año 33, Jesús dio su vida y presentó su valor en el cielo: los sacrificios de animales que mandaba la Ley de Moisés ya no eran necesarios. Los judíos siguieron ofreciéndolos en el templo hasta el año 70, pero Dios ya no los aceptaba.',
      f:'Prestemos atención a las profecías de Daniel, cap. 11, párr. 24; Perspicacia para comprender las Escrituras, «Setenta semanas»', u:'1101999030'}},
  {id:'da9-repugnantes', g:'semanas', m:'hierro', s:'El ala de cosas repugnantes',
   b:'«sobre el ala de cosas repugnantes estará el que causa devastación»', r:'Da 9:27',
   tr:[{de:66, a:70, fecha:'De 66 a 70 e.c.'}],
   i:{c:'Los ejércitos romanos (66-70 e.c.)',
      t:'En 66 e.c., los ejércitos romanos rodearon Jerusalén y entraron en ella con sus estandartes, que eran objetos de idolatría: esa era la cosa repugnante. En 70 e.c., los romanos, al mando de Tito, devastaron la ciudad.',
      f:'Prestemos atención a las profecías de Daniel, cap. 11, párr. 30; Perspicacia para comprender las Escrituras, «Setenta semanas»', u:'1101999030'}},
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
             aprox       alguna de las dos fechas es aproximada o deducida (se explica en t): 'ini' si
                         es la de inicio, 'fin' si es la del final y true si son las dos o no se sabe.
             fecha       opcional: cómo se escribe la fecha, si no basta con de y a.
             ded         opcional: {q:'norte'|'sur', t}: esa identificación es una deducción, y por qué.
             t, f, u     lo que pasó, la publicación y el documento de wol.
             cambio      opcional: lo que se decía antes y desde cuándo se explica como ahora.
             ln          opcional: {norte, sur}, el nombre corto del rey en la capa «Reyes del norte
                         y del sur» de linea.html, si no basta con norte o sur. Los pasajes seguidos
                         con el mismo nombre se juntan en una sola barra. Puede ser {n, de, a} para
                         cambiar también los años de ese rey en la línea de tiempo.
     antes  opcional, si el libro de 1999 lo explicaba de otra manera: los mismos campos (norte, sur,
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
   i:{ln:{norte:'Seleuco I Nicátor', sur:'Tolomeo I'}, norte:'Seleuco I Nicátor (Siria)', sur:'Tolomeo I (Egipto)', de:-305, a:-281,
      t:'De los cuatro reinos, solo dos siguieron teniendo un papel destacado. Tolomeo I, que se proclamó rey en 305 a.e.c., fue el primer rey del sur; Seleuco I Nicátor, rey de Siria, prevaleció sobre él y gobernó con gran poder. Fue asesinado en 281 a.e.c. Los títulos «rey del norte» y «rey del sur» se daban a los gobernantes que estaban al norte y al sur del pueblo de Daniel. Al principio del conflicto, Judá estaba bajo el rey del sur, y lo estuvo hasta 198 a.e.c.',
      f:'Prestemos atención a las profecías de Daniel, cap. 13, párr. 12-17', u:'1101999032'}},

  {id:'da11-6', r:'Da 11:6', vs:['11:6', '11:6'],
   b:'«la hija del rey del sur irá adonde está el rey del norte para establecer el pacto»',
   i:{norte:'Antíoco II', sur:'Tolomeo II', de:-250, a:-246,
      t:'En 250 a.e.c. los dos reyes hicieron un acuerdo: Antíoco II se divorció de Laodice y se casó con Berenice, hija de Tolomeo II. Cuando Tolomeo II murió (246 a.e.c.), Antíoco II volvió con Laodice; ella hizo matar a Berenice y a su hijo, y envenenó a Antíoco II.',
      f:'Prestemos atención a las profecías de Daniel, cap. 13, párr. 18-20', u:'1101999032'}},

  {id:'da11-7', r:'Da 11:7-9', vs:['11:7', '11:9'],
   b:'«surgirá un brote de las raíces de ella»',
   i:{norte:'Seleuco II', sur:'Tolomeo III', de:-246, a:-242, aprox:'fin',
      t:'Tolomeo III, hermano de Berenice, vengó su muerte: tomó la parte fortificada de Antioquía, mató a Laodice y volvió a Egipto con los dioses que los persas se habían llevado y con un gran botín. Seleuco II entró en el reino del rey del sur, pero fue derrotado y, alrededor de 242 a.e.c., volvió a Antioquía.',
      f:'Prestemos atención a las profecías de Daniel, cap. 13, párr. 21-23', u:'1101999032'}},

  {id:'da11-10', r:'Da 11:10-12', vs:['11:10', '11:12'],
   b:'«sus hijos se prepararán para la guerra y reunirán un ejército grande y numeroso»',
   i:{norte:'Seleuco III y Antíoco III', sur:'Tolomeo IV', de:-223, a:-217, aprox:'ini',
      t:'Seleuco III fue asesinado antes de cumplir tres años de reinado, y su hermano Antíoco III atacó al rey del sur y conquistó ciudades de Judá. En 217 a.e.c., en Rafia, Tolomeo IV derrotó a su ejército, pero no aprovechó la victoria. (La fecha de inicio es aproximada: 223 a.e.c. es el comienzo del reinado de Antíoco III según Perspicacia, «Frigia»; el reinado de Seleuco III, anterior, no tiene fecha en las publicaciones.)',
      f:'Prestemos atención a las profecías de Daniel, cap. 13, párr. 24-26; Perspicacia para comprender las Escrituras, «Frigia»', u:'1101999032'}},

  {id:'da11-13', r:'Da 11:13-19', vs:['11:13', '11:19'],
   b:'«el rey del norte regresará y reunirá a una multitud más grande que la primera»',
   i:{ln:{norte:'Antíoco III'}, norte:'Antíoco III (Antíoco el Grande)', sur:'Tolomeo V', de:-201, a:-187, aprox:'ini',
      t:'Unos dieciséis años después de Rafia, Antíoco III volvió con un ejército mayor. En 198 a.e.c. tomó Sidón, y Judá («la Tierra Hermosa») pasó del rey del sur al del norte. Presionado por Roma, casó a su hija Cleopatra I con Tolomeo V (193 a.e.c.), pero ella se puso de parte de su esposo. Roma, «un comandante», lo venció (Magnesia, 190 a.e.c.); murió en 187 a.e.c. Le sucedieron Seleuco IV y Antíoco IV; a Tolomeo V, Tolomeo VI. (La fecha de inicio es aproximada: se deduce de «dieciséis años o más» después de Rafia, en 217 a.e.c.)',
      f:'Prestemos atención a las profecías de Daniel, cap. 13, párr. 27-36 y cuadro «Los reyes de Daniel 11:5-19»', u:'1101999032'}},

  {id:'da11-20', r:'Da 11:20', vs:['11:20', '11:20'],
   b:'«surgirá alguien que hará pasar un exactor por el reino espléndido»',
   i:{norte:'Augusto (el Imperio romano)', sur:null, de:-30, a:14, aprox:'ini',
      t:'Octavio, César Augusto, el primer emperador romano, ocupó el lugar de Antíoco IV: el rey del norte pasó a ser el Imperio romano. En 2 a.e.c. ordenó un censo («un exactor»), y por ese decreto Jesús nació en Belén. Murió en agosto del año 14 de una enfermedad, no asesinado ni en una guerra. (La fecha de inicio es aproximada: el libro no dice en qué año pasa a ser el rey del norte; 30 a.e.c. es el año en que Egipto pasa a Roma.)',
      f:'Prestemos atención a las profecías de Daniel, cap. 14, párr. 4-6 y recuadro «Se honra a uno y se desprecia al otro»', u:'1101999034'}},

  {id:'da11-21', r:'Da 11:21-24', vs:['11:21', '11:24'],
   b:'«surgirá alguien despreciado, y no le darán la majestad del reino»',
   i:{norte:'Tiberio', sur:null, de:14, a:37,
      t:'Tiberio, el hijastro al que Augusto despreciaba, se apoderó del reino manipulando al Senado. En su reinado se destruyó al «Líder del pacto»: Jesús fue ejecutado en el año 33. Se hizo poderoso mediante la guardia pretoriana y murió en marzo del 37, considerado un tirano.',
      f:'Prestemos atención a las profecías de Daniel, cap. 14, párr. 7-15', u:'1101999034'}},

  {id:'da11-25', r:'Da 11:25, 26', vs:['11:25', '11:26'],
   b:'«el rey del sur se preparará para la guerra con un ejército inmensamente grande y poderoso»',
   i:{ln:{sur:{n:'Gran Bretaña', a:1914}}, norte:'El Imperio alemán', sur:'Gran Bretaña; en la Primera Guerra Mundial, su alianza con Estados Unidos', de:1871, a:1918,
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
   i:{ln:{sur:'La alianza de Gran Bretaña y Estados Unidos'}, norte:'El Imperio alemán', sur:'Gran Bretaña y, después, su alianza con Estados Unidos', de:1914, a:1918,
      t:'Alemania decidió luchar contra el rey del sur, pero fue derrotada. Según el libro de Daniel, «las naves de Kitim» fueron sobre todo las de Gran Bretaña, reforzadas después por Estados Unidos, que le declaró la guerra a Alemania en 1917; Alemania admitió su derrota en noviembre de 1918. En esa guerra, tanto el gobierno alemán como el británico persiguieron a los siervos de Dios que se negaron a combatir.',
      f:'La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 11 y 12; Prestemos atención a las profecías de Daniel, cap. 15, párr. 10-15', u:'2020400'}},

  {id:'da11-30b', r:'Da 11:30b, 31a', vs:['11:30', '11:31'],
   b:'«profanarán el santuario, la fortaleza, y quitarán el sacrificio constante»',
   i:{ln:{norte:'Alemania'}, norte:'Alemania; desde 1933, la Alemania nazi', sur:'La alianza de Gran Bretaña y Estados Unidos', de:1918, a:1945,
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
   i:{ln:{norte:'Rusia y sus aliados'}, norte:'Rusia y sus aliados, con las naciones de Gog de Magog', sur:'La alianza de Gran Bretaña y Estados Unidos', de:null, a:null, fut:true,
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
  {tras:'da11-13', sin:'norte', tipo:'sin', n:'Sin rey del norte', de:-163, a:-30, aprox:'fin',
   t:'En 168 a.e.c. Roma obligó a Antíoco IV a salir de Egipto, y eso puso fin a la confrontación entre el rey del norte sirio y el rey del sur egipcio. Antíoco IV fue el último rey sirio que hizo de rey del norte: después de su muerte (163 a.e.c.), los reyes seléucidas que siguieron gobernando Siria ya no ocupan esa posición, porque Roma domina; Siria fue provincia romana desde 64 a.e.c. Los Tolomeos siguen siendo el rey del sur hasta 30 a.e.c. El siguiente rey del norte es Augusto (Da 11:20), cuando Roma ya ha subyugado a Siria y a Egipto. (El final es aproximado: el libro no da el año exacto en que Augusto pasa a ser el rey del norte.)',
   f:'Prestemos atención a las profecías de Daniel, cap. 14, párr. 1-4', u:'1101999034'},
  {tras:'da11-13', sin:'sur', modo:'ahora', tipo:'sin', n:'Sin rey del sur', de:-30, a:1870,
   t:'En 30 a.e.c. Egipto pasó a ser provincia romana y dejó de ser el rey del sur. El libro de Daniel (1999) ponía después a la reina Zenobia de Palmira como rey del sur en el siglo III (Da 11:25, 26), pero desde La Atalaya de mayo de 2020 ya no se dice eso: entre el siglo II y finales del XIX no hubo rey del norte ni rey del sur. El siguiente rey del sur es Gran Bretaña, que para 1870 era el mayor imperio del mundo. (Ninguna de las dos publicaciones lo dice todo de una vez: el periodo sale de juntar lo que dicen las dos.)',
   f:'Prestemos atención a las profecías de Daniel, cap. 14, párr. 3 y 15; La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 5, 7 y nota b', u:'2020400'},
  {tras:'da11-13', sin:'sur', modo:'antes', tipo:'calla', n:'El libro no nombra ningún rey del sur', de:-30, a:269,
   t:'En 30 a.e.c. Egipto pasó a ser provincia romana y dejó de ser el rey del sur. El libro no nombra a ningún rey del sur hasta Zenobia: la primera confrontación del rey del norte romano con el rey del sur que predice la profecía «no se produjo hasta el siglo III».',
   f:'Prestemos atención a las profecías de Daniel, cap. 14, párr. 3 y 15', u:'1101999034'},
  {tras:'da11-21', sin:'ambos', modo:'ahora', tipo:'sin', n:'Sin rey del norte ni rey del sur', de:100, a:1871, aprox:'ini', fecha:'Del siglo II a 1871',
   t:'En algún momento del siglo II, la congregación cayó en manos de cristianos falsos, y hasta finales del siglo XIX no hubo un grupo organizado de siervos de Dios a los que atacar: por eso en ese tiempo no hubo rey del norte ni rey del sur. Ya no se dice que el emperador Aureliano fuera el rey del norte ni que la reina Zenobia fuera el rey del sur, como decía el libro de Daniel. El rey del norte reaparece en 1871 con el Imperio alemán. (La fecha de inicio es aproximada: las publicaciones solo dicen «el siglo segundo».)',
   f:'La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 5, 6 y 9, y nota b', u:'2020400'},
  {tras:'da11-21', sin:'norte', modo:'antes', tipo:'calla', n:'Los sucesores de Tiberio, de los que el texto no habla', de:37, a:269, fecha:'Del 37 al siglo III',
   t:'Según el libro, «entre los sucesores de Tiberio que personificaron al rey del norte figuraron Cayo César (Calígula), Claudio I, Nerón, Vespasiano, Tito, Domiciano, Nerva, Trajano y Adriano». El texto de Daniel no habla de ellos: pasa de Tiberio (Da 11:21-24) a la confrontación del siglo III (Da 11:25).',
   f:'Prestemos atención a las profecías de Daniel, cap. 14, párr. 15', u:'1101999034'},
  {tras:'da11-25', sin:'ambos', modo:'antes', tipo:'calla', n:'El libro no dice quiénes fueron los reyes', de:275, a:1871, aprox:true, fecha:'Del siglo III a 1871',
   t:'Después de Aureliano, «otros gobernantes romanos lo reemplazaron». El libro repasa la historia de esos siglos (la caída de Roma en 476 y el Sacro Imperio Romano, que según algunos historiadores empezó con Carlomagno en el año 800 y terminó en 1806), pero no dice quiénes fueron el rey del norte y el rey del sur. En el siglo XIX, «el nuevo rey del norte, Alemania, se había presentado en la escena mundial»; Gran Bretaña, un imperio desde el siglo XVII, aparece como rey del sur a finales del siglo XIX.',
   f:'Prestemos atención a las profecías de Daniel, cap. 14, párr. 20-27; cap. 15, párr. 2', u:'1101999034'},
];

/* ===================== EL TIEMPO DEL FIN (Daniel 12) =====================
   La pestaña «El tiempo del fin» de daniel.html, como «Las bestias»: Daniel 12 en el orden del texto
   (el tiempo del fin, Da 12:1-4, y cuánto tiempo pasará, Da 12:5-13), con un dibujo por fila y,
   arriba, los días de Daniel 12. Todas las filas son propias. Usa la explicación de La Atalaya de
   septiembre de 2022 («Se lleva “a muchos a la justicia”»), que ajustó Da 12:2 (antes, en el libro de
   1999, un despertar espiritual en 1919: va en antes, como en nueva-luz.js, tema 'resurreccion'). Las
   fechas de los 1.260, 1.290 y 1.335 días solo las da el libro de 1999: van en s99.

   DN_DA12  el texto de Daniel 12 en la TNM (2019), como DN_DA7.
   DN_FIN   las filas, como DN_CARNERO (g: 'fin' o 'dias'). En tr, {mil:true, fecha} es una barra
            después de Armagedón (los mil años). */

const DN_DA12 = {
  '12:1':'”Durante ese tiempo se levantará Miguel, el gran príncipe que está de pie a favor de tu pueblo. Y habrá un tiempo de angustia como el que no habrá habido desde que comenzó a existir una nación hasta ese tiempo. Durante ese tiempo se salvará tu pueblo, todo el que esté anotado en el libro.',
  '12:2':'Muchos de los que están dormidos en el polvo de la tierra se despertarán, algunos para vida eterna y otros para humillación y desprecio eterno.',
  '12:3':'”Los perspicaces brillarán tanto como el cielo, y los que llevan a muchos a la justicia brillarán como las estrellas, para siempre jamás.',
  '12:4':'”En cuanto a ti, Daniel, mantén en secreto estas palabras y sella el libro hasta el tiempo del fin. Muchos lo examinarán con cuidado, y el conocimiento verdadero se hará abundante”.',
  '12:5':'Entonces yo, Daniel, miré y vi a otros dos de pie allí, uno en este lado del río y otro en el otro lado del río.',
  '12:6':'Y uno le dijo al hombre vestido de lino que estaba sobre las aguas del río: “¿Cuánto tiempo pasará hasta el fin de estas cosas maravillosas?”.',
  '12:7':'Luego oí hablar al hombre vestido de lino que estaba sobre las aguas del río. Él levantó su mano derecha y su mano izquierda hacia los cielos y juró por el que vive para siempre: “Pasará un tiempo fijado, tiempos fijados y la mitad de un tiempo. Y, cuando se termine de destruir el poder del pueblo santo, todas estas cosas finalizarán”.',
  '12:8':'Yo oí, pero no entendí. Así que dije: “Oh, mi señor, ¿cuál será el resultado de estas cosas?”.',
  '12:9':'Y él dijo: “Vete, Daniel, porque estas palabras tienen que mantenerse en secreto y selladas hasta el tiempo del fin.',
  '12:10':'Muchos se purificarán, se blanquearán y serán refinados. Y los malvados actuarán perversamente y ningún malvado entenderá. Solo los perspicaces entenderán.',
  '12:11':'”Y, desde el momento en el que se quite el sacrificio constante y se ponga la cosa repugnante y devastadora, pasarán 1.290 días.',
  '12:12':'”¡Feliz el que se mantiene a la expectativa y que llega a los 1.335 días!',
  '12:13':'”En cuanto a ti, sigue adelante hasta el fin. Descansarás, pero al fin de los días te levantarás para recibir tu parte”.',
};

const DN_FIN = [
  // El tiempo del fin (Da 12:1-4)
  {id:'da12-miguel', g:'fin', m:'piedra', s:'Miguel se levantará',
   b:'«Durante ese tiempo se levantará Miguel, el gran príncipe que está de pie a favor de tu pueblo»', r:'Da 12:1',
   tr:[{n:'De pie a favor del pueblo de Dios', de:1914, fut:true, fecha:'De pie desde 1914'}, {arm:true, fecha:'Se levanta en Armagedón'}],
   i:{c:'Jesucristo, Rey desde 1914',
      t:'Miguel es Jesús. Está de pie a favor del pueblo de Dios desde 1914, cuando fue nombrado Rey. «Se levantará» al final de la gran tribulación, es decir, en Armagedón, para acabar con este sistema malvado.',
      f:'La Atalaya, septiembre de 2022, «Se lleva “a muchos a la justicia”», párr. 4 y 5; Prestemos atención a las profecías de Daniel, cap. 17, párr. 4-6', u:'2022568'}},
  {id:'da12-angustia', g:'fin', m:'piedra', s:'Un tiempo de angustia como ningún otro',
   b:'«habrá un tiempo de angustia como el que no habrá habido desde que comenzó a existir una nación hasta ese tiempo»', r:'Da 12:1',
   tr:[{arm:true, fecha:'Termina en Armagedón'}],
   i:{c:'La gran tribulación',
      t:'Es la «gran tribulación» de la que habló Jesús (Mt 24:21). Todavía es futura, y al final de ella, en Armagedón, Miguel se levantará.',
      f:'La Atalaya, septiembre de 2022, «Se lleva “a muchos a la justicia”», párr. 4 y 5; Prestemos atención a las profecías de Daniel, cap. 17, párr. 6', u:'2022568'}},
  {id:'da12-despertar', g:'fin', m:'piedra', s:'Los que duermen en el polvo se despertarán',
   b:'«Muchos de los que están dormidos en el polvo de la tierra se despertarán, algunos para vida eterna y otros para humillación y desprecio eterno»', r:'Da 12:2',
   tr:[{mil:true, fecha:'Después de Armagedón, durante los mil años'}],
   i:{c:'Una resurrección en el nuevo mundo',
      t:'Es una resurrección literal, en el nuevo mundo, después de Armagedón: el «polvo» es la Tumba (Job 17:16). Los que resuciten y sigan aprendiendo y obedeciendo durante los 1.000 años recibirán vida eterna; los que rechacen lo que se les enseñe recibirán humillación y desprecio eterno, según lo que hagan después de resucitar (Ap 20:12).',
      f:'La Atalaya, septiembre de 2022, «Se lleva “a muchos a la justicia”», párr. 6-8 y nota', u:'2022568',
      cambio:'El libro sobre Daniel (1999, cap. 17) decía que era un despertar espiritual de los ungidos en 1919. La Atalaya de septiembre de 2022 explica que es una resurrección literal en el nuevo mundo y dice que así modifica lo que decía ese libro.'},
   antes:{c:'El despertar espiritual de los ungidos (1919)',
     tr:[{de:1919, a:1919, fecha:'1919'}],
     t:'En 1918, el resto de los cristianos ungidos fue atacado y su obra casi se detuvo; en 1919 volvieron a la vida en sentido espiritual. Los que siguieron fieles recibirían vida, y los que después rechazaron a Cristo sufrirían oprobio.',
     f:'Prestemos atención a las profecías de Daniel, cap. 17, párr. 8-10', u:'1101999037'}},
  {id:'da12-brillar', g:'fin', m:'piedra', s:'Los perspicaces brillarán como las estrellas',
   b:'«Los perspicaces brillarán tanto como el cielo, y los que llevan a muchos a la justicia brillarán como las estrellas, para siempre jamás»', r:'Da 12:3',
   tr:[{mil:true, fecha:'Durante los mil años'}],
   i:{c:'Los ungidos, durante los mil años',
      t:'Los perspicaces son los cristianos ungidos (Mt 13:43). Brillarán en el Reino: durante los 1.000 años, los 144.000 dirigirán la educación de la humanidad y llevarán a la justicia a «muchos»: los que resuciten, los que sobrevivan a Armagedón y los niños que nazcan en el nuevo mundo. El libro sobre Daniel (1999) decía que los ungidos ya brillan ahora, al predicar, y que lo harán de forma más plena durante el Reinado de Mil Años.',
      f:'La Atalaya, septiembre de 2022, «Se lleva “a muchos a la justicia”», párr. 9-12; Prestemos atención a las profecías de Daniel, cap. 17, párr. 11 y 12', u:'2022568'}},
  {id:'da12-sellar', g:'fin', m:'piedra', s:'Sellado hasta el tiempo del fin',
   b:'«sella el libro hasta el tiempo del fin. Muchos lo examinarán con cuidado, y el conocimiento verdadero se hará abundante»', r:'Da 12:4',
   tr:[{de:1914, fut:true, fecha:'En el tiempo del fin, desde 1914'}],
   i:{c:'El tiempo del fin, desde 1914',
      t:'Gran parte de lo que escribió Daniel quedó sellado, oculto a la comprensión humana, hasta el tiempo del fin, que empezó en 1914. Desde entonces, el conocimiento verdadero se ha hecho abundante: por ejemplo, se ha entendido que el Hijo del hombre empezó a reinar en 1914.',
      f:'Prestemos atención a las profecías de Daniel, cap. 17, párr. 13 y 14; La Atalaya, septiembre de 2022, «Se lleva “a muchos a la justicia”», párr. 17', u:'1101999037'}},
  // ¿Cuánto tiempo pasará? (Da 12:5-13)
  {id:'da12-tiempos', g:'dias', m:'s7', s:'Un tiempo, tiempos y la mitad de un tiempo',
   b:'«¿Cuánto tiempo pasará hasta el fin de estas cosas maravillosas?» … «Pasará un tiempo fijado, tiempos fijados y la mitad de un tiempo»', r:'Da 12:6, 7',
   s99:{c:'De diciembre de 1914 a junio de 1918',
     tr:[{de:1914, a:1918, fecha:'De diciembre de 1914 a junio de 1918'}],
     t:'Son tres tiempos y medio: tres años y medio de 360 días, es decir, 1.260 días (Ap 11:2, 3; Da 7:25). Terminaron a mediados de 1918, cuando encarcelaron a J. F. Rutherford y a otros hermanos que dirigían la obra: así se terminó de destruir el poder del pueblo santo, porque la predicación quedó casi detenida. Contando hacia atrás, empezaron a finales de 1914. (En 2014, La Atalaya dejó de dar fechas exactas para los 1.260 días de Apocalipsis 11, pero no habló de Daniel 12).',
     f:'Prestemos atención a las profecías de Daniel, cap. 17, párr. 15-18, y cuadro de la pág. 301', u:'1101999037'}},
  {id:'da12-purificar', g:'dias', s:'Muchos se purificarán',
   b:'«Muchos se purificarán, se blanquearán y serán refinados. Y los malvados actuarán perversamente y ningún malvado entenderá. Solo los perspicaces entenderán»', r:'Da 12:10',
   i:{c:'Los siervos de Dios en el tiempo del fin',
      t:'En el tiempo del fin, muchos se limpian y son refinados, y los perspicaces entienden la profecía. Los malvados no la entienden: no sobrevivirán a la gran tribulación ni resucitarán en el nuevo mundo.',
      f:'Prestemos atención a las profecías de Daniel, cap. 17, párr. 20; La Atalaya, septiembre de 2022, «Se lleva “a muchos a la justicia”», párr. 17 y 18', u:'2022568'}},
  {id:'da12-dias1290', g:'dias', m:'s62', s:'1.290 días',
   b:'«desde el momento en el que se quite el sacrificio constante y se ponga la cosa repugnante y devastadora, pasarán 1.290 días»', r:'Da 12:11',
   s99:{c:'De enero de 1919 a septiembre de 1922',
     tr:[{de:1919, a:1922, fecha:'De principios de 1919 a septiembre de 1922'}],
     t:'El sacrificio constante, el sacrificio de alabanza de la predicación, se quitó a mediados de 1918, cuando la obra quedó casi interrumpida. La cosa repugnante es la Sociedad de Naciones, que se propuso oficialmente en enero de 1919, y después la ONU. Los 1.290 días fueron de principios de 1919 al otoño (en el hemisferio norte) de 1922: en marzo de 1919 se liberó a J. F. Rutherford y a sus compañeros, y en septiembre de 1922 la asamblea de Cedar Point (Ohio, Estados Unidos) dio un gran impulso a la predicación.',
     f:'Prestemos atención a las profecías de Daniel, cap. 17, párr. 21-24, y cuadro de la pág. 301', u:'1101999037'}},
  {id:'da12-dias1335', g:'dias', m:'s1', s:'1.335 días',
   b:'«¡Feliz el que se mantiene a la expectativa y que llega a los 1.335 días!»', r:'Da 12:12',
   s99:{c:'De septiembre de 1922 a mayo de 1926',
     tr:[{de:1922, a:1926, fecha:'De septiembre de 1922 a mayo de 1926'}],
     t:'El texto no dice cuándo empiezan, pero según el libro los hechos parecen indicar que siguen a los 1.290 días: del otoño de 1922 a finales de la primavera de 1926. Fueron felices los que se mantuvieron a la expectativa: dejaron de tener la mira puesta en 1925, se organizó la predicación regular de todos los publicadores, y en la asamblea de mayo de 1926 se presentó el libro «Liberación».',
     f:'Prestemos atención a las profecías de Daniel, cap. 17, párr. 24-26, y cuadro de la pág. 301', u:'1101999037'}},
  {id:'da12-daniel', g:'dias', m:'piedra', s:'Daniel se levantará para recibir su parte',
   b:'«Descansarás, pero al fin de los días te levantarás para recibir tu parte»', r:'Da 12:13',
   tr:[{mil:true, fecha:'En el nuevo mundo, durante los mil años'}],
   i:{c:'Daniel resucitará en el nuevo mundo',
      t:'«Descansarás» se refiere a la muerte, y «te levantarás», a la resurrección. Daniel resucitará con los justos durante el Reinado de Mil Años, después de que desaparezca toda la maldad, y su parte será su lugar en el propósito de Dios, en la Tierra convertida en un paraíso.',
      f:'Prestemos atención a las profecías de Daniel, cap. 18, párr. 13-24; La Atalaya, septiembre de 2022, «Se lleva “a muchos a la justicia”», párr. 20', u:'1101999038'}},
];

/* ===================== CONEXIONES (los hilos) =====================
   La pestaña «Conexiones» de daniel.html: palabras, expresiones e imágenes de las profecías de Daniel
   que se repiten en otras partes de Daniel, en Mateo y en Apocalipsis. Cada hilo junta los textos en
   los que aparece; que dos textos usen las mismas palabras es lo que dice la Biblia. Qué significa
   cada uno, y si las publicaciones los relacionan, es interpretación y solo se ve con «Mostrar lo que
   no está en la Biblia». Incluye las conexiones con Daniel de CONEXIONES (apocalipsis.js).

   DN_HILO_GRUPOS  [id, nombre] de los grupos de hilos, en orden.
   DN_HILO_COLS    [id, nombre] de las columnas del gráfico: los capítulos de Daniel, Mateo y Apocalipsis.

   DN_HILOS    los hilos:
     id      estable, en minúsculas y con guiones.
     g       el grupo (DN_HILO_GRUPOS).
     n       el nombre, con las palabras del texto.
     c       los textos: {r, b}, la referencia y una cita literal y corta de la TNM (2019), entre «».
             ip: true si no usa las mismas palabras y solo lo relacionan las publicaciones (solo se ve
             con la interpretación).
     comun   lo que tienen en común los textos, sin interpretar (bíblico).
     i       opcional: lo que dicen las publicaciones {t, f, u, cambio}. Si no relacionan los textos,
             lo dice (cada uno se explica por separado).
     ip      true si todo el hilo es interpretación (las palabras son distintas).
     tnm     opcional: los pares [de, a] en los que la TNM remite de un texto del hilo a otro con una
             referencia (marca «+»; ver referencias-tnm.js). Bíblico: se ve siempre.
     cel     opcional: los símbolos del cuadro (DN_CELDAS, 'da7-5'…) que salen en los textos del hilo.
     nl      opcional: el tema de nueva-luz.js con sus ajustes.
     apx     opcional: las conexiones de tipo «palabras» de CONEXIONES (apocalipsis.js) que están en el
             hilo, para enlazarlas con «Apocalipsis en gráficos» (apocalipsis.html#x=<id>). */

const DN_HILO_GRUPOS = [
  ['gob', 'Los gobiernos y sus bestias'],
  ['tiempo', 'Los tiempos'],
  ['reino', 'Dios, su Hijo y su Reino'],
];
const DN_HILO_COLS = [
  ['Da 2', 'Da 2'], ['Da 3', 'Da 3'], ['Da 4', 'Da 4'], ['Da 7', 'Da 7'], ['Da 8', 'Da 8'], ['Da 9', 'Da 9'],
  ['Da 10', 'Da 10'], ['Da 11', 'Da 11'], ['Da 12', 'Da 12'], ['Mt', 'Mateo'], ['Ap', 'Apocalipsis'],
];

const DN_HILOS = [
  // ===== Los gobiernos y sus bestias =====
  {id:'bestias-mar', g:'gob', n:'Bestias que salen del mar: león, oso y leopardo',
   c:[{r:'Da 7:3', b:'«cuatro bestias enormes salieron del mar»'},
      {r:'Da 7:4-6', b:'«La primera era como un león» … «una segunda bestia, que era como un oso» … «Era como un leopardo»'},
      {r:'Da 7:17', b:'«Estas cuatro bestias enormes son cuatro reyes que surgirán de la tierra»'},
      {r:'Ap 13:1', b:'«vi una bestia salvaje que subía del mar»'},
      {r:'Ap 13:2', b:'«parecía un leopardo, pero sus pies eran como de oso y su boca como de león»'},
      {r:'Ap 11:7', b:'«la bestia salvaje que sube del abismo guerreará contra ellos»', ip:true}],
   comun:'En Daniel salen del mar cuatro bestias: un león, un oso, un leopardo y una cuarta bestia. En Apocalipsis sube del mar una sola bestia, que parece un leopardo, con pies de oso y boca de león. Daniel mismo dice que sus bestias son reyes (Da 7:17).',
   i:{t:'Como Daniel explica que las bestias son reyes, las publicaciones entienden que las de Apocalipsis también representan gobiernos. Las bestias de Daniel 7 son potencias mundiales, una detrás de otra; la de Apocalipsis 13 reúne sus rasgos, así que no es un solo imperio, sino todos los gobiernos que han dominado a la humanidad. La bestia que sube del abismo (Ap 11:7) también es un sistema político producido por Satanás.',
      f:'La Atalaya, mayo de 2022, «El mensaje de Apocalipsis para los enemigos de Dios», párr. 4 y 6; Apocalipsis... ¡se acerca su magnífica culminación!, cap. 25, párr. 20, y cap. 28, párr. 3', u:'2022401'},
   cel:['da7-1', 'da7-2', 'da7-3', 'da7-4', 'ap-1'],
   apx:['13-1-da7-3', '13-2-da7-4']},

  {id:'diez-cuernos', g:'gob', n:'Una bestia con 10 cuernos',
   c:[{r:'Da 7:7', b:'«Era diferente de todas las bestias anteriores y tenía 10 cuernos»'},
      {r:'Da 7:24', b:'«Los 10 cuernos son 10 reyes que saldrán de ese reino»'},
      {r:'Ap 12:3', b:'«un dragón grande de color de fuego que tenía 7 cabezas y 10 cuernos»'},
      {r:'Ap 13:1', b:'«Tenía 10 cuernos y 7 cabezas»'},
      {r:'Ap 17:3', b:'«tenía 7 cabezas y 10 cuernos»'},
      {r:'Ap 17:12', b:'«Los 10 cuernos que viste representan 10 reyes»'}],
   comun:'En los dos libros hay una bestia con 10 cuernos (en Apocalipsis, también el dragón), y en los dos el propio texto dice que los 10 cuernos son 10 reyes (Da 7:24; Ap 17:12).',
   i:{t:'Según las publicaciones, en la Biblia el número diez suele indicar un grupo completo. Los 10 cuernos de la cuarta bestia de Daniel son todos los gobiernos que surgieron del Imperio romano cuando empezó a fragmentarse, a partir del siglo V. Los de la bestia de color rojo escarlata de Apocalipsis 17 son todos los gobiernos que apoyan a esa bestia, la ONU, y gobiernan con ella «por una hora», poco antes de Armagedón. Las cabezas y los cuernos del dragón indican que Satanás está detrás de la bestia política.',
      f:'La Atalaya, 15 de junio de 2012, «Jehová revela “las cosas que tienen que suceder dentro de poco”», párr. 3 y nota a; La Atalaya, noviembre de 2025, «Preguntas de los lectores», pág. 31; Apocalipsis... ¡se acerca su magnífica culminación!, cap. 27', u:'2012443'},
   cel:['da7-5', 'ap-13'],
   apx:['13-1-da7-7']},

  {id:'boca-arrogante', g:'gob', n:'Una boca que habla con arrogancia y les hace la guerra a los santos',
   tnm:[['Ap 13:6', 'Da 7:25']],
   c:[{r:'Da 7:8', b:'«este cuerno tenía ojos como los de un ser humano y una boca que hablaba con arrogancia»'},
      {r:'Da 7:21', b:'«aquel cuerno les hacía la guerra a los santos y los iba venciendo»'},
      {r:'Da 7:25', b:'«Hablará en contra del Altísimo y continuamente acosará a los santos del Supremo»'},
      {r:'Ap 13:5', b:'«Se le dio una boca que decía cosas arrogantes y blasfemias»'},
      {r:'Ap 13:6', b:'«abrió su boca para decir blasfemias contra Dios»'},
      {r:'Ap 13:7', b:'«Se le permitió guerrear contra los santos y vencerlos»'}],
   comun:'En Daniel, un cuerno pequeño; en Apocalipsis, la bestia que sube del mar. Los dos tienen una boca que habla con arrogancia, hablan contra Dios y les hacen la guerra a los santos hasta vencerlos.',
   i:{t:'Según «Magnífica culminación», los 42 meses en que actúa la bestia de Apocalipsis 13 (Ap 13:5) son lo mismo que los tres tiempos y medio en que el cuerno de la profecía de Daniel acosa a los santos (Da 7:25). Ese cuerno es Gran Bretaña y, en su última etapa, la potencia angloamericana, y los santos son los cristianos ungidos. El libro de Daniel (1999) fecha esos tres tiempos y medio de diciembre de 1914 a junio de 1918.',
      f:'Apocalipsis... ¡se acerca su magnífica culminación!, cap. 28, párr. 21 y 22; La Atalaya, 15 de junio de 2012, «Jehová revela “las cosas que tienen que suceder dentro de poco”», párr. 4 y 5; Prestemos atención a las profecías de Daniel, cap. 9, párr. 25-31', u:'1101988028'},
   cel:['da7-6', 'ap-1']},

  {id:'estrellas', g:'gob', n:'Estrellas que caen a la tierra',
   c:[{r:'Da 8:10', b:'«hizo que algunos del ejército y algunas de las estrellas cayeran a la tierra, y los pisoteó»'},
      {r:'Ap 12:4', b:'«su cola arrastraba la tercera parte de las estrellas del cielo, y las arrojó a la tierra»'}],
   comun:'En Daniel, el cuerno pequeño hace caer a la tierra algunas estrellas; en Apocalipsis, el dragón arrastra con la cola la tercera parte de las estrellas y las arroja a la tierra.',
   i:{t:'La misma imagen, con dos explicaciones distintas. Las estrellas que hace caer el cuerno pequeño de Daniel 8 son los cristianos ungidos («el pueblo formado por los santos», Da 8:24), a los que persiguió la potencia angloamericana. Las que arrastra el dragón «pueden representar a ángeles»: los que Satanás extravió y se convirtieron en demonios.',
      f:'Prestemos atención a las profecías de Daniel, cap. 10, párr. 16-22; Apocalipsis... ¡se acerca su magnífica culminación!, cap. 27, párr. 9', u:'1101999029'},
   cel:['da8-4']},

  {id:'estatua-imagen', g:'gob', n:'Adorar la estatua o morir',
   c:[{r:'Da 3:1', b:'«El rey Nabucodonosor hizo una estatua de oro de 60 codos de alto y 6 codos de ancho»'},
      {r:'Da 3:5, 6', b:'«tienen que caer de rodillas y adorar la estatua de oro» … «el que no caiga de rodillas y la adore será arrojado de inmediato en el horno de fuego»'},
      {r:'Ap 13:15', b:'«se le permitió darle aliento de vida a la imagen de la bestia salvaje» … «hiciera matar a todos los que se negaran a adorar a la imagen de la bestia salvaje»'},
      {r:'Ap 13:18', b:'«su número es 666»', ip:true}],
   comun:'En los dos se manda adorar una estatua o una imagen, y a los que no la adoren se les condena a muerte.',
   i:{t:'«Magnífica culminación» compara las dos: la imagen de la bestia «No es una estatua sin vida, como la que erigió Nabucodonosor en las llanuras de Dura». Es la Sociedad de Naciones y, después, la ONU, y hace que se mate a quienes no la adoran. También relaciona el 666 (Ap 13:18) con la estatua de oro de 60 codos de alto y 6 de ancho: el seis se relaciona con los enemigos de Jehová y, como no llega a siete, el 666 representa una imperfección muy grande.',
      f:'Apocalipsis... ¡se acerca su magnífica culminación!, cap. 28, párr. 29-31 y 33', u:'1101988028'},
   cel:['ap-10']},

  {id:'babilonia', g:'gob', n:'Babilonia la Grande',
   tnm:[['Ap 18:10', 'Da 4:30']],
   c:[{r:'Da 4:30', b:'«¿No es esta Babilonia la Grande, la que yo mismo he construido para la casa real con mi propia fuerza y poder»'},
      {r:'Ap 14:8', b:'«¡Babilonia la Grande ha caído!»'},
      {r:'Ap 17:5', b:'«Babilonia la Grande, la madre de las prostitutas y de las cosas repugnantes de la tierra»'},
      {r:'Ap 18:10', b:'«tú, la gran ciudad, Babilonia, la poderosa ciudad»'}],
   comun:'El mismo nombre: Babilonia la Grande. En Daniel, la ciudad de la que presume Nabucodonosor; en Apocalipsis, una gran ciudad que cae, y el nombre que lleva escrito en la frente una mujer.',
   i:{t:'Babilonia la Grande es el imperio mundial de la religión falsa, «la parte religiosa de la organización de Satanás». Nació hace más de 4.000 años en la antigua ciudad de Babilonia, y abarca todas las religiones que conservan las enseñanzas y prácticas religiosas de la antigua Babilonia. En los capítulos que la explican, «Magnífica culminación» no cita Daniel 4:30.',
      f:'Apocalipsis... ¡se acerca su magnífica culminación!, cap. 30, párr. 1 y 2; cap. 33, párr. 3', u:'1101988030'},
   nl:'babilonia'},

  {id:'bestia-fuego', g:'gob', n:'La bestia, echada al fuego',
   c:[{r:'Da 7:11', b:'«mataron a la bestia y destruyeron su cuerpo, y la echaron en el fuego»'},
      {r:'Ap 19:20', b:'«la bestia salvaje fue atrapada, y junto con ella el falso profeta» … «los dos fueron arrojados al lago de fuego que arde con azufre»'}],
   comun:'En los dos, la bestia acaba en el fuego.',
   i:{t:'Según el libro de Daniel, el cuerno pequeño, la potencia angloamericana, es el mismo «falso profeta» de Apocalipsis (Ap 16:13; 19:20), y «correrá la misma suerte que el Imperio romano»: la destrucción total. Según «Magnífica culminación», el lago de fuego no es un lugar de tortura eterna: es «símbolo de destrucción completa, final, un lugar del cual no se regresa».',
      f:'Prestemos atención a las profecías de Daniel, cap. 9, párr. 25, 34 y 35; Apocalipsis... ¡se acerca su magnífica culminación!, cap. 39, párr. 24', u:'1101999028'},
   cel:['da7-4', 'da7-6', 'ap-9']},

  {id:'fuego-cielo', g:'gob', n:'Fuego del cielo y gran destrucción', ip:true,
   c:[{r:'Da 8:24', b:'«Causará daño de un modo extraordinario»'},
      {r:'Ap 13:13', b:'«hasta hace bajar fuego del cielo a la tierra a la vista de la humanidad»'}],
   i:{t:'Las palabras son distintas, pero La Atalaya los relaciona: según la nota de Daniel 8:24, el cuerno pequeño, la potencia angloamericana, «causará gran destrucción»; las dos bombas atómicas con las que terminó la Segunda Guerra Mundial fueron ese «fuego del cielo» que hace bajar la bestia de dos cuernos.',
      f:'La Atalaya, mayo de 2022, «El mensaje de Apocalipsis para los enemigos de Dios», párr. 9', u:'2022401'},
   cel:['da8-4', 'ap-9']},

  // ===== Los tiempos =====
  {id:'tiempo-tiempos', g:'tiempo', n:'Un tiempo, tiempos y la mitad de un tiempo',
   c:[{r:'Da 7:25', b:'«ellos serán entregados en sus manos por un tiempo, tiempos y la mitad de un tiempo»'},
      {r:'Da 12:7', b:'«Pasará un tiempo fijado, tiempos fijados y la mitad de un tiempo»'},
      {r:'Ap 12:14', b:'«donde tiene que ser alimentada lejos de la presencia de la serpiente por un tiempo y tiempos y medio tiempo»'},
      {r:'Ap 11:2', b:'«pisotearán la ciudad santa por 42 meses»', ip:true},
      {r:'Ap 11:3', b:'«Haré que mis dos testigos profeticen 1.260 días»', ip:true},
      {r:'Ap 12:6', b:'«donde sería alimentada por 1.260 días»', ip:true},
      {r:'Ap 13:5', b:'«se le dio autoridad para actuar por 42 meses»', ip:true}],
   comun:'La misma expresión de tiempo en Daniel 7, en Daniel 12 y en Apocalipsis 12.',
   i:{t:'Según las publicaciones, son tres tiempos y medio: tres años y medio de 360 días, es decir, 1.260 días o 42 meses. El libro de Daniel (1999) dice que Da 7:25 y Da 12:7 hablan del mismo periodo, de diciembre de 1914 a junio de 1918, y «Magnífica culminación» relaciona con él los 42 meses de la bestia (Ap 13:5). Los 42 meses y los 1.260 días de Apocalipsis 11 caben, según La Atalaya de 2014, entre 1914 y principios de 1919, sin fechas exactas. En cambio, los 1.260 días y el «tiempo y tiempos y medio tiempo» de Apocalipsis 12, en que la mujer es alimentada en el desierto, son otro periodo: de la primavera de 1919 al otoño de 1922.',
      f:'Prestemos atención a las profecías de Daniel, cap. 17, párr. 16-18, y cap. 9, párr. 28-31; Apocalipsis... ¡se acerca su magnífica culminación!, cap. 27, párr. 26, y cap. 28, párr. 22; La Atalaya, 15 de noviembre de 2014, «Preguntas de los lectores»', u:'1101999037',
      cambio:'«Magnífica culminación» fechaba los 1.260 días de Apocalipsis 11 de diciembre de 1914 a junio de 1918, como los de Daniel. Desde La Atalaya del 15 de noviembre de 2014 ya no se dan esas fechas exactas: caben entre 1914 y principios de 1919.'},
   cel:['da7-6'], nl:'templo'},

  {id:'sellado', g:'tiempo', n:'En secreto hasta el tiempo del fin',
   c:[{r:'Da 8:17', b:'«la visión es para el tiempo del fin»'},
      {r:'Da 8:26', b:'«tú debes mantener la visión en secreto, porque se refiere a días todavía muy lejanos»'},
      {r:'Da 12:4', b:'«mantén en secreto estas palabras y sella el libro hasta el tiempo del fin. Muchos lo examinarán con cuidado, y el conocimiento verdadero se hará abundante»'},
      {r:'Da 12:9', b:'«estas palabras tienen que mantenerse en secreto y selladas hasta el tiempo del fin»'},
      {r:'Ap 22:10', b:'«No guardes en secreto las palabras de la profecía de este rollo, ya que el tiempo fijado está cerca»'}],
   comun:'A Daniel se le dice que mantenga en secreto y sellada su profecía hasta el tiempo del fin. A Juan, en cambio, que no guarde en secreto la profecía de su rollo, porque el tiempo fijado está cerca.',
   i:{t:'Según el libro de Daniel, gran parte de lo que escribió Daniel quedó «secreto y sellado, es decir, oculto a la comprensión humana» hasta el tiempo del fin. En este tiempo el conocimiento verdadero se ha hecho abundante: por ejemplo, se ha entendido que el Hijo del hombre empezó a reinar en 1914, quiénes son las bestias y qué es «la cosa repugnante». De Apocalipsis 22:10, «Magnífica culminación» dice que los ungidos no han sellado las palabras de la profecía: ya el primer número de La Atalaya, en 1879, comentaba muchos versículos de Apocalipsis.',
      f:'Prestemos atención a las profecías de Daniel, cap. 17, párr. 13 y 14; Apocalipsis... ¡se acerca su magnífica culminación!, cap. 44, párr. 3 y 4', u:'1101999037'}},

  {id:'cosa-repugnante', g:'tiempo', n:'El sacrificio constante y la cosa repugnante y devastadora',
   c:[{r:'Da 8:11', b:'«se le quitó el sacrificio constante al Príncipe y se derribó su santuario bien establecido»'},
      {r:'Da 9:27', b:'«sobre el ala de cosas repugnantes estará el que causa devastación»'},
      {r:'Da 11:31', b:'«quitarán el sacrificio constante» … «pondrán la cosa repugnante y devastadora»'},
      {r:'Da 12:11', b:'«desde el momento en el que se quite el sacrificio constante y se ponga la cosa repugnante y devastadora, pasarán 1.290 días»'},
      {r:'Mt 24:15', b:'«cuando vean la cosa repugnante y devastadora, de la que habló el profeta Daniel, de pie en un lugar santo»'}],
   comun:'Daniel habla varias veces de quitar el sacrificio constante y de poner la cosa repugnante y devastadora. Jesús usa la misma expresión y dice que de ella «habló el profeta Daniel» (Mt 24:15).',
   i:{t:'Según el libro de Daniel, Daniel 9:27 se cumplió en el siglo primero: la cosa repugnante fueron las legiones romanas que en el año 66 rodearon Jerusalén con sus estandartes idolátricos, como había advertido Jesús (Mt 24:15, 16), y la devastación llegó en el año 70. La de Daniel 11:31 y 12:11 es la Sociedad de Naciones y, después, la ONU, que los dos reyes ayudaron a colocar: «repugnante» porque promete la paz mundial, que solo el Reino de Dios puede traer, y «devastadora» porque tendrá un papel central en destruir las religiones falsas. Estará «de pie en un lugar santo» (Mt 24:15) cuando ataque a Babilonia la Grande. Según el libro de Daniel, los 1.290 días fueron de enero de 1919 a septiembre de 1922.',
      f:'Prestemos atención a las profecías de Daniel, cap. 11, párr. 29 y 30, y cap. 17, párr. 21 y 22; La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 17 y 18; La Atalaya, 1 de mayo de 1999, «“Use discernimiento el lector”», párr. 9-17', u:'1101999030'},
   cel:['da11-8', 'da11-9'], nl:'gran-tribulacion'},

  {id:'angustia', g:'tiempo', n:'Un tiempo de angustia como no ha habido otro',
   c:[{r:'Da 12:1', b:'«habrá un tiempo de angustia como el que no habrá habido desde que comenzó a existir una nación hasta ese tiempo»'},
      {r:'Mt 24:21', b:'«habrá una gran tribulación. Desde el principio del mundo hasta ahora, no ha habido una tribulación igual, y nunca más la habrá»'}],
   comun:'Los dos anuncian un tiempo de angustia o de tribulación como no ha habido otro igual.',
   i:{t:'El «tiempo de angustia» de Daniel es la «gran tribulación» de la que habló Jesús. Terminará en Armagedón, cuando Miguel, Jesucristo, «se levante» para destruir a sus enemigos. El libro de Daniel ya relacionaba Da 12:1 con Mt 24:21.',
      f:'La Atalaya, mayo de 2020, «¿Quién es “el rey del norte” hoy en día?», párr. 17 y 18; Prestemos atención a las profecías de Daniel, cap. 17, párr. 6', u:'2020401'},
   cel:['da11-12'], nl:'gran-tribulacion'},

  // ===== Dios, su Hijo y su Reino =====
  {id:'revela', g:'reino', n:'Dios revela lo que va a suceder',
   tnm:[['Ap 1:1', 'Da 2:28']],
   c:[{r:'Da 2:28', b:'«hay un Dios en los cielos que revela los secretos, y él le ha anunciado al rey Nabucodonosor lo que va a suceder en la parte final de los días»'},
      {r:'Da 2:45', b:'«El Gran Dios le ha revelado al rey lo que sucederá en el futuro»'},
      {r:'Ap 1:1', b:'«Una revelación de Jesucristo, que Dios le dio, para mostrarles a sus esclavos las cosas que tienen que suceder dentro de poco»'}],
   comun:'En los dos libros es Dios quien revela lo que va a suceder: a Nabucodonosor, en un sueño que explica Daniel; a sus esclavos, por medio de Jesucristo y de su ángel.'},

  {id:'hijo-hombre', g:'reino', n:'Alguien parecido a un hijo del hombre, con las nubes',
   tnm:[['Ap 1:7', 'Mt 24:30'], ['Ap 1:13', 'Da 7:13'], ['Ap 14:14', 'Da 7:13']],
   c:[{r:'Da 7:13', b:'«vi venir con las nubes de los cielos a alguien parecido a un hijo del hombre»'},
      {r:'Da 7:14', b:'«recibió dominio, honra y un reino»'},
      {r:'Mt 24:30', b:'«verán al Hijo del Hombre viniendo sobre las nubes del cielo con poder y gran gloria»'},
      {r:'Ap 1:7', b:'«Vendrá con las nubes y todo ojo lo verá»'},
      {r:'Ap 1:13', b:'«vi a alguien como un hijo del hombre»'},
      {r:'Ap 14:14', b:'«había alguien parecido a un hijo del hombre sentado en la nube; llevaba una corona de oro en la cabeza»'}],
   comun:'Alguien parecido a un hijo del hombre que viene con las nubes. En Mateo, Jesús habla del Hijo del Hombre que vendrá sobre las nubes del cielo.',
   i:{t:'El que es parecido a un hijo del hombre es Jesucristo resucitado y glorificado, que se llamaba a sí mismo «el Hijo del Hombre». En 1914 recibió el Reino (Da 7:14), y el que Juan ve sentado en la nube es el mismo Rey mesiánico que vio Daniel. Que «viene» con las nubes quiere decir que viene a ejecutar los juicios de Jehová.',
      f:'Prestemos atención a las profecías de Daniel, cap. 9, párr. 33, 36 y 37; Apocalipsis... ¡se acerca su magnífica culminación!, cap. 4, párr. 6, y cap. 30, párr. 22', u:'1101999028'},
   cel:['da7-7'],
   apx:['14-14-da7-13']},

  {id:'cabello-lana', g:'reino', n:'Cabello blanco como la lana',
   c:[{r:'Da 7:9', b:'«Su ropa era blanca como la nieve, y su cabello era como la lana limpia»'},
      {r:'Ap 1:14', b:'«su cabeza y su cabello eran blancos como la lana blanca, como la nieve»'}],
   comun:'El Anciano de Días, en Daniel, y el que es como un hijo del hombre, en Apocalipsis, se describen con las mismas imágenes: la lana y la nieve.',
   i:{t:'Según el libro de Daniel, el Anciano de Días es Jehová Dios. Según «Magnífica culminación», el que habla con Juan es Jesucristo glorificado, y su cabello blanco «indica sabiduría que proviene de una vida larga». Al explicar estos versículos, ninguno de los dos libros compara los dos textos.',
      f:'Prestemos atención a las profecías de Daniel, cap. 9, párr. 33; Apocalipsis... ¡se acerca su magnífica culminación!, cap. 5, párr. 10', u:'1101988005'}},

  {id:'hombre-lino', g:'reino', n:'Un cinturón de oro, ojos de fuego y pies de cobre',
   c:[{r:'Da 10:5', b:'«vi a un hombre vestido de lino y con un cinturón de oro de Ufaz en la cintura»'},
      {r:'Da 10:6', b:'«sus ojos eran como antorchas encendidas, sus brazos y pies parecían cobre pulido y el sonido de sus palabras era como el sonido de una multitud»'},
      {r:'Ap 1:13', b:'«vestido con una túnica que le llegaba hasta los pies, y llevaba una banda de oro a la altura del pecho»'},
      {r:'Ap 1:14', b:'«sus ojos eran como una llama de fuego»'},
      {r:'Ap 1:15', b:'«Sus pies eran como el cobre refinado cuando brilla en el horno, y su voz era como el sonido de muchas aguas»'}],
   comun:'Los dos llevan algo de oro en la cintura o en el pecho, tienen los ojos como fuego y los pies como cobre brillante, y su voz suena como una multitud o como muchas aguas.',
   i:{t:'Según el libro de Daniel, el hombre vestido de lino es «un ángel de alto rango» que servía en la presencia de Jehová; no se dice su nombre. El que ve Juan es Jesucristo glorificado: sus ojos ardientes muestran que es perspicaz y está alerta, y sus pies, como cobre fino, recuerdan cuán «hermosos» fueron sus pies cuando predicaba en la Tierra. Al explicar estos versículos, ninguno de los dos libros compara los dos textos.',
      f:'Prestemos atención a las profecías de Daniel, cap. 12, párr. 13 y nota a; Apocalipsis... ¡se acerca su magnífica culminación!, cap. 5, párr. 9-11', u:'1101999031'}},

  {id:'juramento', g:'reino', n:'Levanta la mano y jura por el que vive para siempre',
   c:[{r:'Da 12:7', b:'«Él levantó su mano derecha y su mano izquierda hacia los cielos y juró por el que vive para siempre»'},
      {r:'Ap 10:5, 6', b:'«levantó su mano derecha hacia el cielo» … «juró por el que vive para siempre jamás» … «Ya no habrá más demora»'}],
   comun:'Un ser celestial levanta la mano hacia el cielo y jura «por el que vive para siempre». En Daniel, para anunciar un plazo («un tiempo fijado, tiempos fijados y la mitad de un tiempo»); en Apocalipsis, para anunciar que ya no habrá más demora.',
   i:{t:'Según el libro de Daniel, el hombre vestido de lino es un ángel, y el plazo por el que jura fue de diciembre de 1914 a junio de 1918. Según «Magnífica culminación», el ángel fuerte de Apocalipsis 10 «Evidentemente es Jesucristo glorificado», que no jura por sí mismo, sino por Jehová; y «Ya no habrá más demora» quiere decir que ha llegado el tiempo de Jehová para llevar a su culminación su secreto sagrado. Al explicar estos versículos, ninguno de los dos libros compara los dos textos.',
      f:'Prestemos atención a las profecías de Daniel, cap. 12, párr. 13, y cap. 17, párr. 16-18; Apocalipsis... ¡se acerca su magnífica culminación!, cap. 24, párr. 3 y 10-12', u:'1101988024'}},

  {id:'miguel', g:'reino', n:'Miguel',
   tnm:[['Ap 12:7', 'Da 10:13'], ['Ap 12:7', 'Da 12:1']],
   c:[{r:'Da 10:13', b:'«Miguel, uno de los príncipes más importantes, vino a ayudarme»'},
      {r:'Da 10:21', b:'«Miguel, el príncipe de ustedes»'},
      {r:'Da 12:1', b:'«se levantará Miguel, el gran príncipe que está de pie a favor de tu pueblo»'},
      {r:'Ap 12:7', b:'«Miguel y sus ángeles lucharon contra el dragón»'}],
   comun:'El mismo nombre: Miguel. En Daniel, un príncipe que ayuda al ángel y que está de pie a favor del pueblo de Daniel; en Apocalipsis, el que lucha con sus ángeles contra el dragón.',
   i:{t:'Miguel es otro nombre de Jesucristo. Desde 1914 está «de pie» a favor del pueblo de Dios como Rey; después de empezar a gobernar, echó del cielo a Satanás (Ap 12:7-9), y «se levantará» en Armagedón para destruir a sus enemigos.',
      f:'La Atalaya, mayo de 2020, «¿Quién es “el rey del norte” hoy en día?», párr. 17 y 18; Apocalipsis... ¡se acerca su magnífica culminación!, cap. 27, y cap. 29, párr. 2', u:'2020401'},
   cel:['da11-12'],
   apx:['12-7-da12-1']},

  {id:'miriadas', g:'reino', n:'Millares de millares ante el trono',
   tnm:[['Ap 5:11', 'Da 7:10']],
   c:[{r:'Da 7:10', b:'«Había mil millares que le servían y diez mil veces diez mil que estaban de pie ante él»'},
      {r:'Ap 5:11', b:'«oí la voz de muchos ángeles alrededor del trono» … «Eran miríadas de miríadas y millares de millares»'}],
   comun:'Delante del trono de Dios hay millares de millares y decenas de miles de decenas de miles. En Apocalipsis, el texto dice que son ángeles.',
   i:{t:'«Magnífica culminación» dice que son «la vasta hueste celestial de la organización de Jehová». El libro de Daniel cita Daniel 7:10 sin explicar quiénes son.',
      f:'Apocalipsis... ¡se acerca su magnífica culminación!, cap. 15, párr. 20; Prestemos atención a las profecías de Daniel, cap. 9, párr. 3', u:'1101988015'}},

  {id:'libros', g:'reino', n:'Se abren los libros; los anotados en el libro',
   tnm:[['Ap 20:12', 'Da 12:1']],
   c:[{r:'Da 7:10', b:'«El Tribunal tomó asiento y se abrieron libros»'},
      {r:'Da 12:1', b:'«se salvará tu pueblo, todo el que esté anotado en el libro»'},
      {r:'Ap 20:12', b:'«se abrieron rollos. Pero se abrió otro rollo: el rollo de la vida»'},
      {r:'Ap 20:15', b:'«los que no aparecían inscritos en el libro de la vida fueron arrojados al lago de fuego»'}],
   comun:'En los dos se abren libros (rollos) en un juicio, y se salvan los que están anotados en el libro.',
   i:{t:'El rollo de la vida es «un registro de los que van encaminados a recibir vida eterna de Jehová», como «todo el que esté anotado en el libro» de Daniel; durante el Reinado de Mil Años se escribirán más nombres. Los otros rollos que se abren parecen ser los requisitos detallados de Jehová para la humanidad durante los mil años. De los libros de Daniel 7:10, el libro de Daniel dice que Jehová, que existe desde siempre, conoce toda la historia humana como si estuviera escrita en un libro.',
      f:'Apocalipsis... ¡se acerca su magnífica culminación!, cap. 41, párr. 11 y 14; Prestemos atención a las profecías de Daniel, cap. 9, párr. 33', u:'1101988041'},
   cel:['da11-12'],
   apx:['20-12-da12-1']},

  {id:'reino-eterno', g:'reino', n:'Un reino que nunca será destruido',
   tnm:[['Ap 11:15', 'Da 2:44'], ['Ap 11:15', 'Da 7:14']],
   c:[{r:'Da 2:44', b:'«el Dios del cielo establecerá un reino que nunca será destruido» … «será el único que permanecerá para siempre»'},
      {r:'Da 7:14', b:'«su reino no será destruido»'},
      {r:'Ap 11:15', b:'«El reino del mundo ha llegado a ser el Reino de nuestro Señor y de su Cristo, y él reinará para siempre jamás»'}],
   comun:'Un reino que Dios establece, que pone fin a los reinos del mundo o los reemplaza, y que dura para siempre.',
   i:{t:'Es el Reino mesiánico de Dios, con Jesucristo como Rey. Se estableció en el cielo en octubre de 1914, cuando terminaron «los tiempos señalados de las naciones», y pronto, en Armagedón, acabará con los gobiernos humanos y gobernará toda la Tierra.',
      f:'Prestemos atención a las profecías de Daniel, cap. 4, párr. 33 y 35, y cap. 9, párr. 36 y 37; La Atalaya, julio de 2022, «El Reino de Dios ya está gobernando», párr. 3', u:'1101999023'},
   cel:['da2-6', 'da7-7']},

  {id:'santos-reino', g:'reino', n:'Tronos, y los santos que reciben el reino',
   tnm:[['Ap 22:5', 'Da 7:18']],
   c:[{r:'Da 7:9', b:'«se colocaron tronos»'},
      {r:'Da 7:18', b:'«los santos del Supremo recibirán el reino y poseerán el reino para siempre»'},
      {r:'Da 7:22', b:'«llegó el tiempo fijado para que los santos tomaran posesión del reino»'},
      {r:'Ap 20:4', b:'«Vi tronos, y a los que se sentaron en ellos se les dio autoridad para juzgar» … «reinaron con el Cristo por 1.000 años»'},
      {r:'Ap 22:5', b:'«ellos reinarán para siempre jamás»'}],
   comun:'Se colocan tronos, y unos fieles (en Daniel, «los santos») reciben el reino y reinan para siempre.',
   i:{t:'Los santos que reciben el Reino son los 144.000 cristianos ungidos, que resucitan para gobernar con Jesucristo desde el cielo. Según «Magnífica culminación», los que reinan con Cristo por mil años son los santos que, según Daniel, reciben el reino junto con el que es «como un hijo del hombre».',
      f:'Prestemos atención a las profecías de Daniel, cap. 9, párr. 27 y 38; Apocalipsis... ¡se acerca su magnífica culminación!, cap. 40, párr. 9', u:'1101988040'},
   cel:['da7-8'], nl:'ungidos',
   apx:['20-4-da7-18']},

  {id:'brillaran', g:'reino', n:'Brillarán como las estrellas',
   c:[{r:'Da 12:3', b:'«Los perspicaces brillarán tanto como el cielo, y los que llevan a muchos a la justicia brillarán como las estrellas, para siempre jamás»'},
      {r:'Mt 13:43', b:'«En ese tiempo, los justos brillarán en el Reino de su Padre tanto como el sol»'}],
   comun:'Los perspicaces (en Daniel) y los justos (en Mateo) brillarán como las estrellas o como el sol.',
   i:{t:'Según el libro de Daniel, los perspicaces son el resto ungido, «los santos del Supremo», que en el tiempo del fin han resplandecido como iluminadores en sentido espiritual; brillarán en el sentido más pleno durante el Reinado de Mil Años. El libro dice que Jesús profetizó lo mismo de ellos en Mateo 13:43.',
      f:'Prestemos atención a las profecías de Daniel, cap. 17, párr. 11 y 12', u:'1101999037'}},
];

/* ===================== EL JUEGO «LOS SÍMBOLOS DE DANIEL» (juegos.html) =====================
   El juego tiene tres clases de rondas. Dos salen solas de DN_COLUMNAS, DN_FILAS y DN_CELDAS:
   «¿De qué profecía es?» (cada símbolo con su profecía; bíblico) y «¿Qué gobierno es?» (cada
   símbolo con su fila; es interpretación y solo sale con «Mostrar lo que no está en la Biblia»).
   La tercera, «¿Qué dice la Biblia?», se completa una frase con lo que explica la propia Biblia:

   DN_JUEGO    las frases:
     k       el símbolo de DN_CELDAS que explica ('da8-1': la columna y el orden).
     q       el comienzo de la frase, con palabras propias (bíblico: sin interpretación).
     a       lo que la completa: un trozo literal de lo que explica la Biblia (bx) de ese símbolo.
             Si q dice «representa», la frase desde «represent…» hasta a también es literal.
   Después de cambiarlas, ejecuta: node herramientas/validar-daniel.cjs */

const DN_JUEGO = [
  // Daniel 2: la estatua
  {k:'da2-1', q:'Daniel le dice al rey Nabucodonosor que él mismo es', a:'la cabeza de oro'},
  {k:'da2-2', q:'El pecho y los brazos de plata: después de Nabucodonosor surgirá', a:'otro reino inferior'},
  {k:'da2-3', q:'El vientre y los muslos de cobre: un tercer reino que', a:'gobernará toda la tierra'},
  {k:'da2-4', q:'El cuarto reino, el de hierro, será', a:'fuerte como el hierro'},
  {k:'da2-5', q:'Con los pies de hierro y barro, el reino será', a:'en parte fuerte y en parte frágil'},
  {k:'da2-6', q:'Con la piedra que se cortó de la montaña, el Dios del cielo establecerá', a:'un reino que nunca será destruido'},
  // Daniel 7: las cuatro bestias
  {k:'da7-1', q:'Las cuatro bestias enormes que salen del mar son', a:'cuatro reyes'},
  {k:'da7-4', q:'La cuarta bestia es un cuarto reino que será', a:'diferente de todos los demás reinos'},
  {k:'da7-5', q:'Los 10 cuernos de la cuarta bestia son', a:'10 reyes que saldrán de ese reino'},
  {k:'da7-6', q:'El cuerno pequeño es otro rey, que', a:'humillará a 3 reyes'},
  {k:'da7-8', q:'Los que recibirán el reino y lo poseerán para siempre son', a:'los santos del Supremo'},
  // Daniel 8: el carnero y el macho de las cabras
  {k:'da8-1', q:'El carnero de dos cuernos representa a', a:'los reyes de Media y Persia'},
  {k:'da8-2', q:'El macho peludo de las cabras representa al', a:'rey de Grecia'},
  {k:'da8-2', q:'El gran cuerno del macho de las cabras representa al', a:'primer rey'},
  {k:'da8-3', q:'Los cuatro cuernos que salen en lugar del gran cuerno son cuatro reinos, pero', a:'no tendrán su mismo poder'},
  // Apocalipsis 17
  {k:'ap-2', q:'Las 7 cabezas de la bestia salvaje representan', a:'7 montañas'},
  {k:'ap-2', q:'El ángel le explica a Juan que hay 7 reyes: 5 han caído,', a:'uno es y el otro todavía no ha llegado'},
  {k:'ap-12', q:'La bestia salvaje que era pero ya no es también es un octavo rey, que', a:'surge de los 7 y se encamina a la destrucción'},
  {k:'ap-13', q:'Los 10 cuernos de la bestia salvaje de color rojo escarlata recibirán autoridad como reyes', a:'por una hora junto con la bestia salvaje'},
];
