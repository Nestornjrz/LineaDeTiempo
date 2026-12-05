# «Daniel en gráficos»: lo que falta

Estado al 5 de diciembre de 2026 (commit 08b2a49): está hecho el **cuadro de correspondencias**
(`daniel.html`, `daniel.js`, `herramientas/validar-daniel.cjs`):

- 5 columnas: Daniel 2, 7, 8, 11 (con 12:1) y Apocalipsis 13 y 17.
- 11 filas: las 7 potencias, todos los gobiernos, los reyes del norte, la ONU y Dios y su Reino.
- 45 símbolos.

Lo siguiente, en este orden:

## 1. Pestaña «Los dos reyes» (lo próximo)

**Idea.** Daniel 11:1–12:1 en dos carriles sobre una línea de años: el rey del norte arriba y el
rey del sur abajo. Se dibujan los tramos del texto y los periodos sin rey. Al tocar un tramo se
abre una ficha con:

- los versículos y la cita de la TNM;
- quién es cada rey según las publicaciones;
- lo que pasó;
- la fuente y, si lo hay, el ajuste de 2020.

Sin «Mostrar lo que no está en la Biblia», solo se ve el texto por tramos (lo que dice cada pasaje
del rey del norte y del rey del sur), sin identidades ni años. Con la pestaña habrá que añadir las
pestañas en la cabecera de `daniel.html` (como en `nueva-luz.html`).

**Datos.** Están en [daniel-dos-reyes-borrador.js](daniel-dos-reyes-borrador.js): 21 tramos y 3
periodos sin rey. Las citas de la TNM están comprobadas. Hay que pasarlos a `daniel.js` (por ejemplo,
como `DN_REYES`), ampliar el validador y describirlo en `AGENTS.md`.

**Dudas por decidir con el usuario antes de programar:**

1. **Periodo sin rey del sur (30 a.e.c.–1870).** Junta dos publicaciones; ninguna lo dice de una
   vez. El libro de Daniel (1999) dice que Egipto deja de ser el rey del sur en 30 a.e.c. y pone
   después a Zenobia (siglo III). *La Atalaya* de mayo de 2020 quita a Zenobia y dice que entre el
   siglo II y finales del XIX no hubo reyes.
2. **Inicio del periodo sin rey del norte.** Se puso el año 100, marcado como aproximado. Las
   publicaciones solo dicen «en algún momento del siglo segundo», y el libro todavía contaba como
   rey del norte a los sucesores de Tiberio hasta Adriano (murió en 138).
3. **Fechas que no dan las publicaciones:**
   - Augusto como rey del norte desde 30 a.e.c. (aproximado: es el año en que Egipto pasa a Roma).
   - Da 11:10-12 desde 223 a.e.c., el comienzo del reinado de Antíoco III según *Perspicacia*,
     «Frigia».
   - Da 11:13-19 desde 201 a.e.c., deducido de «dieciséis años o más» después de Rafia (217 a.e.c.).
4. **Da 11:40-43 desde 1991 (aproximado).** *La Atalaya* de mayo de 2020 (art. 19, párr. 3) dice
   que Da 11:40–12:1 trata del periodo que empieza en la década de 1990. Pero el art. 20, párr. 5,
   lo llama «visión general del tiempo del fin», con ejemplos de los nazis y de la Unión Soviética.
5. **Da 11:31b.** Que el rey del norte de 1945 fuera la Unión Soviética se deduce del gráfico de
   2020 («En 1945») y del libro (fue miembro fundador de la ONU). El texto de 2020 solo dice que los
   dos reyes «cooperaron».
6. **Da 11:41b-43** (Edom, Moab y Ammón; Egipto, los libios y los etíopes). Solo los explica el libro
   de 1999 (cap. 16, párr. 17-19), no *La Atalaya* de 2020, así que se dejaron fuera. Decidir si se
   ponen como «según el libro de 1999».
7. **Da 11:44, 45, «informes desde el naciente».** El libro decía que podían ser Jehová poniendo en
   el corazón de los gobernantes destruir a Babilonia la Grande. Desde *La Atalaya* de noviembre de
   2025, lo que Dios les pone en el corazón (Ap 17:17) es darle su autoridad a la bestia. Buscar si
   alguna publicación reciente explica esos informes.

## 2. Conexiones entre las profecías

- **Lo bíblico** (se ve siempre): las palabras e imágenes que se repiten. Ideas, que hay que
  comprobar en la TNM antes de usarlas:
  - el leopardo, el oso y el león de Ap 13:2 y Da 7:4-6;
  - los 10 cuernos de Da 7:7, 24 y Ap 13:1; 17:3, 12;
  - «un tiempo, tiempos y la mitad de un tiempo» de Da 7:25; 12:7 y Ap 12:14;
  - la boca que habla con arrogancia de Da 7:8 y Ap 13:5;
  - «alguien parecido a un hijo del hombre» de Da 7:13 y Ap 1:13; 14:14.
- **Reutilizar** las 12 conexiones con Daniel que ya tiene `CONEXIONES` en `apocalipsis.js`.
- **Cómo:** un campo nuevo en `DN_CELDAS` (por ejemplo, `eco`) o una pestaña aparte, como la de
  Apocalipsis.

## 3. Un juego (en `juegos.html`)

Ideas, que se generarían con `DN_CELDAS` como los otros juegos:

- «¿Qué gobierno es?»: unir cada símbolo con su gobierno. Solo con «Mostrar lo que no está en la
  Biblia»; sin ella, unir cada símbolo con su profecía o con lo que explica la propia Biblia.
- «Ordena las potencias».
- «Ordena los reyes del norte».

## 4. Mejoras pequeñas (opcionales)

- **`datos.js`, 'potencia-angloamericana':**
  - Desde 2023 las publicaciones dicen «el Reino Unido y Estados Unidos», y `datos.js` dice «Gran
    Bretaña y los Estados Unidos».
  - Para la fecha se podría citar el apéndice B9 de la TNM (doc. 1001061229): «1914-1918 e.c. En la
    Primera Guerra Mundial surge la potencia mundial formada por estos dos países».
- **`nueva-luz.js`, 'imagen-daniel':** añadir como confirmaciones del paso de 2011/2012:
  - *La Atalaya* de julio de 2022 (doc. 2022480, párr. 9-11);
  - *La Atalaya* de agosto de 2023 (doc. 2023521, párr. 12 y 13);
  - el artículo de jw.org «La inestabilidad política cumple una profecía bíblica».
- **Comprobar `daniel.html` en un celular de verdad.** Las capturas se hicieron con Chrome sin
  ventana, que no baja de 500 px de ancho.
- **Fechas de 1999.** Las de Da 7:25 (diciembre de 1914 a junio de 1918) y Da 8:14 (junio de 1938 a
  octubre de 1944) solo las da el libro de 1999 y van atribuidas a él. Si sale una explicación
  nueva, actualizarlas.

## Para trabajar

- **Fuentes principales:**
  - El libro «Prestemos atención a las profecías de Daniel» (dp): cap. 4 = doc. 1101999023, cap. 9 =
    1101999028, cap. 10 = 1101999029, cap. 13 = 1101999032, cap. 14 = 1101999034, cap. 15 =
    1101999035 y cap. 16 = 1101999036. El doc. 1101999033 es la página de los editores.
  - *La Atalaya* del 15 de junio de 2012: docs. 2012442 y 2012443, el cuadro «Los ocho reyes»
    (2012446) y las «Preguntas de los lectores» (2012447).
  - *La Atalaya* de mayo de 2020: art. 19 = 2020400, art. 20 = 2020401 y el gráfico «Reyes rivales
    en el tiempo del fin» = 2020408.
  - *La Atalaya* de mayo de 2022 (2022401), julio de 2022 (2022480), agosto de 2023 (2023521) y
    noviembre de 2025 (2025646).
  - El libro de Apocalipsis («Magnífica culminación»), caps. 28, 34 y 35: docs. 1101988028,
    1101988034 y 1101988035.
- **Para comprobar las citas de la TNM:** descargar
  `https://wol.jw.org/es/wol/b/r4/lp-s/nwt/27/<capítulo>` (Daniel; Apocalipsis es el libro 66) y
  sacar el texto de los `<span id="v27-<cap>-<vers>-1" class="v">`, quitando las notas («*») y las
  referencias («+»).
- **Vocabulario de la TNM 2019:** «estatua» (no «imagen»), «bestia salvaje», «macho de las cabras»,
  «alguien despreciado», «la cosa repugnante y devastadora» y «rey de aspecto feroz».
- **Validadores:** después de cambiar `daniel.js`, ejecutar `node herramientas/validar-daniel.cjs`;
  si se toca otro archivo de datos, también su validador.

## Lo que falta en otras secciones (ya anotado antes)

- **Árbol genealógico**, en tandas:
  - Judá en 1 Crónicas 2 y 4;
  - los descendientes de Zorobabel (1 Cr 3:19-24);
  - las tribus de 1 Crónicas 7;
  - Oholiab (Éx 31:6);
  - lo que se dejó fuera en tandas anteriores.

  Queda abierta la pregunta del segundo Cainán de Lucas 3:36.
- **Pueblos:** más pueblos si se piden (quenitas, gabaonitas aparte, los otros descendientes de
  Canaán de Génesis 10:16-18).
- **Juegos propuestos:** «Completa el linaje», desafío diario y parejas de memoria.
- **Apocalipsis en gráficos:** nada pendiente; solo la idea opcional de revisar los resúmenes de las
  explicaciones de las publicaciones.
- **Nueva luz:** no queda nada de la lista de «Aclaración de creencias».
