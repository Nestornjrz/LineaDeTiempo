# «Daniel en gráficos»: lo que falta

Estado al 6 de diciembre de 2026: están hechos el **cuadro de correspondencias** (commit 08b2a49), la
pestaña **«Los dos reyes»** (commit 0259040), la pestaña **«Conexiones»** y el juego **«Los símbolos de
Daniel»** (`daniel.html`, `daniel.js`,
`herramientas/validar-daniel.cjs`). El cuadro tiene:

- 5 columnas: Daniel 2, 7, 8, 11 (con 12:1) y Apocalipsis 13 y 17.
- 11 filas: las 7 potencias, todos los gobiernos, los reyes del norte, la ONU y Dios y su Reino.
- 45 símbolos.

Lo siguiente, en este orden:

## 1. Pestaña «Los dos reyes» (hecha)

Hecha el 5 de diciembre de 2026: Daniel 11:1–12:1 en 22 pasajes (`DN_REYES`, con el texto de la TNM
en `DN_DA11`) y 6 periodos sin rey (`DN_REYES_HUECOS`), con la explicación actual y la del libro de
1999 («Ahora» y «Antes»). Las 7 dudas se resolvieron así, de acuerdo con el usuario:

1. Periodo sin rey del sur (30 a.e.c.–1870): con una nota que dice que sale de juntar el libro de 1999
   y *La Atalaya* de mayo de 2020.
2. Periodo sin rey del norte: «Del siglo II a 1871», con el comienzo difuminado.
3. Fechas que no dan las publicaciones (Augusto desde 30 a.e.c., Da 11:10-12 desde 223 a.e.c., Da
   11:13-19 desde 201 a.e.c.): aproximadas, y el texto explica de dónde salen.
4. Da 11:40-43 desde c. 1991, con la explicación.
5. Da 11:31b: la Unión Soviética, marcada como deducción (`ded`).
6. Da 11:41b-43: pasaje aparte con la explicación del libro de 1999 («Solo lo explica el libro de
   Daniel (1999)», `s99`).
7. Informes de Da 11:44: *La Atalaya* de mayo de 2020 (art. 20, párr. 14 y 15) sí da una posibilidad
   (el severo mensaje de condena, el granizo de Ap 16:21); la de 1999 va en «Antes».

Ideas para más adelante: que las filas sin cambio también muestren en «Antes» el vocabulario del libro
(«bloque comunista», «potencia angloamericana»), y enlazar cada rey con su potencia en la línea de
tiempo.

## 2. Conexiones entre las profecías (hecha)

Hecha el 5 de diciembre de 2026: una pestaña aparte con 23 «hilos» (`DN_HILOS`) en tres grupos (los
gobiernos y sus bestias, los tiempos, y Dios, su Hijo y su Reino). Cada hilo es una fila y cada
capítulo de Daniel (y Mateo y Apocalipsis), una columna. Incluye las 12 conexiones con Daniel de
`CONEXIONES` (`apocalipsis.js`). Las citas se comprobaron una por una con la TNM de wol.jw.org.

- **Lo que sale en la ficha:** las referencias «+» de la TNM (`tnm`) y los enlaces al cuadro
  (`cel`), a «Los dos reyes», a «Apocalipsis en gráficos» (`apx`) y a «Nueva luz» (`nl`). El cuadro
  y «Los dos reyes» enlazan de vuelta con «Se repite en otros textos».
- **Sin relacionar en las publicaciones:** donde las publicaciones no relacionan los dos textos (el
  cabello como la lana de Da 7:9 y Ap 1:14; el hombre vestido de lino de Da 10 y Ap 1; el juramento
  de Da 12:7 y Ap 10:5, 6), la interpretación lo dice.
- **La misma imagen, explicaciones distintas:** las estrellas de Da 8:10 (los ungidos) y las de Ap
  12:4 (ángeles), y los tiempos de Ap 12 (1919-1922), distintos de los de Da 7:25 y 12:7.

Ideas para más adelante: referencias «+» de la TNM que salen de Daniel (ahora solo se usan las que
salen de Apocalipsis, de `referencias-tnm.js`), y más hilos con otros libros (por ejemplo, Ezequiel
o 2 Tesalonicenses), si las publicaciones los relacionan.

## 3. Un juego (en `juegos.html`)

Hecho el 6 de diciembre de 2026: «Los símbolos de Daniel», en el grupo «Con Daniel» del menú (6
rondas de unir; 3, 4 o 5 parejas según el nivel):

- «¿De qué profecía es?» (bíblico): cada símbolo, con una cita corta del texto, con su profecía.
  Las 7 cabezas salen como una sola.
- «¿Qué dice la Biblia?» (bíblico): se completa una frase con lo que explica la propia Biblia
  (`DN_JUEGO` en `daniel.js`: 19 frases; `validar-daniel.cjs` comprueba que la respuesta sea literal
  de `bx`).
- «¿Qué gobierno es?»: solo con «Mostrar lo que no está en la Biblia», en las rondas pares. En
  fácil, solo Daniel 2, 7 y 8; en medio, también Daniel 11; en difícil, también Apocalipsis (cada
  cabeza con su número: «La 1.ª de las 7 cabezas»).

También hecho el 6 de diciembre de 2026: «Ordena las profecías de Daniel» (6 rondas de tarjetas que
se ordenan, como «Ordena el Apocalipsis»; 3, 4 o 5 tarjetas según el nivel):

- «¿En qué orden aparecen?» (bíblico): los símbolos de una profecía en el orden del texto (`o`); cada
  ronda, otra profecía (fácil: Daniel 2, 7 y 8; medio: también 11; difícil: también Apocalipsis). No
  salen los 10 cuernos ni el Cordero de Apocalipsis 17, que el texto ya nombra en Apocalipsis 13.
- Con «Mostrar lo que no está en la Biblia», en las rondas 2, 3, 5 y 6: las potencias mundiales (en
  fácil, sus nombres; en medio y difícil, los símbolos que las representan) y los reyes del norte de
  `DN_REYES` (11, cada uno una vez; sin el de Da 11:31b, que es una deducción, ni el futuro).

## 4. Mejoras pequeñas (hechas el 6 de diciembre de 2026)

- **`datos.js`, 'potencia-angloamericana' (hecho):** ahora dice «el Reino Unido y Estados Unidos»,
  como las publicaciones desde 2022 (*La Atalaya* de mayo y julio de 2022, agosto de 2023 y el
  apéndice B9 de la TNM). La fecha cita el apéndice B9 (doc. 1001061229): «1914-1918 e.c. En la
  Primera Guerra Mundial surge la potencia mundial formada por estos dos países». En `daniel.js`, «Gran
  Bretaña» se dejó donde habla de antes de 1914 y en «Los dos reyes», que sigue el vocabulario de *La
  Atalaya* de mayo de 2020.
- **`nueva-luz.js`, 'imagen-daniel' (hecho):** el paso de 2011 (los pies) cita ahora *La Atalaya* de
  julio de 2022 (doc. 2022480, párr. 9-11), la de agosto de 2023 (doc. 2023521, párr. 12 y 13) y el
  artículo de jw.org «La inestabilidad política cumple una profecía bíblica»; el de 2012 (la séptima
  potencia), el apéndice B9. Ninguno lo presenta como un cambio.
- **`daniel.html` en el celular (hecho):** se probó con Chrome sin ventana emulando un celular
  (`Emulation.setDeviceMetricsOverride`, 360 y 320 px, con toque): no hay desbordes ni errores, y las
  fichas caben. Se arregló el eje de años de «Los dos reyes», donde «539 a.e.c.» y «200 a.e.c.» se
  montaban (y en la PC, a 760 px, «Futuro» se salía): `ajustarEje()` oculta las etiquetas que chocan,
  empezando por las menos importantes. Falta verlo en un celular de verdad.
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
