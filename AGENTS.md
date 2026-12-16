# Instrucciones para agentes de IA (Claude, Codex y otros)

## Fuente de información: siempre jw.org

Todo el contenido bíblico de este proyecto (personajes, fechas, descripciones,
valoraciones, citas y eventos) **debe basarse siempre en las publicaciones de los
testigos de Jehová**:

- **www.jw.org** (sitio oficial).
- **wol.jw.org** — Biblioteca en Línea Watchtower, en español (`/es/`), sobre todo:
  - *Perspicacia para comprender las Escrituras* (artículos por personaje).
  - *Toda Escritura es inspirada de Dios y provechosa* (fechas de escritura y
    periodo que abarca cada libro bíblico).
  - Los apéndices de la *Traducción del Nuevo Mundo* (cuadros de reyes, profetas
    y fechas).
- Las citas bíblicas y los nombres propios se escriben como en la
  **Traducción del Nuevo Mundo** en español (por ejemplo: Jehová, Abrahán,
  Rehoboam, Jehoás, Ahíyá).

Reglas:

1. No uses otras cronologías (por ejemplo, la que fecha la destrucción de
   Jerusalén en 587/586 a.e.c.). Se usa la cronología de las publicaciones:
   607 a.e.c. para la destrucción de Jerusalén, 537 a.e.c. para el regreso, etc.
2. Si jw.org da una fecha como aproximada («c.», «antes de», «después de» o con
   «?»), márcala como aproximada en los datos (campo `a`) y, si hace falta,
   explícalo en el texto.
3. Si no encuentras un dato en jw.org, no lo inventes: déjalo fuera o
   pregúntale al usuario.
4. Usa el estilo de fechas del proyecto: «a.e.c.» y «e.c.».

## Lo que dice la Biblia y lo que no

La app muestra lo que dice la Biblia. Todo lo que está fuera del registro bíblico
se marca como tal y no se mezcla con lo bíblico:

- **Parentescos por deducción.** Si la Biblia no dice un parentesco con todas
  las letras, sino que se deduce (aunque sea la explicación de *Perspicacia*;
  p. ej., que Helí era el padre de María, que Clopas es Alfeo, o que «hijo»
  significa «nieto»), se marca como deducción. Solo se ve al activar «Mostrar lo
  que no está en la Biblia», y con una nota que explica de dónde sale.
- **Lo que la Biblia dice, tal como lo dice.** Con las deducciones ocultas se
  muestra la relación con las palabras de la Biblia (p. ej., «Lucas lo llama hijo
  de Helí»), sin la interpretación.
- **Personajes que no están en la Biblia** (personajes históricos, como algunos
  miembros de la familia de Herodes): se marcan como extrabíblicos y también
  dependen de «Mostrar lo que no está en la Biblia». En la línea de tiempo
  dependen de «Fuente: Extrabíblicos».
- Ante la duda de si algo lo dice la Biblia o se deduce, trátalo como deducción
  y explícalo en la nota.

## Sobre el proyecto

- Es una PWA sin compilación (HTML, CSS y JavaScript sueltos):
  - `index.html`: portada, el menú de inicio con las secciones de la app
    (línea de tiempo, árbol genealógico, el tabernáculo, Apocalipsis en gráficos, Daniel en gráficos, Nueva luz, la señal de
    los últimos días y juegos).
  - `oculto.js` (lo cargan todas las páginas en el `<head>`, después de `analitica.js`): Apocalipsis en
    gráficos, Daniel en gráficos, «Nueva luz», «La señal de los últimos días», sus juegos, la capa «Reyes del norte y del sur» de la línea
    y los botones de compartir no se ven. Se muestran (y se vuelven a ocultar) en cada dispositivo tocando
    5 veces seguidas el icono de la portada o escribiendo «compartir» con el teclado (`localStorage`
    «verCompartir»). Lo oculto lleva la clase `solo-privado` (y lo que solo se ve cuando está oculto,
    `solo-publico`); las páginas ocultas llevan `<html data-oculta>` y, si no está activado, muestran un
    aviso con un enlace a la portada (el icono del aviso también acepta los 5 toques). `VER_TODO` dice si
    está activado. Si añades una página, carga `oculto.js`; si es de esas secciones, ponle `data-oculta`.
  - `linea.html`: la línea de tiempo (código de dibujo, filtros y fichas). Tiene un
    modo «Linaje» (`verLinaje`): una persona y sus antepasados con fechas, unidos por
    conectores (`linea.html#linaje=<id>&l=<pa|ma|pl|su>`). La capa «Reyes del norte y del sur»
    sale de `DN_REYES` (`daniel.js`, la explicación actual): una barra por rey (categorías `norte` y
    `sur`, una fila cada una: si el nombre no cabe antes de la barra siguiente, se acorta), con los años de sus pasajes; los pasajes seguidos con el mismo
    nombre (o el mismo nombre corto, `ln`) se juntan. Es interpretación: son extrabíblicos y solo se
    ven con «Fuente: Extrabíblicos» (el botón de la capa la activa).
    La capa «Eras» (categoría `era` de `datos.js`, en una sola fila debajo de las profecías) divide el
    tiempo desde la muerte de Jesús hasta hoy en seis etapas seguidas, sin huecos: el tiempo de los
    apóstoles (33–c. 100), se apaga la luz del evangelio (c. 100–476), la cristiandad en el poder
    (476–1517), la Reforma y la Biblia para el pueblo (1517–c. 1870), se proclama la vuelta del Señor
    (c. 1870–1914) y el tiempo del fin (1914–hoy). Ni la Biblia ni las publicaciones dividen ese
    tiempo en eras (la única división que dan las publicaciones es 1914): es una división de la app,
    hecha a partir de las publicaciones. Son de las publicaciones los límites y el nombre de «Se apaga
    la luz del evangelio» (serie de ¡Despertad! de 1989 «El futuro de la religión en vista de su
    pasado», 100-476), los de «Se proclama la vuelta del Señor» (libro «Proclamadores», 1870-1914) y
    el tiempo del fin; lo demás lo eligió la app, y el `dt` de cada era dice de dónde salen los suyos.
    Cada era lleva sus fuentes (`src`) y sus acontecimientos principales (`mark`), todos comprobados en
    wol.jw.org. Debajo de la fila, cada marca lleva su año y su texto completo si cabe, o si no su
    nombre corto (`c`, que debe decir qué pasó sin tener que adivinarlo), sin que se encimen; primero
    las principales (`pr`). `a` en una marca es un año aproximado («c.»). Las profecías hacen lo
    mismo con sus marcas y con el principio de cada tramo (`seg`), con el nombre corto de la profecía
    (`lb`) delante; en el celular, sus nombres y los de las eras comparten una columna. En la PC, al
    bajar, los nombres de los acontecimientos (`EVENTS`) quedan fijos arriba, junto a su línea
    (`fijarEventos`). Son extrabíblicas y dependen de «Fuente: Extrabíblicos» (el botón de la capa la activa).
    La capa «Edades» (categoría `edad`, en una sola fila debajo de las potencias; en el celular, junto
    a las eras, con los nombres de sus marcas en la misma columna) es la división política de los
    historiadores: Antigua (hasta 476), Media (476–1492), Moderna (1492–1789) y Contemporánea
    (1789–hoy), con sus acontecimientos políticos principales en `mark`. La división no es de la Biblia
    ni de las publicaciones, pero los años y los acontecimientos están en las publicaciones (cada edad
    lleva sus `src`), así que es extrabíblica y depende de «Fuente: Extrabíblicos». La Antigua no tiene
    año de inicio (`sinInicio`: los historiadores la fechan con una cronología que las publicaciones no
    siguen), y su ficha explica que, para las publicaciones, Roma no termina en 476 (la sexta potencia
    dura hasta que se forma la angloamericana). Las marcas religiosas van en las eras y las políticas en
    las edades; no se repiten.
    La capa «Inventos» (categoría `invento`, en una sola fila debajo de las edades; en el celular, junto
    a las edades) son los inventos que cambiaron la vida de las personas, en cinco etapas seguidas:
    herramientas y oficios (sin año de inicio, hasta c. 1760; su ficha cuenta lo que dice Génesis 4:20-22
    y 11:3), Revolución industrial (c. 1760–c. 1870), electricidad y motores (c. 1870–1945), era atómica y
    espacial (1945–1991) y era digital (1991–hoy). Las marcas de la inteligencia artificial llevan «IA:»
    delante. Las etapas son una división de la app a partir de la de los historiadores de la técnica, y
    es extrabíblica («Fuente: Extrabíblicos»). Es la única parte de la app en la que, por decisión del
    usuario, los años pueden salir de fuentes generales (enciclopedias, museos, universidades), además de
    las publicaciones; cada etapa lo dice en `src`. Lo bíblico y la cronología siguen saliendo de jw.org.
    La capa «Guerras, hambres, terremotos y epidemias» (categoría `senal`, una sola barra, `id:'senal'`,
    de 1800 a hoy, en una fila debajo de los inventos; en el celular, junto a ellos, y la columna de los
    nombres de las marcas se angosta para que quepa) lleva las de más muertos de `senal.js` (Mt 24:7; Lu
    21:10, 11). Cada marca lleva delante qué es («Guerra:», «Hambre:», «Terremoto:» o «Epidemia:»), su
    año es el del principio y su texto dice cuántos murieron; los números tienen que coincidir con los de
    `senal.js`. Es extrabíblica («Fuente: Extrabíblicos»). `pag` pone en la ficha un enlace a otra página
    de la app (aquí, `senal.html`), que solo se ve con `VER_TODO`: la capa se ve siempre, pero la página
    está oculta, así que sus textos no la nombran.
  - `arbol.html`: el árbol genealógico, centrado en una persona: su línea de
    antepasados, sus hermanos, sus cónyuges y sus hijos (horizontal en la PC,
    vertical en el celular). Las dos páginas se enlazan con `#p=<id>`
    (p. ej., `arbol.html#p=isaac`, `linea.html#p=isaac`). Incluye «¿Qué parentesco
    tienen?», que calcula el parentesco entre dos personas a partir de `FAMILIA`.
    La línea de antepasados (`linaje`, `opcionesLinaje`) está en `datos.js` y la
    usan las dos páginas.
  - `parentesco.js`: las personas (PEOPLE + FAMILIA), sus vínculos y el cálculo de
    «¿Qué parentesco tienen?» (`parentesco`, `sangre`, `termino`…). Lo usan el árbol y los
    juegos; se carga después de `datos.js`.
  - `juegos.html`: los juegos («¿Quién vino primero?», «¿Qué parentesco tienen?», «¿Quién soy?»,
    «¿De qué pueblo era?», «Sopa de letras», «La rueda de los nombres», «¿Quién es por los dibujos?», «¿Dónde va cada cosa?», con Apocalipsis, «Ordena el Apocalipsis», «Los símbolos de Apocalipsis», «Vocabulario de Apocalipsis» y «Dictado de Apocalipsis» y, con Daniel, «Ordena las profecías de Daniel» y «Los símbolos de Daniel»),
    con niveles fácil, medio y difícil. Las
    preguntas se generan con los datos (fechas de PEOPLE y EVENTS, el parentesco de FAMILIA, los
    miembros `mi` de los pueblos y las potencias mundiales, y las
    visiones, series y símbolos de `apocalipsis.js` y los de `daniel.js`), así que no hay que escribirlas a mano; respetan
    «Mostrar lo que no está en la Biblia». En «¿De qué pueblo era?» se une cada persona con su pueblo
    (y, en las rondas 3 y 6, cada gobernante con su potencia); en el nombre y en la pista se tapan con
    «…» las palabras que delatan la respuesta, y si una persona está en dos pueblos (Og), en una ronda
    solo sale uno de los dos. En los símbolos, lo bíblico sale de `JUEGO_SIMBOLOS`
    (`q` + `a`, con `a` copiado literalmente de `bx`), y la explicación de las publicaciones (`ic`,
    resumen de `i`) solo sale con esa opción, en rondas aparte. En «¿Quién soy?» las pistas salen de la
    ficha (fecha, grupo, un pariente de FAMILIA y la descripción con el nombre tapado); si el
    parentesco es una deducción, la pista lo dice. En la «Sopa de letras» cada ronda es un tema
    (`SOPA_TEMAS`, por grupos de `CATS`) con nombres de PEOPLE de una sola palabra, en mayúsculas y sin
    tildes en la cuadrícula; en fácil se ve la lista de nombres y en medio y difícil la pista es la
    descripción con el nombre tapado (`sopaPista`, la misma de «¿Quién soy?»). En «La rueda de los
    nombres» las letras de un nombre bíblico van en una rueda y, uniéndolas, se forman otros nombres que
    llenan un crucigrama pequeño (`ruedaCruzar`); el diccionario (`ruedaDiccionario`) son los nombres de
    una sola palabra de PEOPLE y FAMILIA, sin los que la Biblia no nombra ni los extrabíblicos (en fácil,
    solo los de la línea de tiempo). Los nombres que caben en la rueda pero no están en el crucigrama
    cuentan como «extra». La pista dice quién es una persona que falta (`ruedaPista`) y destapa una letra;
    si varias personas tienen el nombre, se toma la más conocida (de la línea de tiempo, de
    `FAMOSOS_LINEA` y sin aclaración entre paréntesis). «¿Dónde va cada cosa?» (`juegos.html#tabernaculo`)
    sale de `tabernaculo.js` y tiene cuatro clases de ronda: los muebles en un plano del tabernáculo visto
    desde arriba (`TB_SITIOS`; no está a escala, y la explicación es la primera frase de cada paso de
    `TB_RECORRIDO`), las tribus en su lado del campamento (en difícil, también los levitas), dónde iba
    cada prenda del sumo sacerdote (`d` de `TB_VESTIDURAS`) y el orden en que Moisés vistió a Aarón
    (Le 8:7-9). Las fichas se arrastran a su sitio o se tocan y luego se toca el sitio (`preguntaColocar`).
  - `emojis.js`: los datos de «¿Quién es por los dibujos?» (juegos.html), los únicos de los juegos
    que se escriben a mano. Cada personaje (`EMOJIS`, con el `id` de PEOPLE o FAMILIA, en orden
    cronológico) y cada parábola (`EMOJI_PARABOLAS`, en las rondas 4 y 8) cuenta su historia con
    emojis, en el orden del relato; cada emoji lleva lo que dice la Biblia, con palabras propias, y su
    texto. Solo lo que dice la Biblia: nada de la manzana del Edén ni de la ballena de Jonás («un gran
    pez»), y no se dibuja a Jehová. Un solo emoji por dibujo, de Unicode 13 o anterior (para los
    celulares viejos). Se destapan de uno en uno (más puntos con menos dibujos); en fácil y medio se
    elige entre opciones y en difícil se escribe el nombre (sin importar tildes ni mayúsculas; valen
    los otros nombres de `al`). Después de cambiar `emojis.js`, ejecuta
    `node herramientas/validar-emojis.cjs`.
  - `viaje.html`: «Viaje por la línea de tiempo», juego de plataformas en `<canvas>`: un joven
    copista avanza solo por una época (nivel) y salta; las plataformas son las barras de los
    personajes (PEOPLE), los acontecimientos (EVENTS) son puntos de control y los rollos llevan la
    primera frase de la descripción de cada personaje. Todo sale de `datos.js`.
  - `corre.html`: «Corre con los reyes», juego de correr en `<canvas>` con la cámara detrás del
    copista: corre de Saúl a Sedequías por un camino de tres carriles (se desliza para cambiar de
    carril y se toca para saltar) y los reyes vienen de frente, en orden. Su valoración es la de
    `JUICIO` (con sus textos): los fieles (2 o 3) se agarran y los que hicieron lo malo (-1 a -3)
    se esquivan saltándolos o cambiándose de carril (no se pisan; cuanto peor, más alto). Los
    «tibios» (0) y los «buenos, con fallas» (1) no salen. Entre los reyes hay monedas y piedras; los
    acontecimientos (`EVENTS`) son banderas y la meta es la destrucción de Jerusalén (607 a.e.c.).
  - `apocalipsis.html` y `apocalipsis.js`: «Apocalipsis en gráficos». La pestaña «Estructura»
    muestra el libro como una franja de capítulos (alto según los versículos), con sus partes
    (introducción, 16 visiones y conclusión, según *Apocalipsis... ¡se acerca su magnífica
    culminación!* y *Toda Escritura*) y las series de
    siete (congregaciones, sellos, trompetas y tazones); la ficha de cada congregación trae el
    mensaje de Jesús por partes (`m`: cómo se presenta, lo que alaba, reprocha, aconseja y promete).
    La tarjeta se abre en resumen (el `c` de cada parte, una línea) y un botón pasa al detalle (`t`,
    con los versículos) y vuelve; la elección se recuerda (`localStorage` «apMensaje»).
    La pestaña «Comparar» (`COMPARAR`) pone las series una al lado de la otra: los siete mensajes en
    una tabla (con `c`, resumen corto de cada parte, y `eco`, dónde vuelve a aparecer en el libro) y
    las trompetas frente a los tazones (lo que tienen en común, en `filas`), los siete sellos (el
    patrón de 4 + 3, en `tabla`) y «Los séptimos» (`escala`: relámpagos, voces, truenos, terremoto y
    granizo en 4:5, 8:5, 11:19 y 16:18-21; y una `tabla` del séptimo sello, trompeta y tazón); lo que
    se repite (`comun`) y las celdas son bíblicos (citas literales de la TNM 2019), y la
    interpretación (el `c` corto de cada `i`) solo sale con «Mostrar lo que no está en la Biblia».
    La pestaña «Símbolos» es un diccionario, y
    la pestaña «Cuándo» muestra lo que dice el texto sobre el tiempo y sus plazos (`AP_CUANDO`,
    `PLAZOS`, bíblico) y, solo con «Mostrar lo que no está en la Biblia», el cumplimiento según las
    publicaciones: lo ya cumplido con su año (`CUMPLIDO`; desde 1914, en una línea) y lo que falta en
    el orden de las publicaciones, sin fechas (`FUTURO`, por etapas). La pestaña «Sin símbolos»
    (`SIN_SIMBOLOS`, `SIN_EPOCAS`; `apocalipsis.html#sinsimbolos`) cuenta el libro entero, pasaje por
    pasaje (seguidos de 1:1 a 22:21), con lo que significan sus visiones según las publicaciones: cada
    pasaje lleva lo que se ve en el texto (`b`, con palabras propias; lo literal, entre «»), su
    «traducción» (`t`), cómo se tradujo (`tipo`: `int` lo explican las publicaciones, `bx` la propia
    Biblia, `lit` no es un símbolo, `sin` no lo explican), los detalles que quedan sin traducir (`sinT`,
    con `por`), sus épocas (`cu`) y su fuente. Lo que no se tradujo se ve siempre, rayado, y una franja
    de los 404 versículos dice cuánto se tradujo. Se ve en el orden del libro, en el orden en que se
    cumple (una línea por épocas, como «Cuándo») o como «Solo la traducción» (`#sinsimbolos=leer`): el
    libro de corrido, con el texto `l` de cada pasaje, que dice lo mismo que `t` pero sin paréntesis,
    referencias, comillas, fuentes ni nombres de símbolos (no añade nada que no esté en `t`); lo que no
    se pudo traducir (`sinT`) va debajo de su párrafo, en una línea gris con «Sin traducir». Cada pasaje se
    puede marcar como «Leído» (en las tarjetas, arriba a la derecha; en «Solo la traducción», en el margen
    del párrafo); la marca es la misma en las tres vistas (`localStorage` «apSinLeidos», con los `id` de los
    pasajes), se ve en la franja y en «Leídos: … de 213», y «Seguir leyendo» lleva al primer pasaje sin leer
    en el orden de la vista. Todo es interpretación: solo se ve con «Mostrar lo
    que no está en la Biblia». Usa la explicación actual: si el libro se ajustó después, va en `cambio`,
    y debe coincidir con `SIMBOLOS`, `CUMPLIDO` y `FUTURO`. La pestaña «Quién aparece» es
    una cuadrícula de personajes por capítulos (`QUIEN`): cada fila lleva el nombre que da el texto y
    los versículos en los que aparece; dos figuras que el texto no identifica entre sí van en filas
    distintas, y juntarlas según las publicaciones (`QUIEN_IP`) es interpretación. La pestaña
    «Conexiones» une pasajes de Apocalipsis con textos de otros libros (`CONEXIONES`, sobre los 66
    `LIBROS`), según los textos que cita «Magnífica culminación»: las de tipo «palabras» (los dos
    textos usan las mismas palabras, nombres o imágenes) son bíblicas; las de tipo «explica» (la
    publicación usa el otro texto para explicar un símbolo) son interpretación. Hay un tercer tipo,
    «Referencias de la TNM» (`REFERENCIAS_TNM`, en `referencias-tnm.js`): las marcas «+» de cada
    versículo de Apocalipsis en la TNM de wol.jw.org, con el texto literal de los dos versículos;
    las ponen los traductores, no explican nada y se ven siempre. Las que llevan a otro versículo
    del propio Apocalipsis (libro 66) son otro tipo, «Dentro de Apocalipsis»; al elegir un capítulo
    se ven las que salen de él y, aparte, las que llegan a él desde otros capítulos. Los tipos se pueden
    ver juntos o cada uno por separado, y las conexiones del filtro se recorren con «Primera»,
    «Anterior», «Siguiente» y «Última» (o con las flechas del teclado). Las citas cortas
    (`ba`, `bo`) deben ser literales de la TNM 2019.
    Cada dato separa lo que dice el texto (`b`), lo que explica la propia Biblia (`bx`, p. ej. 1:20
    o 17:18) y la interpretación de las publicaciones (`i`, con su fuente y, si se ajustó después
    de ese libro, el campo `cambio`). La interpretación solo se ve con «Mostrar lo que no está en la
    Biblia». Usa siempre la explicación más reciente de las publicaciones (p. ej., *La Atalaya* de
    2014, 2022 y 2025) y el vocabulario y las cifras de la TNM actual («tazones», «seres vivientes», «gran
    prostituta», «rollo pequeño», «Las 7 cabezas»), no el de las citas de ese libro, que usa la
    TNM antigua. Después de cambiar `apocalipsis.js`, ejecuta
    `node herramientas/validar-apocalipsis.cjs`: comprueba las referencias y que lo bíblico no
    lleve interpretación.
    La pestaña «Escuchar» reproduce el audio de la TNM de jw.org versículo por versículo: en
    español, en inglés o en los dos seguidos (primero uno y luego el otro), con anterior, siguiente,
    parar, repetir, velocidad y un marcador (`localStorage` «apMarcador»; las opciones, en
    «apEscuchar»). Es para aprender los dos idiomas: tiene «Tiempo para repetir» (un silencio, del
    largo del versículo, después de cada idioma, para decirlo en voz alta) y «Texto» (ocultar el
    inglés, el español o los dos: el texto oculto se destapa al terminar de oírlo o al tocarlo). El audio no se copia: se escucha desde jw.org. `audio-biblia.js`
    (`AUDIO_BIBLIA[libro][capítulo][idioma]`) guarda solo la dirección de cada MP3 y dónde empieza y
    cuánto dura cada versículo (las marcas del propio audio) y el texto de cada versículo, copiado
    de wol.jw.org letra por letra (TNM 2019 en español y NWT 2013 en inglés, las ediciones del
    audio), que se ve mientras suena y en la columna del capítulo. Lo genera
    `node herramientas/bajar-audio.cjs 66 <capítulo…>`, que conserva los capítulos ya bajados; solo
    se pueden elegir los capítulos que están en ese archivo. Ya están los 22 capítulos de Apocalipsis.
    Un enlace `apocalipsis.html#escuchar=3:5` abre la pestaña en ese versículo.
    Debajo de los versículos va el «Vocabulario del capítulo» (`vocabulario.js`,
    `VOCABULARIO[66][capítulo]` = `[español, inglés, versículo]`, unas 13 parejas por capítulo): palabras
    escritas tal cual están en el texto de su versículo (TNM 2019 y NWT 2013), con el inglés como
    traducción del español en ese versículo y sin nombres propios. Van subrayadas en el texto
    (`marcasVocab`, en el mismo archivo); al tocar una, suena su versículo y queda resaltada. El juego
    «Vocabulario de Apocalipsis» (`juegos.html`, también con `juegos.html#vocab=<capítulo>`) las une
    del español al inglés y al revés, por capítulo o de todo el libro. Después de cambiar
    `vocabulario.js`, ejecuta `node herramientas/validar-vocabulario.cjs`.
    El juego «Dictado de Apocalipsis» (`juegos.html`, también con `juegos.html#dictado=<capítulo>`)
    hace sonar una parte (o, en difícil, un versículo) en inglés o en español y hay que escribirla; en
    fácil se completan 3 huecos, primero con las palabras del vocabulario. Se compara palabra por palabra
    con el texto de `audio-biblia.js`, sin importar mayúsculas, tildes, puntuación ni los signos de los
    nombres en inglés; una letra de más o de menos es «casi». No necesita datos propios.
    «Escuchar por: Partes» divide los versículos largos en frases (`partes-biblia.js`,
    `PARTES_BIBLIA[66][capítulo][versículo]` = cortes `[inicio en español, inicio en inglés, segundo en
    español, segundo en inglés]`): suena cada parte en un idioma y luego en el otro, y «Repetir»,
    «Anterior», «Siguiente» y «Tiempo para repetir» van de parte en parte. Solo se corta donde los dos
    idiomas tienen la misma frase (las partes van de a pares), y el inicio de cada parte se escribe tal
    cual está en el texto. Los segundos los busca `node herramientas/partes-audio.cjs 66 <capítulo>
    <cortes.json>` en el audio: las palabras que reconoce Whisper (`herramientas/partes-audio.py`,
    con Python, faster-whisper, miniaudio y numpy), ajustadas a la pausa en la que caen; hay que
    revisarlos a oído. Con `--pausa-min=0.2` quita los cortes que Whisper no encuentra o cuya pausa es
    más corta en alguno de los dos idiomas (si no, cortarían una frase). Ya están los 22 capítulos; los
    versículos cortos, y los que el inglés dice en otro orden, se escuchan enteros. Después de cambiar
    `partes-biblia.js`, ejecuta `node herramientas/validar-partes.cjs`.
  - `nueva-luz.html` y `nueva-luz.js`: «Nueva luz», cómo las publicaciones han ido ajustando su
    explicación de algunas profecías y enseñanzas. La fuente principal es el índice «Aclaración de
    creencias» de wol.jw.org y los artículos a los que remite. Cada tema (`NUEVA_LUZ`) tiene sus
    textos bíblicos (`r`, lo único bíblico, que se ve siempre) y sus pasos (`p`): el año (`d`, o `ver`
    si es «Antes de…»), un resumen (`c`), la explicación (`t`), por qué se ajustó según la publicación
    (`por`), si está vigente (`vig`) o solo amplía la anterior (`amplia`) y sus fuentes (`f`). La
    pestaña «Por temas» es una línea de tiempo con una fila por tema y la ficha «antes y ahora»; la
    pestaña «Por años» los ordena por décadas. Todo menos los textos bíblicos es interpretación, así
    que solo se ve con «Mostrar lo que no está en la Biblia». Si un ajuste también está en el campo
    `cambio` de `apocalipsis.js`, los dos deben decir lo mismo. El borrador con lo que falta confirmar
    está en `notas/nueva-luz-tarjetas.md`. Después de cambiar `nueva-luz.js`, ejecuta
    `node herramientas/validar-nueva-luz.cjs`.
  - `daniel.html` y `daniel.js`: «Daniel en gráficos». La pestaña «Cuadro» es el cuadro de
    correspondencias: una columna por profecía (`DN_COLUMNAS`: Daniel 2, 7, 8 y 11, y Apocalipsis
    13 y 17) y una fila por gobierno (`DN_FILAS`: las siete potencias mundiales, los reyes del norte
    del tiempo del fin, la ONU y el Reino de Dios). Cada símbolo (`DN_CELDAS`) lleva su nombre con
    las palabras del texto (`s`), lo que dice el texto (`b`, cita literal de la TNM 2019), lo que
    explica la propia Biblia (`bx`, solo si lo explica, p. ej. Da 2:38 o Da 8:20, 21) y la
    interpretación de las publicaciones (`i`, con su fuente y, si se ajustó después del libro
    «Prestemos atención a las profecías de Daniel», el campo `cambio`). Poner en la misma fila
    símbolos de profecías distintas es interpretación: sin «Mostrar lo que no está en la Biblia»,
    cada profecía se ve sola, en el orden del texto (`o`), y con esa opción se ve el cuadro por
    gobiernos. Usa la explicación más reciente (La Atalaya del 15 de junio de 2012 para la estatua y
    la de mayo de 2020 para el rey del norte) y el vocabulario de la TNM actual («estatua», «bestia
    salvaje», «macho de las cabras»). Lo que diga de un símbolo de Apocalipsis (`ap`) debe coincidir
    con `apocalipsis.js`, y lo de las potencias, con `datos.js`.
    La pestaña «La estatua» dibuja la estatua de Daniel 2 (un SVG) con una fila por parte al lado, del
    mismo alto que la parte (la piedra va debajo): sin «Mostrar lo que no está en la Biblia», lo que
    dice el texto (`b`) y lo que explica la Biblia (`bx`) de los símbolos de Daniel 2 de `DN_CELDAS`;
    con esa opción, la potencia y una barra en una línea de años (607 a.e.c. a Armagedón, sin fecha).
    Las fechas y la explicación del libro de 1999 donde era distinta (piernas, pies y piedra; `antes`)
    están en `DN_ESTATUA`, y se elige «Ahora (2012) / Antes (1999)», como en «Los dos reyes». Las
    fechas son las del cuadro de la pág. 56 de ese libro y las del apéndice B9 de la TNM, y deben
    coincidir con las potencias de `datos.js`.
    La pestaña «La escritura en la pared» es Daniel 5 con el mismo código, aunque no es una visión: el
    banquete de Belsasar (Da 5:1-9), Daniel lee la escritura (Da 5:10-28) y esa misma noche (Da 5:29-31),
    con filas propias en `DN_PARED` (el texto, en `DN_DA5`; lo que explica Daniel de cada palabra, Da
    5:26-28, va en `bx`) y, arriba, las cuatro palabras de la pared (con la opción, su significado literal
    y los juegos de palabras). Tiene su propia línea de años (`EJE_N`, de 630 a.e.c. a Medopersia,
    comprimida después de 530) y no tiene «Ahora / Antes». Fuentes: el libro de 1999 (cap. 7) y
    *Perspicacia* («Belsasar», «Mené» y «Darío»). Las fechas tienen que coincidir con 'nabucodonosor',
    'caida-babilonia', 'potencia-babilonia' y 'potencia-medopersia' de `datos.js` (el validador lo comprueba).
    La pestaña «Las bestias» es Daniel 7 en el orden del texto, con una silueta en SVG por fila
    (no se dibuja a Jehová: en el juicio solo va el trono): lo que sale del mar (Da 7:2-8) y el
    juicio (Da 7:9-14, 18-27). Las filas son los símbolos de Daniel 7 de `DN_CELDAS` y otras propias
    (el mar, el Anciano de Días, la bestia echada al fuego y las demás bestias), en `DN_BESTIAS`, con
    sus fechas (`tr`, como en `DN_ESTATUA`; `{arm:true}` es una marca en Armagedón) y la explicación
    de 1999 del cuerno pequeño (`antes`, desde 1763). `DN_DA7` es el texto de Daniel 7 de la TNM
    2019: la ficha muestra los versículos completos y el validador comprueba que las citas de Daniel 7
    (también las del cuadro) estén literalmente en él.
    La pestaña «El carnero y el macho» es Daniel 8 igual que «Las bestias» (el mismo código): la visión
    (Da 8:3-12) y cuánto durará (Da 8:13, 14), con los símbolos de Daniel 8 de `DN_CELDAS` y filas
    propias en `DN_CARNERO` (el texto, en `DN_DA8`). `m` es el color de la barra de una fila propia. Lo
    que solo explica el libro de 1999 y no explican las publicaciones más recientes (el santuario
    derribado y las 2.300 tardes y mañanas) va en `s99`, con su fecha: se ve en las dos vistas, marcado
    con 📕. En las fichas de la estatua y de las dos visiones hay enlaces a los símbolos que, según las
    publicaciones, representan lo mismo en las otras dos (`enlacesMismos`), y con MENÉ y PARSÍN de
    Daniel 5, que hablan de Babilonia y de Medopersia (`PARED_F`).
    La pestaña «El gran árbol» es Daniel 4 con el mismo código: el sueño (Da 4:10-17) y cómo se cumplió
    en Nabucodonosor (Da 4:28-37), con filas propias en `DN_ARBOL` (el texto, en `DN_DA4`; lo que
    explica Daniel, Da 4:19-27, va en `bx`) y, arriba, los siete tiempos en cuadros. Con «Mostrar lo
    que no está en la Biblia», el cumplimiento mayor (la soberanía de Jehová, de 607 a.e.c. a 1914),
    en la línea de años de «La estatua», sin «Ahora / Antes». Los siete tiempos tienen que coincidir
    con 'siete-tiempos' de `datos.js`.
    La pestaña «Las 70 semanas» es Daniel 9 con el mismo código: la oración de Daniel (Da 9:1-23) y las
    70 semanas (Da 9:24-27), con filas propias en `DN_SEMANAS` (el texto, en `DN_DA9`; Daniel 9 no está
    en el cuadro). Arriba van las 70 semanas en cuadros (7, 62 y 1), y la línea de años es otra
    (`EJE_S`, de 607 a.e.c. a 70 e.c.); no tiene «Ahora / Antes». Un tramo de un solo año (`a` = `de`)
    es un punto. Las fechas (libro de 1999, cap. 11, y *Perspicacia*, «Setenta semanas») tienen que
    coincidir con '70-semanas' y '70-anos-desolacion' de `datos.js` (el validador lo comprueba).
    La pestaña «El tiempo del fin» es Daniel 12 con el mismo código: lo que pasará en el tiempo del fin
    (Da 12:1-4) y cuánto tiempo pasará (Da 12:5-13), con filas propias en `DN_FIN` (el texto, en
    `DN_DA12`) y, arriba, los días de Daniel 12 (el tiempo, tiempos y la mitad de un tiempo, los 1.290 y
    los 1.335 días; sin la opción, los días a escala). Tiene su propia línea de años (`EJE_F`: 1914 a
    1926 ampliado, hoy, Armagedón sin fecha y los mil años, tramos con `mil`). Es la explicación de *La
    Atalaya* de septiembre de 2022 («Ahora (2022) / Antes (1999)»: el despertar de Da 12:2, que es el
    paso de 2022 de 'resurreccion' en `nueva-luz.js`); las fechas de los días solo las da el libro de
    1999 (`s99`).
    La pestaña «Los dos reyes» es Daniel 11:1–12:1 pasaje por pasaje (`DN_REYES`, con el texto de la
    TNM en `DN_DA11`). Sin «Mostrar lo que no está en la Biblia», solo se ve el texto, con «rey del
    norte» y «rey del sur» resaltados. Con esa opción, cada pasaje lleva quién es cada rey y cuándo
    (`i`), con una barra en una línea de años comprimida, y entre los pasajes van los periodos sin rey
    (`DN_REYES_HUECOS`). Se puede ver la explicación actual (*La Atalaya* de mayo de 2020) o la del
    libro de 1999 (`antes`, filas con 🔄); lo que solo explica ese libro va en `s99`, y una
    identificación que se deduce y no lo dicen las publicaciones lleva `ded`. `ln` es el nombre corto
    de cada rey en la capa «Reyes del norte y del sur» de `linea.html`.
    La pestaña «Conexiones» (`DN_HILOS`) junta en «hilos» los textos de Daniel que usan las mismas
    palabras o imágenes que otros de Daniel, de Mateo o de Apocalipsis: una fila por hilo y una
    columna por capítulo (`DN_HILO_COLS`). Cada texto (`c`) lleva una cita literal de la TNM 2019;
    lo que tienen en común (`comun`) es bíblico y lo que dicen las publicaciones (`i`) solo se ve
    con «Mostrar lo que no está en la Biblia». Si las publicaciones no relacionan los dos textos, `i`
    lo dice. Los textos que no usan las mismas palabras y solo relacionan las publicaciones llevan
    `ip` (y `ip` en el hilo si todo él es así). `tnm` son los pares en los que la TNM remite de un
    texto a otro (`referencias-tnm.js`). Tienen que estar todas las conexiones con Daniel de
    `CONEXIONES` (`apocalipsis.js`); las de tipo «palabras», en `apx`.
    El juego «Los símbolos de Daniel» (`juegos.html`) une cada símbolo con su profecía (bíblico) y
    completa frases con lo que explica la propia Biblia (`DN_JUEGO`: `q` + `a`, con `a` copiado
    literalmente de `bx`); con «Mostrar lo que no está en la Biblia», en las rondas pares, une cada
    símbolo con su gobierno (las filas del cuadro). «Ordena las profecías de Daniel» ordena los
    símbolos de una profecía en el orden del texto (`o`; bíblico) y, solo con esa opción, las
    potencias mundiales (o los símbolos que las representan) y los reyes del norte de `DN_REYES`.
    Después de cambiar
    `daniel.js`, ejecuta `node herramientas/validar-daniel.cjs`.
  - `senal.html` y `senal.js`: «La señal de los últimos días», gráficos de las guerras, las hambres,
    los terremotos y las epidemias desde 1800 (Mt 24:3-8, Lu 21:10, 11). Pestañas: «Todo junto» (los
    cuatro rasgos, uno al lado del otro, cada uno con su escala) y una por rasgo (`senal.html#guerras`,
    `#hambres`, `#terremotos`, `#epidemias`), con los muertos por década (los de cada acontecimiento se
    reparten por igual entre sus años), en total o «por cada 100 000 habitantes» (`SENAL_POBLACION`), y la
    lista de acontecimientos, por fecha o por muertos, con su fuente. Los terremotos llevan además un
    gráfico de burbujas (año × magnitud, el área según los muertos) y los de magnitud 7 o más por década
    (`SENAL_SISMOS`, del USGS: no aumentan). `SENAL_TEXTOS` tiene, para cada pestaña, los versículos (`b`,
    TNM 2019, literales), la explicación de las publicaciones (`i`, con sus fuentes) y de dónde salen los
    números (`datos`). `SENAL_GUERRAS`, `SENAL_HAMBRES` y `SENAL_EPIDEMIAS` (`s`, `e`) y
    `SENAL_TERREMOTOS` (`y`, `mag`) llevan `n`, `lugar`, `m` (la cifra que se usa), `min` y `max`, la
    fuente (`f`, `u`) y `nota`; si `m` es `null`, se usa `min` como «al menos». Por decisión del usuario,
    los números salen de fuentes generales (Our World in Data, USGS, NOAA, OMS, estudios de historiadores),
    no de jw.org. Los números no son de la Biblia ni de las publicaciones; la explicación de las
    publicaciones (que la señal se cumple desde 1914) y la línea de 1914 de los gráficos solo se ven con
    «Mostrar lo que no está en la Biblia». Como copia versículos de la TNM y frases de las publicaciones,
    está oculta (`data-oculta`, `oculto.js`).
  - `tabernaculo.html` y `tabernaculo.js`: «El tabernáculo», el de los días de Moisés en 3D: el patio, la
    tienda de reunión y sus muebles (`tabernaculo.html#p=arca` abre la ficha de una pieza). Se dibuja con
    Three.js (`vendor/three.min.js`: la versión r187, MIT, en un solo archivo, minificado con esbuild a partir
    de `build/three.module.js` del paquete de npm; se carga con `import()`, así que si falla, la lista y las
    fichas funcionan igual), con controles de cámara propios (sin `importmap`, para los celulares viejos).
    Todo se mide en codos (x hacia el este, z hacia el sur) y el dibujo toma las medidas de los datos
    (`M('pieza', 'clave')`). Cada pieza (`TB_PIEZAS`) lleva lo que dice la Biblia (`b`, con palabras propias),
    sus medidas (`m`: cada una con su texto bíblico `r`, o deducida por las publicaciones `ded`, con su
    fuente `f` y lo que sí dice la Biblia `bt`, o elegida por la app `apx`), sus materiales y lo que la app
    tuvo que elegir para dibujarla (`apx`). Las deducciones (de *Perspicacia*, «Tabernáculo» y otros
    artículos, con su párrafo) solo se explican con «Mostrar lo que no está en la Biblia»; sin la opción se ve
    lo que la Biblia no dice. En la escena, lo que la Biblia no da (la forma o la medida) se dibuja rayado
    (botón «Rayado»). Los nombres son los de la TNM 2019 («armazones», «barras», «bases», «fuente», «hilo
    rojo escarlata», «pan de la presencia», «cortina de separación»), no los de la TNM antigua que usa
    *Perspicacia* («pedestales», «palangana», «pan de la proposición»). No se dibuja a Jehová, y los
    querubines son solo una forma (la Biblia no dice cómo eran). Dónde va cada cosa (`TB_PLANO`): la tienda,
    el altar y la fuente, más o menos como en el plano de *Perspicacia* (vol. 1, pág. 538); los muebles de
    dentro, donde dice la Biblia. Las cuatro capas que cubrían la tienda (`TB_CAPAS`: lino, pelo de cabra,
    pieles de carnero y pieles de foca) se quitan y se ponen de una en una (− y + en la escena, y «Capa por
    capa» en la ficha de las cubiertas). El recorrido (`TB_RECORRIDO`, `tabernaculo.html#r=3`) va pieza por
    pieza, del patio al Santísimo, en el orden en que se entraba, con «Anterior» y «Siguiente»: cada paso
    lleva lo que dice la Biblia (`b`, con palabras propias y sus textos) y, si hace falta, quién entraba o
    servía allí (`q`); lo que explican las publicaciones no va en el recorrido. «Caminar» pone la cámara a
    la altura de los ojos de una persona de 1,70 m (flechas o W A S D en la PC; una palanca en las pantallas
    táctiles): no se atraviesan las cortinas del patio, las paredes de la tienda, las columnas ni los muebles
    (sí las cortinas de las entradas y la de separación), y al entrar en el patio, el Santo o el Santísimo un
    aviso dice quién podía entrar (`q` de `TB_ZONAS`). Dónde se pone la persona para ver cada pieza está en
    `PIE`, en `tabernaculo.html`. El campamento (`TB_CAMPAMENTO`, `tabernaculo.html#campamento` y el botón
    «Campamento» de la escena): las 12 tribus por lados, en el orden de Números 2 (la que encabeza la
    división, la que acampaba «a su lado» y la que acampaba «al otro lado»), con sus jefes y cuántos se
    registraron, los levitas alrededor del tabernáculo (Números 3) y el orden de marcha (Números 10); de
    qué lado de la tribu principal iba cada una, o cómo eran los estandartes, no lo dice la Biblia (`apx`).
    Las vestiduras del sumo sacerdote (`TB_VESTIDURAS`, `#vestiduras`): un dibujo en SVG (`svgSacerdote`,
    con un `g('id', …)` por prenda) que se viste paso a paso, en el orden de Le 8:6-9, con lo que dice la
    Biblia de cada prenda, dónde iba (`d`) y las 12 piedras del pectoral. Lo que representaba
    (`TB_SIGNIFICADO`, `#significado`, y en la ficha de algunas piezas): lo que dice Hebreos (`b`, `bx`) se
    ve siempre, y la explicación de *La Atalaya* de octubre de 2023 (`i`), solo con «Mostrar lo que no
    está en la Biblia»; la explicación anterior va en `cambio`, con el tema de `nueva-luz.js` (`nl`). La
    página no copia versículos: es pública. Después de cambiar
    `tabernaculo.js` (o las medidas que usa el dibujo), ejecuta `node herramientas/validar-tabernaculo.cjs`:
    comprueba las referencias, las fuentes, que las cuentas cuadren (las 60 columnas, los 30 codos, las 100
    bases…, y en el campamento, las sumas de cada lado y el total), que el recorrido vaya en orden, del este
    al oeste, y que cada prenda esté en un solo paso y tenga su dibujo.
  - `datos.js`: los datos que comparten las secciones (`CATS`, `GRUPOS`,
    `PEOPLE`, `JUICIO`, `EVENTS` y `JW`). Cada entrada de `PEOPLE` tiene un `id`
    estable (minúsculas, sin acentos ni artículos, p. ej. `abrahan`,
    `jehoram-juda`); no lo cambies aunque cambie el nombre, y dale uno nuevo y
    único a cada entrada que añadas. En `linea.html`, `p.ix` es la posición de
    la entrada en `PEOPLE`.
    `FAMILIA` guarda el parentesco para el árbol genealógico (padre, madre,
    padre legal, suegro, cónyuges y hermanos), con los textos que lo muestran
    (`rp`). Las personas que no tienen fechas solo están en `FAMILIA`. Los
    campos se explican en el comentario que hay sobre `FAMILIA`.
  - Después de cambiar `datos.js`, ejecuta `node herramientas/validar-datos.cjs`:
    comprueba ids, vínculos, nombres repetidos, ciclos y fechas, y que las dos
    genealogías de Jesús (Mateo y Lucas) lleguen hasta Adán.
  - `comun.css`: colores (modo claro y oscuro) y estilos base de todas las páginas.
  - `analitica.js`: Google Analytics por medio de Google Tag Manager (contenedor `GTM-MX2QRXH4`).
    Lo cargan todas las páginas en el `<head>`; si añades una página nueva, añádelo también.
    No se carga en `localhost` ni al abrir los archivos directamente.
    `medir(nombre, datos)` envía un evento: los juegos (`juegos.html` y `viaje.html`) envían
    `juego_inicio` y `juego_fin` con `juego`, `nivel` y, al terminar, `puntos`.
- Todas las páginas llevan `<meta name="robots" content="noindex, nofollow">` para que no salgan en los
  buscadores; si añades una página, ponla también. `robots.txt` dice lo mismo, pero en GitHub Pages no
  está en la raíz del dominio y los buscadores no lo leen.
- `sw.js` es el service worker; si cambias iconos o el manifiesto, o añades
  archivos a `ASSETS`, sube la versión de `CACHE`.
- La interfaz, los comentarios y los mensajes de commit van en español.
