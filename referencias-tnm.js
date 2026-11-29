/* Referencias de la Traducción del Nuevo Mundo en Apocalipsis (pestaña «Conexiones» de apocalipsis.html).
   Son las marcas «+» que trae cada versículo en la TNM (wol.jw.org, /es/wol/b/r4/lp-s/nwt/66/…): las
   ponen los traductores para relacionar textos y no explican lo que significan. Están las que llevan
   a otro libro y las que llevan a otro versículo del propio Apocalipsis (libro 66).
   En la pestaña, las primeras son el tipo «Referencias de la TNM» y las segundas, «Dentro de Apocalipsis».
   Cada fila: [versículo de Apocalipsis, palabras que llevan la marca (desde la marca anterior),
               [[libro (1-66, como en LIBROS), referencia, texto de la TNM], …]]
   Los textos están copiados de wol.jw.org, letra por letra (descargados el 29 de noviembre de 2026).
   Después de cambiarlo, ejecuta: node herramientas/validar-apocalipsis.cjs */
const REFERENCIAS_TNM = [
  ["1:1", "Una revelación de Jesucristo, que Dios le dio,", [
    [27, "2:28", "Pero hay un Dios en los cielos que revela los secretos, y él le ha anunciado al rey Nabucodonosor lo que va a suceder en la parte final de los días. Estos son tu sueño y las visiones que tuviste en tu cabeza cuando estabas acostado en tu cama:"],
  ]],
  ["1:1", "para mostrarles a sus esclavos", [
    [30, "3:7", "Porque el Señor Soberano Jehová no hará nada sin haberles revelado su secreto a sus siervos, los profetas."],
    [66, "7:3, 4", "Les dijo: “¡No les hagan daño ni a la tierra ni al mar ni a los árboles hasta que sellemos en la frente a los esclavos de nuestro Dios!”. Y oí el número de los sellados: 144.000 sellados, de todas las tribus de los hijos de Israel."],
  ]],
  ["1:1", "las cosas que tienen que suceder dentro de poco. Jesucristo envió a su ángel y, por medio de este, se la presentó en señales a su esclavo Juan,", [
    [40, "10:2", "Estos son los nombres de los 12 apóstoles: primero Simón (al que llaman Pedro) y su hermano Andrés; Santiago hijo de Zebedeo y su hermano Juan;"],
    [41, "1:19", "Yendo un poco más adelante, vio a Santiago hijo de Zebedeo y a su hermano Juan, que estaban en su barca reparando las redes,"],
    [43, "21:20", "Pedro se volvió y vio que detrás de ellos venía el discípulo al que Jesús amaba, el mismo que en la cena se había recostado en su pecho y le había preguntado “Señor, ¿quién es el que te va a traicionar?”."],
  ]],
  ["1:3", "Feliz el que lea en voz alta las palabras de esta profecía y felices los que oigan y obedezcan las cosas escritas en ella,", [
    [19, "1:2", "sino que disfruta con la ley de Jehová; día y noche lee su ley y medita en ella."],
    [42, "11:28", "Pero él le contestó: “No, más bien, ¡felices los que oyen la palabra de Dios y la ponen en práctica!”."],
    [43, "13:17", "Ahora que saben estas cosas, serán felices si las ponen en práctica."],
    [59, "1:22", "Sin embargo, pongan en práctica la palabra y no se limiten a oírla, engañándose a sí mismos con razonamientos falsos."],
  ]],
  ["1:4", "De Juan a las siete congregaciones", [
    [66, "1:11", "que decía: “Escribe en un rollo lo que ves y envíaselo a las siete congregaciones: Éfeso, Esmirna, Pérgamo, Tiatira, Sardis, Filadelfia y Laodicea”."],
  ]],
  ["1:4", "Que reciban bondad inmerecida y paz de parte de “aquel que es y que era y que viene”,", [
    [66, "1:8", "“Yo soy el Alfa y el Omega —dice Jehová Dios—, aquel que es y que era y que viene, el Todopoderoso”."],
    [66, "4:8", "Cada uno de los cuatro seres vivientes tenía seis alas, que estaban llenas de ojos por fuera y por dentro. Y constantemente, día y noche, dicen: “Santo, santo, santo es Jehová Dios, el Todopoderoso, que era y que es y que viene”."],
    [66, "11:17", "Dijeron: “Te damos las gracias, Jehová Dios —el Todopoderoso, el que es y que era—, porque has asumido tu gran poder y has empezado a reinar."],
  ]],
  ["1:4", "de parte de los siete espíritus", [
    [66, "4:5", "Del trono salían relámpagos, voces y truenos; y había siete lámparas de fuego encendidas delante del trono. Estas representan a los siete espíritus de Dios."],
  ]],
  ["1:5", "y de parte de Jesucristo, el Testigo Fiel,", [
    [66, "3:14", "”Escríbele al ángel de la congregación de Laodicea: Esto es lo que dice el Amén, el testigo fiel y verdadero, el principio de la creación de Dios:"],
  ]],
  ["1:5", "el Primogénito de los muertos", [
    [51, "1:18", "y él es la cabeza del cuerpo, que es la congregación. Él es el principio, el primogénito de entre los muertos, para que sea el primero en todo;"],
  ]],
  ["1:5", "y el Gobernante de los reyes de la tierra.", [
    [19, "89:27", "Y yo lo pondré como primogénito, el más alto de los reyes de la tierra."],
    [54, "6:15", "la cual el feliz y único Poderoso hará evidente en los tiempos fijados para ello. Él es Rey de los que gobiernan como reyes y Señor de los que gobiernan como señores,"],
    [66, "19:16", "Y en su manto, a la altura del muslo, tiene un nombre escrito: Rey de reyes y Señor de señores."],
  ]],
  ["1:5", "Al que nos ama", [
    [43, "15:9", "Igual que el Padre me ha amado a mí, yo los he amado a ustedes; permanezcan en mi amor."],
  ]],
  ["1:5", "y nos liberó de nuestros pecados por medio de su propia sangre", [
    [58, "9:14", "con mucha más razón la sangre del Cristo, quien mediante un espíritu eterno se ofreció sin ningún defecto a Dios, limpiará de obras muertas nuestra conciencia para que le demos servicio sagrado al Dios vivo."],
    [60, "1:18, 19", "Porque ustedes saben que no fue con cosas que se corrompen —con plata o con oro— con lo que fueron liberados de la forma de vida inútil que les transmitieron sus antepasados. Más bien, fue con sangre valiosa, como la de un cordero sin ningún defecto ni mancha, la sangre de Cristo."],
    [62, "1:7", "Sin embargo, si andamos en la luz, así como él mismo está en la luz, estamos unidos entre nosotros, y la sangre de su Hijo Jesús nos limpia de todo pecado."],
  ]],
  ["1:6", "—y que hizo que fuéramos un reino", [
    [2, "19:6", "Ustedes llegarán a ser para mí un reino de sacerdotes y una nación santa’. Todo eso es lo que debes decirles a los israelitas”."],
    [42, "22:28-30", "”Ahora bien, ustedes son los que en mis pruebas se han mantenido a mi lado. Y yo hago un pacto con ustedes para un reino, así como mi Padre ha hecho un pacto conmigo, para que coman y beban a mi mesa en mi Reino y se sienten en tronos para juzgar a las 12 tribus de Israel."],
  ]],
  ["1:6", "y sacerdotes", [
    [60, "2:5", "ustedes mismos, como piedras vivas, están siendo edificados para formar una casa espiritual, a fin de que sean un sacerdocio santo y así ofrezcan sacrificios espirituales que Dios acepte mediante Jesucristo."],
    [66, "5:9, 10", "Y cantan una canción nueva que dice: “Mereces tomar el rollo y abrir sus sellos, porque fuiste sacrificado y con tu sangre compraste para Dios personas de toda tribu, lengua, pueblo y nación. Tú hiciste que fueran un reino y sacerdotes al servicio de nuestro Dios. Y ellos reinarán sobre la tierra”."],
    [66, "20:6", "Feliz y santo el que tiene parte en la primera resurrección; la muerte segunda no tiene autoridad sobre ellos, sino que serán sacerdotes de Dios y del Cristo, y reinarán con él por los 1.000 años."],
  ]],
  ["1:7", "¡Miren! Vendrá con las nubes", [
    [40, "26:64", "Jesús le respondió: “Sí, tú mismo lo has dicho. Pero yo les digo: de aquí en adelante verán al Hijo del Hombre sentado a la derecha del poder y viniendo en las nubes del cielo”."],
    [41, "13:26", "Entonces verán al Hijo del Hombre viniendo en las nubes con gran poder y gloria."],
  ]],
  ["1:7", "y todo ojo lo verá, hasta los que lo traspasaron; y a causa de él todas las tribus de la tierra se golpearán el pecho de dolor.", [
    [40, "24:30", "Entonces aparecerá en el cielo la señal del Hijo del Hombre y todos los pueblos de la tierra se golpearán el pecho de dolor y verán al Hijo del Hombre viniendo sobre las nubes del cielo con poder y gran gloria."],
  ]],
  ["1:8", "“Yo soy el Alfa y el Omega", [
    [23, "48:12", "Escúchame, oh, Jacob, y tú, Israel, a quien he llamado. Yo soy el mismo. Yo soy el primero, y también soy el último."],
    [66, "21:6", "Y me dijo: “¡Ya se han hecho realidad! Yo soy el Alfa y el Omega, el principio y el fin. A todo el que tenga sed le daré de beber gratis del manantial del agua de la vida."],
    [66, "22:13", "Yo soy el Alfa y el Omega, el primero y el último, el principio y el fin."],
  ]],
  ["1:8", "—dice Jehová Dios—, aquel que es y que era y que viene, el Todopoderoso”.", [
    [2, "6:3", "Yo me aparecía a Abrahán, Isaac y Jacob como el Dios Todopoderoso, pero con respecto a mi nombre, Jehová, no me di a conocer a ellos."],
  ]],
  ["1:9", "Yo, Juan, hermano y compañero de ustedes en la persecución,", [
    [40, "24:9", "”Entonces los perseguirán y los matarán, y todas las naciones los odiarán por causa de mi nombre."],
  ]],
  ["1:9", "en el reino", [
    [42, "12:32", "”No teman, rebaño pequeño, porque su Padre quiere darles el Reino."],
  ]],
  ["1:9", "y en el aguante", [
    [40, "10:22", "Toda la gente los odiará por causa de mi nombre. Pero el que aguante hasta el fin será salvado."],
    [55, "2:12", "si seguimos aguantando, también reinaremos con él; si lo negamos, él también nos negará;"],
  ]],
  ["1:9", "en unión con Jesús,", [
    [45, "8:17", "Así que, si somos hijos, también somos herederos —herederos de Dios, pero coherederos con Cristo—, siempre y cuando suframos con Cristo para que también seamos glorificados con él."],
  ]],
  ["1:11", "que decía: “Escribe en un rollo lo que ves y envíaselo a las siete congregaciones: Éfeso,", [
    [49, "1:1", "De Pablo, apóstol de Cristo Jesús por la voluntad de Dios, a los santos que están en Éfeso y que son fieles en unión con Cristo Jesús:"],
    [66, "2:1", "”Escríbele al ángel de la congregación de Éfeso: Esto es lo que dice el que tiene las siete estrellas en su mano derecha y camina entre los siete candelabros de oro:"],
  ]],
  ["1:11", "Esmirna,", [
    [66, "2:8", "”Escríbele al ángel de la congregación de Esmirna: Esto es lo que dice él, el Primero y el Último, el que estuvo muerto y volvió a vivir:"],
  ]],
  ["1:11", "Pérgamo,", [
    [66, "2:12", "”Escríbele al ángel de la congregación de Pérgamo: Esto es lo que dice el que tiene la espada de dos filos, larga y afilada:"],
  ]],
  ["1:11", "Tiatira,", [
    [66, "2:18", "”Escríbele al ángel de la congregación de Tiatira: Esto es lo que dice el Hijo de Dios, el que tiene los ojos como una llama de fuego y los pies como el cobre refinado:"],
  ]],
  ["1:11", "Sardis,", [
    [66, "3:1", "”Escríbele al ángel de la congregación de Sardis: Esto es lo que dice el que tiene los siete espíritus de Dios y las siete estrellas: ‘Conozco tus hechos y sé que tienes fama de estar vivo, pero estás muerto."],
  ]],
  ["1:11", "Filadelfia", [
    [66, "3:7", "”Escríbele al ángel de la congregación de Filadelfia: Esto es lo que dice el que es santo, el que es verdadero, el que tiene la llave de David, el que abre sin que nadie pueda cerrar y cierra sin que nadie pueda abrir:"],
  ]],
  ["1:11", "y Laodicea”.", [
    [66, "3:14", "”Escríbele al ángel de la congregación de Laodicea: Esto es lo que dice el Amén, el testigo fiel y verdadero, el principio de la creación de Dios:"],
  ]],
  ["1:12", "Me volví para ver quién hablaba conmigo y, al volverme, vi siete candelabros de oro.", [
    [66, "1:20", "Este es el secreto sagrado de las siete estrellas que viste en mi mano derecha y de los siete candelabros de oro: las siete estrellas representan a los ángeles de las siete congregaciones y los siete candelabros representan a las siete congregaciones."],
  ]],
  ["1:13", "En medio de los candelabros vi a alguien como un hijo del hombre", [
    [27, "7:13", "”Seguí mirando y en las visiones de la noche vi venir con las nubes de los cielos a alguien parecido a un hijo del hombre, y le dieron acceso al Anciano de Días y lo llevaron ante su presencia."],
  ]],
  ["1:14", "Además, su cabeza y su cabello eran blancos como la lana blanca, como la nieve, y sus ojos eran como una llama de fuego.", [
    [66, "19:12", "Sus ojos son una llama de fuego, y en su cabeza hay muchas coronas. Lleva un nombre escrito que solo él conoce, nadie más."],
  ]],
  ["1:15", "Sus pies eran como el cobre refinado", [
    [66, "2:18", "”Escríbele al ángel de la congregación de Tiatira: Esto es lo que dice el Hijo de Dios, el que tiene los ojos como una llama de fuego y los pies como el cobre refinado:"],
  ]],
  ["1:16", "En la mano derecha tenía siete estrellas;", [
    [66, "1:20", "Este es el secreto sagrado de las siete estrellas que viste en mi mano derecha y de los siete candelabros de oro: las siete estrellas representan a los ángeles de las siete congregaciones y los siete candelabros representan a las siete congregaciones."],
  ]],
  ["1:16", "de su boca salía una espada de dos filos,", [
    [23, "49:2", "Hizo que mi boca fuera como una espada afilada; me ha escondido en la sombra de su mano. Me convirtió en una flecha pulida; me ocultó en su aljaba."],
  ]],
  ["1:16", "larga y afilada, y su rostro era como el sol cuando brilla con toda su fuerza.", [
    [40, "17:1, 2", "Seis días después, Jesús se llevó a Pedro y también a Santiago y su hermano Juan a una montaña alta, donde estuvieron a solas. Y Jesús se transfiguró delante de ellos: su rostro resplandeció como el sol y su ropa se volvió brillante como la luz."],
  ]],
  ["1:17", "Y él puso su mano derecha sobre mí y me dijo: “No tengas miedo. Yo soy el Primero", [
    [44, "26:23", "que el Cristo sufriría y que, siendo el primero en resucitar de entre los muertos, les anunciaría luz a este pueblo y a las naciones”."],
    [51, "1:18", "y él es la cabeza del cuerpo, que es la congregación. Él es el principio, el primogénito de entre los muertos, para que sea el primero en todo;"],
    [66, "1:5", "y de parte de Jesucristo, el Testigo Fiel, el Primogénito de los muertos y el Gobernante de los reyes de la tierra. Al que nos ama y nos liberó de nuestros pecados por medio de su propia sangre"],
  ]],
  ["1:17", "y el Último,", [
    [66, "2:8", "”Escríbele al ángel de la congregación de Esmirna: Esto es lo que dice él, el Primero y el Último, el que estuvo muerto y volvió a vivir:"],
  ]],
  ["1:18", "y el que vive.", [
    [46, "15:45", "Así está escrito: “El primer hombre, Adán, se convirtió en un ser vivo”. El último Adán se convirtió en un espíritu que da vida."],
  ]],
  ["1:18", "Estuve muerto,", [
    [60, "3:18", "Porque Cristo murió una vez y para siempre por los pecados, un justo por injustos, a fin de llevarlos a ustedes hacia Dios. Lo mataron en la carne, pero recibió vida en el espíritu."],
  ]],
  ["1:18", "pero ahora vivo para siempre jamás,", [
    [45, "6:9", "Porque sabemos que Cristo, ahora que ha sido levantado de entre los muertos, no morirá jamás; la muerte ya no tiene dominio sobre él."],
    [54, "6:16", "el único que tiene inmortalidad, que vive en una luz inaccesible, a quien ningún hombre ha visto ni puede ver. A él vayan la honra y el poder eterno. Amén."],
  ]],
  ["1:18", "y tengo las llaves de la muerte y de la Tumba.", [
    [40, "16:18", "También te digo: tú eres Pedro, y sobre esta roca edificaré mi congregación, y las puertas de la Tumba no la vencerán."],
    [43, "6:54", "El que se alimenta de mi carne y bebe mi sangre tiene vida eterna, y yo lo resucitaré en el último día;"],
    [43, "11:25", "Jesús le dijo: “Yo soy la resurrección y la vida. El que demuestre fe en mí, aunque muera, llegará a vivir;"],
  ]],
  ["1:20", "Este es el secreto sagrado de las siete estrellas que viste en mi mano derecha y de los siete candelabros de oro: las siete estrellas representan a los ángeles de las siete congregaciones y los siete candelabros representan a las siete congregaciones.", [
    [40, "5:16", "De la misma manera, hagan brillar su luz a la vista de la gente. Que vean sus buenas obras y así le den gloria al Padre de ustedes que está en los cielos."],
    [50, "2:15", "para que no sean culpables de nada, para que sean inocentes, hijos de Dios sin defecto en medio de una generación retorcida y malvada en la que ustedes brillan como luces resplandecientes en el mundo,"],
  ]],
  ["2:1", "”Escríbele al ángel", [
    [66, "1:20", "Este es el secreto sagrado de las siete estrellas que viste en mi mano derecha y de los siete candelabros de oro: las siete estrellas representan a los ángeles de las siete congregaciones y los siete candelabros representan a las siete congregaciones."],
  ]],
  ["2:1", "de la congregación de Éfeso:", [
    [44, "19:1", "Mientras Apolos estaba en Corinto, Pablo pasó por las regiones del interior y bajó a Éfeso. Allí encontró a algunos discípulos"],
    [49, "1:1", "De Pablo, apóstol de Cristo Jesús por la voluntad de Dios, a los santos que están en Éfeso y que son fieles en unión con Cristo Jesús:"],
  ]],
  ["2:1", "Esto es lo que dice el que tiene las siete estrellas en su mano derecha y camina entre los siete candelabros de oro:", [
    [66, "1:12, 13", "Me volví para ver quién hablaba conmigo y, al volverme, vi siete candelabros de oro. En medio de los candelabros vi a alguien como un hijo del hombre vestido con una túnica que le llegaba hasta los pies, y llevaba una banda de oro a la altura del pecho."],
  ]],
  ["2:2", "‘Conozco tus hechos, tu duro trabajo y tu aguante. También sé que no puedes tolerar a hombres malos y que pusiste a prueba a los que dicen ser apóstoles", [
    [44, "20:29, 30", "Sé que cuando me vaya entrarán entre ustedes lobos feroces que no tratarán al rebaño con ternura, y de entre ustedes mismos saldrán hombres que dirán cosas retorcidas para arrastrar a los discípulos y llevárselos detrás de ellos."],
    [47, "11:13", "Porque esos hombres son apóstoles falsos, trabajadores que engañan a otros y se disfrazan de apóstoles de Cristo."],
    [62, "4:1", "Amados, no se crean cualquier mensaje inspirado, sino pongan a prueba los mensajes inspirados para ver si provienen de Dios, ya que han aparecido muchos falsos profetas en el mundo."],
  ]],
  ["2:3", "Además, estás teniendo aguante, y has perseverado por causa de mi nombre,", [
    [60, "4:14", "Si los están insultando por el nombre de Cristo, son felices, porque el espíritu de gloria, sí, el espíritu de Dios, descansa sobre ustedes."],
  ]],
  ["2:3", "y no te has cansado.", [
    [48, "6:9", "Así que no dejemos de hacer lo que está bien, porque al debido tiempo cosecharemos si no nos cansamos."],
  ]],
  ["2:5", "”’Por lo tanto, recuerda desde dónde has caído, arrepiéntete", [
    [66, "3:19", "”’Yo corrijo y disciplino a todos a los que les tengo cariño. Así que demuestra entusiasmo y arrepiéntete."],
  ]],
  ["2:5", "y haz las cosas que hacías al principio. Si no, vendré y te quitaré tu candelabro", [
    [66, "1:20", "Este es el secreto sagrado de las siete estrellas que viste en mi mano derecha y de los siete candelabros de oro: las siete estrellas representan a los ángeles de las siete congregaciones y los siete candelabros representan a las siete congregaciones."],
  ]],
  ["2:5", "de su lugar, a menos que te arrepientas.", [
    [66, "2:16", "Así que arrepiéntete. Si no lo haces, vendré pronto y guerrearé contra ellos con la espada larga de mi boca."],
  ]],
  ["2:6", "Pero tienes esto a tu favor: que odias las cosas que hace la secta de Nicolás,", [
    [46, "11:19", "Porque sin duda habrá sectas entre ustedes, para que también sea evidente quiénes de ustedes tienen la aprobación de Dios."],
    [66, "2:15", "Igualmente, tú también tienes a los que se aferran a las enseñanzas de la secta de Nicolás."],
  ]],
  ["2:7", "El que tenga oídos, que oiga lo que el espíritu les dice a las congregaciones:", [
    [40, "11:15", "El que tenga oídos, que escuche con atención."],
    [66, "2:17", "”’El que tenga oídos, que oiga lo que el espíritu les dice a las congregaciones: al que venza le daré del maná escondido y le daré una piedrecita blanca. En ella hay escrito un nombre nuevo que nadie conoce excepto el que lo recibe’."],
    [66, "2:29", "El que tenga oídos, que oiga lo que el espíritu les dice a las congregaciones”’."],
  ]],
  ["2:7", "al que venza", [
    [62, "5:4", "porque todo el que ha nacido de Dios vence al mundo. Y esta es la victoria que ha vencido al mundo: nuestra fe."],
  ]],
  ["2:7", "le concederé comer del árbol de la vida,", [
    [45, "2:6, 7", "Y él le dará a cada uno lo que merece por sus obras: habrá vida eterna para los que buscan gloria, honra e incorrupción al aguantar haciendo lo que está bien;"],
    [66, "2:10", "No tengas miedo de las cosas que vas a sufrir. Mira, el Diablo seguirá metiendo a algunos de ustedes en prisión para que sean puestos a prueba por completo, y sufrirán persecución por 10 días. Sé fiel hasta la muerte y yo te daré la corona de la vida."],
  ]],
  ["2:8", "”Escríbele al ángel de la congregación de Esmirna: Esto es lo que dice él, el Primero y el Último,", [
    [66, "1:13", "En medio de los candelabros vi a alguien como un hijo del hombre vestido con una túnica que le llegaba hasta los pies, y llevaba una banda de oro a la altura del pecho."],
    [66, "1:17", "Cuando lo vi, caí como muerto a sus pies. Y él puso su mano derecha sobre mí y me dijo: “No tengas miedo. Yo soy el Primero y el Último,"],
  ]],
  ["2:8", "el que estuvo muerto y volvió a vivir:", [
    [45, "14:9", "Porque Cristo murió y volvió a vivir con este fin: para ser Señor tanto de los muertos como de los vivos."],
  ]],
  ["2:9", "‘Conozco tu sufrimiento y pobreza, aunque eres rico.", [
    [47, "6:4", "Más bien, nos recomendamos como ministros de Dios en todo lo que hacemos: aguantando muchas pruebas, sufrimientos, momentos de necesidad, dificultades,"],
    [47, "6:10", "como si estuviéramos tristes, aunque siempre estamos felices; como si fuéramos pobres, aunque hacemos ricos a muchos; como si no tuviéramos nada, aunque lo tenemos todo."],
    [54, "6:18, 19", "Diles que hagan el bien, que sean ricos en buenas obras, que sean generosos y que estén dispuestos a compartir, y así ellos se conseguirán un tesoro, unos buenos cimientos para el futuro, para que logren aferrarse a la vida que realmente es vida."],
    [59, "2:5", "Escuchen, mis queridos hermanos. ¿No escogió Dios a los que son pobres desde el punto de vista del mundo para que fueran ricos en fe y herederos del Reino que él prometió a los que lo aman?"],
  ]],
  ["2:9", "También conozco la blasfemia de los que dicen ser judíos pero que en realidad no lo son; ellos son una sinagoga de Satanás.", [
    [66, "3:9", "Mira, haré que los de la sinagoga de Satanás —que dicen ser judíos y no lo son, sino que mienten— vengan y se inclinen a tus pies, y les haré saber que yo te he amado."],
  ]],
  ["2:10", "No tengas miedo de las cosas que vas a sufrir.", [
    [40, "10:28", "Y no teman a los que matan el cuerpo pero no pueden matar el alma. Más bien, teman al que puede destruir tanto el alma como el cuerpo en la Gehena."],
  ]],
  ["2:10", "Mira, el Diablo seguirá metiendo a algunos de ustedes en prisión para que sean puestos a prueba por completo, y sufrirán persecución por 10 días. Sé fiel hasta la muerte y yo te daré la corona de la vida.", [
    [45, "2:6, 7", "Y él le dará a cada uno lo que merece por sus obras: habrá vida eterna para los que buscan gloria, honra e incorrupción al aguantar haciendo lo que está bien;"],
    [55, "4:7, 8", "He peleado el noble combate, he terminado la carrera, me he mantenido en la fe. A partir de ahora está reservada para mí la corona de la justicia que el Señor, el justo juez, me dará como recompensa en ese día, pero no solo a mí, sino también a todos los que han esperado con ganas su manifestación."],
    [59, "1:12", "Feliz el hombre que sigue aguantando durante la prueba, porque, cuando sea aprobado, recibirá la corona de la vida que Jehová les prometió a los que continúan amándolo."],
    [66, "20:4", "Vi tronos, y a los que se sentaron en ellos se les dio autoridad para juzgar. Así es, vi las almas de los que habían sido ejecutados por el testimonio que dieron acerca de Jesús y por hablar de Dios, quienes no habían adorado ni a la bestia salvaje ni a su imagen y no habían recibido la marca ni en la frente ni en la mano. Estos llegaron a vivir y reinaron con el Cristo por 1.000 años."],
  ]],
  ["2:11", "El que tenga oídos, que oiga", [
    [66, "13:9", "Si alguien tiene oídos, que oiga."],
  ]],
  ["2:11", "lo que el espíritu les dice a las congregaciones: al que venza", [
    [62, "5:5", "¿Quién puede vencer al mundo? ¿No es el que tiene fe en que Jesús es el Hijo de Dios?"],
  ]],
  ["2:11", "jamás le hará daño la muerte segunda’.", [
    [66, "20:6", "Feliz y santo el que tiene parte en la primera resurrección; la muerte segunda no tiene autoridad sobre ellos, sino que serán sacerdotes de Dios y del Cristo, y reinarán con él por los 1.000 años."],
    [66, "20:14", "La muerte y la Tumba fueron arrojadas al lago de fuego. El lago de fuego representa la muerte segunda."],
    [66, "21:8", "Pero a los cobardes, a los que no tienen fe, a los que son sucios y repugnantes, a los asesinos, a los que son sexualmente inmorales, a los que practican el espiritismo, a los idólatras y a todos los mentirosos les espera el lago que arde con fuego y azufre, que representa la muerte segunda”."],
  ]],
  ["2:12", "”Escríbele al ángel de la congregación de Pérgamo: Esto es lo que dice el que tiene la espada de dos filos, larga y afilada:", [
    [66, "1:13", "En medio de los candelabros vi a alguien como un hijo del hombre vestido con una túnica que le llegaba hasta los pies, y llevaba una banda de oro a la altura del pecho."],
    [66, "1:16", "En la mano derecha tenía siete estrellas; de su boca salía una espada de dos filos, larga y afilada, y su rostro era como el sol cuando brilla con toda su fuerza."],
    [66, "19:15", "De la boca de él sale una espada larga y afilada para atacar a las naciones. Y las pastoreará con vara de hierro. Además, pisa las uvas en el lagar del furor de la ira de Dios, el Todopoderoso."],
  ]],
  ["2:13", "‘Sé dónde resides: ahí donde está el trono de Satanás. A pesar de eso, sigues aferrándote a mi nombre.", [
    [41, "13:9", "”Y ustedes, tengan cuidado. Los van a entregar a los tribunales locales y los van a golpear en las sinagogas y, por causa de mí, se les obligará a presentarse ante gobernadores y reyes. Eso les servirá de testimonio a ellos."],
    [66, "2:3", "Además, estás teniendo aguante, y has perseverado por causa de mi nombre, y no te has cansado."],
  ]],
  ["2:13", "Además, no renegaste de tu fe en mí", [
    [42, "12:8", "”Yo les digo que, si alguien se declara a mi favor delante de la gente, el Hijo del Hombre también se declarará a su favor delante de los ángeles de Dios."],
    [62, "2:23", "Todo el que niega al Hijo tampoco tiene al Padre. Pero el que reconoce al Hijo también tiene al Padre."],
  ]],
  ["2:13", "ni siquiera en los días de Antipas, mi testigo fiel,", [
    [44, "1:8", "Pero recibirán poder cuando el espíritu santo venga sobre ustedes. Y serán mis testigos en Jerusalén, en toda Judea y Samaria, y hasta la parte más lejana de la tierra”."],
  ]],
  ["2:13", "que fue asesinado", [
    [40, "24:9", "”Entonces los perseguirán y los matarán, y todas las naciones los odiarán por causa de mi nombre."],
  ]],
  ["2:14", "”’Pero tengo algunas cosas contra ti: que tienes ahí a los que se aferran a las enseñanzas de Balaam,", [
    [4, "31:16", "¡Miren! Ellas son las que, siguiendo las instrucciones de Balaam, hicieron que los israelitas fueran infieles a Jehová en el incidente de Peor y provocaron que todo el pueblo de Jehová sufriera el azote."],
    [61, "2:15", "Al abandonar el camino recto, han sido desviados. Han seguido el camino de Balaam hijo de Beor, que amó la paga de la maldad"],
    [65, "1:11", "¡Ay de ellos! Porque han seguido el camino de Caín; buscando una recompensa, se han lanzado al comportamiento equivocado de Balaam y han sido destruidos por hablar con rebeldía como Coré."],
  ]],
  ["2:14", "quien le enseñó a Balac", [
    [4, "22:4", "Así que Moab les dijo a los ancianos de Madián: “Ahora esta multitud devorará todo lo que nos rodea, tal como un toro devora la hierba del campo”. En aquel entonces, Balac hijo de Zipor era rey de Moab."],
  ]],
  ["2:14", "a tentar a los hijos de Israel para que comieran carne sacrificada a ídolos y cayeran en la inmoralidad sexual.", [
    [4, "25:1, 2", "Cuando Israel estaba viviendo en Sitim, el pueblo se puso a tener relaciones sexuales inmorales con las hijas de Moab. Y las mujeres invitaban al pueblo a los sacrificios de sus dioses, y el pueblo empezó a comer y a inclinarse ante los dioses de ellas."],
    [44, "15:28, 29", "Porque al espíritu santo y a nosotros nos ha parecido bien no imponerles más cargas aparte de estas cosas necesarias: que se abstengan de cosas sacrificadas a ídolos, de sangre, de animales estrangulados y de inmoralidad sexual. Si evitan por completo estas cosas, les irá bien. ¡Que tengan buena salud!”."],
    [49, "5:5", "Porque ustedes saben y entienden muy bien que nadie que sea sexualmente inmoral, nadie que sea impuro y nadie que sea codicioso —que es ser idólatra— tiene herencia en el Reino del Cristo y de Dios."],
  ]],
  ["2:15", "Igualmente, tú también tienes a los que se aferran a las enseñanzas de la secta de Nicolás.", [
    [61, "2:1", "Sin embargo, tal como hubo falsos profetas entre el pueblo, también habrá falsos maestros entre ustedes. Ellos introducirán a escondidas sectas destructivas, y hasta rechazarán al dueño que los compró, y así traerán sobre sí mismos una rápida destrucción."],
    [66, "2:6", "Pero tienes esto a tu favor: que odias las cosas que hace la secta de Nicolás, cosas que yo también odio."],
  ]],
  ["2:16", "Así que arrepiéntete. Si no lo haces, vendré pronto y guerrearé contra ellos con la espada larga de mi boca.", [
    [66, "1:13", "En medio de los candelabros vi a alguien como un hijo del hombre vestido con una túnica que le llegaba hasta los pies, y llevaba una banda de oro a la altura del pecho."],
    [66, "1:16", "En la mano derecha tenía siete estrellas; de su boca salía una espada de dos filos, larga y afilada, y su rostro era como el sol cuando brilla con toda su fuerza."],
  ]],
  ["2:17", "”’El que tenga oídos, que oiga lo que el espíritu les dice a las congregaciones:", [
    [66, "2:7", "El que tenga oídos, que oiga lo que el espíritu les dice a las congregaciones: al que venza le concederé comer del árbol de la vida, que está en el paraíso de Dios’."],
  ]],
  ["2:17", "al que venza", [
    [62, "5:5", "¿Quién puede vencer al mundo? ¿No es el que tiene fe en que Jesús es el Hijo de Dios?"],
    [66, "3:12", "”’Al que venza lo haré columna en el templo de mi Dios, y ya nunca saldrá de ahí. Sobre él escribiré el nombre de mi Dios, el nombre de la ciudad de mi Dios —la Nueva Jerusalén que baja del cielo, desde donde está mi Dios— y mi nuevo nombre."],
  ]],
  ["2:17", "le daré del maná escondido", [
    [2, "16:15", "Como los israelitas no sabían lo que era, cuando lo vieron empezaron a preguntarse: “¿Qué es eso?”. Moisés les dijo: “Es el pan que Jehová les ha dado para comer."],
    [2, "16:31", "La casa de Israel llamó maná a aquel pan. Era blanco como la semilla de cilantro y sabía a galletas de miel."],
    [19, "78:24", "Hizo llover maná una y otra vez para que comieran; les dio el grano del cielo."],
    [58, "9:4", "Allí había un incensario de oro y estaba el arca del pacto totalmente revestida de oro. Dentro de ella estaban la jarra de oro que contenía el maná, la vara de Aarón que echó brotes y las tablas del pacto,"],
  ]],
  ["2:18", "”Escríbele al ángel de la congregación de Tiatira:", [
    [44, "16:14", "Una mujer llamada Lidia —una vendedora de púrpura de la ciudad de Tiatira que adoraba a Dios— estaba escuchando. Y Jehová le abrió el corazón por completo para que prestara atención a las cosas que Pablo estaba diciendo."],
  ]],
  ["2:18", "Esto es lo que dice el Hijo de Dios, el que tiene los ojos como una llama de fuego", [
    [66, "19:12", "Sus ojos son una llama de fuego, y en su cabeza hay muchas coronas. Lleva un nombre escrito que solo él conoce, nadie más."],
  ]],
  ["2:18", "y los pies como el cobre refinado:", [
    [66, "1:13-15", "En medio de los candelabros vi a alguien como un hijo del hombre vestido con una túnica que le llegaba hasta los pies, y llevaba una banda de oro a la altura del pecho. Además, su cabeza y su cabello eran blancos como la lana blanca, como la nieve, y sus ojos eran como una llama de fuego. Sus pies eran como el cobre refinado cuando brilla en el horno, y su voz era como el sonido de muchas aguas."],
  ]],
  ["2:20", "”’Pero tengo algo contra ti: que toleras a esa mujer, Jezabel,", [
    [11, "16:31", "Y, por si no fuera suficiente con haber cometido los mismos pecados de Jeroboán hijo de Nebat, se casó con Jezabel hija de Etbaal, el rey de los sidonios, y se puso a servir a Baal y a inclinarse ante él."],
    [12, "9:22", "En cuanto Jehoram vio a Jehú, dijo: “¿Vienes en son de paz, Jehú?”. Pero él contestó: “¿Cómo puede haber paz mientras tu madre Jezabel siga con su prostitución y con todas sus hechicerías?”."],
  ]],
  ["2:20", "que dice ser profetisa y engaña con sus enseñanzas a mis esclavos para que caigan en la inmoralidad sexual", [
    [46, "5:11", "Pero ahora les escribo que dejen de relacionarse con cualquiera que, pese a ser llamado hermano, sea sexualmente inmoral, codicioso, idólatra, injuriador, borracho o extorsionador. Ni siquiera coman con esa persona."],
    [48, "5:19", "Ahora bien, las obras de la carne son evidentes, y son la inmoralidad sexual, la impureza, la conducta descarada,"],
    [49, "5:5", "Porque ustedes saben y entienden muy bien que nadie que sea sexualmente inmoral, nadie que sea impuro y nadie que sea codicioso —que es ser idólatra— tiene herencia en el Reino del Cristo y de Dios."],
  ]],
  ["2:23", "A los hijos de ella los mataré con una plaga mortal. Así todas las congregaciones sabrán que yo soy el que examina los pensamientos más íntimos y los corazones. Y a cada uno de ustedes le pagaré según sus hechos.", [
    [66, "22:12", "”‘¡Escucha! Vengo pronto, y traigo conmigo la recompensa que voy a dar, para pagarle a cada uno según sus hechos."],
  ]],
  ["2:24", "”’Pero al resto de ustedes que están en Tiatira, todos los que no siguen estas enseñanzas, los que no llegaron a conocer las llamadas “cosas profundas de Satanás”,", [
    [43, "8:44", "Ustedes son hijos de su padre, el Diablo, y quieren cumplir los deseos de su padre. Él en sus comienzos fue un asesino. No se mantuvo fiel a la verdad porque no hay verdad en él. Cada vez que dice una mentira, habla de acuerdo con su forma de ser, porque es un mentiroso y el padre de la mentira."],
  ]],
  ["2:25", "Eso sí, aférrense a lo que tienen hasta que yo venga.", [
    [66, "3:11", "Vengo pronto. Sigue aferrándote a lo que tienes para que nadie te quite tu corona."],
  ]],
  ["2:26", "Al que venza y se mantenga en mis caminos hasta el fin le daré autoridad sobre las naciones,", [
    [19, "2:8, 9", "Pídemelo, y te daré naciones como herencia y los confines de la tierra como propiedad. Las quebrarás con un cetro de hierro y las harás pedazos como a una vasija de barro”."],
    [40, "19:28", "Jesús les dijo: “Les aseguro que, cuando llegue el tiempo de hacerlo todo nuevo y el Hijo del Hombre se siente en su trono glorioso, ustedes, los que me han seguido, se sentarán en 12 tronos y juzgarán a las 12 tribus de Israel."],
    [42, "22:28-30", "”Ahora bien, ustedes son los que en mis pruebas se han mantenido a mi lado. Y yo hago un pacto con ustedes para un reino, así como mi Padre ha hecho un pacto conmigo, para que coman y beban a mi mesa en mi Reino y se sienten en tronos para juzgar a las 12 tribus de Israel."],
    [66, "3:21", "Al que venza le concederé sentarse conmigo en mi trono, así como yo vencí y me senté con mi Padre en su trono."],
    [66, "20:4", "Vi tronos, y a los que se sentaron en ellos se les dio autoridad para juzgar. Así es, vi las almas de los que habían sido ejecutados por el testimonio que dieron acerca de Jesús y por hablar de Dios, quienes no habían adorado ni a la bestia salvaje ni a su imagen y no habían recibido la marca ni en la frente ni en la mano. Estos llegaron a vivir y reinaron con el Cristo por 1.000 años."],
  ]],
  ["2:27", "así como yo he recibido autoridad de mi Padre. Y él pastoreará a la gente con vara de hierro,", [
    [66, "12:5", "Ella dio a luz un hijo, un varón, que pastoreará a todas las naciones con vara de hierro. Entonces el hijo fue arrebatado y llevado a Dios y a su trono."],
    [66, "19:15", "De la boca de él sale una espada larga y afilada para atacar a las naciones. Y las pastoreará con vara de hierro. Además, pisa las uvas en el lagar del furor de la ira de Dios, el Todopoderoso."],
  ]],
  ["2:28", "También le daré la estrella de la mañana.", [
    [66, "22:16", "”‘Yo, Jesús, envié a mi ángel para darles testimonio a ustedes de estas cosas para el bien de las congregaciones. Yo soy la raíz y la descendencia de David y la brillante estrella de la mañana’”."],
  ]],
  ["3:1", "”Escríbele al ángel de la congregación de Sardis: Esto es lo que dice el que tiene los siete espíritus de Dios", [
    [66, "1:4", "De Juan a las siete congregaciones que están en la provincia de Asia: Que reciban bondad inmerecida y paz de parte de “aquel que es y que era y que viene”, de parte de los siete espíritus que están delante de su trono"],
    [66, "4:5", "Del trono salían relámpagos, voces y truenos; y había siete lámparas de fuego encendidas delante del trono. Estas representan a los siete espíritus de Dios."],
  ]],
  ["3:1", "y las siete estrellas:", [
    [66, "1:13", "En medio de los candelabros vi a alguien como un hijo del hombre vestido con una túnica que le llegaba hasta los pies, y llevaba una banda de oro a la altura del pecho."],
    [66, "1:16", "En la mano derecha tenía siete estrellas; de su boca salía una espada de dos filos, larga y afilada, y su rostro era como el sol cuando brilla con toda su fuerza."],
  ]],
  ["3:1", "‘Conozco tus hechos y sé que tienes fama de estar vivo, pero estás muerto.", [
    [59, "2:26", "Así es, igual que el cuerpo sin espíritu está muerto, la fe sin obras está muerta."],
  ]],
  ["3:2", "Sé vigilante", [
    [42, "21:34", "”Pero vigílense a ustedes mismos para que su corazón nunca llegue a estar abrumado por comer en exceso y beber en exceso y por las preocupaciones de la vida, y de repente ese día los tome por sorpresa"],
    [49, "5:15", "Así que tengan muchísimo cuidado de no comportarse como tontos, sino como sabios,"],
    [52, "5:6", "Por lo tanto, no nos durmamos como hacen los demás. Quedémonos despiertos y mantengamos nuestro buen juicio."],
  ]],
  ["3:3", "Por lo tanto, acuérdate siempre de lo que recibiste y oíste. No dejes de obedecerlo, y arrepiéntete.", [
    [47, "7:11", "¡Fíjense en el gran efecto que ha tenido en ustedes la tristeza que le agrada a Dios! Ha hecho que ustedes limpien su nombre, que se indignen, que tengan temor, que sientan un deseo sincero, que pongan empeño, que corrijan el mal cometido. En este asunto han demostrado ser puros en todo sentido."],
  ]],
  ["3:3", "De hecho, si no te despiertas, vendré como un ladrón", [
    [66, "16:15", "“¡Escucha! Vengo como un ladrón. Feliz el que se mantiene despierto y con la ropa puesta, para que no ande desnudo y la gente vea su vergüenza”."],
  ]],
  ["3:3", "y de ninguna manera sabrás a qué hora voy a llegar.", [
    [40, "24:42", "Así que estén siempre vigilantes, porque no saben en qué día viene su Señor."],
    [42, "12:37", "¡Felices los esclavos a quienes el amo encuentre vigilando cuando venga! Les aseguro que él se vestirá para servir, los hará sentarse a la mesa y se acercará a servirles."],
    [42, "12:39", "Tengan en cuenta esto: si el dueño de una casa supiera a qué hora va a venir el ladrón, no dejaría que se metiera en su casa."],
  ]],
  ["3:4", "”’Pero en Sardis tienes a algunos que no contaminaron sus ropas,", [
    [59, "1:27", "Desde el punto de vista de nuestro Dios y Padre, la forma de adoración pura y sin contaminar es esta: cuidar de los huérfanos y de las viudas en sus dificultades y mantenerse sin mancha del mundo."],
  ]],
  ["3:4", "y caminarán conmigo con ropas blancas,", [
    [66, "6:11", "A todos ellos se les dio una túnica larga blanca. También se les dijo que descansaran un poco más, hasta que se completara el número de sus compañeros esclavos y de sus hermanos que estaban a punto de ser asesinados como ellos lo habían sido."],
  ]],
  ["3:5", "El que venza", [
    [62, "5:4", "porque todo el que ha nacido de Dios vence al mundo. Y esta es la victoria que ha vencido al mundo: nuestra fe."],
  ]],
  ["3:5", "irá vestido así, con ropas blancas,", [
    [66, "4:4", "Alrededor del trono había 24 tronos, y en estos tronos vi sentados a 24 ancianos. Llevaban ropas blancas y una corona de oro en la cabeza."],
    [66, "19:8", "Así es, a ella se le ha concedido ir vestida de lino de calidad, resplandeciente y limpio, ya que el lino de calidad representa los actos justos de los santos”."],
  ]],
  ["3:5", "y jamás borraré su nombre del libro de la vida,", [
    [50, "4:3", "Y a ti, que eres un colaborador de verdad, también te pido que sigas ayudando a estas mujeres que se han esforzado a favor de las buenas noticias junto conmigo y con Clemente y también con el resto de mis colaboradores, quienes tienen su nombre escrito en el libro de la vida."],
  ]],
  ["3:5", "sino que reconoceré su nombre delante de mi Padre y delante de sus ángeles.", [
    [42, "12:8", "”Yo les digo que, si alguien se declara a mi favor delante de la gente, el Hijo del Hombre también se declarará a su favor delante de los ángeles de Dios."],
  ]],
  ["3:7", "”Escríbele al ángel de la congregación de Filadelfia: Esto es lo que dice el que es santo,", [
    [43, "6:69", "Nosotros hemos creído y sabemos que tú eres el Santo de Dios”."],
    [58, "7:26", "Porque necesitamos un sumo sacerdote como él: leal, inocente, incontaminado, separado de los pecadores y elevado por encima de los cielos."],
  ]],
  ["3:7", "el que es verdadero,", [
    [66, "3:14", "”Escríbele al ángel de la congregación de Laodicea: Esto es lo que dice el Amén, el testigo fiel y verdadero, el principio de la creación de Dios:"],
    [66, "19:11", "Vi el cielo abierto; y en esto apareció un caballo blanco. Su jinete se llama Fiel y Verdadero, y juzga y guerrea con justicia."],
  ]],
  ["3:7", "el que tiene la llave de David,", [
    [23, "22:22", "Pondré la llave de la casa de David sobre su hombro. Él abrirá y nadie cerrará; él cerrará y nadie abrirá."],
    [42, "1:32", "Él será grande y será llamado Hijo del Altísimo. Y Jehová Dios le dará el trono de David su padre,"],
  ]],
  ["3:8", "‘Conozco tus hechos. (Mira, he puesto ante ti una puerta abierta,", [
    [46, "16:9", "porque se me ha abierto una puerta grande para trabajar más, pero hay muchos enemigos."],
    [47, "2:12", "Ahora bien, cuando llegué a Troas para anunciar las buenas noticias acerca del Cristo y se me abrió una puerta en la obra del Señor,"],
  ]],
  ["3:9", "Mira, haré que los de la sinagoga de Satanás —que dicen ser judíos y no lo son,", [
    [45, "2:28", "Porque no es judío el que lo es exteriormente ni es la circuncisión algo externo, en el cuerpo."],
    [66, "2:9", "‘Conozco tu sufrimiento y pobreza, aunque eres rico. También conozco la blasfemia de los que dicen ser judíos pero que en realidad no lo son; ellos son una sinagoga de Satanás."],
  ]],
  ["3:10", "Como guardaste las palabras acerca de mi aguante,", [
    [42, "8:15", "Las que cayeron en la tierra buena son los que, después de oír la palabra con un corazón sincero y bueno, la retienen y dan fruto con aguante."],
    [42, "21:19", "Con su aguante salvarán su vida."],
    [55, "2:12", "si seguimos aguantando, también reinaremos con él; si lo negamos, él también nos negará;"],
    [58, "10:36", "Porque ustedes necesitan aguantar para que, cuando hayan hecho la voluntad de Dios, reciban lo que él ha prometido."],
    [58, "12:3", "Sí, piensen detenidamente en el que aguantó tantas palabras hostiles de parte de los pecadores que actuaban en contra de sus propios intereses, para que no se cansen ni se rindan."],
  ]],
  ["3:10", "yo también te guardaré en la hora de prueba,", [
    [53, "3:3", "Pero el Señor es fiel y él los fortalecerá y los protegerá del Maligno."],
  ]],
  ["3:11", "Vengo pronto.", [
    [66, "2:16", "Así que arrepiéntete. Si no lo haces, vendré pronto y guerrearé contra ellos con la espada larga de mi boca."],
  ]],
  ["3:11", "Sigue aferrándote a lo que tienes para que nadie te quite tu corona.", [
    [59, "1:12", "Feliz el hombre que sigue aguantando durante la prueba, porque, cuando sea aprobado, recibirá la corona de la vida que Jehová les prometió a los que continúan amándolo."],
    [66, "2:10", "No tengas miedo de las cosas que vas a sufrir. Mira, el Diablo seguirá metiendo a algunos de ustedes en prisión para que sean puestos a prueba por completo, y sufrirán persecución por 10 días. Sé fiel hasta la muerte y yo te daré la corona de la vida."],
  ]],
  ["3:12", "”’Al que venza lo haré columna en el templo de mi Dios, y ya nunca saldrá de ahí. Sobre él escribiré el nombre de mi Dios, el nombre de la ciudad de mi Dios", [
    [66, "22:3, 4", "Y ya no habrá ninguna maldición, sino que el trono de Dios y del Cordero estará en la ciudad. Y sus esclavos le darán servicio sagrado, verán su rostro y tendrán el nombre de él en la frente."],
  ]],
  ["3:12", "—la Nueva Jerusalén", [
    [58, "12:22", "Pero ustedes se han acercado a un monte Sion y a una ciudad del Dios vivo —la Jerusalén celestial—, a miríadas de ángeles"],
    [66, "21:2", "También vi la santa ciudad, la Nueva Jerusalén, bajando del cielo, desde donde está Dios. Y estaba preparada como una novia arreglada para su esposo."],
  ]],
  ["3:12", "que baja del cielo, desde donde está mi Dios— y mi nuevo nombre.", [
    [66, "14:1", "Entonces vi al Cordero de pie en el monte Sion, y con él 144.000 que llevan escritos en la frente el nombre de él y el nombre de su Padre."],
    [66, "19:12", "Sus ojos son una llama de fuego, y en su cabeza hay muchas coronas. Lleva un nombre escrito que solo él conoce, nadie más."],
  ]],
  ["3:14", "”Escríbele al ángel de la congregación de Laodicea:", [
    [51, "4:16", "Después de leer esta carta, hagan que también se lea en la congregación de los laodicenses, y ustedes lean la que se envió a Laodicea."],
  ]],
  ["3:14", "Esto es lo que dice el Amén,", [
    [47, "1:20", "Porque, sin importar cuántas sean las promesas de Dios, estas han llegado a ser sí mediante él. Por eso, también decimos el amén a Dios mediante él, y así él recibe gloria por medio de nosotros."],
  ]],
  ["3:14", "el testigo fiel y verdadero,", [
    [43, "1:14", "La Palabra llegó a ser carne y vivió entre nosotros, y vimos su gloria, una gloria como la que le corresponde a un hijo unigénito de parte de su padre. Y estaba lleno de favor divino y verdad."],
    [43, "18:37", "Así que Pilato le preguntó: “¿O sea, que tú eres rey?”. Jesús le contestó: “Sí, tú mismo estás diciendo que yo soy rey. Para esto he nacido y para esto he venido al mundo: para dar testimonio de la verdad. Todo el que está de parte de la verdad escucha mi voz”."],
    [54, "6:13", "Delante de Dios, quien mantiene todo con vida, y de Cristo Jesús, quien como testigo hizo una excelente declaración pública ante Poncio Pilato, te ordeno"],
    [66, "1:5", "y de parte de Jesucristo, el Testigo Fiel, el Primogénito de los muertos y el Gobernante de los reyes de la tierra. Al que nos ama y nos liberó de nuestros pecados por medio de su propia sangre"],
    [66, "19:11", "Vi el cielo abierto; y en esto apareció un caballo blanco. Su jinete se llama Fiel y Verdadero, y juzga y guerrea con justicia."],
  ]],
  ["3:14", "el principio de la creación de Dios:", [
    [20, "8:22", "Jehová me produjo como el principio de su actividad, el primero de sus logros de hace mucho tiempo."],
    [51, "1:15", "Él es la imagen del Dios invisible, el primogénito de toda la creación;"],
  ]],
  ["3:16", "Pero, como eres tibio —ni caliente", [
    [47, "9:2", "porque conozco su buena disposición y presumo de ella ante los macedonios diciendo que Acaya está lista para ayudar desde hace un año. Es más, el entusiasmo de ustedes ha motivado a la mayoría de ellos."],
  ]],
  ["3:16", "ni frío—,", [
    [20, "25:13", "Como el frescor de la nieve en el día de la cosecha, así es el mensajero fiel para los que lo enviaron, ya que él reanima a su señor."],
  ]],
  ["3:17", "Tú dices “soy rico,", [
    [28, "12:8", "Efraín siempre dice: ‘La verdad es que me he hecho rico; he encontrado riquezas. Y en todo mi duro trabajo no verán nada malo ni pecado’."],
  ]],
  ["3:18", "Por eso te aconsejo que me compres oro refinado por el fuego para que te hagas rico, ropas blancas para que vayas vestido y no quede a la vista la vergüenza de tu desnudez,", [
    [66, "16:15", "“¡Escucha! Vengo como un ladrón. Feliz el que se mantiene despierto y con la ropa puesta, para que no ande desnudo y la gente vea su vergüenza”."],
  ]],
  ["3:18", "y pomada para los ojos para que te la apliques", [
    [19, "19:8", "Las órdenes de Jehová son justas, llenan de alegría el corazón. Los mandamientos de Jehová son limpios, iluminan los ojos."],
  ]],
  ["3:18", "y puedas ver.", [
    [54, "6:17-19", "Dales estas instrucciones a los que son ricos en este sistema: que no se crean superiores y que no pongan su esperanza en las riquezas inseguras, sino en Dios, que nos suministra abundantemente todo lo que disfrutamos. Diles que hagan el bien, que sean ricos en buenas obras, que sean generosos y que estén dispuestos a compartir, y así ellos se conseguirán un tesoro, unos buenos cimientos para el futuro, para que logren aferrarse a la vida que realmente es vida."],
  ]],
  ["3:19", "”’Yo corrijo y disciplino a todos a los que les tengo cariño.", [
    [20, "3:12", "porque Jehová corrige a quienes ama, como hace un padre con un hijo querido."],
  ]],
  ["3:19", "Así que demuestra entusiasmo y arrepiéntete.", [
    [66, "2:5", "”’Por lo tanto, recuerda desde dónde has caído, arrepiéntete y haz las cosas que hacías al principio. Si no, vendré y te quitaré tu candelabro de su lugar, a menos que te arrepientas."],
    [66, "3:3", "Por lo tanto, acuérdate siempre de lo que recibiste y oíste. No dejes de obedecerlo, y arrepiéntete. De hecho, si no te despiertas, vendré como un ladrón y de ninguna manera sabrás a qué hora voy a llegar."],
  ]],
  ["3:21", "Al que venza", [
    [62, "5:4", "porque todo el que ha nacido de Dios vence al mundo. Y esta es la victoria que ha vencido al mundo: nuestra fe."],
    [66, "12:11", "Ellos lo vencieron gracias a la sangre del Cordero y gracias al mensaje que proclamaron, y no amaron su vida ni siquiera al enfrentarse a la muerte."],
  ]],
  ["3:21", "le concederé sentarse conmigo en mi trono,", [
    [40, "19:28", "Jesús les dijo: “Les aseguro que, cuando llegue el tiempo de hacerlo todo nuevo y el Hijo del Hombre se siente en su trono glorioso, ustedes, los que me han seguido, se sentarán en 12 tronos y juzgarán a las 12 tribus de Israel."],
    [42, "22:28-30", "”Ahora bien, ustedes son los que en mis pruebas se han mantenido a mi lado. Y yo hago un pacto con ustedes para un reino, así como mi Padre ha hecho un pacto conmigo, para que coman y beban a mi mesa en mi Reino y se sienten en tronos para juzgar a las 12 tribus de Israel."],
    [66, "2:26", "Al que venza y se mantenga en mis caminos hasta el fin le daré autoridad sobre las naciones,"],
  ]],
  ["3:21", "así como yo vencí y me senté", [
    [58, "10:12", "Pero este hombre ofreció un solo sacrificio para siempre por los pecados y se sentó a la derecha de Dios,"],
  ]],
  ["4:2", "Después de eso, enseguida llegué a estar bajo la influencia del espíritu. Y entonces vi un trono en el cielo, y alguien estaba sentado en el trono.", [
    [11, "22:19", "Y Micaya dijo: “Escucha ahora las palabras de Jehová. Vi a Jehová sentado en su trono y a todo el ejército de los cielos de pie junto a él, a su derecha y a su izquierda."],
    [23, "6:1", "En el año en que murió el rey Uzías, vi a Jehová sentado en un trono alto y elevado, y las faldas de su túnica llenaban el templo."],
    [26, "1:26, 27", "Sobre la plataforma que estaba por encima de sus cabezas, había algo así como una piedra de zafiro, que parecía un trono. Sentado en el trono, en lo alto, había alguien que parecía un ser humano. Vi algo reluciendo como el electro, como un fuego que salía desde lo que parecía ser su cintura y hacia arriba; y, de su cintura hacia abajo, vi algo parecido al fuego. Alrededor de él había un resplandor"],
    [27, "7:9", "”Seguí mirando hasta que se colocaron tronos y el Anciano de Días se sentó. Su ropa era blanca como la nieve, y su cabello era como la lana limpia. Su trono eran llamas de fuego, y las ruedas eran un fuego ardiente."],
    [44, "7:55", "Pero él, lleno de espíritu santo, miró al cielo y vio la gloria de Dios y a Jesús de pie a la derecha de Dios,"],
  ]],
  ["4:3", "El que estaba sentado tenía la apariencia del jaspe", [
    [66, "21:10, 11", "Así que, por medio del espíritu, me llevó a una montaña grande y alta, y me mostró la santa ciudad de Jerusalén, que bajaba del cielo, desde donde está Dios, y que tenía la gloria de Dios. Su brillo era como el de una piedra preciosísima, como jaspe con destellos cristalinos."],
  ]],
  ["4:3", "y del sardio, y alrededor del trono había un arcoíris que parecía una esmeralda.", [
    [62, "1:5", "Este es el mensaje que oímos de él y que les estamos anunciando: Dios es luz y en él no hay oscuridad alguna."],
  ]],
  ["4:4", "Alrededor del trono había 24 tronos, y en estos tronos vi sentados a 24 ancianos.", [
    [66, "4:10", "los 24 ancianos caen delante del que está sentado en el trono y adoran al que vive para siempre jamás. Arrojando sus coronas delante del trono, dicen:"],
    [66, "5:8", "Cuando tomó el rollo, los cuatro seres vivientes y los 24 ancianos cayeron delante del Cordero. Cada uno tenía un arpa y tazones de oro llenos de incienso. (El incienso representa las oraciones de los santos)."],
    [66, "11:16", "Los 24 ancianos que estaban sentados en sus tronos delante de Dios cayeron rostro a tierra y adoraron a Dios."],
    [66, "19:4", "Los 24 ancianos y los cuatro seres vivientes cayeron de rodillas y adoraron a Dios, que está sentado en el trono, y dijeron: “¡Amén! ¡Alaben a Jah!”."],
  ]],
  ["4:5", "Del trono salían relámpagos,", [
    [26, "1:13", "Los seres vivientes parecían brasas ardientes, y algo parecido a antorchas brillantes se movía hacia atrás y hacia adelante entre los seres vivientes, y del fuego salían rayos."],
  ]],
  ["4:5", "voces y truenos;", [
    [2, "19:16", "Y el tercer día por la mañana hubo truenos y relámpagos. Había una nube densa sobre la montaña y se oía un sonido de cuerno muy fuerte. Toda la gente que estaba en el campamento empezó a temblar."],
  ]],
  ["4:5", "y había siete lámparas de fuego encendidas delante del trono. Estas representan a los siete espíritus de Dios.", [
    [66, "1:4", "De Juan a las siete congregaciones que están en la provincia de Asia: Que reciban bondad inmerecida y paz de parte de “aquel que es y que era y que viene”, de parte de los siete espíritus que están delante de su trono"],
    [66, "5:6", "En medio del trono y de los cuatro seres vivientes y en medio de los ancianos, vi de pie un cordero que parecía haber sido sacrificado. Tenía siete cuernos y siete ojos. (Los ojos representan los siete espíritus de Dios que han sido enviados por toda la tierra)."],
  ]],
  ["4:6", "Delante del trono había una especie de mar de vidrio,", [
    [2, "30:18", "“Haz una fuente para lavarse y hazle una base. Las dos serán de cobre. Pon la fuente entre la tienda de reunión y el altar, y llénala de agua."],
    [11, "7:23", "Entonces hizo el Mar de metal fundido. Era circular, medía 10 codos de borde a borde, tenía 5 codos de alto y se necesitaba un cordón de 30 codos para rodearlo."],
  ]],
  ["4:6", "En medio del trono y alrededor del trono había cuatro seres vivientes", [
    [26, "1:5-10", "Y dentro de él había algo parecido a cuatro seres vivientes, y todos ellos tenían el aspecto de un ser humano. Cada uno tenía cuatro caras y cuatro alas. Sus pies eran rectos, y las plantas de sus pies eran como las de un ternero. Estos brillaban como cobre pulido. En los cuatro lados tenían manos humanas bajo sus alas, y los cuatro tenían caras y alas. Sus alas se tocaban unas a otras. Cuando ellos avanzaban, no giraban; cada uno iba hacia adelante. Este era el aspecto de sus caras: cada uno de los cuatro tenía una cara de hombre con una cara de león a la derecha y una cara de toro a la izquierda. Y cada uno de los cuatro tenía una cara de águila."],
  ]],
  ["4:7", "El primer ser viviente parecía un león,", [
    [20, "28:1", "Los malvados huyen cuando nadie los persigue, pero los justos se sienten tan confiados como un león."],
    [23, "31:4", "Porque esto es lo que me ha dicho Jehová: “Tal como el león, un león joven y fuerte, gruñe sobre su presa cuando todo un grupo de pastores se junta para ahuyentarlo, y no se aterroriza por sus voces ni se asusta por el alboroto que hacen, así Jehová de los ejércitos bajará para guerrear por el monte Sion y su colina."],
  ]],
  ["4:7", "el segundo ser viviente parecía un toro joven,", [
    [18, "39:9-11", "¿Acaso un toro salvaje va a querer servirte? ¿Pasará la noche en tu establo? ¿Mantendrás con una soga a un toro salvaje en el surco o te seguirá él para arar el valle? ¿Confiarás en su enorme fuerza y dejarás que te haga el trabajo pesado?"],
    [66, "6:3", "Cuando el Cordero abrió el segundo sello, oí decir al segundo ser viviente: “¡Adelante!”."],
  ]],
  ["4:7", "el tercer ser viviente", [
    [66, "6:5", "Cuando el Cordero abrió el tercer sello, oí decir al tercer ser viviente: “¡Adelante!”. Y vi entonces un caballo negro. Su jinete tenía en la mano una balanza."],
  ]],
  ["4:7", "tenía la cara parecida a la de un hombre y el cuarto ser viviente", [
    [66, "6:7", "Cuando el Cordero abrió el cuarto sello, oí la voz del cuarto ser viviente decir: “¡Adelante!”."],
  ]],
  ["4:7", "parecía un águila en vuelo.", [
    [18, "39:27", "¿O es por orden tuya que el águila se eleva y construye su nido en lo alto?"],
    [18, "39:29", "Desde allí busca alimento; sus ojos miran muy lejos, en la distancia."],
    [26, "1:10", "Este era el aspecto de sus caras: cada uno de los cuatro tenía una cara de hombre con una cara de león a la derecha y una cara de toro a la izquierda. Y cada uno de los cuatro tenía una cara de águila."],
  ]],
  ["4:8", "Cada uno de los cuatro seres vivientes tenía seis alas, que estaban llenas de ojos por fuera y por dentro.", [
    [26, "10:9", "Mientras miraba, vi cuatro ruedas al lado de los querubines, una rueda al lado de cada querubín, y las ruedas parecían brillar como el crisólito."],
    [26, "10:12", "Su cuerpo entero, su espalda, sus manos y sus alas, así como las ruedas, las ruedas de los cuatro, estaban llenos de ojos todo alrededor."],
  ]],
  ["4:8", "Y constantemente, día y noche, dicen: “Santo, santo, santo es Jehová", [
    [23, "6:2, 3", "Había serafines de pie por encima de él; cada uno tenía seis alas. Cada uno se cubría el rostro con dos alas, con otras dos se cubría los pies y con las otras dos volaba. Y con voz fuerte se decían uno a otro: “Santo, santo, santo es Jehová de los ejércitos. Toda la tierra está llena de su gloria”."],
  ]],
  ["4:8", "Dios, el Todopoderoso, que era y que es y que viene”.", [
    [66, "1:4", "De Juan a las siete congregaciones que están en la provincia de Asia: Que reciban bondad inmerecida y paz de parte de “aquel que es y que era y que viene”, de parte de los siete espíritus que están delante de su trono"],
  ]],
  ["4:9", "Cada vez que los seres vivientes le dan gloria, honra y gracias al que está sentado en el trono, al que vive para siempre jamás,", [
    [19, "90:2", "Antes de que nacieran las montañas o produjeras la tierra y el terreno productivo, desde siempre y para siempre, tú eres Dios."],
    [27, "12:7", "Luego oí hablar al hombre vestido de lino que estaba sobre las aguas del río. Él levantó su mano derecha y su mano izquierda hacia los cielos y juró por el que vive para siempre: “Pasará un tiempo fijado, tiempos fijados y la mitad de un tiempo. Y, cuando se termine de destruir el poder del pueblo santo, todas estas cosas finalizarán”."],
  ]],
  ["4:10", "los 24 ancianos", [
    [66, "5:8", "Cuando tomó el rollo, los cuatro seres vivientes y los 24 ancianos cayeron delante del Cordero. Cada uno tenía un arpa y tazones de oro llenos de incienso. (El incienso representa las oraciones de los santos)."],
  ]],
  ["4:11", "“Jehová nuestro Dios, tú mereces recibir la gloria,", [
    [40, "5:16", "De la misma manera, hagan brillar su luz a la vista de la gente. Que vean sus buenas obras y así le den gloria al Padre de ustedes que está en los cielos."],
    [66, "14:7", "Decía con voz fuerte: “Teman a Dios y denle gloria, porque ha llegado la hora de su juicio. Así que adoren al que hizo el cielo, la tierra, el mar y los manantiales”."],
  ]],
  ["4:11", "la honra", [
    [66, "19:10", "Ante esto, caí a sus pies para adorarlo. Pero él me dijo: “¡Cuidado! ¡No hagas eso! Yo solo soy un esclavo como tú y tus hermanos, que tienen la misión de dar testimonio acerca de Jesús. ¡Adora a Dios! Porque el testimonio acerca de Jesús es lo que inspira las profecías”."],
  ]],
  ["4:11", "y el poder,", [
    [66, "5:13", "Y oí que todas las criaturas que hay en el cielo, en la tierra, debajo de la tierra y en el mar —todo lo que hay en ellos— decían: “Que el que está sentado en el trono y el Cordero reciban la bendición, la honra, la gloria y el poder para siempre jamás”."],
    [66, "7:12", "Dijeron: “¡Amén! Que nuestro Dios reciba la alabanza, la gloria, la sabiduría, las expresiones de gratitud, la honra, el poder y la fuerza para siempre jamás. Amén”."],
    [66, "11:17", "Dijeron: “Te damos las gracias, Jehová Dios —el Todopoderoso, el que es y que era—, porque has asumido tu gran poder y has empezado a reinar."],
    [66, "12:10", "Y oí una voz fuerte en el cielo, que decía: “¡Ahora se han hecho realidad la salvación, el poder y el Reino de nuestro Dios, y la autoridad de su Cristo! Porque ha sido arrojado hacia abajo el acusador de nuestros hermanos, que los acusa día y noche delante de nuestro Dios."],
  ]],
  ["4:11", "porque tú creaste todas las cosas,", [
    [66, "10:6", "y juró por el que vive para siempre jamás, el que creó el cielo y lo que hay en él, la tierra y lo que hay en ella, y el mar y lo que hay en él. Dijo: “Ya no habrá más demora."],
  ]],
  ["5:1", "En la mano derecha del que estaba sentado en el trono", [
    [66, "4:2, 3", "Después de eso, enseguida llegué a estar bajo la influencia del espíritu. Y entonces vi un trono en el cielo, y alguien estaba sentado en el trono. El que estaba sentado tenía la apariencia del jaspe y del sardio, y alrededor del trono había un arcoíris que parecía una esmeralda."],
  ]],
  ["5:5", "Pero uno de los ancianos me dijo: “No llores más. Mira, el León de la tribu de Judá,", [
    [1, "49:9, 10", "Judá es un cachorro de león. Tú, hijo mío, subirás desde donde tienes la presa. Él se ha agachado y se ha estirado como un león. ¿Y quién se atreve a despertar a un león? El cetro no se apartará de Judá, ni el bastón de mando se apartará de entre sus pies, hasta que venga Siló, y a él le pertenecerá la obediencia de los pueblos."],
    [58, "7:14", "Y está claro que nuestro Señor era descendiente de Judá, y Moisés no dijo que habría sacerdotes de esa tribu."],
  ]],
  ["5:5", "la raíz", [
    [23, "11:1", "Del tocón de Jesé crecerá una ramita, y un brote de sus raíces dará fruto."],
    [23, "11:10", "Ese día la raíz de Jesé se levantará como una señal para los pueblos. Las naciones acudirán a él en busca de guía, y su lugar de descanso llegará a ser glorioso."],
    [45, "15:12", "También Isaías dice: “Aparecerá la raíz de Jesé, el que viene para gobernar a las naciones; las naciones pondrán su esperanza en él”."],
  ]],
  ["5:5", "de David,", [
    [10, "7:8", "Ahora dile a mi siervo David: ‘Esto es lo que dice Jehová de los ejércitos: “Yo te saqué de los campos de pasto, donde andabas detrás del rebaño, para que llegaras a ser líder de mi pueblo Israel."],
    [10, "7:12", "Cuando tus días lleguen a su fin y descanses con tus antepasados, yo levantaré después de ti a tu descendencia, a tu propio hijo, y estableceré con firmeza su reino."],
    [66, "22:16", "”‘Yo, Jesús, envié a mi ángel para darles testimonio a ustedes de estas cosas para el bien de las congregaciones. Yo soy la raíz y la descendencia de David y la brillante estrella de la mañana’”."],
  ]],
  ["5:5", "ha vencido.", [
    [43, "16:33", "Les he dicho estas cosas para que tengan paz por medio de mí. En el mundo van a tener sufrimientos. Pero ¡sean valientes!, que yo he vencido al mundo”."],
  ]],
  ["5:6", "En medio del trono y de los cuatro seres vivientes y en medio de los ancianos,", [
    [49, "1:22", "Él también sometió todas las cosas bajo sus pies y lo hizo cabeza sobre todas las cosas relacionadas con la congregación,"],
  ]],
  ["5:6", "vi de pie un cordero", [
    [23, "53:7", "Fue oprimido y dejó que lo maltrataran, pero él no abría la boca. Fue llevado como oveja al matadero, como una oveja que se queda callada ante sus esquiladores, y él no abría la boca."],
    [43, "1:29", "Al día siguiente, Juan vio a Jesús viniendo hacia él y dijo: “¡Miren, el Cordero de Dios que quita el pecado del mundo!"],
    [60, "1:19", "Más bien, fue con sangre valiosa, como la de un cordero sin ningún defecto ni mancha, la sangre de Cristo."],
  ]],
  ["5:6", "que parecía haber sido sacrificado.", [
    [43, "19:30", "Cuando Jesús tomó el vino agrio, dijo: “¡Se ha cumplido!”. Luego inclinó la cabeza y entregó su espíritu."],
    [66, "5:12", "y decían con voz fuerte: “El Cordero que fue sacrificado merece recibir el poder, las riquezas, la sabiduría, la fuerza, la honra, la gloria y la bendición”."],
  ]],
  ["5:6", "Tenía siete cuernos y siete ojos. (Los ojos representan los siete espíritus de Dios", [
    [66, "1:4", "De Juan a las siete congregaciones que están en la provincia de Asia: Que reciban bondad inmerecida y paz de parte de “aquel que es y que era y que viene”, de parte de los siete espíritus que están delante de su trono"],
  ]],
  ["5:7", "El Cordero enseguida se acercó y tomó el rollo de la mano derecha del que estaba sentado en el trono.", [
    [19, "47:8", "Dios ha llegado a ser Rey de las naciones. Dios se sienta en su santo trono."],
    [23, "6:1", "En el año en que murió el rey Uzías, vi a Jehová sentado en un trono alto y elevado, y las faldas de su túnica llenaban el templo."],
  ]],
  ["5:8", "Cuando tomó el rollo, los cuatro seres vivientes y los 24 ancianos", [
    [66, "5:14", "Los cuatro seres vivientes decían: “¡Amén!”. Y los ancianos cayeron de rodillas y adoraron."],
    [66, "19:4", "Los 24 ancianos y los cuatro seres vivientes cayeron de rodillas y adoraron a Dios, que está sentado en el trono, y dijeron: “¡Amén! ¡Alaben a Jah!”."],
  ]],
  ["5:8", "cayeron delante del Cordero. Cada uno tenía un arpa y tazones de oro llenos de incienso. (El incienso representa las oraciones de los santos).", [
    [19, "141:2", "Que mi oración sea delante de ti como incienso preparado; mis manos alzadas, como la ofrenda de grano del atardecer."],
    [66, "8:4", "Y, de la mano del ángel, el humo del incienso subió delante de Dios junto con las oraciones de los santos."],
  ]],
  ["5:9", "Y cantan una canción nueva", [
    [19, "33:3", "Cántenle una canción nueva; pulsen las cuerdas con destreza y con gritos de alegría."],
    [19, "144:9", "Oh, Dios, te cantaré una canción nueva. Al son de un instrumento de diez cuerdas, te cantaré alabanzas;"],
    [23, "42:10", "Cántenle a Jehová una canción nueva, su alabanza desde los confines de la tierra, ustedes, los que navegan por el mar y todo lo que hay en él, ustedes, islas y los que viven en ellas."],
    [66, "14:3", "Ellos están cantando delante del trono y delante de los cuatro seres vivientes y de los ancianos lo que parece ser una canción nueva. Nadie podía aprender bien esa canción aparte de los 144.000 que fueron comprados de entre los de la tierra."],
  ]],
  ["5:9", "que dice: “Mereces tomar el rollo y abrir sus sellos, porque fuiste sacrificado y con tu sangre compraste para Dios personas", [
    [40, "26:27, 28", "Y tomó una copa, le dio gracias a Dios y se la dio a ellos diciendo: “Beban de ella, todos ustedes, porque esto representa mi sangre, ‘la sangre del pacto’, que va a ser derramada en beneficio de muchas personas, para que sus pecados sean perdonados."],
    [46, "6:20", "porque se pagó un precio por ustedes. Por lo tanto, usen su cuerpo para darle gloria a Dios."],
    [58, "9:12", "Él entró una vez y para siempre en el lugar santo, pero no con la sangre de cabras y de toros jóvenes, sino con su propia sangre, y consiguió una liberación eterna para nosotros."],
    [60, "1:18, 19", "Porque ustedes saben que no fue con cosas que se corrompen —con plata o con oro— con lo que fueron liberados de la forma de vida inútil que les transmitieron sus antepasados. Más bien, fue con sangre valiosa, como la de un cordero sin ningún defecto ni mancha, la sangre de Cristo."],
  ]],
  ["5:9", "de toda tribu, lengua, pueblo y nación.", [
    [66, "14:4", "Estos son los que no se contaminaron con mujeres; de hecho, son vírgenes. Son los que van siguiendo al Cordero vaya donde vaya. Fueron comprados de entre la humanidad como primicias para Dios y para el Cordero,"],
  ]],
  ["5:10", "Tú hiciste que fueran un reino", [
    [42, "12:32", "”No teman, rebaño pequeño, porque su Padre quiere darles el Reino."],
    [42, "22:28-30", "”Ahora bien, ustedes son los que en mis pruebas se han mantenido a mi lado. Y yo hago un pacto con ustedes para un reino, así como mi Padre ha hecho un pacto conmigo, para que coman y beban a mi mesa en mi Reino y se sienten en tronos para juzgar a las 12 tribus de Israel."],
  ]],
  ["5:10", "y sacerdotes al servicio de nuestro Dios.", [
    [2, "19:6", "Ustedes llegarán a ser para mí un reino de sacerdotes y una nación santa’. Todo eso es lo que debes decirles a los israelitas”."],
    [60, "2:9", "Pero ustedes son “un pueblo escogido, un sacerdocio real, una nación santa, un pueblo que es una propiedad especial, para que anuncien por todas partes las excelencias” del que los llamó de la oscuridad a su luz maravillosa."],
    [66, "1:5, 6", "y de parte de Jesucristo, el Testigo Fiel, el Primogénito de los muertos y el Gobernante de los reyes de la tierra. Al que nos ama y nos liberó de nuestros pecados por medio de su propia sangre —y que hizo que fuéramos un reino y sacerdotes para su Dios y Padre—, a él vayan la gloria y el poder para siempre. Amén."],
  ]],
  ["5:10", "Y ellos reinarán sobre la tierra”.", [
    [40, "19:28", "Jesús les dijo: “Les aseguro que, cuando llegue el tiempo de hacerlo todo nuevo y el Hijo del Hombre se siente en su trono glorioso, ustedes, los que me han seguido, se sentarán en 12 tronos y juzgarán a las 12 tribus de Israel."],
    [66, "20:4", "Vi tronos, y a los que se sentaron en ellos se les dio autoridad para juzgar. Así es, vi las almas de los que habían sido ejecutados por el testimonio que dieron acerca de Jesús y por hablar de Dios, quienes no habían adorado ni a la bestia salvaje ni a su imagen y no habían recibido la marca ni en la frente ni en la mano. Estos llegaron a vivir y reinaron con el Cristo por 1.000 años."],
    [66, "20:6", "Feliz y santo el que tiene parte en la primera resurrección; la muerte segunda no tiene autoridad sobre ellos, sino que serán sacerdotes de Dios y del Cristo, y reinarán con él por los 1.000 años."],
    [66, "22:5", "Tampoco volverá a haber noche, y no necesitarán la luz de una lámpara ni la luz del sol, porque Jehová Dios los iluminará, y ellos reinarán para siempre jamás."],
  ]],
  ["5:11", "Miré, y oí la voz de muchos ángeles alrededor del trono, de los seres vivientes y de los ancianos. Eran miríadas de miríadas y millares de millares,", [
    [27, "7:9, 10", "”Seguí mirando hasta que se colocaron tronos y el Anciano de Días se sentó. Su ropa era blanca como la nieve, y su cabello era como la lana limpia. Su trono eran llamas de fuego, y las ruedas eran un fuego ardiente. Un río de fuego fluía y salía de delante de él. Había mil millares que le servían y diez mil veces diez mil que estaban de pie ante él. El Tribunal tomó asiento y se abrieron libros."],
  ]],
  ["5:12", "y decían con voz fuerte: “El Cordero que fue sacrificado", [
    [23, "53:7", "Fue oprimido y dejó que lo maltrataran, pero él no abría la boca. Fue llevado como oveja al matadero, como una oveja que se queda callada ante sus esquiladores, y él no abría la boca."],
    [66, "5:6", "En medio del trono y de los cuatro seres vivientes y en medio de los ancianos, vi de pie un cordero que parecía haber sido sacrificado. Tenía siete cuernos y siete ojos. (Los ojos representan los siete espíritus de Dios que han sido enviados por toda la tierra)."],
  ]],
  ["5:12", "merece recibir el poder, las riquezas, la sabiduría, la fuerza, la honra, la gloria y la bendición”.", [
    [40, "28:18", "Jesús se acercó y les dijo: “Se me ha dado toda la autoridad en el cielo y en la tierra."],
  ]],
  ["5:13", "Y oí que todas las criaturas que hay en el cielo, en la tierra, debajo de la tierra", [
    [50, "2:9, 10", "Por esta razón, Dios lo elevó a un puesto superior y bondadosamente le dio el nombre que está por encima de todo otro nombre, para que en el nombre de Jesús se doblen todas las rodillas —las de quienes están en el cielo, en la tierra y bajo el suelo—"],
  ]],
  ["5:13", "y en el mar —todo lo que hay en ellos— decían: “Que el que está sentado en el trono", [
    [66, "4:2, 3", "Después de eso, enseguida llegué a estar bajo la influencia del espíritu. Y entonces vi un trono en el cielo, y alguien estaba sentado en el trono. El que estaba sentado tenía la apariencia del jaspe y del sardio, y alrededor del trono había un arcoíris que parecía una esmeralda."],
  ]],
  ["5:13", "y el Cordero", [
    [43, "1:29", "Al día siguiente, Juan vio a Jesús viniendo hacia él y dijo: “¡Miren, el Cordero de Dios que quita el pecado del mundo!"],
    [66, "7:17", "Porque el Cordero, que está en medio del trono, los pastoreará y los guiará a manantiales de aguas de vida. Y Dios les secará toda lágrima de sus ojos”."],
  ]],
  ["5:13", "reciban la bendición, la honra,", [
    [43, "5:23", "para que todos honren al Hijo así como honran al Padre. El que no honra al Hijo no honra al Padre, que fue quien lo envió."],
    [54, "6:16", "el único que tiene inmortalidad, que vive en una luz inaccesible, a quien ningún hombre ha visto ni puede ver. A él vayan la honra y el poder eterno. Amén."],
  ]],
  ["5:13", "la gloria y el poder para siempre jamás”.", [
    [60, "4:11", "Si alguien habla, que lo haga como quien transmite las declaraciones de Dios, y, si alguien sirve a otros, que lo haga como quien depende de la fuerza que Dios da, para que Dios sea glorificado en todas las cosas mediante Jesucristo. De él son la gloria y el poder para siempre jamás. Amén."],
  ]],
  ["6:1", "Vi cuando el Cordero", [
    [66, "5:6", "En medio del trono y de los cuatro seres vivientes y en medio de los ancianos, vi de pie un cordero que parecía haber sido sacrificado. Tenía siete cuernos y siete ojos. (Los ojos representan los siete espíritus de Dios que han sido enviados por toda la tierra)."],
  ]],
  ["6:1", "abrió uno de los siete sellos", [
    [66, "5:5", "Pero uno de los ancianos me dijo: “No llores más. Mira, el León de la tribu de Judá, la raíz de David, ha vencido. Así que él puede abrir el rollo y sus siete sellos”."],
  ]],
  ["6:1", "y oí a uno de los cuatro seres vivientes", [
    [66, "4:7", "El primer ser viviente parecía un león, el segundo ser viviente parecía un toro joven, el tercer ser viviente tenía la cara parecida a la de un hombre y el cuarto ser viviente parecía un águila en vuelo."],
  ]],
  ["6:2", "Y vi entonces un caballo blanco.", [
    [66, "19:11", "Vi el cielo abierto; y en esto apareció un caballo blanco. Su jinete se llama Fiel y Verdadero, y juzga y guerrea con justicia."],
  ]],
  ["6:2", "Su jinete tenía un arco. Se le dio una corona,", [
    [66, "14:14", "Entonces vi una nube blanca, y había alguien parecido a un hijo del hombre sentado en la nube; llevaba una corona de oro en la cabeza y una hoz afilada en la mano."],
  ]],
  ["6:2", "y salió venciendo para completar su victoria.", [
    [19, "45:4", "En tu esplendor, avanza hacia la victoria; cabalga a favor de la verdad, la humildad y la justicia, y tu mano derecha logrará cosas impresionantes."],
    [19, "110:1, 2", "Jehová le declaró a mi Señor: “Siéntate a mi derecha hasta que ponga a tus enemigos como banquillo para tus pies”. Desde Sion, Jehová extenderá el cetro de tu poder diciendo: “Ve dominando en medio de tus enemigos”."],
    [66, "12:7", "Y estalló una guerra en el cielo. Miguel y sus ángeles lucharon contra el dragón. Y el dragón y sus ángeles también lucharon,"],
    [66, "17:14", "Lucharán contra el Cordero, pero el Cordero los vencerá porque es Señor de señores y Rey de reyes. Los que están con él —los que son llamados, escogidos y fieles— también vencerán”."],
  ]],
  ["6:3", "Cuando el Cordero abrió el segundo sello, oí decir al segundo ser viviente:", [
    [66, "4:7", "El primer ser viviente parecía un león, el segundo ser viviente parecía un toro joven, el tercer ser viviente tenía la cara parecida a la de un hombre y el cuarto ser viviente parecía un águila en vuelo."],
  ]],
  ["6:4", "Y salió otro caballo, de color de fuego. A su jinete se le concedió quitar la paz de la tierra para que sus habitantes se mataran unos a otros, y se le dio una gran espada.", [
    [40, "24:7", "”Porque peleará nación contra nación y reino contra reino, y habrá hambre y terremotos en un lugar tras otro."],
    [42, "21:10", "Entonces les dijo: “Peleará nación contra nación y reino contra reino."],
  ]],
  ["6:5", "Cuando el Cordero abrió el tercer sello,", [
    [66, "5:5", "Pero uno de los ancianos me dijo: “No llores más. Mira, el León de la tribu de Judá, la raíz de David, ha vencido. Así que él puede abrir el rollo y sus siete sellos”."],
  ]],
  ["6:5", "oí decir al tercer ser viviente:", [
    [66, "4:7", "El primer ser viviente parecía un león, el segundo ser viviente parecía un toro joven, el tercer ser viviente tenía la cara parecida a la de un hombre y el cuarto ser viviente parecía un águila en vuelo."],
  ]],
  ["6:6", "En medio de los cuatro seres vivientes, oí lo que parecía una voz, que decía: “Un litro de trigo por un denario", [
    [40, "20:2", "Después de ponerse de acuerdo con los trabajadores en que les pagaría un denario al día, los envió a su viña."],
  ]],
  ["6:6", "y tres litros de cebada por un denario; no desperdicies el aceite de oliva ni el vino”.", [
    [41, "13:8", "”Porque peleará nación contra nación y reino contra reino, y habrá terremotos en un lugar tras otro; también habrá hambre. Esto es el principio de grandes sufrimientos."],
  ]],
  ["6:7", "Cuando el Cordero abrió el cuarto sello, oí la voz del cuarto ser viviente", [
    [66, "4:7", "El primer ser viviente parecía un león, el segundo ser viviente parecía un toro joven, el tercer ser viviente tenía la cara parecida a la de un hombre y el cuarto ser viviente parecía un águila en vuelo."],
  ]],
  ["6:8", "Y vi entonces un caballo pálido. Su jinete se llamaba Muerte, y la Tumba lo seguía de cerca. Y se les dio autoridad sobre la cuarta parte de la tierra para matar con una espada larga, con hambre,", [
    [42, "21:11", "Habrá grandes terremotos y, en un lugar tras otro, hambre y epidemias. Y se verán escenas espantosas y grandes señales del cielo."],
  ]],
  ["6:8", "con una plaga mortal y con los animales salvajes de la tierra.", [
    [24, "15:2, 3", "Y, si te dicen ‘¿Adónde vamos?’, tú respóndeles ‘Esto es lo que dice Jehová: “¡Al que le toque una plaga mortal, a la plaga mortal! ¡Al que le toque la espada, a morir a espada! ¡Al que le toque el hambre, a morir de hambre! ¡Y al que le toque el cautiverio, al cautiverio!”’. ”‘Y yo les mandaré cuatro calamidades —afirma Jehová—: la espada para matarlos, los perros para arrastrar sus cuerpos, y las aves de los cielos y los animales de la tierra para devorarlos y destrozarlos."],
    [26, "14:21", "“Porque esto es lo que dice el Señor Soberano Jehová: ‘Así será cuando mande contra Jerusalén mis cuatro castigos —espada, hambre, fieras salvajes y peste— para eliminar de ella a hombre y animal."],
  ]],
  ["6:9", "Cuando el Cordero abrió el quinto sello, vi debajo del altar", [
    [3, "4:7", "El sacerdote también pondrá un poco de sangre en los cuernos del altar del incienso aromático, que está delante de Jehová en la tienda de reunión. Y derramará el resto de la sangre del toro al pie del altar de la ofrenda quemada, que está a la entrada de la tienda de reunión."],
    [66, "8:3", "Llegó otro ángel con un braserillo de oro para quemar incienso, y se quedó de pie junto al altar. Se le dio una gran cantidad de incienso para que lo ofreciera —junto con las oraciones de todos los santos— en el altar de oro que estaba delante del trono."],
  ]],
  ["6:9", "las almas", [
    [3, "17:11", "Porque la vida de la carne está en la sangre, y yo mismo la he puesto sobre el altar para ustedes, para hacer expiación por ustedes, porque la sangre es lo que hace expiación mediante la vida que hay en ella."],
  ]],
  ["6:9", "de los que habían sido asesinados por ser fieles a la palabra de Dios y por el testimonio que habían dado.", [
    [40, "24:9", "”Entonces los perseguirán y los matarán, y todas las naciones los odiarán por causa de mi nombre."],
    [40, "24:14", "Y las buenas noticias del Reino se predicarán en toda la tierra habitada para testimonio a todas las naciones, y entonces vendrá el fin."],
    [43, "18:37", "Así que Pilato le preguntó: “¿O sea, que tú eres rey?”. Jesús le contestó: “Sí, tú mismo estás diciendo que yo soy rey. Para esto he nacido y para esto he venido al mundo: para dar testimonio de la verdad. Todo el que está de parte de la verdad escucha mi voz”."],
    [66, "17:6", "Y vi que la mujer estaba borracha con la sangre de los santos y con la sangre de los testigos de Jesús. Al verla, me quedé totalmente asombrado."],
    [66, "20:4", "Vi tronos, y a los que se sentaron en ellos se les dio autoridad para juzgar. Así es, vi las almas de los que habían sido ejecutados por el testimonio que dieron acerca de Jesús y por hablar de Dios, quienes no habían adorado ni a la bestia salvaje ni a su imagen y no habían recibido la marca ni en la frente ni en la mano. Estos llegaron a vivir y reinaron con el Cristo por 1.000 años."],
  ]],
  ["6:10", "Estos gritaban con voz fuerte: “Señor Soberano, santo y verdadero,", [
    [62, "5:20", "Y sabemos que el Hijo de Dios ha venido, y nos ha dado entendimiento para que lleguemos a conocer al que es verdadero. Y estamos en unión con el que es verdadero por medio de su Hijo, Jesucristo. Ese es el Dios verdadero y la vida eterna."],
  ]],
  ["6:10", "¿hasta cuándo te vas a contener de juzgar a los que viven en la tierra y de vengar en ellos nuestra sangre?”.", [
    [5, "32:43", "Alégrense, naciones, con su pueblo, porque él vengará la sangre de sus siervos, se vengará de sus adversarios y hará expiación por la tierra de su pueblo”."],
    [42, "18:7", "Entonces, ¿no se va a encargar Dios de que se les haga justicia a los escogidos suyos que día y noche le suplican ayuda, mientras él es paciente con ellos?"],
    [66, "19:1, 2", "Después de esto oí algo como la voz fuerte de una gran multitud en el cielo. Ellos decían: “¡Alaben a Jah! La salvación, la gloria y el poder le pertenecen a nuestro Dios, porque sus juicios son verdaderos y justos; porque ha ejecutado la sentencia contra la gran prostituta —la que corrompió la tierra con su inmoralidad sexual— y ha vengado la sangre de sus esclavos que había en las manos de ella”."],
  ]],
  ["6:11", "A todos ellos se les dio una túnica larga blanca.", [
    [66, "3:5", "El que venza irá vestido así, con ropas blancas, y jamás borraré su nombre del libro de la vida, sino que reconoceré su nombre delante de mi Padre y delante de sus ángeles."],
  ]],
  ["6:11", "También se les dijo que descansaran un poco más, hasta que se completara el número de sus compañeros esclavos y de sus hermanos que estaban a punto de ser asesinados como ellos lo habían sido.", [
    [40, "24:9", "”Entonces los perseguirán y los matarán, y todas las naciones los odiarán por causa de mi nombre."],
    [44, "9:1", "Pero Saulo seguía amenazando a los discípulos del Señor y deseaba asesinarlos. Así que fue al sumo sacerdote"],
    [47, "1:8", "Hermanos, queremos que estén al tanto de los problemas que tuvimos en la provincia de Asia. Estuvimos bajo una presión tan grande que superaba nuestras fuerzas, hasta el punto de temer por nuestras vidas."],
  ]],
  ["6:12", "Y vi cuando el Cordero abrió el sexto sello. Hubo un gran terremoto, el sol se puso negro como tela de saco hecha de pelo, la luna entera se puso roja como la sangre", [
    [29, "2:31", "El sol se convertirá en oscuridad y la luna en sangre antes de que venga el grande e impresionante día de Jehová."],
    [40, "24:29", "”Inmediatamente después de la tribulación de esos días, el sol se oscurecerá, la luna no dará su luz, las estrellas caerán del cielo y los poderes de los cielos serán sacudidos."],
  ]],
  ["6:14", "El cielo se retiró como un rollo que se va enrollando,", [
    [23, "34:4", "Todo el ejército de los cielos se pudrirá, y los cielos serán enrollados como un rollo. Todo su ejército se marchitará, como cuando una hoja marchita se cae de la vid y un higo seco de la higuera."],
  ]],
  ["6:14", "y todas las montañas y todas las islas fueron arrancadas de su lugar.", [
    [66, "16:20", "Además, todas las islas huyeron y las montañas desaparecieron."],
  ]],
  ["6:15", "Entonces, los reyes de la tierra, los altos funcionarios, los comandantes militares, los ricos, los poderosos, todos los esclavos y todas las personas libres se escondieron en las cuevas y entre las rocas de las montañas.", [
    [23, "2:10", "Métanse en la roca y escóndanse en el polvo a causa de la aterradora presencia de Jehová y su majestuoso esplendor."],
    [23, "2:19", "Y la gente se meterá en las cuevas de las rocas y en los agujeros del suelo, a causa de la aterradora presencia de Jehová y su majestuoso esplendor, cuando él se levante para hacer que la tierra tiemble de terror."],
  ]],
  ["6:16", "Y vez tras vez les dicen a las montañas y a las rocas: “Caigan sobre nosotros", [
    [28, "10:8", "Los lugares altos de Bet-Aven, el pecado de Israel, serán arrasados. Espinos y cardos crecerán en sus altares. La gente les dirá a las montañas ‘¡Cúbrannos!’ y a las colinas ‘¡Caigan sobre nosotros!’."],
    [42, "23:30", "Entonces comenzarán a decirles a las montañas ‘¡Caigan sobre nosotros!’ y a las colinas ‘¡Cúbrannos!’."],
  ]],
  ["6:16", "y escóndannos del rostro del que está sentado en el trono", [
    [66, "4:2, 3", "Después de eso, enseguida llegué a estar bajo la influencia del espíritu. Y entonces vi un trono en el cielo, y alguien estaba sentado en el trono. El que estaba sentado tenía la apariencia del jaspe y del sardio, y alrededor del trono había un arcoíris que parecía una esmeralda."],
  ]],
  ["6:16", "y de la ira del Cordero,", [
    [66, "5:6", "En medio del trono y de los cuatro seres vivientes y en medio de los ancianos, vi de pie un cordero que parecía haber sido sacrificado. Tenía siete cuernos y siete ojos. (Los ojos representan los siete espíritus de Dios que han sido enviados por toda la tierra)."],
  ]],
  ["6:17", "porque ha llegado el gran día de la ira de ellos,", [
    [36, "1:14", "¡El gran día de Jehová está cerca! ¡Está cerca y se aproxima rápidamente! El sonido del día de Jehová es amargo. Ese día hasta los guerreros gritan."],
    [36, "1:18", "Ni su plata ni su oro podrán salvarlos el día de la furia de Jehová; el fuego de su celo consumirá toda la tierra, porque él exterminará de un modo terrible a todos los habitantes de la tierra”."],
    [45, "2:5", "Pero, debido a que eres terco y a que tu corazón no se arrepiente, estás acumulando ira contra ti mismo para el día de la ira y de la revelación del justo juicio de Dios."],
  ]],
  ["6:17", "y ¿quién puede mantenerse en pie?”.", [
    [29, "2:11", "Jehová elevará la voz al frente de su ejército, porque su campamento es muy numeroso. El que cumple su palabra es poderoso. El día de Jehová es grande y terriblemente impresionante. ¿Quién puede resistirlo?”."],
  ]],
  ["7:3", "Les dijo: “¡No les hagan daño ni a la tierra ni al mar ni a los árboles hasta que sellemos", [
    [47, "1:22", "Él también nos puso su sello y nos dio el espíritu en nuestros corazones como garantía de lo que va a venir."],
    [49, "1:13", "Pero ustedes también pusieron su esperanza en él después de haber oído la palabra de la verdad, las buenas noticias acerca de su salvación. Después de que ustedes creyeron, fueron sellados por medio de él con el espíritu santo prometido,"],
    [49, "4:30", "Además, no estén entristeciendo al espíritu santo de Dios, con el que han sido sellados para el día en que sean liberados por rescate."],
  ]],
  ["7:3", "en la frente a los esclavos de nuestro Dios!”.", [
    [66, "9:4", "Se les ordenó que no dañaran la hierba de la tierra ni ninguna planta verde ni ningún árbol, sino solo a las personas que no tienen el sello de Dios en la frente."],
  ]],
  ["7:4", "Y oí el número de los sellados: 144.000", [
    [66, "14:1", "Entonces vi al Cordero de pie en el monte Sion, y con él 144.000 que llevan escritos en la frente el nombre de él y el nombre de su Padre."],
    [66, "14:3", "Ellos están cantando delante del trono y delante de los cuatro seres vivientes y de los ancianos lo que parece ser una canción nueva. Nadie podía aprender bien esa canción aparte de los 144.000 que fueron comprados de entre los de la tierra."],
  ]],
  ["7:4", "sellados, de todas las tribus de los hijos de Israel.", [
    [45, "2:29", "Más bien, es judío el que lo es interiormente y su circuncisión es la del corazón, que se hace por el espíritu, y no por un código escrito. Esa persona no recibe alabanzas de los hombres, sino de Dios."],
    [45, "9:6", "Sin embargo, no es que la palabra de Dios haya fallado. Porque no todos los que son descendientes de Israel son realmente “Israel”."],
    [48, "6:16", "Que la paz y la misericordia estén sobre todos los que andan correctamente de acuerdo con esta regla de conducta, sí, sobre el Israel de Dios."],
    [66, "21:12", "Tenía una muralla grande y alta, y 12 puertas con 12 ángeles en las puertas, y los nombres de las 12 tribus de los hijos de Israel estaban escritos en las puertas."],
  ]],
  ["7:6", "de la tribu de Manasés,", [
    [1, "41:51", "José llamó Manasés a su primer hijo, porque decía: “Dios me ha hecho olvidar todas mis desgracias y a toda la casa de mi padre”."],
  ]],
  ["7:9", "Después de esto vi una gran muchedumbre que ningún hombre podía contar. Eran de todas las naciones, tribus, pueblos y lenguas,", [
    [23, "2:2", "En la parte final de los días, la montaña de la casa de Jehová será firmemente establecida por encima de la cumbre de las montañas y será elevada por encima de las colinas, y a ella afluirán todas las naciones."],
    [66, "15:4", "Jehová, ¿quién no te temerá? ¿Quién no glorificará tu nombre? Es que solo tú eres leal. Todas las naciones vendrán ante ti y te adorarán porque tus justos decretos han sido revelados”."],
  ]],
  ["7:9", "y estaban de pie delante del trono y delante del Cordero. Iban vestidos con túnicas largas blancas", [
    [66, "7:14", "Así que enseguida le contesté: “Señor mío, tú eres el que lo sabe”. Entonces él me dijo: “Ellos son los que salen de la gran tribulación; han lavado sus túnicas largas y las han emblanquecido en la sangre del Cordero."],
  ]],
  ["7:9", "y llevaban hojas de palmera en las manos.", [
    [3, "23:40", "El primer día recogerán el fruto de árboles majestuosos, hojas de palmera y ramas de árboles frondosos y de álamos del valle, y estarán felices delante de Jehová su Dios durante siete días."],
    [43, "12:13", "Así que tomaron hojas de palmera y salieron a su encuentro, y se pusieron a gritar: “¡Salva, te rogamos! ¡Bendito el que viene en el nombre de Jehová, el Rey de Israel!”."],
  ]],
  ["7:10", "Y estaban gritando con voz fuerte: “¡La salvación se la debemos a nuestro Dios, que está sentado en el trono,", [
    [66, "4:2, 3", "Después de eso, enseguida llegué a estar bajo la influencia del espíritu. Y entonces vi un trono en el cielo, y alguien estaba sentado en el trono. El que estaba sentado tenía la apariencia del jaspe y del sardio, y alrededor del trono había un arcoíris que parecía una esmeralda."],
  ]],
  ["7:10", "y al Cordero!”.", [
    [44, "4:12", "Además, no hay salvación por medio de ningún otro, porque no hay otro nombre bajo el cielo que se les haya dado a los hombres mediante el que podamos ser salvados”."],
    [66, "5:6", "En medio del trono y de los cuatro seres vivientes y en medio de los ancianos, vi de pie un cordero que parecía haber sido sacrificado. Tenía siete cuernos y siete ojos. (Los ojos representan los siete espíritus de Dios que han sido enviados por toda la tierra)."],
  ]],
  ["7:11", "Todos los ángeles estaban de pie alrededor del trono, y alrededor de los ancianos", [
    [66, "4:4", "Alrededor del trono había 24 tronos, y en estos tronos vi sentados a 24 ancianos. Llevaban ropas blancas y una corona de oro en la cabeza."],
    [66, "11:16", "Los 24 ancianos que estaban sentados en sus tronos delante de Dios cayeron rostro a tierra y adoraron a Dios."],
  ]],
  ["7:12", "Dijeron: “¡Amén! Que nuestro Dios reciba la alabanza, la gloria, la sabiduría, las expresiones de gratitud, la honra, el poder y la fuerza para siempre jamás.", [
    [66, "4:11", "“Jehová nuestro Dios, tú mereces recibir la gloria, la honra y el poder, porque tú creaste todas las cosas, y por tu voluntad llegaron a existir y fueron creadas”."],
  ]],
  ["7:13", "Entonces, uno de los ancianos me preguntó: “¿Quiénes son los que van vestidos con túnicas largas blancas?", [
    [66, "7:9", "Después de esto vi una gran muchedumbre que ningún hombre podía contar. Eran de todas las naciones, tribus, pueblos y lenguas, y estaban de pie delante del trono y delante del Cordero. Iban vestidos con túnicas largas blancas y llevaban hojas de palmera en las manos."],
  ]],
  ["7:14", "Así que enseguida le contesté: “Señor mío, tú eres el que lo sabe”. Entonces él me dijo: “Ellos son los que salen de la gran tribulación;", [
    [40, "24:21", "Porque entonces habrá una gran tribulación. Desde el principio del mundo hasta ahora, no ha habido una tribulación igual, y nunca más la habrá."],
    [41, "13:19", "Porque esos días serán días de tribulación. Desde el principio de la creación, que Dios creó, hasta ahora, no ha habido una tribulación igual, y nunca más la habrá."],
  ]],
  ["7:14", "han lavado sus túnicas largas y las han emblanquecido en la sangre del Cordero.", [
    [43, "1:29", "Al día siguiente, Juan vio a Jesús viniendo hacia él y dijo: “¡Miren, el Cordero de Dios que quita el pecado del mundo!"],
    [58, "9:14", "con mucha más razón la sangre del Cristo, quien mediante un espíritu eterno se ofreció sin ningún defecto a Dios, limpiará de obras muertas nuestra conciencia para que le demos servicio sagrado al Dios vivo."],
    [62, "1:7", "Sin embargo, si andamos en la luz, así como él mismo está en la luz, estamos unidos entre nosotros, y la sangre de su Hijo Jesús nos limpia de todo pecado."],
    [66, "1:5", "y de parte de Jesucristo, el Testigo Fiel, el Primogénito de los muertos y el Gobernante de los reyes de la tierra. Al que nos ama y nos liberó de nuestros pecados por medio de su propia sangre"],
  ]],
  ["7:15", "Por eso están delante del trono de Dios y le dan servicio sagrado día y noche en su templo. Y el que está sentado en el trono", [
    [66, "4:2", "Después de eso, enseguida llegué a estar bajo la influencia del espíritu. Y entonces vi un trono en el cielo, y alguien estaba sentado en el trono."],
  ]],
  ["7:15", "extenderá su tienda sobre ellos.", [
    [19, "15:1", "Oh, Jehová, ¿quién puede ser huésped en tu tienda? ¿Quién puede residir en tu santa montaña?"],
    [66, "21:3", "Luego oí una voz fuerte que salía del trono y decía: “¡Mira! La tienda de Dios está con la humanidad. Él residirá con ellos y ellos serán su pueblo. Dios mismo estará con ellos."],
  ]],
  ["7:16", "Ya no pasarán hambre ni volverán a tener sed; tampoco los castigará el sol ni ningún calor abrasador.", [
    [19, "121:6", "De día el sol no te hará daño ni de noche la luna."],
    [23, "49:10", "No pasarán hambre ni sed, ni los azotará el calor abrasador ni el sol. Porque aquel que tiene misericordia de ellos los guiará y los llevará por manantiales de agua."],
  ]],
  ["7:17", "Porque el Cordero,", [
    [66, "5:6", "En medio del trono y de los cuatro seres vivientes y en medio de los ancianos, vi de pie un cordero que parecía haber sido sacrificado. Tenía siete cuernos y siete ojos. (Los ojos representan los siete espíritus de Dios que han sido enviados por toda la tierra)."],
  ]],
  ["7:17", "que está en medio del trono, los pastoreará", [
    [43, "10:11", "Yo soy el pastor excelente, y el pastor excelente entrega su vida por las ovejas."],
  ]],
  ["7:17", "y los guiará a manantiales de aguas de vida.", [
    [66, "22:1", "Entonces él me mostró un río de agua de vida, claro como el cristal, que salía del trono de Dios y del Cordero,"],
  ]],
  ["7:17", "Y Dios les secará toda lágrima de sus ojos”.", [
    [23, "25:8", "Él eliminará la muerte para siempre, y el Señor Soberano Jehová secará las lágrimas de todos los rostros. Quitará de toda la tierra la deshonra de su pueblo, porque Jehová mismo lo ha dicho."],
    [66, "21:4", "Y les secará toda lágrima de sus ojos, y la muerte ya no existirá, ni habrá más tristeza ni llanto ni dolor. Las cosas anteriores han desaparecido”."],
  ]],
  ["8:1", "Cuando el Cordero", [
    [66, "6:1", "Vi cuando el Cordero abrió uno de los siete sellos y oí a uno de los cuatro seres vivientes decir con voz de trueno: “¡Adelante!”."],
  ]],
  ["8:1", "abrió el séptimo sello,", [
    [66, "5:1", "En la mano derecha del que estaba sentado en el trono vi un rollo escrito por los dos lados. Estaba bien sellado con siete sellos."],
  ]],
  ["8:2", "Y vi a los siete ángeles", [
    [66, "15:1", "Vi en el cielo otra señal, grande y maravillosa: siete ángeles con siete plagas. Estas son las últimas, porque por medio de ellas la furia de Dios llegará a su fin."],
  ]],
  ["8:3", "Llegó otro ángel con un braserillo de oro para quemar incienso, y se quedó de pie junto al altar.", [
    [2, "30:1", "”Harás un altar de madera de acacia para quemar incienso."],
    [2, "30:3", "Revestirás de oro puro la parte de arriba, los lados y los cuernos. Le harás un borde de oro alrededor."],
  ]],
  ["8:3", "Se le dio una gran cantidad de incienso", [
    [66, "5:8", "Cuando tomó el rollo, los cuatro seres vivientes y los 24 ancianos cayeron delante del Cordero. Cada uno tenía un arpa y tazones de oro llenos de incienso. (El incienso representa las oraciones de los santos)."],
  ]],
  ["8:3", "para que lo ofreciera —junto con las oraciones de todos los santos— en el altar de oro", [
    [66, "9:13", "El sexto ángel tocó su trompeta. Entonces oí una voz que venía de los cuernos del altar de oro que está delante de Dios."],
  ]],
  ["8:4", "Y, de la mano del ángel, el humo del incienso subió delante de Dios junto con las oraciones", [
    [19, "141:2", "Que mi oración sea delante de ti como incienso preparado; mis manos alzadas, como la ofrenda de grano del atardecer."],
    [42, "1:10", "Y, a la hora de ofrecer el incienso, toda la multitud del pueblo estaba orando afuera."],
  ]],
  ["8:5", "Pero el ángel enseguida tomó el braserillo, lo llenó con brasas del altar y las arrojó a la tierra. Y hubo truenos, voces, relámpagos", [
    [2, "19:16", "Y el tercer día por la mañana hubo truenos y relámpagos. Había una nube densa sobre la montaña y se oía un sonido de cuerno muy fuerte. Toda la gente que estaba en el campamento empezó a temblar."],
    [66, "4:5", "Del trono salían relámpagos, voces y truenos; y había siete lámparas de fuego encendidas delante del trono. Estas representan a los siete espíritus de Dios."],
  ]],
  ["8:6", "Y los siete ángeles con las siete trompetas", [
    [66, "8:7, 8", "El primero tocó su trompeta. Entonces hubo granizo y fuego mezclados con sangre, y esto fue arrojado a la tierra. Y la tercera parte de la tierra se quemó; también la tercera parte de los árboles se quemó, y toda la vegetación verde se quemó. El segundo ángel tocó su trompeta. Entonces algo parecido a una montaña grande en llamas fue arrojado al mar. Y la tercera parte del mar se convirtió en sangre;"],
    [66, "8:10", "El tercer ángel tocó su trompeta. Entonces del cielo cayó una gran estrella ardiendo como una antorcha. Cayó sobre la tercera parte de los ríos y sobre los manantiales."],
    [66, "8:12", "El cuarto ángel tocó su trompeta. Entonces fue herida la tercera parte del sol, la tercera parte de la luna y la tercera parte de las estrellas. Así la tercera parte de ellos se oscurecería y la tercera parte del día no tendría luz, y lo mismo pasaría con la noche."],
    [66, "9:1", "El quinto ángel tocó su trompeta. Entonces vi una estrella que había caído del cielo a la tierra, y se le dio la llave del hoyo del abismo."],
    [66, "9:13", "El sexto ángel tocó su trompeta. Entonces oí una voz que venía de los cuernos del altar de oro que está delante de Dios."],
    [66, "11:15", "El séptimo ángel tocó su trompeta. Entonces hubo fuertes voces en el cielo, que decían: “El reino del mundo ha llegado a ser el Reino de nuestro Señor y de su Cristo, y él reinará para siempre jamás”."],
  ]],
  ["8:7", "El primero tocó su trompeta. Entonces hubo granizo y fuego mezclados con sangre, y esto fue arrojado a la tierra.", [
    [66, "16:2", "El primer ángel se fue y derramó su tazón en la tierra. Y una úlcera dolorosa y maligna hizo sufrir a las personas que tenían la marca de la bestia salvaje y que adoraban a su imagen."],
  ]],
  ["8:7", "Y la tercera parte de la tierra se quemó; también la tercera parte de los árboles se quemó, y toda la vegetación verde se quemó.", [
    [2, "9:23-25", "Entonces, Moisés extendió su vara hacia los cielos y Jehová mandó truenos y granizo, y cayó fuego sobre la tierra. Y Jehová siguió haciendo que granizara sobre la tierra de Egipto. Hubo granizo y también fuego que destellaba en medio del granizo. Nunca había ocurrido una tormenta de granizo tan fuerte como esta desde que Egipto había comenzado a ser una nación. El granizo acabó con todo lo que había en los campos de Egipto —tanto gente como animales—, destruyó toda la vegetación y destrozó todos los árboles del campo."],
    [19, "97:3", "Un fuego va delante de él y consume a sus adversarios por todos lados."],
    [19, "97:5", "Como si fueran cera, las montañas se derriten delante de Jehová, delante del Señor de toda la tierra."],
  ]],
  ["8:8", "El segundo ángel tocó su trompeta. Entonces algo parecido a una montaña grande en llamas fue arrojado al mar.", [
    [23, "17:12, 13", "¡Escuchen! ¡Hay muchos pueblos en conmoción! Están tan agitados como los mares. ¡Las naciones están alborotadas! Suenan como el rugido de poderosas aguas. Las naciones sonarán como el rugido de muchas aguas. Él las reprenderá, y ellas huirán lejos, perseguidas como la paja de las montañas ante el viento, como un cardo seco ante un ventarrón."],
    [23, "57:20", "“Pero los malvados son como el mar agitado que no puede calmarse, cuyas aguas siguen arrojando algas y fango."],
  ]],
  ["8:8", "Y la tercera parte del mar se convirtió en sangre;", [
    [2, "7:20", "Al instante, Moisés y Aarón hicieron exactamente lo que Jehová había mandado. Aarón levantó la vara y golpeó las aguas del Nilo ante los ojos del faraón y de sus siervos. Entonces las aguas del río se convirtieron en sangre."],
  ]],
  ["8:9", "la tercera parte de los seres vivos del mar murió,", [
    [66, "16:1", "Entonces oí una voz fuerte que venía del santuario y les decía a los siete ángeles: “Vayan y derramen en la tierra los siete tazones de la furia de Dios”."],
    [66, "16:3", "El segundo ángel derramó su tazón en el mar. Y este se convirtió en sangre como la de un muerto, y murieron todos los seres vivos, los que había en el mar."],
  ]],
  ["8:10", "El tercer ángel tocó su trompeta. Entonces del cielo cayó una gran estrella ardiendo como una antorcha. Cayó sobre la tercera parte de los ríos y sobre los manantiales.", [
    [66, "16:1", "Entonces oí una voz fuerte que venía del santuario y les decía a los siete ángeles: “Vayan y derramen en la tierra los siete tazones de la furia de Dios”."],
    [66, "16:4", "El tercer ángel derramó su tazón en los ríos y en los manantiales. Y estos se convirtieron en sangre."],
  ]],
  ["8:11", "El nombre de la estrella es Ajenjo. Y la tercera parte de las aguas se convirtió en ajenjo. Mucha gente murió por culpa de las aguas, porque se habían vuelto amargas.", [
    [30, "5:7", "Ustedes convierten la justicia en ajenjo y echan por tierra la rectitud."],
  ]],
  ["8:12", "El cuarto ángel tocó su trompeta. Entonces fue herida la tercera parte del sol,", [
    [66, "16:1", "Entonces oí una voz fuerte que venía del santuario y les decía a los siete ángeles: “Vayan y derramen en la tierra los siete tazones de la furia de Dios”."],
    [66, "16:8", "El cuarto ángel derramó su tazón en el sol. Y al sol se le permitió quemar con fuego a la gente."],
  ]],
  ["8:12", "la tercera parte de la luna y la tercera parte de las estrellas. Así la tercera parte de ellos se oscurecería", [
    [2, "10:22", "De inmediato, Moisés extendió su mano hacia los cielos, y una oscuridad muy densa cubrió toda la tierra de Egipto durante tres días."],
  ]],
  ["8:13", "Miré, y oí a un águila que volaba en medio del cielo decir con voz fuerte: “¡Ay! ¡Ay! ¡Ay", [
    [66, "9:12", "El primer ay ya pasó. ¡Atención! Vendrán dos más después de estas cosas."],
    [66, "11:14", "El segundo ay ya pasó. ¡Atención! El tercero viene pronto."],
  ]],
  ["8:13", "de los habitantes de la tierra cuando suenen los toques de trompeta restantes que los tres ángeles están a punto de tocar!”.", [
    [66, "8:2", "Y vi a los siete ángeles que están de pie delante de Dios, y a estos se les dieron siete trompetas."],
  ]],
  ["9:1", "El quinto ángel tocó su trompeta.", [
    [66, "8:2", "Y vi a los siete ángeles que están de pie delante de Dios, y a estos se les dieron siete trompetas."],
  ]],
  ["9:1", "Entonces vi una estrella que había caído del cielo a la tierra, y se le dio la llave del hoyo del abismo.", [
    [42, "8:30, 31", "Jesús le preguntó: “¿Cómo te llamas?”. Él le dijo: “Legión”. Porque eran muchos los demonios que se habían metido en él. Y le suplicaban que no los mandara al abismo."],
    [66, "9:11", "Sobre ellas tienen un rey: el ángel del abismo. Su nombre en hebreo es Abadón, y en griego es Apolión."],
    [66, "20:1-3", "Vi a un ángel que bajaba del cielo con la llave del abismo y una gran cadena en la mano. Atrapó al dragón, la serpiente original, que es el Diablo y Satanás, y lo ató por 1.000 años. Y lo arrojó al abismo, donde lo encerró, y selló la entrada para que no volviera a engañar a las naciones hasta que se terminaran los 1.000 años. Después de eso tiene que ser liberado por un poco de tiempo."],
  ]],
  ["9:2", "La estrella abrió el hoyo del abismo, y del hoyo subió humo, como el humo de un gran horno. El sol y el aire se oscurecieron", [
    [29, "2:2", "Es un día de oscuridad y tinieblas, un día de nubes y densas tinieblas, como cuando la luz del amanecer se extiende sobre las montañas. Hay un pueblo numeroso y poderoso. Nunca antes ha habido uno igual, ni nunca lo volverá a haber durante los años de todas sus generaciones."],
    [29, "2:10", "Ante ellos tiembla la tierra y se estremecen los cielos. El sol y la luna se oscurecen y las estrellas pierden su brillo."],
  ]],
  ["9:3", "Del humo salieron langostas hacia la tierra,", [
    [2, "10:12", "Jehová ahora le dijo a Moisés: “Extiende tu mano sobre la tierra de Egipto para que las langostas vengan sobre todo el país y devoren toda la vegetación, todo lo que dejó el granizo”."],
  ]],
  ["9:4", "Se les ordenó que no dañaran la hierba de la tierra ni ninguna planta verde ni ningún árbol, sino solo a las personas que no tienen el sello de Dios en la frente.", [
    [66, "7:2, 3", "También vi a otro ángel que subía desde el nacimiento del sol llevando un sello del Dios vivo, y que les gritó con fuerza a los cuatro ángeles a quienes se les había concedido hacer daño a la tierra y al mar. Les dijo: “¡No les hagan daño ni a la tierra ni al mar ni a los árboles hasta que sellemos en la frente a los esclavos de nuestro Dios!”."],
  ]],
  ["9:5", "A las langostas no se les permitió matar a las personas, sino atormentarlas por cinco meses. El tormento que causaban era como el tormento que produce un escorpión", [
    [66, "9:10", "Además, tienen colas con aguijones, como los escorpiones; y en las colas está su autoridad para hacer daño a las personas durante cinco meses."],
  ]],
  ["9:7", "El aspecto de las langostas era como el de caballos preparados para la batalla.", [
    [29, "2:4, 5", "Ellos tienen la apariencia de caballos y corren como caballos de guerra. Suenan como cuando los carros saltan sobre las cimas de las montañas, como cuando el fuego ardiente consume hierba seca. Son como un pueblo poderoso en formación de batalla."],
  ]],
  ["9:8", "Tenían cabellos como de mujer y dientes como de león;", [
    [29, "1:6", "Porque una nación poderosa e innumerable ha invadido mi país. Sus dientes son como los dientes de un león, y sus mandíbulas son como las de un león."],
  ]],
  ["9:9", "y llevaban corazas parecidas a corazas de hierro. El ruido que hacían sus alas era como el ruido de carros tirados por caballos que corren a la batalla.", [
    [29, "2:4, 5", "Ellos tienen la apariencia de caballos y corren como caballos de guerra. Suenan como cuando los carros saltan sobre las cimas de las montañas, como cuando el fuego ardiente consume hierba seca. Son como un pueblo poderoso en formación de batalla."],
  ]],
  ["9:10", "Además, tienen colas con aguijones, como los escorpiones; y en las colas está su autoridad para hacer daño a las personas durante cinco meses.", [
    [66, "9:5", "A las langostas no se les permitió matar a las personas, sino atormentarlas por cinco meses. El tormento que causaban era como el tormento que produce un escorpión cuando ataca a una persona."],
  ]],
  ["9:11", "Sobre ellas tienen un rey: el ángel del abismo.", [
    [66, "9:1", "El quinto ángel tocó su trompeta. Entonces vi una estrella que había caído del cielo a la tierra, y se le dio la llave del hoyo del abismo."],
    [66, "20:1-3", "Vi a un ángel que bajaba del cielo con la llave del abismo y una gran cadena en la mano. Atrapó al dragón, la serpiente original, que es el Diablo y Satanás, y lo ató por 1.000 años. Y lo arrojó al abismo, donde lo encerró, y selló la entrada para que no volviera a engañar a las naciones hasta que se terminaran los 1.000 años. Después de eso tiene que ser liberado por un poco de tiempo."],
  ]],
  ["9:12", "El primer ay ya pasó. ¡Atención! Vendrán dos más", [
    [66, "8:13", "Miré, y oí a un águila que volaba en medio del cielo decir con voz fuerte: “¡Ay! ¡Ay! ¡Ay de los habitantes de la tierra cuando suenen los toques de trompeta restantes que los tres ángeles están a punto de tocar!”."],
  ]],
  ["9:13", "El sexto ángel", [
    [66, "8:6", "Y los siete ángeles con las siete trompetas se prepararon para tocarlas."],
  ]],
  ["9:13", "tocó su trompeta.", [
    [66, "11:15", "El séptimo ángel tocó su trompeta. Entonces hubo fuertes voces en el cielo, que decían: “El reino del mundo ha llegado a ser el Reino de nuestro Señor y de su Cristo, y él reinará para siempre jamás”."],
  ]],
  ["9:13", "Entonces oí una voz que venía de los cuernos del altar de oro", [
    [66, "8:3", "Llegó otro ángel con un braserillo de oro para quemar incienso, y se quedó de pie junto al altar. Se le dio una gran cantidad de incienso para que lo ofreciera —junto con las oraciones de todos los santos— en el altar de oro que estaba delante del trono."],
  ]],
  ["9:14", "Le dijo al sexto ángel que tenía la trompeta: “Desata a los cuatro ángeles que están atados junto al gran río Éufrates”.", [
    [66, "16:1", "Entonces oí una voz fuerte que venía del santuario y les decía a los siete ángeles: “Vayan y derramen en la tierra los siete tazones de la furia de Dios”."],
    [66, "16:12", "El sexto ángel derramó su tazón en el gran río Éufrates. Y sus aguas se secaron para prepararles el camino a los reyes que venían del nacimiento del sol."],
    [66, "17:1", "Uno de los siete ángeles que tenían los siete tazones vino y me dijo: “Ven, que te voy a mostrar la sentencia contra la gran prostituta que se sienta sobre muchas aguas."],
    [66, "17:15", "Él me dijo: “Las aguas que viste, donde está sentada la prostituta, representan pueblos, multitudes, naciones y lenguas."],
  ]],
  ["9:17", "Los caballos y los jinetes que vi en la visión eran así: tenían corazas rojas como el fuego, azules como el jacinto y amarillas como el azufre; las cabezas de los caballos eran como cabezas de leones,", [
    [20, "28:1", "Los malvados huyen cuando nadie los persigue, pero los justos se sienten tan confiados como un león."],
  ]],
  ["9:20", "Pero las demás personas, las que no murieron por estas plagas, no se arrepintieron de las obras de sus manos. No dejaron de adorar ni a los demonios ni a los ídolos de oro, plata, cobre, piedra y madera, que no pueden ni ver ni oír ni caminar.", [
    [19, "115:4-7", "Los ídolos de las naciones son plata y oro, obra de manos humanas. Tienen boca, pero no pueden hablar; tienen ojos, pero no pueden ver; tienen oídos, pero no pueden oír; tienen nariz, pero no pueden oler; tienen manos, pero no pueden tocar; tienen pies, pero no pueden andar; de su garganta no sale ningún sonido."],
  ]],
  ["10:1", "Vi a otro ángel poderoso que bajaba del cielo vestido con una nube, y había un arcoíris sobre su cabeza. Su rostro era como el sol,", [
    [40, "17:1, 2", "Seis días después, Jesús se llevó a Pedro y también a Santiago y su hermano Juan a una montaña alta, donde estuvieron a solas. Y Jesús se transfiguró delante de ellos: su rostro resplandeció como el sol y su ropa se volvió brillante como la luz."],
  ]],
  ["10:3", "Entonces gritó con voz fuerte como cuando ruge un león.", [
    [66, "5:5", "Pero uno de los ancianos me dijo: “No llores más. Mira, el León de la tribu de Judá, la raíz de David, ha vencido. Así que él puede abrir el rollo y sus siete sellos”."],
  ]],
  ["10:3", "Y, cuando gritó, las voces de los siete truenos", [
    [2, "19:16", "Y el tercer día por la mañana hubo truenos y relámpagos. Había una nube densa sobre la montaña y se oía un sonido de cuerno muy fuerte. Toda la gente que estaba en el campamento empezó a temblar."],
    [66, "4:5", "Del trono salían relámpagos, voces y truenos; y había siete lámparas de fuego encendidas delante del trono. Estas representan a los siete espíritus de Dios."],
    [66, "11:19", "Entonces se abrió el santuario del templo de Dios en el cielo y se vio el arca de su pacto en el santuario de su templo. Y hubo relámpagos, voces, truenos, un terremoto y granizo fuerte."],
  ]],
  ["10:4", "Yo estaba a punto de escribir cuando hablaron los siete truenos, pero oí una voz que venía del cielo", [
    [66, "10:8", "Y oí la voz que venía del cielo hablándome de nuevo. Me dijo: “Ve y toma el rollo abierto que tiene en la mano el ángel que está de pie sobre el mar y sobre la tierra”."],
  ]],
  ["10:6", "y juró por el que vive para siempre jamás,", [
    [19, "90:2", "Antes de que nacieran las montañas o produjeras la tierra y el terreno productivo, desde siempre y para siempre, tú eres Dios."],
    [66, "4:9", "Cada vez que los seres vivientes le dan gloria, honra y gracias al que está sentado en el trono, al que vive para siempre jamás,"],
  ]],
  ["10:6", "el que creó el cielo y lo que hay en él, la tierra y lo que hay en ella, y el mar y lo que hay en él.", [
    [2, "20:11", "Porque Jehová hizo en seis días los cielos, la tierra, el mar y todo lo que hay en ellos, pero el séptimo día se puso a descansar. Por eso Jehová bendijo el sábado y lo hizo sagrado."],
    [16, "9:6", "”Solo tú eres Jehová. Tú hiciste los cielos, sí, el cielo de los cielos y todo su ejército. Hiciste la tierra y todo lo que hay en ella, los mares y todo lo que hay en ellos. Tú los mantienes a todos vivos. Y el ejército de los cielos se inclina ante ti."],
    [19, "146:6", "el que hizo el cielo, la tierra, el mar y todo lo que hay en ellos, y que siempre es fiel,"],
  ]],
  ["10:7", "Más bien, en los días en que el séptimo ángel", [
    [66, "8:6", "Y los siete ángeles con las siete trompetas se prepararon para tocarlas."],
  ]],
  ["10:7", "esté a punto de tocar su trompeta,", [
    [66, "11:15", "El séptimo ángel tocó su trompeta. Entonces hubo fuertes voces en el cielo, que decían: “El reino del mundo ha llegado a ser el Reino de nuestro Señor y de su Cristo, y él reinará para siempre jamás”."],
  ]],
  ["10:7", "sin falta quedará cumplido el secreto sagrado", [
    [41, "4:11", "Él les respondió: “A ustedes se les concede entender el secreto sagrado del Reino de Dios. Pero a los de fuera todo se les presenta en comparaciones"],
  ]],
  ["10:7", "que Dios anunció como buenas noticias a sus propios esclavos, los profetas”.", [
    [30, "3:7", "Porque el Señor Soberano Jehová no hará nada sin haberles revelado su secreto a sus siervos, los profetas."],
  ]],
  ["10:8", "Y oí la voz que venía del cielo", [
    [66, "10:4", "Yo estaba a punto de escribir cuando hablaron los siete truenos, pero oí una voz que venía del cielo y decía: “Guarda en secreto lo que los siete truenos dijeron y no lo escribas”."],
  ]],
  ["10:8", "hablándome de nuevo. Me dijo: “Ve y toma el rollo abierto que tiene en la mano el ángel que está de pie sobre el mar y sobre la tierra”.", [
    [66, "10:1, 2", "Vi a otro ángel poderoso que bajaba del cielo vestido con una nube, y había un arcoíris sobre su cabeza. Su rostro era como el sol, y sus piernas, como columnas de fuego. Tenía en la mano un rollo pequeño que había sido desenrollado. Puso el pie derecho sobre el mar, pero el izquierdo sobre la tierra."],
  ]],
  ["10:9", "Yo fui adonde estaba el ángel y le pedí que me diera el rollo pequeño. Y él me contestó: “Toma el rollo y cómetelo.", [
    [26, "2:8", "”Pero tú, hijo del hombre, escucha lo que te digo. No te hagas rebelde como esta casa rebelde. Abre la boca y come lo que te doy”."],
  ]],
  ["10:10", "Así que tomé el rollo pequeño de la mano del ángel y me lo comí.", [
    [24, "15:16", "Tus palabras fueron encontradas y me las comí; y tus palabras se convirtieron en la alegría y felicidad de mi corazón, pues yo llevo tu nombre, oh, Jehová Dios de los ejércitos."],
  ]],
  ["10:10", "En mi boca era dulce como la miel,", [
    [19, "119:103", "¡Qué dulces son tus palabras para mi paladar, más que la miel para mi boca!"],
    [26, "3:1-3", "Entonces él me dijo: “Hijo del hombre, come lo que tienes delante de ti. Cómete este rollo y después vete a hablarle a la casa de Israel”. Así que abrí la boca, y él me hizo comer el rollo. Y añadió: “Hijo del hombre, cómete el rollo que te estoy dando y llénate el estómago con él”. De modo que empecé a comérmelo, y en mi boca era tan dulce como la miel."],
  ]],
  ["11:1", "Y se me dio una caña", [
    [26, "40:3", "Cuando me llevó allí, vi a un hombre de aspecto parecido al del cobre. En la mano tenía una cuerda de lino y una caña de medir, y estaba de pie a la entrada."],
  ]],
  ["11:2", "Pero pasa por alto el patio que está fuera del santuario del templo y no lo midas, porque ha sido entregado a las naciones, que pisotearán la ciudad santa", [
    [66, "21:2", "También vi la santa ciudad, la Nueva Jerusalén, bajando del cielo, desde donde está Dios. Y estaba preparada como una novia arreglada para su esposo."],
  ]],
  ["11:2", "por 42 meses.", [
    [66, "13:5", "Se le dio una boca que decía cosas arrogantes y blasfemias, y se le dio autoridad para actuar por 42 meses."],
  ]],
  ["11:4", "Estos testigos están representados por los dos olivos", [
    [38, "4:3", "Y junto a él hay dos olivos, uno a la derecha del tazón y otro a su izquierda”."],
    [38, "4:11", "Entonces le pregunté: “¿Qué representan estos dos olivos que están a la derecha y a la izquierda del candelabro?”."],
  ]],
  ["11:4", "y los dos candelabros,", [
    [38, "4:12", "Y le hice una segunda pregunta: “¿Qué representan los manojos de ramas de los olivos que vierten el líquido dorado por los dos tubos de oro?”."],
    [40, "5:14", "”Ustedes son la luz del mundo. No se puede esconder una ciudad que está en lo alto de una montaña."],
  ]],
  ["11:4", "y están de pie delante del Señor de la tierra.", [
    [38, "4:14", "Él dijo: “Estos son los dos ungidos que están de pie al lado del Señor de toda la tierra”."],
  ]],
  ["11:6", "Ellos tienen autoridad para cerrar el cielo", [
    [42, "4:25", "Por ejemplo, les digo de verdad que había muchas viudas en Israel en los días de Elías, cuando el cielo estuvo cerrado por tres años y seis meses, y hubo una época de mucha hambre en toda aquella tierra."],
  ]],
  ["11:6", "y hacer que no llueva", [
    [11, "17:1", "Elías el tisbita, un habitante de Galaad, le dijo a Acab: “¡Tan cierto como que vive Jehová, el Dios de Israel, a quien yo sirvo, no habrá ni rocío ni lluvia durante estos años, a menos que yo lo ordene!”."],
    [59, "5:17", "Elías era un hombre que tenía los mismos sentimientos que nosotros y, sin embargo, cuando oró con fervor para que no lloviera, no llovió sobre la tierra por tres años y seis meses."],
  ]],
  ["11:6", "durante los días en que profeticen. También tienen autoridad para convertir las aguas en sangre", [
    [2, "7:19", "Después, Jehová le ordenó a Moisés: “Dile a Aarón: ‘Toma tu vara y extiende tu mano sobre las aguas de Egipto, sobre sus ríos, sus canales, sus pantanos y sus reservas de agua, para que todas las aguas se conviertan en sangre’. Habrá sangre en toda la tierra de Egipto, incluso dentro de los recipientes de madera y de piedra”."],
  ]],
  ["11:7", "Cuando hayan terminado de dar su testimonio, la bestia salvaje que sube del abismo guerreará contra ellos, los vencerá y los matará.", [
    [66, "12:17", "De modo que el dragón se enfureció con la mujer y fue a guerrear contra los que quedan de la descendencia de ella. Estos son los que obedecen los mandamientos de Dios y tienen la misión de dar testimonio acerca de Jesús."],
    [66, "13:7", "Se le permitió guerrear contra los santos y vencerlos, y se le dio autoridad sobre toda tribu, pueblo, lengua y nación."],
  ]],
  ["11:9", "Gente de diversos pueblos, tribus, lenguas y naciones mirará sus cadáveres por tres días y medio,", [
    [66, "11:11", "Después de los tres días y medio, entró en ellos el espíritu de vida que viene de Dios, y ellos se pusieron de pie. Quienes los vieron sintieron mucho temor."],
  ]],
  ["11:11", "Después de los tres días y medio, entró en ellos el espíritu de vida que viene de Dios,", [
    [26, "37:5", "”’Esto es lo que les dice el Señor Soberano Jehová a estos huesos: “Haré que entre aliento en ustedes, y volverán a vivir."],
    [26, "37:10", "Así que profeticé tal como él me había mandado, y el aliento entró en ellos; empezaron a vivir y a ponerse de pie, un ejército grandísimo."],
  ]],
  ["11:14", "El segundo ay", [
    [66, "9:12", "El primer ay ya pasó. ¡Atención! Vendrán dos más después de estas cosas."],
  ]],
  ["11:15", "El séptimo ángel tocó su trompeta.", [
    [66, "8:6", "Y los siete ángeles con las siete trompetas se prepararon para tocarlas."],
  ]],
  ["11:15", "Entonces hubo fuertes voces en el cielo, que decían: “El reino del mundo ha llegado a ser el Reino de nuestro Señor", [
    [13, "29:11", "Tuyos, oh, Jehová, son la grandeza, el poder, la hermosura, el esplendor y la majestad, porque todo lo que hay en los cielos y en la tierra es tuyo. Tuyo es el reino, oh, Jehová. Tú te elevas a ti mismo como cabeza de todo."],
    [19, "22:28", "Porque la autoridad real es de Jehová; él gobierna a las naciones."],
    [27, "4:17", "Esto es por decreto de los vigilantes, y este veredicto es anunciado por los santos, para que todo el que vive sepa que el Altísimo es Gobernante en el reino de la humanidad y que él se lo da a quien él quiere, y sobre él coloca incluso al hombre más humilde”."],
    [27, "4:34", "“Cuando terminó ese periodo, yo, Nabucodonosor, levanté la mirada hacia los cielos y recobré el juicio. Y alabé al Altísimo; alabé y le di gloria al que vive para siempre, porque su dominio es un dominio eterno y su reino dura generación tras generación."],
    [66, "12:10", "Y oí una voz fuerte en el cielo, que decía: “¡Ahora se han hecho realidad la salvación, el poder y el Reino de nuestro Dios, y la autoridad de su Cristo! Porque ha sido arrojado hacia abajo el acusador de nuestros hermanos, que los acusa día y noche delante de nuestro Dios."],
  ]],
  ["11:15", "y de su Cristo,", [
    [19, "2:6", "dirá: “Yo mismo he establecido a mi rey en Sion, mi santa montaña”."],
    [27, "7:13, 14", "”Seguí mirando y en las visiones de la noche vi venir con las nubes de los cielos a alguien parecido a un hijo del hombre, y le dieron acceso al Anciano de Días y lo llevaron ante su presencia. Y recibió dominio, honra y un reino para que gente de todo pueblo, nación e idioma le sirviera. Su dominio es un dominio eterno, que nunca acabará, y su reino no será destruido."],
    [42, "1:32, 33", "Él será grande y será llamado Hijo del Altísimo. Y Jehová Dios le dará el trono de David su padre, y él reinará sobre la casa de Jacob para siempre. Su Reino no tendrá fin”."],
    [42, "22:28, 29", "”Ahora bien, ustedes son los que en mis pruebas se han mantenido a mi lado. Y yo hago un pacto con ustedes para un reino, así como mi Padre ha hecho un pacto conmigo,"],
    [61, "1:11", "De hecho, así se les concederá una entrada gloriosa en el Reino eterno de nuestro Señor y Salvador Jesucristo."],
  ]],
  ["11:15", "y él reinará para siempre jamás”.", [
    [19, "145:13", "Tu reinado es un reinado eterno y tu dominio dura por todas las generaciones."],
    [27, "2:44", "”En los días de esos reyes, el Dios del cielo establecerá un reino que nunca será destruido ni pasará a manos de ningún otro pueblo. Este reino hará añicos y pondrá fin a todos esos reinos, y será el único que permanecerá para siempre,"],
  ]],
  ["11:16", "Los 24 ancianos", [
    [66, "4:10", "los 24 ancianos caen delante del que está sentado en el trono y adoran al que vive para siempre jamás. Arrojando sus coronas delante del trono, dicen:"],
  ]],
  ["11:17", "Dijeron: “Te damos las gracias, Jehová Dios —el Todopoderoso, el que es", [
    [66, "1:4", "De Juan a las siete congregaciones que están en la provincia de Asia: Que reciban bondad inmerecida y paz de parte de “aquel que es y que era y que viene”, de parte de los siete espíritus que están delante de su trono"],
    [66, "16:5", "Entonces oí al ángel de las aguas decir: “Tú —aquel que es y que era, el Leal— eres justo porque has dictado estas sentencias."],
  ]],
  ["11:17", "y que era—, porque has asumido tu gran poder y has empezado a reinar.", [
    [19, "99:1", "Jehová ha llegado a ser rey. Que tiemblen los pueblos. Él se sienta en su trono sobre los querubines. Que retiemble la tierra."],
    [38, "14:9", "Y Jehová será Rey de toda la tierra. Ese día Jehová será el único y su nombre será el único."],
    [66, "19:6", "Y oí algo que sonaba como la voz de una gran multitud, como el sonido de muchas aguas y como el sonido de fuertes truenos. Ellos decían: “¡Alaben a Jah! ¡Y es que Jehová nuestro Dios, el Todopoderoso, ha empezado a reinar!"],
  ]],
  ["11:18", "Pero las naciones se llenaron de ira, y entonces vino tu propia ira y vino el tiempo fijado para que los muertos sean juzgados y para recompensar", [
    [58, "11:6", "Además, sin fe es imposible agradarle a Dios, porque el que se acerca a Dios tiene que creer que él existe y que recompensa a los que lo buscan con empeño."],
  ]],
  ["11:18", "a tus esclavos, los profetas,", [
    [30, "3:7", "Porque el Señor Soberano Jehová no hará nada sin haberles revelado su secreto a sus siervos, los profetas."],
    [58, "1:1", "Hace mucho tiempo, Dios les habló a nuestros antepasados por medio de los profetas en muchas ocasiones y de muchas maneras."],
    [59, "5:10", "Hermanos, tomen como ejemplo de aguantar sufrimientos y tener paciencia a los profetas que hablaron en el nombre de Jehová."],
  ]],
  ["11:18", "así como a los santos y a los que temen tu nombre —tanto a los pequeños como a los grandes—, y para destruir a los que están destruyendo la tierra”.", [
    [1, "6:11", "Ahora bien, el Dios verdadero vio que la tierra estaba arruinada y llena de violencia."],
  ]],
  ["11:19", "Entonces se abrió el santuario del templo de Dios en el cielo y se vio el arca de su pacto en el santuario de su templo.", [
    [11, "8:1", "Por aquel tiempo, Salomón reunió a los ancianos de Israel: a todos los jefes de las tribus y los jefes de las casas paternas de Israel. Vinieron a ver al rey Salomón a Jerusalén para subir el arca del pacto de Jehová desde la Ciudad de David, es decir, Sion."],
    [11, "8:6", "Entonces los sacerdotes llevaron el arca del pacto de Jehová a su lugar, dentro del cuarto más interior de la casa, el Santísimo, debajo de las alas de los querubines."],
    [58, "8:1, 2", "Pues bien, el punto principal de lo que estamos diciendo es este: nosotros tenemos a un sumo sacerdote así, y él se ha sentado a la derecha del trono de la Majestad en los cielos y es siervo del lugar santo y de la tienda verdadera que levantó Jehová, y no el hombre."],
    [58, "9:11", "Sin embargo, cuando Cristo vino como sumo sacerdote de las cosas buenas que ya han sucedido, entró en la tienda más importante y más perfecta, que no fue hecha por manos humanas, es decir, que no es de esta creación."],
  ]],
  ["12:1", "Entonces se vio en el cielo una gran señal: una mujer", [
    [1, "3:15", "Y haré que haya enemistad entre tú y la mujer, y entre tu descendencia y la descendencia de ella. Él te aplastará la cabeza, y tú le herirás el talón”."],
  ]],
  ["12:3", "Y se vio en el cielo otra señal: apareció un dragón grande de color de fuego", [
    [66, "12:9", "Así que hacia abajo fue arrojado el gran dragón, la serpiente original, al que llaman Diablo y Satanás, que está engañando a toda la tierra habitada. Él fue arrojado a la tierra, y sus ángeles fueron arrojados con él."],
  ]],
  ["12:4", "su cola arrastraba la tercera parte de las estrellas", [
    [18, "38:7", "cuando las estrellas de la mañana gritaron juntas de alegría y todos los hijos de Dios lanzaron gritos de alabanza?"],
  ]],
  ["12:4", "del cielo, y las arrojó a la tierra.", [
    [65, "1:6", "Y a los ángeles que no mantuvieron su posición original, sino que abandonaron el lugar donde les correspondía vivir, los ha reservado con cadenas eternas en profunda oscuridad para el juicio del gran día."],
  ]],
  ["12:5", "Ella dio a luz un hijo,", [
    [66, "11:15", "El séptimo ángel tocó su trompeta. Entonces hubo fuertes voces en el cielo, que decían: “El reino del mundo ha llegado a ser el Reino de nuestro Señor y de su Cristo, y él reinará para siempre jamás”."],
  ]],
  ["12:5", "un varón, que pastoreará a todas las naciones con vara de hierro.", [
    [19, "2:9", "Las quebrarás con un cetro de hierro y las harás pedazos como a una vasija de barro”."],
    [19, "110:2", "Desde Sion, Jehová extenderá el cetro de tu poder diciendo: “Ve dominando en medio de tus enemigos”."],
    [66, "19:15", "De la boca de él sale una espada larga y afilada para atacar a las naciones. Y las pastoreará con vara de hierro. Además, pisa las uvas en el lagar del furor de la ira de Dios, el Todopoderoso."],
  ]],
  ["12:6", "Y la mujer huyó al desierto, donde Dios le tiene preparado un lugar y donde sería alimentada por 1.260 días.", [
    [66, "12:14", "Pero a la mujer se le dieron las dos alas de una gran águila para que volara al desierto, a su lugar, donde tiene que ser alimentada lejos de la presencia de la serpiente por un tiempo y tiempos y medio tiempo."],
  ]],
  ["12:7", "Y estalló una guerra en el cielo. Miguel", [
    [27, "10:13", "Pero el príncipe del reino de Persia me opuso resistencia durante 21 días. Entonces Miguel, uno de los príncipes más importantes, vino a ayudarme, y me quedé allí, al lado de los reyes de Persia."],
    [27, "12:1", "”Durante ese tiempo se levantará Miguel, el gran príncipe que está de pie a favor de tu pueblo. Y habrá un tiempo de angustia como el que no habrá habido desde que comenzó a existir una nación hasta ese tiempo. Durante ese tiempo se salvará tu pueblo, todo el que esté anotado en el libro."],
    [65, "1:9", "Ahora bien, cuando Miguel el arcángel tuvo un desacuerdo con el Diablo y discutía acerca del cuerpo de Moisés, no se atrevió a condenarlo con palabras ofensivas, sino que dijo: “Que Jehová te reprenda”."],
  ]],
  ["12:9", "Así que hacia abajo fue arrojado el gran dragón,", [
    [66, "12:3", "Y se vio en el cielo otra señal: apareció un dragón grande de color de fuego que tenía 7 cabezas y 10 cuernos, y en sus cabezas había 7 coronas;"],
    [66, "20:2", "Atrapó al dragón, la serpiente original, que es el Diablo y Satanás, y lo ató por 1.000 años."],
  ]],
  ["12:9", "la serpiente original,", [
    [1, "3:1", "Ahora bien, de todos los animales salvajes del campo que Jehová Dios había hecho, la serpiente era el más cauteloso. Ella le preguntó a la mujer: “¿De veras les dijo Dios que no pueden comer de todos los árboles del jardín?”."],
    [47, "11:3", "Pero tengo miedo de que de algún modo, tal como la serpiente sedujo con su astucia a Eva, las mentes de ustedes sean corrompidas y alejadas de la sinceridad y la castidad que se le deben al Cristo."],
    [66, "12:14", "Pero a la mujer se le dieron las dos alas de una gran águila para que volara al desierto, a su lugar, donde tiene que ser alimentada lejos de la presencia de la serpiente por un tiempo y tiempos y medio tiempo."],
  ]],
  ["12:9", "al que llaman Diablo", [
    [40, "4:1", "Entonces el espíritu dirigió a Jesús al desierto para que fuera tentado por el Diablo."],
    [43, "8:44", "Ustedes son hijos de su padre, el Diablo, y quieren cumplir los deseos de su padre. Él en sus comienzos fue un asesino. No se mantuvo fiel a la verdad porque no hay verdad en él. Cada vez que dice una mentira, habla de acuerdo con su forma de ser, porque es un mentiroso y el padre de la mentira."],
    [58, "2:14", "Por lo tanto, ya que estos “hijos” son de carne y hueso, él también llegó a ser de carne y hueso, para que mediante su muerte pudiera acabar con el que tiene los medios para causar la muerte —es decir, el Diablo—"],
    [59, "4:7", "Por lo tanto, sométanse a Dios, pero opónganse al Diablo y él huirá de ustedes."],
    [60, "5:8", "¡Mantengan su buen juicio y estén vigilantes! Su adversario, el Diablo, anda a su alrededor como un león rugiente tratando de devorar a alguien."],
  ]],
  ["12:9", "y Satanás,", [
    [13, "21:1", "Entonces Satanás se levantó contra Israel e incitó a David a hacer un censo de Israel."],
    [18, "1:6", "Llegó el día en que los hijos del Dios verdadero entraron para ocupar su puesto delante de Jehová, y Satanás también se presentó entre ellos."],
    [38, "3:2", "Entonces el ángel de Jehová le dijo a Satanás: “¡Que Jehová te reprenda, Satanás! ¡Sí, que te reprenda Jehová, el que ha elegido a Jerusalén! ¿No es este hombre un leño arrebatado del fuego?”."],
    [40, "4:10", "Jesús entonces le contestó: “¡Vete, Satanás! Porque está escrito: ‘Adora a Jehová tu Dios y sírvele solo a él’”."],
    [43, "13:27", "Después de que Judas tomó el pedazo de pan, Satanás entró en él. Entonces Jesús le dijo: “Lo que estás haciendo, hazlo más rápido”."],
    [45, "16:20", "Por su parte, el Dios que da paz aplastará dentro de poco a Satanás bajo los pies de ustedes. Que la bondad inmerecida de nuestro Señor Jesús esté con ustedes."],
    [53, "2:9", "Pero la presencia del hombre que desafía la ley se debe a la actividad de Satanás con todo tipo de obras poderosas y con cosas impresionantes y milagros falsos"],
  ]],
  ["12:9", "que está engañando a toda la tierra habitada.", [
    [47, "4:4", "para los no creyentes, a quienes el dios de este sistema les ha cegado la mente, a fin de que no brille sobre ellos la luz de las gloriosas buenas noticias acerca del Cristo, que es la imagen de Dios."],
    [47, "11:14", "Y no me sorprende, porque el propio Satanás se disfraza de ángel de luz."],
    [49, "2:2", "que en otro tiempo cometieron siguiendo el sistema de este mundo, siguiendo al gobernante que tiene autoridad sobre el aire, sobre el espíritu que ahora actúa en los hijos de la desobediencia."],
    [62, "5:19", "Sabemos que nosotros provenimos de Dios, pero el mundo entero está bajo el poder del Maligno."],
  ]],
  ["12:9", "Él fue arrojado a la tierra,", [
    [42, "10:18", "A esto, él les dijo: “Veo a Satanás ya caído como un rayo del cielo."],
    [66, "12:13", "Entonces, cuando el dragón vio que había sido arrojado a la tierra, persiguió a la mujer que había dado a luz al hijo varón."],
  ]],
  ["12:10", "“¡Ahora se han hecho realidad la salvación,", [
    [45, "13:11", "Hagan esto también porque ustedes conocen el tiempo en el que estamos. Saben que ya es hora de que despierten del sueño, porque nuestra salvación está más cerca ahora que cuando nos hicimos creyentes."],
    [58, "9:28", "así también el Cristo fue ofrecido una sola vez para cargar con los pecados de muchas personas; y, cuando aparezca por segunda vez, no lo hará para ocuparse del pecado, y lo verán los que lo esperan ansiosamente para ser salvados."],
    [60, "1:5", "quienes están siendo protegidos por el poder de Dios mediante la fe, para alcanzar la salvación que está lista para ser revelada en el último periodo."],
  ]],
  ["12:10", "el poder y el Reino de nuestro Dios,", [
    [66, "11:15", "El séptimo ángel tocó su trompeta. Entonces hubo fuertes voces en el cielo, que decían: “El reino del mundo ha llegado a ser el Reino de nuestro Señor y de su Cristo, y él reinará para siempre jamás”."],
    [66, "11:17", "Dijeron: “Te damos las gracias, Jehová Dios —el Todopoderoso, el que es y que era—, porque has asumido tu gran poder y has empezado a reinar."],
  ]],
  ["12:10", "y la autoridad de su Cristo! Porque ha sido arrojado hacia abajo el acusador de nuestros hermanos, que los acusa día y noche delante de nuestro Dios.", [
    [18, "1:9", "Entonces Satanás le contestó a Jehová: “¿Acaso Job ha temido a Dios a cambio de nada?"],
    [38, "3:1", "Y me mostró al sumo sacerdote Josué, que estaba de pie delante del ángel de Jehová, y a su derecha estaba Satanás de pie para oponerse a él."],
  ]],
  ["12:11", "Ellos lo vencieron", [
    [62, "2:14", "Padres, les escribo porque han llegado a conocer al que existe desde el principio. Jóvenes, les escribo porque son fuertes y la palabra de Dios permanece en ustedes, y han vencido al Maligno."],
  ]],
  ["12:11", "gracias a la sangre del Cordero", [
    [60, "1:18, 19", "Porque ustedes saben que no fue con cosas que se corrompen —con plata o con oro— con lo que fueron liberados de la forma de vida inútil que les transmitieron sus antepasados. Más bien, fue con sangre valiosa, como la de un cordero sin ningún defecto ni mancha, la sangre de Cristo."],
  ]],
  ["12:11", "y gracias al mensaje que proclamaron,", [
    [44, "1:8", "Pero recibirán poder cuando el espíritu santo venga sobre ustedes. Y serán mis testigos en Jerusalén, en toda Judea y Samaria, y hasta la parte más lejana de la tierra”."],
    [55, "1:8", "Así que no te avergüences del testimonio acerca de nuestro Señor ni tampoco de mí, que soy prisionero por su causa. Más bien, acepta las dificultades que tengas que sufrir por las buenas noticias confiando en el poder de Dios."],
    [66, "1:9", "Yo, Juan, hermano y compañero de ustedes en la persecución, en el reino y en el aguante en unión con Jesús, estuve en la isla llamada Patmos por hablar acerca de Dios y por dar testimonio acerca de Jesús."],
  ]],
  ["12:11", "y no amaron su vida", [
    [40, "16:25", "Porque el que quiera salvar su vida la perderá, pero el que pierda su vida por causa de mí la encontrará."],
    [42, "14:26", "“Si alguien viene a mí y no odia a su padre, su madre, su esposa, sus hijos, sus hermanos y hermanas, y hasta su propia vida, no puede ser mi discípulo."],
    [44, "20:24", "Sin embargo, no me importa mi propia vida con tal de que termine mi carrera y el ministerio que recibí del Señor Jesús de dar un testimonio completo de las buenas noticias de la bondad inmerecida de Dios."],
  ]],
  ["12:12", "Por esta razón, ¡alégrense, cielos y los que viven en ellos! Pero ¡ay de la tierra y del mar!", [
    [23, "57:20", "“Pero los malvados son como el mar agitado que no puede calmarse, cuyas aguas siguen arrojando algas y fango."],
    [23, "60:2", "¡Mira! La oscuridad cubrirá la tierra y densas tinieblas a las naciones; pero sobre ti brillará Jehová, y sobre ti se verá su gloria."],
    [66, "17:15", "Él me dijo: “Las aguas que viste, donde está sentada la prostituta, representan pueblos, multitudes, naciones y lenguas."],
  ]],
  ["12:12", "Porque el Diablo ha bajado adonde están ustedes lleno de furia, ya que sabe que le queda poco tiempo”.", [
    [40, "24:34", "Les aseguro que esta generación de ningún modo desaparecerá hasta que sucedan todas estas cosas."],
    [45, "16:20", "Por su parte, el Dios que da paz aplastará dentro de poco a Satanás bajo los pies de ustedes. Que la bondad inmerecida de nuestro Señor Jesús esté con ustedes."],
    [55, "3:1", "Pero debes saber que en los últimos días vendrán tiempos críticos y difíciles de soportar."],
    [61, "3:3", "Ante todo, tienen que saber que en los últimos días aparecerán burlones con sus burlas y actuarán de acuerdo con sus propios deseos,"],
  ]],
  ["12:13", "Entonces, cuando el dragón vio que había sido arrojado a la tierra,", [
    [42, "10:18", "A esto, él les dijo: “Veo a Satanás ya caído como un rayo del cielo."],
  ]],
  ["12:13", "persiguió a la mujer", [
    [1, "3:15", "Y haré que haya enemistad entre tú y la mujer, y entre tu descendencia y la descendencia de ella. Él te aplastará la cabeza, y tú le herirás el talón”."],
    [66, "12:1", "Entonces se vio en el cielo una gran señal: una mujer estaba vestida con el sol, tenía la luna debajo de sus pies y en su cabeza llevaba una corona de 12 estrellas."],
  ]],
  ["12:14", "Pero a la mujer se le dieron las dos alas de una gran águila", [
    [2, "19:4", "‘Ustedes han visto con sus propios ojos lo que les hice a los egipcios. Lo hice para llevarlos sobre alas de águilas y traerlos hasta mí."],
    [23, "40:31", "pero los que ponen su esperanza en Jehová recobrarán las fuerzas. Alzarán el vuelo como si tuvieran alas de águila. Correrán y no se agotarán; andarán y no se cansarán”."],
  ]],
  ["12:14", "para que volara al desierto, a su lugar, donde tiene que ser alimentada lejos de la presencia de la serpiente", [
    [1, "3:1", "Ahora bien, de todos los animales salvajes del campo que Jehová Dios había hecho, la serpiente era el más cauteloso. Ella le preguntó a la mujer: “¿De veras les dijo Dios que no pueden comer de todos los árboles del jardín?”."],
    [47, "11:3", "Pero tengo miedo de que de algún modo, tal como la serpiente sedujo con su astucia a Eva, las mentes de ustedes sean corrompidas y alejadas de la sinceridad y la castidad que se le deben al Cristo."],
  ]],
  ["12:14", "por un tiempo y tiempos y medio tiempo.", [
    [66, "12:6", "Y la mujer huyó al desierto, donde Dios le tiene preparado un lugar y donde sería alimentada por 1.260 días."],
  ]],
  ["12:17", "De modo que el dragón se enfureció con la mujer y fue a guerrear contra los que quedan de la descendencia de ella.", [
    [1, "3:15", "Y haré que haya enemistad entre tú y la mujer, y entre tu descendencia y la descendencia de ella. Él te aplastará la cabeza, y tú le herirás el talón”."],
  ]],
  ["12:17", "Estos son los que obedecen los mandamientos de Dios y tienen la misión de dar testimonio acerca de Jesús.", [
    [40, "24:9", "”Entonces los perseguirán y los matarán, y todas las naciones los odiarán por causa de mi nombre."],
    [44, "1:8", "Pero recibirán poder cuando el espíritu santo venga sobre ustedes. Y serán mis testigos en Jerusalén, en toda Judea y Samaria, y hasta la parte más lejana de la tierra”."],
    [66, "1:9", "Yo, Juan, hermano y compañero de ustedes en la persecución, en el reino y en el aguante en unión con Jesús, estuve en la isla llamada Patmos por hablar acerca de Dios y por dar testimonio acerca de Jesús."],
    [66, "6:9", "Cuando el Cordero abrió el quinto sello, vi debajo del altar las almas de los que habían sido asesinados por ser fieles a la palabra de Dios y por el testimonio que habían dado."],
  ]],
  ["13:1", "Entonces vi una bestia salvaje", [
    [66, "11:7", "Cuando hayan terminado de dar su testimonio, la bestia salvaje que sube del abismo guerreará contra ellos, los vencerá y los matará."],
    [66, "13:18", "Para esto se necesita tener sabiduría: el que sea perspicaz, que calcule el número de la bestia salvaje, porque es un número humano; su número es 666."],
  ]],
  ["13:1", "que subía del mar.", [
    [23, "57:20", "“Pero los malvados son como el mar agitado que no puede calmarse, cuyas aguas siguen arrojando algas y fango."],
    [66, "21:1", "Entonces vi un nuevo cielo y una nueva tierra; porque el cielo anterior y la tierra anterior habían desaparecido, y el mar ya no existe."],
  ]],
  ["13:2", "La bestia salvaje que vi parecía un leopardo, pero sus pies eran como de oso y su boca como de león. Y el dragón", [
    [66, "12:9", "Así que hacia abajo fue arrojado el gran dragón, la serpiente original, al que llaman Diablo y Satanás, que está engañando a toda la tierra habitada. Él fue arrojado a la tierra, y sus ángeles fueron arrojados con él."],
  ]],
  ["13:2", "le dio a la bestia su poder, su trono y gran autoridad.", [
    [42, "4:6", "El Diablo entonces le dijo: “Te daré la gloria de estos reinos y autoridad sobre ellos, porque esta autoridad me la han entregado a mí y yo se la doy a quien yo quiera."],
  ]],
  ["13:3", "Vi que una de las cabezas de ella parecía haber sido herida de muerte, pero esa herida mortal había sido curada.", [
    [66, "13:14", "Engaña a los que viven en la tierra con las señales que se le permitió realizar en presencia de la bestia salvaje, mientras les dice a los que viven en la tierra que le hagan una imagen a la bestia salvaje, la que tenía una herida de espada pero revivió."],
  ]],
  ["13:5", "Se le dio una boca que decía cosas arrogantes y blasfemias, y se le dio autoridad para actuar por 42 meses.", [
    [66, "11:2, 3", "Pero pasa por alto el patio que está fuera del santuario del templo y no lo midas, porque ha sido entregado a las naciones, que pisotearán la ciudad santa por 42 meses. Haré que mis dos testigos profeticen 1.260 días vestidos de tela de saco”."],
  ]],
  ["13:6", "Luego ella abrió su boca para decir blasfemias", [
    [27, "7:25", "Hablará en contra del Altísimo y continuamente acosará a los santos del Supremo. Tratará de cambiar los tiempos y la ley, y ellos serán entregados en sus manos por un tiempo, tiempos y la mitad de un tiempo."],
  ]],
  ["13:6", "contra Dios, para blasfemar contra su nombre, contra su lugar de residencia, sí, contra los que viven en el cielo.", [
    [66, "12:12", "Por esta razón, ¡alégrense, cielos y los que viven en ellos! Pero ¡ay de la tierra y del mar! Porque el Diablo ha bajado adonde están ustedes lleno de furia, ya que sabe que le queda poco tiempo”."],
  ]],
  ["13:7", "Se le permitió guerrear contra los santos y vencerlos,", [
    [66, "12:17", "De modo que el dragón se enfureció con la mujer y fue a guerrear contra los que quedan de la descendencia de ella. Estos son los que obedecen los mandamientos de Dios y tienen la misión de dar testimonio acerca de Jesús."],
  ]],
  ["13:8", "Y todos los que viven en la tierra la adorarán. Desde la fundación del mundo, no se ha escrito el nombre de ninguno de ellos en el rollo de la vida", [
    [66, "3:5", "El que venza irá vestido así, con ropas blancas, y jamás borraré su nombre del libro de la vida, sino que reconoceré su nombre delante de mi Padre y delante de sus ángeles."],
    [66, "21:27", "Pero nada que esté contaminado ni nadie que haga algo repugnante y engañoso entrará jamás en ella. Solo entrarán los que estén inscritos en el rollo de la vida del Cordero."],
  ]],
  ["13:8", "del Cordero que fue sacrificado.", [
    [23, "53:7", "Fue oprimido y dejó que lo maltrataran, pero él no abría la boca. Fue llevado como oveja al matadero, como una oveja que se queda callada ante sus esquiladores, y él no abría la boca."],
    [40, "27:50", "Jesús volvió a gritar con fuerza, y entregó su espíritu."],
    [66, "5:6", "En medio del trono y de los cuatro seres vivientes y en medio de los ancianos, vi de pie un cordero que parecía haber sido sacrificado. Tenía siete cuernos y siete ojos. (Los ojos representan los siete espíritus de Dios que han sido enviados por toda la tierra)."],
    [66, "5:12", "y decían con voz fuerte: “El Cordero que fue sacrificado merece recibir el poder, las riquezas, la sabiduría, la fuerza, la honra, la gloria y la bendición”."],
  ]],
  ["13:9", "Si alguien tiene oídos, que oiga.", [
    [40, "11:15", "El que tenga oídos, que escuche con atención."],
  ]],
  ["13:10", "Si alguien tiene que ser capturado, será capturado. Si alguien mata con la espada, se le matará con la espada.", [
    [40, "26:52", "Jesús entonces le dijo: “Guarda tu espada, porque todos los que usan la espada morirán a espada."],
  ]],
  ["13:10", "Por eso los santos", [
    [27, "7:18", "Pero los santos del Supremo recibirán el reino y poseerán el reino para siempre, sí, para siempre jamás’."],
    [46, "6:2", "¿Es que no saben que los santos van a juzgar al mundo? Y, si ustedes van a juzgar al mundo, ¿no son capaces de juzgar asuntos de muy poca importancia?"],
    [66, "20:6", "Feliz y santo el que tiene parte en la primera resurrección; la muerte segunda no tiene autoridad sobre ellos, sino que serán sacerdotes de Dios y del Cristo, y reinarán con él por los 1.000 años."],
  ]],
  ["13:10", "necesitan tener aguante", [
    [40, "24:13", "Pero el que aguante hasta el fin será salvado."],
    [58, "10:36", "Porque ustedes necesitan aguantar para que, cuando hayan hecho la voluntad de Dios, reciban lo que él ha prometido."],
    [58, "12:3", "Sí, piensen detenidamente en el que aguantó tantas palabras hostiles de parte de los pecadores que actuaban en contra de sus propios intereses, para que no se cansen ni se rindan."],
  ]],
  ["13:10", "y fe.", [
    [66, "2:10", "No tengas miedo de las cosas que vas a sufrir. Mira, el Diablo seguirá metiendo a algunos de ustedes en prisión para que sean puestos a prueba por completo, y sufrirán persecución por 10 días. Sé fiel hasta la muerte y yo te daré la corona de la vida."],
  ]],
  ["13:11", "Entonces vi otra bestia salvaje que subía de la tierra. Tenía dos cuernos como de cordero, pero empezó a hablar como un dragón.", [
    [66, "16:13", "Y vi tres mensajes inspirados impuros parecidos a ranas salir de la boca del dragón, de la boca de la bestia salvaje y de la boca del falso profeta."],
    [66, "20:2", "Atrapó al dragón, la serpiente original, que es el Diablo y Satanás, y lo ató por 1.000 años."],
  ]],
  ["13:12", "Ejerce toda la autoridad de la primera bestia salvaje", [
    [66, "13:1", "Él se quedó de pie en la arena del mar. Entonces vi una bestia salvaje que subía del mar. Tenía 10 cuernos y 7 cabezas. En sus cuernos llevaba 10 coronas y en sus cabezas nombres blasfemos."],
  ]],
  ["13:12", "en presencia de ella. Hace que la tierra y sus habitantes adoren a la primera bestia salvaje, la que fue curada de su herida mortal.", [
    [66, "13:3", "Vi que una de las cabezas de ella parecía haber sido herida de muerte, pero esa herida mortal había sido curada. Y toda la tierra siguió a la bestia salvaje con admiración."],
  ]],
  ["13:14", "Engaña a los que viven en la tierra con las señales que se le permitió realizar en presencia de la bestia salvaje, mientras les dice a los que viven en la tierra que le hagan una imagen", [
    [66, "19:20", "Y la bestia salvaje fue atrapada, y junto con ella el falso profeta que realizó delante de ella las señales con las que engañó a los que recibieron la marca de la bestia salvaje y a los que adoran a la imagen de ella. Mientras todavía estaban vivos, los dos fueron arrojados al lago de fuego que arde con azufre."],
    [66, "20:4", "Vi tronos, y a los que se sentaron en ellos se les dio autoridad para juzgar. Así es, vi las almas de los que habían sido ejecutados por el testimonio que dieron acerca de Jesús y por hablar de Dios, quienes no habían adorado ni a la bestia salvaje ni a su imagen y no habían recibido la marca ni en la frente ni en la mano. Estos llegaron a vivir y reinaron con el Cristo por 1.000 años."],
  ]],
  ["13:14", "a la bestia salvaje, la que tenía una herida de espada pero revivió.", [
    [66, "13:3", "Vi que una de las cabezas de ella parecía haber sido herida de muerte, pero esa herida mortal había sido curada. Y toda la tierra siguió a la bestia salvaje con admiración."],
  ]],
  ["13:16", "A todos —pequeños y grandes, ricos y pobres, libres y esclavos— les impone la obligación de ser marcados en la mano derecha o en la frente", [
    [66, "14:9, 10", "Otro ángel, un tercero, los siguió, y decía con voz fuerte: “Si alguien adora a la bestia salvaje y a su imagen, y recibe una marca en la frente o en la mano, también beberá del vino de la furia de Dios, servido sin diluir en la copa de su ira, y será atormentado con fuego y azufre a la vista de los santos ángeles y a la vista del Cordero."],
    [66, "16:2", "El primer ángel se fue y derramó su tazón en la tierra. Y una úlcera dolorosa y maligna hizo sufrir a las personas que tenían la marca de la bestia salvaje y que adoraban a su imagen."],
    [66, "19:20", "Y la bestia salvaje fue atrapada, y junto con ella el falso profeta que realizó delante de ella las señales con las que engañó a los que recibieron la marca de la bestia salvaje y a los que adoran a la imagen de ella. Mientras todavía estaban vivos, los dos fueron arrojados al lago de fuego que arde con azufre."],
  ]],
  ["13:17", "para que nadie pueda comprar o vender excepto la persona que tenga la marca, el nombre", [
    [66, "14:11", "El humo de su tormento subirá para siempre jamás. Y los que adoran a la bestia salvaje y a su imagen y los que reciben la marca de su nombre no tendrán descanso ni de día ni de noche."],
  ]],
  ["13:17", "de la bestia salvaje o el número de su nombre.", [
    [66, "15:2", "También vi algo que parecía un mar de vidrio mezclado con fuego y a los que habían vencido a la bestia salvaje, a su imagen y al número de su nombre. Estos estaban de pie al lado del mar de vidrio; tenían en las manos arpas de Dios."],
  ]],
  ["13:18", "Para esto se necesita tener sabiduría: el que sea perspicaz, que calcule el número de la bestia salvaje, porque es un número humano; su número es 666.", [
    [27, "3:1", "El rey Nabucodonosor hizo una estatua de oro de 60 codos de alto y 6 codos de ancho. La colocó en la llanura de Dura, en la provincia de Babilonia."],
  ]],
  ["14:1", "Entonces vi al Cordero", [
    [43, "1:29", "Al día siguiente, Juan vio a Jesús viniendo hacia él y dijo: “¡Miren, el Cordero de Dios que quita el pecado del mundo!"],
    [66, "5:6", "En medio del trono y de los cuatro seres vivientes y en medio de los ancianos, vi de pie un cordero que parecía haber sido sacrificado. Tenía siete cuernos y siete ojos. (Los ojos representan los siete espíritus de Dios que han sido enviados por toda la tierra)."],
    [66, "22:3", "Y ya no habrá ninguna maldición, sino que el trono de Dios y del Cordero estará en la ciudad. Y sus esclavos le darán servicio sagrado,"],
  ]],
  ["14:1", "de pie en el monte Sion,", [
    [19, "2:6", "dirá: “Yo mismo he establecido a mi rey en Sion, mi santa montaña”."],
    [58, "12:22", "Pero ustedes se han acercado a un monte Sion y a una ciudad del Dios vivo —la Jerusalén celestial—, a miríadas de ángeles"],
    [60, "2:6", "Porque un pasaje de las Escrituras dice: “¡Miren! Pongo en Sion una piedra escogida, una valiosa piedra angular de fundamento, y el que demuestre fe en ella jamás será decepcionado”."],
  ]],
  ["14:1", "y con él 144.000", [
    [66, "7:4", "Y oí el número de los sellados: 144.000 sellados, de todas las tribus de los hijos de Israel."],
  ]],
  ["14:1", "que llevan escritos en la frente el nombre de él y el nombre de su Padre.", [
    [66, "3:12", "”’Al que venza lo haré columna en el templo de mi Dios, y ya nunca saldrá de ahí. Sobre él escribiré el nombre de mi Dios, el nombre de la ciudad de mi Dios —la Nueva Jerusalén que baja del cielo, desde donde está mi Dios— y mi nuevo nombre."],
  ]],
  ["14:3", "Ellos están cantando delante del trono y delante de los cuatro seres vivientes", [
    [66, "4:6", "Delante del trono había una especie de mar de vidrio, parecido al cristal. En medio del trono y alrededor del trono había cuatro seres vivientes llenos de ojos por delante y por detrás."],
  ]],
  ["14:3", "y de los ancianos", [
    [66, "4:4", "Alrededor del trono había 24 tronos, y en estos tronos vi sentados a 24 ancianos. Llevaban ropas blancas y una corona de oro en la cabeza."],
    [66, "19:4", "Los 24 ancianos y los cuatro seres vivientes cayeron de rodillas y adoraron a Dios, que está sentado en el trono, y dijeron: “¡Amén! ¡Alaben a Jah!”."],
  ]],
  ["14:3", "lo que parece ser una canción nueva.", [
    [19, "33:3", "Cántenle una canción nueva; pulsen las cuerdas con destreza y con gritos de alegría."],
    [19, "98:1", "Cántenle una canción nueva a Jehová, porque ha hecho cosas maravillosas. Su mano derecha, su santo brazo, ha logrado la salvación."],
    [19, "149:1", "¡Alaben a Jah! Cántenle a Jehová una canción nueva, alábenlo en la congregación de los leales."],
    [66, "5:9", "Y cantan una canción nueva que dice: “Mereces tomar el rollo y abrir sus sellos, porque fuiste sacrificado y con tu sangre compraste para Dios personas de toda tribu, lengua, pueblo y nación."],
  ]],
  ["14:3", "Nadie podía aprender bien esa canción aparte de los 144.000", [
    [66, "7:4", "Y oí el número de los sellados: 144.000 sellados, de todas las tribus de los hijos de Israel."],
  ]],
  ["14:4", "Estos son los que no se contaminaron con mujeres; de hecho, son vírgenes.", [
    [47, "11:2", "Porque me intereso por ustedes con un interés como el de Dios, pues yo personalmente los prometí en matrimonio a un solo esposo, el Cristo, y quiero presentarlos ante él como una virgen casta."],
    [59, "1:27", "Desde el punto de vista de nuestro Dios y Padre, la forma de adoración pura y sin contaminar es esta: cuidar de los huérfanos y de las viudas en sus dificultades y mantenerse sin mancha del mundo."],
    [59, "4:4", "Adúlteras, ¿no saben que la amistad con el mundo es enemistad con Dios? Por lo tanto, cualquiera que quiere ser amigo del mundo se está haciendo enemigo de Dios."],
  ]],
  ["14:4", "Son los que van siguiendo al Cordero vaya donde vaya.", [
    [60, "2:21", "De hecho, para esto fueron llamados, porque el propio Cristo sufrió por ustedes y así les puso el ejemplo para que siguieran fielmente sus pasos."],
  ]],
  ["14:4", "Fueron comprados", [
    [46, "6:20", "porque se pagó un precio por ustedes. Por lo tanto, usen su cuerpo para darle gloria a Dios."],
    [46, "7:23", "Se pagó un precio por ustedes; dejen de hacerse esclavos de los hombres."],
    [66, "5:9", "Y cantan una canción nueva que dice: “Mereces tomar el rollo y abrir sus sellos, porque fuiste sacrificado y con tu sangre compraste para Dios personas de toda tribu, lengua, pueblo y nación."],
  ]],
  ["14:4", "de entre la humanidad como primicias", [
    [59, "1:18", "Fue su voluntad hacernos nacer mediante la palabra de la verdad, a fin de que seamos unas primicias de sus criaturas."],
  ]],
  ["14:5", "y no se encontró ningún engaño en su boca; no tienen ningún defecto.", [
    [49, "5:25-27", "Esposos, sigan amando a sus esposas, tal como el Cristo también amó a la congregación y se entregó por ella para santificarla purificándola con el baño de agua por medio de la palabra, para presentar a la congregación ante sí mismo en todo su esplendor, sin manchas ni arrugas ni ninguna de esas cosas, sino santa y sin ningún defecto."],
    [65, "1:24", "Ahora, al que puede protegerlos de caer en el pecado y hacer que estén de pie, sin defecto y con gran alegría, delante de su gloria,"],
  ]],
  ["14:6", "Vi a otro ángel que volaba en medio del cielo. Tenía buenas noticias eternas que anunciarles a los que viven en la tierra: a toda nación, tribu, lengua y pueblo.", [
    [40, "24:14", "Y las buenas noticias del Reino se predicarán en toda la tierra habitada para testimonio a todas las naciones, y entonces vendrá el fin."],
    [41, "13:10", "Además, primero se tienen que predicar las buenas noticias en todas las naciones."],
    [44, "1:8", "Pero recibirán poder cuando el espíritu santo venga sobre ustedes. Y serán mis testigos en Jerusalén, en toda Judea y Samaria, y hasta la parte más lejana de la tierra”."],
  ]],
  ["14:7", "Decía con voz fuerte: “Teman a Dios y denle gloria, porque ha llegado la hora de su juicio.", [
    [61, "2:9", "Así que Jehová sabe rescatar de las pruebas a las personas que le tienen devoción y reservar a las personas injustas para que sean destruidas en el día de juicio,"],
  ]],
  ["14:7", "Así que adoren al que hizo el cielo, la tierra, el mar", [
    [2, "20:11", "Porque Jehová hizo en seis días los cielos, la tierra, el mar y todo lo que hay en ellos, pero el séptimo día se puso a descansar. Por eso Jehová bendijo el sábado y lo hizo sagrado."],
    [19, "146:6", "el que hizo el cielo, la tierra, el mar y todo lo que hay en ellos, y que siempre es fiel,"],
  ]],
  ["14:8", "Después vino un segundo ángel, que decía: “¡Ha caído! ¡Babilonia la Grande", [
    [66, "17:18", "Y la mujer que viste representa a la gran ciudad que gobierna como reina sobre los reyes de la tierra”."],
  ]],
  ["14:8", "ha caído!", [
    [23, "21:9", "Mira lo que viene por ahí: ¡hombres en un carro de guerra tirado por un par de caballos!”. Entonces levantó la voz y dijo: “¡Ha caído! ¡Babilonia ha caído! ¡Él ha estrellado contra el suelo todas las imágenes esculpidas de sus dioses!”."],
    [66, "18:21", "Y un ángel fuerte levantó una piedra parecida a una gran piedra de molino y la arrojó al mar diciendo: “Así, de un golpe, será arrojada hacia abajo Babilonia la gran ciudad, y nunca más se la volverá a ver."],
  ]],
  ["14:8", "Esa que hizo que todas las naciones bebieran del vino de la pasión de su inmoralidad sexual”.", [
    [24, "51:7, 8", "Babilonia ha sido una copa de oro en la mano de Jehová; ella ha emborrachado a toda la tierra. Las naciones han bebido de su vino, y por eso las naciones han enloquecido. De repente Babilonia ha caído y está hecha pedazos. ¡Lloren por ella! Consíganle bálsamo para su dolor; tal vez pueda curarse”."],
    [66, "17:1, 2", "Uno de los siete ángeles que tenían los siete tazones vino y me dijo: “Ven, que te voy a mostrar la sentencia contra la gran prostituta que se sienta sobre muchas aguas. Con ella los reyes de la tierra tuvieron relaciones sexuales inmorales, y los habitantes de la tierra se emborracharon con el vino de su inmoralidad sexual”."],
    [66, "18:2, 3", "Él gritó con voz fuerte: “¡Ha caído! ¡Babilonia la Grande ha caído! Se ha convertido en guarida de demonios, donde están al acecho todos los espíritus impuros y todas las aves impuras y odiadas. Porque todas las naciones fueron víctimas del vino de la pasión de su inmoralidad sexual; con ella los reyes de la tierra tuvieron relaciones sexuales inmorales, y los comerciantes de la tierra se hicieron ricos gracias al poder de su lujo descarado”."],
  ]],
  ["14:9", "Otro ángel, un tercero, los siguió, y decía con voz fuerte: “Si alguien adora a la bestia salvaje", [
    [66, "13:1", "Él se quedó de pie en la arena del mar. Entonces vi una bestia salvaje que subía del mar. Tenía 10 cuernos y 7 cabezas. En sus cuernos llevaba 10 coronas y en sus cabezas nombres blasfemos."],
  ]],
  ["14:9", "y a su imagen, y recibe una marca en la frente o en la mano,", [
    [66, "13:15, 16", "Y se le permitió darle aliento de vida a la imagen de la bestia salvaje, para que la imagen de la bestia salvaje hablara e hiciera matar a todos los que se negaran a adorar a la imagen de la bestia salvaje. A todos —pequeños y grandes, ricos y pobres, libres y esclavos— les impone la obligación de ser marcados en la mano derecha o en la frente"],
  ]],
  ["14:10", "también beberá del vino de la furia de Dios, servido sin diluir en la copa de su ira,", [
    [19, "75:8", "Porque Jehová tiene una copa en la mano; el vino está espumando y bien mezclado. Sin falta, él lo derramará, y todos los malvados de la tierra se lo beberán hasta la última gota”."],
    [66, "11:18", "Pero las naciones se llenaron de ira, y entonces vino tu propia ira y vino el tiempo fijado para que los muertos sean juzgados y para recompensar a tus esclavos, los profetas, así como a los santos y a los que temen tu nombre —tanto a los pequeños como a los grandes—, y para destruir a los que están destruyendo la tierra”."],
    [66, "16:19", "La gran ciudad quedó dividida en tres partes y las ciudades de las naciones se vinieron abajo; y Dios se acordó de Babilonia la Grande para darle la copa del vino del furor de su ira."],
  ]],
  ["14:10", "y será atormentado con fuego y azufre", [
    [66, "21:8", "Pero a los cobardes, a los que no tienen fe, a los que son sucios y repugnantes, a los asesinos, a los que son sexualmente inmorales, a los que practican el espiritismo, a los idólatras y a todos los mentirosos les espera el lago que arde con fuego y azufre, que representa la muerte segunda”."],
  ]],
  ["14:11", "El humo de su tormento subirá para siempre jamás.", [
    [40, "25:46", "Estos irán a la destrucción eterna, pero los justos irán a la vida eterna”."],
    [53, "1:9", "Estos mismos sufrirán el castigo judicial de destrucción eterna, siendo así eliminados de delante del Señor y de su gloriosa fuerza,"],
    [66, "19:3", "Y enseguida dijeron por segunda vez: “¡Alaben a Jah! El humo de ella seguirá subiendo para siempre jamás”."],
  ]],
  ["14:11", "Y los que adoran a la bestia salvaje y a su imagen y los que reciben la marca de su nombre", [
    [66, "13:16-18", "A todos —pequeños y grandes, ricos y pobres, libres y esclavos— les impone la obligación de ser marcados en la mano derecha o en la frente para que nadie pueda comprar o vender excepto la persona que tenga la marca, el nombre de la bestia salvaje o el número de su nombre. Para esto se necesita tener sabiduría: el que sea perspicaz, que calcule el número de la bestia salvaje, porque es un número humano; su número es 666."],
    [66, "16:2", "El primer ángel se fue y derramó su tazón en la tierra. Y una úlcera dolorosa y maligna hizo sufrir a las personas que tenían la marca de la bestia salvaje y que adoraban a su imagen."],
    [66, "20:4", "Vi tronos, y a los que se sentaron en ellos se les dio autoridad para juzgar. Así es, vi las almas de los que habían sido ejecutados por el testimonio que dieron acerca de Jesús y por hablar de Dios, quienes no habían adorado ni a la bestia salvaje ni a su imagen y no habían recibido la marca ni en la frente ni en la mano. Estos llegaron a vivir y reinaron con el Cristo por 1.000 años."],
  ]],
  ["14:12", "Por eso los santos —los que obedecen los mandamientos de Dios y se aferran a la fe", [
    [58, "10:38", "“Pero mi justo vivirá por su fe”, y, “si se echa para atrás, él no será de mi agrado”."],
  ]],
  ["14:12", "en Jesús— necesitan tener aguante”.", [
    [66, "13:10", "Si alguien tiene que ser capturado, será capturado. Si alguien mata con la espada, se le matará con la espada. Por eso los santos necesitan tener aguante y fe."],
  ]],
  ["14:13", "Y oí una voz que venía del cielo y decía: “Escribe esto: ‘Felices los muertos que mueren en unión con el Señor", [
    [46, "15:51, 52", "¡Miren! Les digo un secreto sagrado: no todos nos dormiremos en la muerte, pero todos seremos cambiados en un momento, en un abrir y cerrar de ojos, durante el toque de la última trompeta. Porque la trompeta sonará y los muertos serán resucitados incorruptibles, y nosotros seremos cambiados."],
    [52, "4:16, 17", "porque el Señor mismo descenderá del cielo con una orden, con voz de arcángel y con la trompeta de Dios, y los que están muertos en unión con Cristo resucitarán primero. Después, los que estemos vivos y sobrevivamos seremos arrebatados junto con ellos en las nubes para encontrarnos con el Señor en el aire, y así siempre estaremos con el Señor."],
  ]],
  ["14:14", "Entonces vi una nube blanca, y había alguien parecido a un hijo del hombre", [
    [27, "7:13", "”Seguí mirando y en las visiones de la noche vi venir con las nubes de los cielos a alguien parecido a un hijo del hombre, y le dieron acceso al Anciano de Días y lo llevaron ante su presencia."],
  ]],
  ["14:15", "Otro ángel salió del santuario del templo y le gritó con voz fuerte al que estaba sentado en la nube: “¡Comienza a usar la hoz y cosecha, que ha llegado la hora de cosechar, porque la cosecha de la tierra está totalmente madura!”.", [
    [40, "13:30", "Dejen que crezcan juntos hasta la cosecha, y en la temporada de la cosecha les diré a los cosechadores que primero arranquen la mala hierba y la aten en manojos para quemarla y que luego recojan el trigo y lo guarden en mi granero’”."],
  ]],
  ["14:18", "Y del altar salió otro ángel más, que tenía autoridad sobre el fuego. Y, gritando con voz fuerte, le dijo al que tenía la hoz afilada: “¡Comienza a usar la hoz afilada y recoge los racimos de la vid de la tierra, porque sus uvas ya están maduras!”.", [
    [29, "3:13", "Pasen la hoz, porque la cosecha está madura. Bajen y pisen, porque el lagar de vino está lleno. Las tinas de los lagares rebosan, porque su maldad es abundante."],
  ]],
  ["14:19", "El ángel metió la hoz en la tierra y cortó la vid de la tierra, y la arrojó en el gran lagar de la furia de Dios.", [
    [66, "19:11", "Vi el cielo abierto; y en esto apareció un caballo blanco. Su jinete se llama Fiel y Verdadero, y juzga y guerrea con justicia."],
    [66, "19:15", "De la boca de él sale una espada larga y afilada para atacar a las naciones. Y las pastoreará con vara de hierro. Además, pisa las uvas en el lagar del furor de la ira de Dios, el Todopoderoso."],
  ]],
  ["15:1", "Vi en el cielo otra señal, grande y maravillosa: siete ángeles", [
    [66, "16:1", "Entonces oí una voz fuerte que venía del santuario y les decía a los siete ángeles: “Vayan y derramen en la tierra los siete tazones de la furia de Dios”."],
  ]],
  ["15:1", "con siete plagas. Estas son las últimas, porque por medio de ellas la furia de Dios llegará a su fin.", [
    [66, "16:17", "El séptimo ángel derramó su tazón en el aire. Con esto, una voz fuerte salió del santuario, desde el trono, y dijo: “¡Ya está hecho!”."],
  ]],
  ["15:2", "También vi algo que parecía un mar de vidrio", [
    [11, "7:23", "Entonces hizo el Mar de metal fundido. Era circular, medía 10 codos de borde a borde, tenía 5 codos de alto y se necesitaba un cordón de 30 codos para rodearlo."],
    [66, "4:6", "Delante del trono había una especie de mar de vidrio, parecido al cristal. En medio del trono y alrededor del trono había cuatro seres vivientes llenos de ojos por delante y por detrás."],
  ]],
  ["15:2", "mezclado con fuego y a los que habían vencido", [
    [66, "2:7", "El que tenga oídos, que oiga lo que el espíritu les dice a las congregaciones: al que venza le concederé comer del árbol de la vida, que está en el paraíso de Dios’."],
  ]],
  ["15:2", "a la bestia salvaje, a su imagen", [
    [66, "13:15", "Y se le permitió darle aliento de vida a la imagen de la bestia salvaje, para que la imagen de la bestia salvaje hablara e hiciera matar a todos los que se negaran a adorar a la imagen de la bestia salvaje."],
  ]],
  ["15:2", "y al número de su nombre.", [
    [66, "13:18", "Para esto se necesita tener sabiduría: el que sea perspicaz, que calcule el número de la bestia salvaje, porque es un número humano; su número es 666."],
  ]],
  ["15:3", "Estaban cantando la canción de Moisés,", [
    [2, "15:1", "En aquella ocasión, Moisés y los israelitas le cantaron esta canción a Jehová: “Le cantaré a Jehová porque ha triunfado con gran gloria. Al caballo y a su jinete los arrojó al mar."],
    [5, "31:30", "Entonces Moisés le recitó de principio a fin la letra de esta canción a toda la congregación de Israel:"],
  ]],
  ["15:3", "el esclavo de Dios, y la canción del Cordero.", [
    [43, "1:29", "Al día siguiente, Juan vio a Jesús viniendo hacia él y dijo: “¡Miren, el Cordero de Dios que quita el pecado del mundo!"],
  ]],
  ["15:3", "“Grandes y maravillosas son tus obras,", [
    [2, "15:11", "¿Quién entre los dioses es como tú, oh, Jehová? ¿Quién es como tú, que demuestras ser supremo en santidad? Tú eres aquel a quien se debe temer y alabar con canciones, aquel que hace cosas impresionantes."],
    [19, "111:2", "Las obras de Jehová son grandiosas; ד [dálet] todos los que disfrutan de ellas las estudian."],
    [19, "139:14", "Te alabo porque estoy hecho de forma maravillosa, impresionante. Tus obras son maravillosas, y eso lo sé muy bien."],
  ]],
  ["15:3", "Jehová Dios, el Todopoderoso.", [
    [2, "6:3", "Yo me aparecía a Abrahán, Isaac y Jacob como el Dios Todopoderoso, pero con respecto a mi nombre, Jehová, no me di a conocer a ellos."],
  ]],
  ["15:3", "Justos y verdaderos son tus caminos,", [
    [5, "32:4", "Él es la Roca, todo lo que hace es perfecto, porque todos sus caminos son justos. Es un Dios fiel que nunca comete injusticias. Él es justo y recto."],
    [19, "145:17", "Jehová es justo en todos sus caminos y leal en todo lo que hace."],
  ]],
  ["15:3", "Rey de la eternidad.", [
    [24, "10:10", "Pero Jehová es el verdadero Dios. Él es el Dios vivo y el Rey eterno. Por su indignación, la tierra temblará, y ninguna nación podrá soportar su furia."],
    [54, "1:17", "Al Rey de la eternidad, incorruptible, invisible, el único Dios, vayan la honra y la gloria para siempre jamás. Amén."],
  ]],
  ["15:4", "Jehová, ¿quién no te temerá? ¿Quién no glorificará tu nombre? Es que solo tú eres leal.", [
    [24, "10:6, 7", "Nadie es como tú, oh, Jehová. Tú eres grande, y tu nombre es grande y poderoso. ¿Quién no debería temerte, oh, Rey de las naciones? Pues eso es lo que debe hacerse. Porque, entre todos los sabios de las naciones y entre todos sus reinos, no hay absolutamente nadie como tú."],
  ]],
  ["15:4", "Todas las naciones vendrán ante ti y te adorarán", [
    [19, "86:9", "Todas las naciones que formaste vendrán y se inclinarán ante ti, oh, Jehová, y le darán gloria a tu nombre."],
    [39, "1:11", "“Desde el nacimiento del sol hasta su puesta, mi nombre será grande entre las naciones. En todo lugar se harán humear sacrificios y se harán ofrendas en honor a mi nombre; serán un regalo puro. Porque mi nombre será grande entre las naciones”, dice Jehová de los ejércitos."],
  ]],
  ["15:5", "Después de esto vi que se abrió en el cielo el santuario de la tienda del Testimonio,", [
    [44, "7:44", "”En el desierto, nuestros antepasados tenían la tienda del Testimonio, tal como Dios ordenó cuando le dijo a Moisés que la hiciera siguiendo el modelo que había visto."],
    [58, "8:1, 2", "Pues bien, el punto principal de lo que estamos diciendo es este: nosotros tenemos a un sumo sacerdote así, y él se ha sentado a la derecha del trono de la Majestad en los cielos y es siervo del lugar santo y de la tienda verdadera que levantó Jehová, y no el hombre."],
    [58, "9:11", "Sin embargo, cuando Cristo vino como sumo sacerdote de las cosas buenas que ya han sucedido, entró en la tienda más importante y más perfecta, que no fue hecha por manos humanas, es decir, que no es de esta creación."],
    [66, "11:19", "Entonces se abrió el santuario del templo de Dios en el cielo y se vio el arca de su pacto en el santuario de su templo. Y hubo relámpagos, voces, truenos, un terremoto y granizo fuerte."],
  ]],
  ["15:6", "y del santuario salieron los siete ángeles con las siete plagas.", [
    [66, "15:1", "Vi en el cielo otra señal, grande y maravillosa: siete ángeles con siete plagas. Estas son las últimas, porque por medio de ellas la furia de Dios llegará a su fin."],
  ]],
  ["15:7", "Uno de los cuatro seres vivientes les dio a los siete ángeles siete tazones de oro que estaban llenos de la furia de Dios,", [
    [19, "75:8", "Porque Jehová tiene una copa en la mano; el vino está espumando y bien mezclado. Sin falta, él lo derramará, y todos los malvados de la tierra se lo beberán hasta la última gota”."],
    [24, "25:15", "Porque esto es lo que me dijo Jehová, el Dios de Israel: “Toma de mi mano esta copa del vino de la ira y haz que se lo beban todas las naciones a las que te envío."],
    [66, "14:9, 10", "Otro ángel, un tercero, los siguió, y decía con voz fuerte: “Si alguien adora a la bestia salvaje y a su imagen, y recibe una marca en la frente o en la mano, también beberá del vino de la furia de Dios, servido sin diluir en la copa de su ira, y será atormentado con fuego y azufre a la vista de los santos ángeles y a la vista del Cordero."],
  ]],
  ["15:8", "Y el santuario se llenó de humo por causa de la gloria de Dios", [
    [2, "40:34, 35", "Entonces la nube empezó a cubrir la tienda de reunión, y la gloria de Jehová llenó el tabernáculo. Moisés no podía entrar en la tienda de reunión porque la nube permanecía sobre ella, y la gloria de Jehová llenaba el tabernáculo."],
    [11, "8:10, 11", "Cuando los sacerdotes salieron del lugar santo, la nube llenó la casa de Jehová. Los sacerdotes no pudieron quedarse allí para realizar su servicio por causa de la nube, porque la gloria de Jehová llenó la casa de Jehová."],
    [23, "6:4", "Y los soportes de las puertas retemblaron con el estruendo de sus voces, y la casa se llenó de humo."],
    [26, "44:4", "Luego me llevó por la puerta norte hasta delante del templo. Cuando miré, vi que la gloria de Jehová había llenado el templo de Jehová. De modo que caí rostro a tierra."],
  ]],
  ["15:8", "y por causa de su poder. Nadie podía entrar en el santuario hasta que terminaran las siete plagas", [
    [66, "15:1", "Vi en el cielo otra señal, grande y maravillosa: siete ángeles con siete plagas. Estas son las últimas, porque por medio de ellas la furia de Dios llegará a su fin."],
  ]],
  ["16:1", "Entonces oí una voz fuerte que venía del santuario", [
    [66, "16:17", "El séptimo ángel derramó su tazón en el aire. Con esto, una voz fuerte salió del santuario, desde el trono, y dijo: “¡Ya está hecho!”."],
  ]],
  ["16:1", "y les decía a los siete ángeles: “Vayan y derramen en la tierra los siete tazones de la furia de Dios”.", [
    [19, "69:24", "Derrama sobre ellos tu indignación; que tu furia ardiente los alcance."],
    [36, "3:8", "‘Así que espérenme con paciencia —afirma Jehová— hasta el día en que me levante para saquear, porque mi decisión judicial es reunir naciones, juntar reinos, a fin de derramar sobre ellos mi indignación, toda mi furia ardiente. El fuego de mi celo consumirá toda la tierra."],
  ]],
  ["16:2", "El primer ángel se fue y derramó su tazón en la tierra.", [
    [66, "8:7", "El primero tocó su trompeta. Entonces hubo granizo y fuego mezclados con sangre, y esto fue arrojado a la tierra. Y la tercera parte de la tierra se quemó; también la tercera parte de los árboles se quemó, y toda la vegetación verde se quemó."],
  ]],
  ["16:2", "Y una úlcera dolorosa y maligna", [
    [2, "9:10", "Así que ellos tomaron hollín de un horno y se pusieron enfrente del faraón. Luego Moisés arrojó el hollín al aire y este se convirtió en úlceras llenas de pus en hombres y animales."],
  ]],
  ["16:2", "hizo sufrir a las personas que tenían la marca de la bestia salvaje", [
    [66, "13:16", "A todos —pequeños y grandes, ricos y pobres, libres y esclavos— les impone la obligación de ser marcados en la mano derecha o en la frente"],
    [66, "13:18", "Para esto se necesita tener sabiduría: el que sea perspicaz, que calcule el número de la bestia salvaje, porque es un número humano; su número es 666."],
  ]],
  ["16:2", "y que adoraban a su imagen.", [
    [66, "13:15", "Y se le permitió darle aliento de vida a la imagen de la bestia salvaje, para que la imagen de la bestia salvaje hablara e hiciera matar a todos los que se negaran a adorar a la imagen de la bestia salvaje."],
    [66, "19:20", "Y la bestia salvaje fue atrapada, y junto con ella el falso profeta que realizó delante de ella las señales con las que engañó a los que recibieron la marca de la bestia salvaje y a los que adoran a la imagen de ella. Mientras todavía estaban vivos, los dos fueron arrojados al lago de fuego que arde con azufre."],
  ]],
  ["16:3", "El segundo ángel derramó su tazón en el mar.", [
    [66, "8:8", "El segundo ángel tocó su trompeta. Entonces algo parecido a una montaña grande en llamas fue arrojado al mar. Y la tercera parte del mar se convirtió en sangre;"],
  ]],
  ["16:3", "Y este se convirtió en sangre", [
    [2, "7:20", "Al instante, Moisés y Aarón hicieron exactamente lo que Jehová había mandado. Aarón levantó la vara y golpeó las aguas del Nilo ante los ojos del faraón y de sus siervos. Entonces las aguas del río se convirtieron en sangre."],
  ]],
  ["16:3", "como la de un muerto, y murieron todos los seres vivos, los que había en el mar.", [
    [23, "57:20", "“Pero los malvados son como el mar agitado que no puede calmarse, cuyas aguas siguen arrojando algas y fango."],
  ]],
  ["16:4", "El tercer ángel derramó su tazón en los ríos y en los manantiales.", [
    [66, "8:10", "El tercer ángel tocó su trompeta. Entonces del cielo cayó una gran estrella ardiendo como una antorcha. Cayó sobre la tercera parte de los ríos y sobre los manantiales."],
  ]],
  ["16:4", "Y estos se convirtieron en sangre.", [
    [2, "7:20", "Al instante, Moisés y Aarón hicieron exactamente lo que Jehová había mandado. Aarón levantó la vara y golpeó las aguas del Nilo ante los ojos del faraón y de sus siervos. Entonces las aguas del río se convirtieron en sangre."],
    [19, "78:44", "y de cómo convirtió en sangre los canales del Nilo para que no pudieran beber de sus corrientes de agua."],
  ]],
  ["16:5", "Entonces oí al ángel de las aguas decir: “Tú —aquel que es y que era,", [
    [66, "1:4", "De Juan a las siete congregaciones que están en la provincia de Asia: Que reciban bondad inmerecida y paz de parte de “aquel que es y que era y que viene”, de parte de los siete espíritus que están delante de su trono"],
  ]],
  ["16:5", "el Leal—", [
    [19, "145:17", "Jehová es justo en todos sus caminos y leal en todo lo que hace."],
    [66, "15:4", "Jehová, ¿quién no te temerá? ¿Quién no glorificará tu nombre? Es que solo tú eres leal. Todas las naciones vendrán ante ti y te adorarán porque tus justos decretos han sido revelados”."],
  ]],
  ["16:5", "eres justo porque has dictado estas sentencias.", [
    [5, "32:4", "Él es la Roca, todo lo que hace es perfecto, porque todos sus caminos son justos. Es un Dios fiel que nunca comete injusticias. Él es justo y recto."],
    [19, "119:137", "Tú eres justo, oh, Jehová, y son rectas tus sentencias."],
  ]],
  ["16:6", "Como ellos derramaron la sangre de los santos y de los profetas,", [
    [19, "79:3", "Han derramado la sangre de ellos como agua alrededor de Jerusalén, y no queda nadie que los entierre."],
  ]],
  ["16:6", "tú les has dado de beber sangre.", [
    [23, "49:26", "Haré que los que te maltratan se coman su propia carne, y se emborracharán con su propia sangre como si fuera vino dulce. Y toda la gente tendrá que saber que yo soy Jehová, tu Salvador y tu Recomprador, el Poderoso de Jacob”."],
  ]],
  ["16:6", "Se lo merecen”.", [
    [66, "18:20", "”¡Oh, cielo, alégrate por lo que le ha pasado! ¡Alégrense también ustedes, los santos, los apóstoles y los profetas! Porque Dios ha actuado a favor de ustedes dictando su sentencia contra ella”."],
  ]],
  ["16:7", "Y oí al altar decir: “Sí, Jehová Dios, el Todopoderoso,", [
    [2, "6:3", "Yo me aparecía a Abrahán, Isaac y Jacob como el Dios Todopoderoso, pero con respecto a mi nombre, Jehová, no me di a conocer a ellos."],
  ]],
  ["16:7", "verdaderas y justas son tus sentencias”.", [
    [19, "19:9", "El temor de Jehová es puro, dura para siempre. Las sentencias de Jehová son verdaderas, totalmente justas."],
    [19, "119:137", "Tú eres justo, oh, Jehová, y son rectas tus sentencias."],
    [66, "19:1, 2", "Después de esto oí algo como la voz fuerte de una gran multitud en el cielo. Ellos decían: “¡Alaben a Jah! La salvación, la gloria y el poder le pertenecen a nuestro Dios, porque sus juicios son verdaderos y justos; porque ha ejecutado la sentencia contra la gran prostituta —la que corrompió la tierra con su inmoralidad sexual— y ha vengado la sangre de sus esclavos que había en las manos de ella”."],
  ]],
  ["16:8", "El cuarto ángel derramó su tazón en el sol.", [
    [66, "8:12", "El cuarto ángel tocó su trompeta. Entonces fue herida la tercera parte del sol, la tercera parte de la luna y la tercera parte de las estrellas. Así la tercera parte de ellos se oscurecería y la tercera parte del día no tendría luz, y lo mismo pasaría con la noche."],
  ]],
  ["16:10", "El quinto ángel derramó su tazón sobre el trono de la bestia salvaje. Y su reino se oscureció.", [
    [2, "10:21", "Después, Jehová le dijo a Moisés: “Extiende tu mano hacia los cielos para que la oscuridad cubra la tierra de Egipto. La oscuridad será tan densa que casi se podrá tocar”."],
    [23, "8:22", "Luego mirará hacia la tierra y solo verá angustia y oscuridad, sombra y tiempos difíciles, tinieblas y nada de luz."],
  ]],
  ["16:12", "El sexto ángel derramó su tazón en el gran río Éufrates.", [
    [66, "9:13, 14", "El sexto ángel tocó su trompeta. Entonces oí una voz que venía de los cuernos del altar de oro que está delante de Dios. Le dijo al sexto ángel que tenía la trompeta: “Desata a los cuatro ángeles que están atados junto al gran río Éufrates”."],
  ]],
  ["16:12", "Y sus aguas se secaron", [
    [24, "50:38", "Vendrá una devastación sobre sus aguas, y estas se secarán. Porque es una tierra de imágenes esculpidas, y debido a sus visiones aterradoras ellos se portan como locos."],
  ]],
  ["16:12", "para prepararles el camino a los reyes", [
    [23, "44:27, 28", "soy el que les dice a las aguas profundas ‘Evapórense. Secaré todos sus ríos’; soy el que dice de Ciro ‘Él es mi pastor y cumplirá por completo mi voluntad’, el que dice de Jerusalén ‘Será reconstruida’, y del templo ‘Tus cimientos serán colocados’”."],
  ]],
  ["16:13", "Y vi tres mensajes inspirados impuros parecidos a ranas salir de la boca del dragón,", [
    [66, "12:3", "Y se vio en el cielo otra señal: apareció un dragón grande de color de fuego que tenía 7 cabezas y 10 cuernos, y en sus cabezas había 7 coronas;"],
  ]],
  ["16:14", "De hecho, son mensajes inspirados por demonios y realizan señales;", [
    [66, "13:11", "Entonces vi otra bestia salvaje que subía de la tierra. Tenía dos cuernos como de cordero, pero empezó a hablar como un dragón."],
    [66, "13:13", "Y realiza grandes señales; hasta hace bajar fuego del cielo a la tierra a la vista de la humanidad."],
  ]],
  ["16:14", "se dirigen a los reyes de toda la tierra habitada con el fin de reunirlos para la guerra", [
    [66, "19:19", "Y vi a la bestia salvaje, a los reyes de la tierra y a sus ejércitos, todos reunidos para guerrear contra el jinete de aquel caballo y contra su ejército."],
  ]],
  ["16:14", "del gran día de Dios, el Todopoderoso.", [
    [23, "13:6", "¡Laméntense, porque el día de Jehová está cerca! Vendrá como una destrucción de parte del Todopoderoso."],
    [24, "25:33", "”’Y los que Jehová mate ese día estarán esparcidos de un extremo al otro de la tierra. Nadie se pondrá de duelo por ellos ni tampoco serán recogidos ni enterrados. Llegarán a ser como estiércol sobre el suelo’."],
    [26, "30:3", "Porque el día está cerca, sí, está cerca un día de Jehová. Va a ser un día de nubarrones, un tiempo fijado para las naciones."],
    [29, "1:15", "¡Ay, qué día tan terrible será! Porque el día de Jehová está cerca y vendrá como una destrucción de parte del Todopoderoso."],
    [29, "2:1", "“¡Toquen el cuerno en Sion! Den un grito de guerra en mi santa montaña. Que tiemblen todos los habitantes del país. ¡Viene el día de Jehová! ¡Está cerca!"],
    [29, "2:11", "Jehová elevará la voz al frente de su ejército, porque su campamento es muy numeroso. El que cumple su palabra es poderoso. El día de Jehová es grande y terriblemente impresionante. ¿Quién puede resistirlo?”."],
    [36, "1:15", "Ese día es un día de furia, un día de sufrimiento y angustia, un día de tormenta y desolación, un día de oscuridad y sombras, un día de nubes y densas tinieblas,"],
    [61, "3:11, 12", "Ya que todas estas cosas se disolverán de este modo, ¡piensen en la clase de personas que deben ser! Deben realizar actos santos de conducta y hechos de devoción a Dios mientras esperan y están muy pendientes de la presencia del día de Jehová, mediante el cual los cielos serán destruidos por las llamas y los elementos se derretirán por el intenso calor."],
  ]],
  ["16:15", "“¡Escucha! Vengo como un ladrón.", [
    [52, "5:2", "porque ustedes saben muy bien que el día de Jehová vendrá exactamente como un ladrón en la noche."],
    [61, "3:10", "Sin embargo, el día de Jehová vendrá como un ladrón. Ese día los cielos desaparecerán con un estruendo, y los elementos, intensamente calientes, se disolverán, y la tierra y las obras que hay en ella serán puestas al descubierto."],
  ]],
  ["16:15", "Feliz el que se mantiene despierto", [
    [42, "21:36", "Por lo tanto, manténganse despiertos y rueguen todo el tiempo que logren escapar de todas estas cosas que tienen que suceder y puedan estar de pie delante del Hijo del Hombre”."],
  ]],
  ["16:15", "y con la ropa puesta, para que no ande desnudo y la gente vea su vergüenza”.", [
    [66, "3:18", "Por eso te aconsejo que me compres oro refinado por el fuego para que te hagas rico, ropas blancas para que vayas vestido y no quede a la vista la vergüenza de tu desnudez, y pomada para los ojos para que te la apliques y puedas ver."],
  ]],
  ["16:16", "Y reunieron a los reyes en el lugar que en hebreo se llama Armagedón.", [
    [14, "35:22", "Pero Josías no quiso retroceder, sino que se disfrazó para pelear contra él. No escuchó las palabras de Nekó, que venían de la boca de Dios, y fue a pelear a la llanura de Meguidó."],
    [38, "12:11", "Ese día el lamento en Jerusalén será tan grande como el lamento de Hadadrimón en la llanura de Meguidó."],
    [66, "19:19", "Y vi a la bestia salvaje, a los reyes de la tierra y a sus ejércitos, todos reunidos para guerrear contra el jinete de aquel caballo y contra su ejército."],
  ]],
  ["16:17", "El séptimo ángel derramó su tazón en el aire. Con esto, una voz fuerte salió del santuario,", [
    [66, "16:1", "Entonces oí una voz fuerte que venía del santuario y les decía a los siete ángeles: “Vayan y derramen en la tierra los siete tazones de la furia de Dios”."],
  ]],
  ["16:18", "Y hubo relámpagos, voces y truenos, y hubo un gran terremoto como no había sucedido ninguno desde que el hombre llegó a existir en la tierra.", [
    [26, "38:19", "En mi celo, en el fuego de mi furor, hablaré; ese día, habrá un gran terremoto en la tierra de Israel."],
    [27, "12:1", "”Durante ese tiempo se levantará Miguel, el gran príncipe que está de pie a favor de tu pueblo. Y habrá un tiempo de angustia como el que no habrá habido desde que comenzó a existir una nación hasta ese tiempo. Durante ese tiempo se salvará tu pueblo, todo el que esté anotado en el libro."],
    [58, "12:26", "En aquel momento, su voz sacudió la tierra, pero ahora él ha prometido: “Una vez más sacudiré no solo la tierra, sino también el cielo”."],
  ]],
  ["16:19", "La gran ciudad", [
    [66, "17:18", "Y la mujer que viste representa a la gran ciudad que gobierna como reina sobre los reyes de la tierra”."],
  ]],
  ["16:19", "quedó dividida en tres partes y las ciudades de las naciones se vinieron abajo; y Dios se acordó de Babilonia la Grande", [
    [66, "18:2", "Él gritó con voz fuerte: “¡Ha caído! ¡Babilonia la Grande ha caído! Se ha convertido en guarida de demonios, donde están al acecho todos los espíritus impuros y todas las aves impuras y odiadas."],
  ]],
  ["16:19", "para darle la copa del vino del furor de su ira.", [
    [24, "25:15", "Porque esto es lo que me dijo Jehová, el Dios de Israel: “Toma de mi mano esta copa del vino de la ira y haz que se lo beban todas las naciones a las que te envío."],
    [66, "15:7", "Uno de los cuatro seres vivientes les dio a los siete ángeles siete tazones de oro que estaban llenos de la furia de Dios, quien vive para siempre jamás."],
  ]],
  ["16:20", "Además, todas las islas huyeron y las montañas desaparecieron.", [
    [66, "6:14", "El cielo se retiró como un rollo que se va enrollando, y todas las montañas y todas las islas fueron arrancadas de su lugar."],
  ]],
  ["16:21", "Entonces del cielo cayeron sobre la gente grandes piedras de granizo", [
    [18, "38:22, 23", "¿Has entrado en los depósitos de la nieve o has visto los depósitos del granizo, que yo he reservado para el tiempo de angustia, para el día de batalla y de guerra?"],
  ]],
  ["16:21", "—cada piedra pesaba alrededor de un talento—. Y la gente blasfemó contra Dios debido a la plaga de granizo,", [
    [2, "9:24", "Hubo granizo y también fuego que destellaba en medio del granizo. Nunca había ocurrido una tormenta de granizo tan fuerte como esta desde que Egipto había comenzado a ser una nación."],
  ]],
  ["17:1", "Uno de los siete ángeles que tenían los siete tazones", [
    [66, "16:1", "Entonces oí una voz fuerte que venía del santuario y les decía a los siete ángeles: “Vayan y derramen en la tierra los siete tazones de la furia de Dios”."],
  ]],
  ["17:1", "vino y me dijo: “Ven, que te voy a mostrar la sentencia contra la gran prostituta que se sienta sobre muchas aguas.", [
    [24, "51:13", "“Oh, mujer que vives sobre muchas aguas, que tienes muchos tesoros, ha llegado tu fin, el límite de tus ganancias."],
    [66, "17:15", "Él me dijo: “Las aguas que viste, donde está sentada la prostituta, representan pueblos, multitudes, naciones y lenguas."],
    [66, "19:2", "porque sus juicios son verdaderos y justos; porque ha ejecutado la sentencia contra la gran prostituta —la que corrompió la tierra con su inmoralidad sexual— y ha vengado la sangre de sus esclavos que había en las manos de ella”."],
  ]],
  ["17:2", "Con ella los reyes de la tierra tuvieron relaciones sexuales inmorales,", [
    [59, "4:4", "Adúlteras, ¿no saben que la amistad con el mundo es enemistad con Dios? Por lo tanto, cualquiera que quiere ser amigo del mundo se está haciendo enemigo de Dios."],
    [66, "18:9", "”Cuando los reyes de la tierra que tuvieron relaciones sexuales inmorales con ella y vivieron en lujo descarado con ella vean el humo de su incendio, llorarán y se golpearán el pecho de dolor por ella."],
  ]],
  ["17:2", "y los habitantes de la tierra se emborracharon con el vino de su inmoralidad sexual”.", [
    [24, "51:7", "Babilonia ha sido una copa de oro en la mano de Jehová; ella ha emborrachado a toda la tierra. Las naciones han bebido de su vino, y por eso las naciones han enloquecido."],
    [66, "14:8", "Después vino un segundo ángel, que decía: “¡Ha caído! ¡Babilonia la Grande ha caído! Esa que hizo que todas las naciones bebieran del vino de la pasión de su inmoralidad sexual”."],
    [66, "18:3", "Porque todas las naciones fueron víctimas del vino de la pasión de su inmoralidad sexual; con ella los reyes de la tierra tuvieron relaciones sexuales inmorales, y los comerciantes de la tierra se hicieron ricos gracias al poder de su lujo descarado”."],
  ]],
  ["17:4", "La mujer iba vestida de púrpura", [
    [42, "16:19", "”Había un hombre rico que se vestía de púrpura y lino, y llevaba una vida de placeres y lujo."],
  ]],
  ["17:4", "y rojo escarlata, y llevaba adornos de oro, piedras preciosas y perlas.", [
    [66, "18:11, 12", "”Además, los comerciantes de la tierra llorarán y se lamentarán por ella porque ya no habrá nadie que compre todo su cargamento, un cargamento de oro, plata, piedras preciosas, perlas, lino de calidad, tela púrpura, seda y tela rojo escarlata; toda clase de artículos hechos de madera aromática y todo tipo de objetos elaborados con marfil y con maderas preciosas, cobre, hierro o mármol;"],
    [66, "18:19", "Se echaban polvo sobre la cabeza y, llorando y lamentándose, gritaban: ‘¡Qué lástima! ¡Qué lástima, la gran ciudad, donde gracias a su riqueza se hicieron ricos todos los que tenían barcos en el mar! ¡Y es que en una sola hora ha sido destruida!’."],
  ]],
  ["17:5", "Llevaba escrito en la frente un nombre, un misterio: “Babilonia la Grande, la madre de las prostitutas", [
    [66, "19:2", "porque sus juicios son verdaderos y justos; porque ha ejecutado la sentencia contra la gran prostituta —la que corrompió la tierra con su inmoralidad sexual— y ha vengado la sangre de sus esclavos que había en las manos de ella”."],
  ]],
  ["17:5", "y de las cosas repugnantes de la tierra”.", [
    [66, "18:5", "Porque sus pecados se han acumulado hasta el cielo y Dios ha recordado sus actos injustos."],
  ]],
  ["17:6", "Y vi que la mujer estaba borracha con la sangre de los santos y con la sangre de los testigos de Jesús.", [
    [66, "6:9", "Cuando el Cordero abrió el quinto sello, vi debajo del altar las almas de los que habían sido asesinados por ser fieles a la palabra de Dios y por el testimonio que habían dado."],
    [66, "18:24", "Así es, en ella se encontró la sangre de profetas, de santos y de todos los que han sido asesinados en la tierra”."],
    [66, "19:2", "porque sus juicios son verdaderos y justos; porque ha ejecutado la sentencia contra la gran prostituta —la que corrompió la tierra con su inmoralidad sexual— y ha vengado la sangre de sus esclavos que había en las manos de ella”."],
  ]],
  ["17:7", "Así que el ángel me dijo: “¿Por qué te asombras? Yo te contaré el misterio de la mujer", [
    [66, "17:5", "Llevaba escrito en la frente un nombre, un misterio: “Babilonia la Grande, la madre de las prostitutas y de las cosas repugnantes de la tierra”."],
  ]],
  ["17:7", "y de la bestia salvaje que la lleva, la que tiene las 7 cabezas y los 10 cuernos.", [
    [66, "17:3", "Y, por medio del espíritu, él me llevó a un desierto. Entonces vi a una mujer sentada sobre una bestia salvaje de color rojo escarlata que estaba llena de nombres blasfemos y tenía 7 cabezas y 10 cuernos."],
  ]],
  ["17:8", "La bestia salvaje que viste era pero ya no es, y aun así está a punto de subir del abismo,", [
    [66, "20:1", "Vi a un ángel que bajaba del cielo con la llave del abismo y una gran cadena en la mano."],
  ]],
  ["17:8", "y se encamina a la destrucción. Los habitantes de la tierra —aquellos que desde la fundación del mundo no han tenido sus nombres escritos en el rollo de la vida—", [
    [2, "32:32", "Pero, si lo deseas, perdona su pecado. Si no, bórrame del libro que has escrito, por favor”."],
    [19, "69:28", "Que sean borrados del libro de los vivos y que no estén inscritos entre los justos."],
    [50, "4:3", "Y a ti, que eres un colaborador de verdad, también te pido que sigas ayudando a estas mujeres que se han esforzado a favor de las buenas noticias junto conmigo y con Clemente y también con el resto de mis colaboradores, quienes tienen su nombre escrito en el libro de la vida."],
  ]],
  ["17:9", "”Para esto se necesita una mente sabia. Las 7 cabezas", [
    [66, "17:7", "Así que el ángel me dijo: “¿Por qué te asombras? Yo te contaré el misterio de la mujer y de la bestia salvaje que la lleva, la que tiene las 7 cabezas y los 10 cuernos."],
  ]],
  ["17:11", "Y la bestia salvaje que era pero ya no es,", [
    [66, "17:8", "La bestia salvaje que viste era pero ya no es, y aun así está a punto de subir del abismo, y se encamina a la destrucción. Los habitantes de la tierra —aquellos que desde la fundación del mundo no han tenido sus nombres escritos en el rollo de la vida— se asombrarán cuando vean que la bestia salvaje era pero ya no es y aun así estará presente."],
  ]],
  ["17:14", "Lucharán contra el Cordero,", [
    [43, "1:29", "Al día siguiente, Juan vio a Jesús viniendo hacia él y dijo: “¡Miren, el Cordero de Dios que quita el pecado del mundo!"],
    [66, "5:6", "En medio del trono y de los cuatro seres vivientes y en medio de los ancianos, vi de pie un cordero que parecía haber sido sacrificado. Tenía siete cuernos y siete ojos. (Los ojos representan los siete espíritus de Dios que han sido enviados por toda la tierra)."],
  ]],
  ["17:14", "pero el Cordero los vencerá", [
    [66, "19:11", "Vi el cielo abierto; y en esto apareció un caballo blanco. Su jinete se llama Fiel y Verdadero, y juzga y guerrea con justicia."],
    [66, "19:15", "De la boca de él sale una espada larga y afilada para atacar a las naciones. Y las pastoreará con vara de hierro. Además, pisa las uvas en el lagar del furor de la ira de Dios, el Todopoderoso."],
  ]],
  ["17:14", "porque es Señor de señores y Rey de reyes.", [
    [40, "28:18", "Jesús se acercó y les dijo: “Se me ha dado toda la autoridad en el cielo y en la tierra."],
    [44, "2:36", "Por lo tanto, que toda la casa de Israel sepa sin duda alguna que Dios hizo Señor y también Cristo a este Jesús a quien ustedes ejecutaron en un madero”."],
    [54, "6:15", "la cual el feliz y único Poderoso hará evidente en los tiempos fijados para ello. Él es Rey de los que gobiernan como reyes y Señor de los que gobiernan como señores,"],
  ]],
  ["17:14", "Los que están con él —los que son llamados, escogidos y fieles— también vencerán”.", [
    [45, "16:20", "Por su parte, el Dios que da paz aplastará dentro de poco a Satanás bajo los pies de ustedes. Que la bondad inmerecida de nuestro Señor Jesús esté con ustedes."],
  ]],
  ["17:15", "Él me dijo: “Las aguas que viste, donde está sentada la prostituta, representan pueblos, multitudes, naciones y lenguas.", [
    [23, "57:20", "“Pero los malvados son como el mar agitado que no puede calmarse, cuyas aguas siguen arrojando algas y fango."],
    [24, "51:13", "“Oh, mujer que vives sobre muchas aguas, que tienes muchos tesoros, ha llegado tu fin, el límite de tus ganancias."],
  ]],
  ["17:16", "Los 10 cuernos", [
    [66, "17:12", "”Los 10 cuernos que viste representan 10 reyes que todavía no han recibido un reino, pero sí recibirán autoridad como reyes por una hora junto con la bestia salvaje."],
  ]],
  ["17:16", "que viste y la bestia salvaje", [
    [66, "17:8", "La bestia salvaje que viste era pero ya no es, y aun así está a punto de subir del abismo, y se encamina a la destrucción. Los habitantes de la tierra —aquellos que desde la fundación del mundo no han tenido sus nombres escritos en el rollo de la vida— se asombrarán cuando vean que la bestia salvaje era pero ya no es y aun así estará presente."],
  ]],
  ["17:16", "odiarán a la prostituta", [
    [66, "17:7", "Así que el ángel me dijo: “¿Por qué te asombras? Yo te contaré el misterio de la mujer y de la bestia salvaje que la lleva, la que tiene las 7 cabezas y los 10 cuernos."],
  ]],
  ["17:16", "y la dejarán en ruinas y desnuda. Se comerán su carne y a ella la quemarán por completo con fuego.", [
    [3, "21:9", "”’Ahora bien, si la hija de un sacerdote se hiciera impura prostituyéndose, ella estaría haciendo impuro a su padre. Deben quemarla en el fuego."],
    [66, "18:8", "Por eso, en un solo día vendrán sus plagas —muerte, duelo y hambre— y será quemada por completo con fuego. Porque Jehová Dios, que la juzgó, es poderoso."],
  ]],
  ["17:17", "Porque Dios puso en sus corazones llevar a cabo el pensamiento de él,", [
    [6, "11:19, 20", "Ninguna ciudad acordó la paz con los israelitas, excepto los heveos que vivían en Gabaón. A todas las demás las conquistaron peleando contra ellas. Fue Jehová quien permitió que se les pusiera terco el corazón, para que fueran a la guerra contra Israel y así él pudiera destruirlos sin compasión. Tenían que ser exterminados, tal como Jehová le había mandado a Moisés."],
    [20, "21:1", "El corazón de un rey es como corrientes de agua en la mano de Jehová. Él lo dirige adonde quiere."],
  ]],
  ["17:17", "es decir, cumplir el objetivo que ellos tienen en común entregándole su autoridad como reyes a la bestia salvaje", [
    [66, "17:12", "”Los 10 cuernos que viste representan 10 reyes que todavía no han recibido un reino, pero sí recibirán autoridad como reyes por una hora junto con la bestia salvaje."],
  ]],
  ["17:18", "Y la mujer", [
    [66, "17:5", "Llevaba escrito en la frente un nombre, un misterio: “Babilonia la Grande, la madre de las prostitutas y de las cosas repugnantes de la tierra”."],
  ]],
  ["18:2", "Él gritó con voz fuerte: “¡Ha caído! ¡Babilonia la Grande ha caído!", [
    [23, "21:9", "Mira lo que viene por ahí: ¡hombres en un carro de guerra tirado por un par de caballos!”. Entonces levantó la voz y dijo: “¡Ha caído! ¡Babilonia ha caído! ¡Él ha estrellado contra el suelo todas las imágenes esculpidas de sus dioses!”."],
    [24, "51:8", "De repente Babilonia ha caído y está hecha pedazos. ¡Lloren por ella! Consíganle bálsamo para su dolor; tal vez pueda curarse”."],
    [66, "14:8", "Después vino un segundo ángel, que decía: “¡Ha caído! ¡Babilonia la Grande ha caído! Esa que hizo que todas las naciones bebieran del vino de la pasión de su inmoralidad sexual”."],
  ]],
  ["18:2", "Se ha convertido en guarida de demonios, donde están al acecho todos los espíritus impuros y todas las aves impuras y odiadas.", [
    [23, "13:21", "Allí se echarán las criaturas del desierto; las casas estarán llenas de búhos reales. Allí vivirán avestruces y habrá cabras salvajes saltando de un lado a otro."],
    [24, "50:39", "Por eso las criaturas del desierto vivirán allí con los animales que aúllan, y en ella vivirán avestruces. Nunca más será poblada y, por todas las generaciones, estará deshabitada”."],
  ]],
  ["18:3", "Porque todas las naciones fueron víctimas del vino de la pasión de su inmoralidad sexual;", [
    [24, "51:7", "Babilonia ha sido una copa de oro en la mano de Jehová; ella ha emborrachado a toda la tierra. Las naciones han bebido de su vino, y por eso las naciones han enloquecido."],
  ]],
  ["18:3", "con ella los reyes de la tierra tuvieron relaciones sexuales inmorales,", [
    [66, "17:1, 2", "Uno de los siete ángeles que tenían los siete tazones vino y me dijo: “Ven, que te voy a mostrar la sentencia contra la gran prostituta que se sienta sobre muchas aguas. Con ella los reyes de la tierra tuvieron relaciones sexuales inmorales, y los habitantes de la tierra se emborracharon con el vino de su inmoralidad sexual”."],
  ]],
  ["18:4", "Y oí otra voz que venía del cielo y decía: “Sálganse de ella, pueblo mío,", [
    [23, "48:20", "¡Salgan de Babilonia! ¡Huyan de los caldeos! ¡Anúncienlo gritando de alegría! ¡Proclámenlo! Denlo a conocer hasta los confines de la tierra. Digan: “Jehová ha recomprado a su siervo Jacob."],
    [23, "52:11", "¡Apártense, apártense, sálganse de allí, no toquen nada impuro! Sálganse de en medio de ella, manténganse limpios, ustedes que llevan los utensilios de Jehová."],
    [24, "50:8", "“Huyan de Babilonia, sálganse de la tierra de los caldeos y sean como los animales que van al frente del rebaño."],
  ]],
  ["18:4", "si no quieren ser cómplices de sus pecados y si no quieren recibir parte de sus plagas.", [
    [24, "51:6", "Huyan de Babilonia, huyan por su vida. No mueran por culpa del error de ella. Porque ha llegado el momento de la venganza de Jehová. Él le dará lo que se merece por lo que ha hecho."],
    [24, "51:45", "¡Sálganse de en medio de ella, pueblo mío! ¡Huyan por su vida, huyan de la furia ardiente de Jehová!"],
    [47, "6:17", "“Por eso sálganse de entre ellos y sepárense —dice Jehová— y dejen de tocar la cosa impura”, “y yo los recibiré”."],
  ]],
  ["18:5", "Porque sus pecados se han acumulado hasta el cielo", [
    [24, "51:9", "“Intentamos curar a Babilonia, pero no pudo curarse. Déjenla y vámonos, cada uno a su propia tierra. Pues el juicio contra ella ha llegado hasta los cielos, tan alto como las nubes."],
  ]],
  ["18:5", "y Dios ha recordado sus actos injustos.", [
    [66, "16:19", "La gran ciudad quedó dividida en tres partes y las ciudades de las naciones se vinieron abajo; y Dios se acordó de Babilonia la Grande para darle la copa del vino del furor de su ira."],
  ]],
  ["18:6", "Páguenle con la misma moneda.", [
    [24, "50:29", "Convoquen contra Babilonia a los arqueros, a todos los que tensan el arco. Acampen alrededor de ella; no dejen escapar a nadie. Denle lo que se merece por lo que ha hecho. Háganle lo mismo que ella hizo. Porque se ha portado de forma arrogante con Jehová, con el Santo de Israel."],
    [53, "1:6", "De hecho, es justo que Dios pague con tribulación a los que están causándoles sufrimientos a ustedes."],
  ]],
  ["18:6", "Sí, devuélvanle el doble de las cosas que ha hecho.", [
    [19, "137:8", "Oh, hija de Babilonia, la que pronto va a ser devastada; feliz el que te pague con el mismo trato que tú nos diste a nosotros."],
    [24, "50:15", "Den un grito de guerra contra ella desde todos lados. Ella se ha rendido. Sus columnas han caído, sus murallas están demolidas, porque es la venganza de Jehová. Vénguense de ella. Háganle lo mismo que ella hizo."],
  ]],
  ["18:6", "En la copa", [
    [19, "75:8", "Porque Jehová tiene una copa en la mano; el vino está espumando y bien mezclado. Sin falta, él lo derramará, y todos los malvados de la tierra se lo beberán hasta la última gota”."],
  ]],
  ["18:6", "en la que ella preparó la bebida, prepárenle el doble de bebida.", [
    [66, "16:19", "La gran ciudad quedó dividida en tres partes y las ciudades de las naciones se vinieron abajo; y Dios se acordó de Babilonia la Grande para darle la copa del vino del furor de su ira."],
  ]],
  ["18:7", "Denle tormento y duelo en proporción a la gloria que ella misma se dio y al lujo descarado en que vivió. Porque ella no deja de decir en su corazón: ‘Estoy sentada como reina; no soy viuda y nunca estaré de duelo’.", [
    [23, "47:7-9", "Dijiste: “Yo siempre seré la Señora, siempre”. No te tomaste en serio las cosas; no pensaste en cómo acabaría todo. Ahora escucha esto, tú, amante de los placeres, la que se sienta confiada, la que dice en su corazón: “Yo soy única, y no hay nadie más que yo. No me quedaré viuda. Jamás sabré lo que es perder hijos”. Pero estas dos cosas te caerán encima de repente, en un solo día: perderás a tus hijos y quedarás viuda. Estas cosas te alcanzarán de lleno por tus muchas hechicerías y todos tus poderosos maleficios."],
  ]],
  ["18:8", "Por eso, en un solo día vendrán sus plagas —muerte, duelo y hambre— y será quemada por completo con fuego.", [
    [3, "21:9", "”’Ahora bien, si la hija de un sacerdote se hiciera impura prostituyéndose, ella estaría haciendo impuro a su padre. Deben quemarla en el fuego."],
  ]],
  ["18:8", "Porque Jehová Dios, que la juzgó, es poderoso.", [
    [24, "50:34", "Pero el Recomprador es fuerte; su nombre es Jehová de los ejércitos. Él sin falta defenderá el caso legal de ellos, para darle paz al país y causarles agitación a los habitantes de Babilonia”."],
  ]],
  ["18:10", "Se quedarán de pie a cierta distancia por temor al tormento de ella. Dirán: ‘¡Qué lástima! ¡Qué lástima, tú, la gran ciudad,", [
    [27, "4:30", "El rey decía: “¿No es esta Babilonia la Grande, la que yo mismo he construido para la casa real con mi propia fuerza y poder, y para la gloria de mi majestad?”."],
  ]],
  ["18:16", "diciendo: ‘¡Qué lástima! ¡Qué lástima, la gran ciudad, vestida de lino de calidad, de púrpura y de rojo escarlata, y adornada con muchas joyas de oro, piedras preciosas y perlas!", [
    [66, "17:4", "La mujer iba vestida de púrpura y rojo escarlata, y llevaba adornos de oro, piedras preciosas y perlas. Tenía en la mano una copa de oro llena de cosas repugnantes y de las impurezas de su inmoralidad sexual."],
  ]],
  ["18:19", "Se echaban polvo sobre la cabeza y, llorando y lamentándose, gritaban: ‘¡Qué lástima! ¡Qué lástima, la gran ciudad, donde gracias a su riqueza se hicieron ricos todos los que tenían barcos en el mar! ¡Y es que en una sola hora ha sido destruida!’.", [
    [23, "47:11", "Pero la calamidad te caerá encima, y ninguno de tus encantamientos podrá impedirlo. La desgracia te alcanzará; no podrás evitarla. De repente sufrirás una ruina que no has experimentado jamás."],
  ]],
  ["18:20", "”¡Oh, cielo, alégrate", [
    [24, "51:48", "Los cielos y la tierra y todo lo que hay en ellos gritarán de alegría por lo de Babilonia, porque vendrán contra ella destructores desde el norte”, afirma Jehová."],
  ]],
  ["18:20", "por lo que le ha pasado! ¡Alégrense también ustedes, los santos,", [
    [66, "14:12", "Por eso los santos —los que obedecen los mandamientos de Dios y se aferran a la fe en Jesús— necesitan tener aguante”."],
  ]],
  ["18:20", "los apóstoles y los profetas! Porque Dios ha actuado a favor de ustedes dictando su sentencia contra ella”.", [
    [5, "32:43", "Alégrense, naciones, con su pueblo, porque él vengará la sangre de sus siervos, se vengará de sus adversarios y hará expiación por la tierra de su pueblo”."],
    [45, "12:19", "Amados, no se venguen, sino cédanle el lugar a la ira. Porque está escrito: “‘Mía es la venganza; yo les daré su merecido’, dice Jehová”."],
    [66, "6:9, 10", "Cuando el Cordero abrió el quinto sello, vi debajo del altar las almas de los que habían sido asesinados por ser fieles a la palabra de Dios y por el testimonio que habían dado. Estos gritaban con voz fuerte: “Señor Soberano, santo y verdadero, ¿hasta cuándo te vas a contener de juzgar a los que viven en la tierra y de vengar en ellos nuestra sangre?”."],
    [66, "19:1, 2", "Después de esto oí algo como la voz fuerte de una gran multitud en el cielo. Ellos decían: “¡Alaben a Jah! La salvación, la gloria y el poder le pertenecen a nuestro Dios, porque sus juicios son verdaderos y justos; porque ha ejecutado la sentencia contra la gran prostituta —la que corrompió la tierra con su inmoralidad sexual— y ha vengado la sangre de sus esclavos que había en las manos de ella”."],
  ]],
  ["18:21", "Y un ángel fuerte levantó una piedra parecida a una gran piedra de molino y la arrojó al mar diciendo: “Así, de un golpe, será arrojada hacia abajo Babilonia la gran ciudad, y nunca más se la volverá a ver.", [
    [24, "51:63, 64", "Y, cuando termines de leer este libro, átale una piedra y tíralo en medio del Éufrates. Entonces di: ‘Así es como Babilonia se hundirá y nunca más se levantará debido a la calamidad que voy a mandarle; quedarán agotados’”. Aquí terminan las palabras de Jeremías."],
  ]],
  ["18:23", "Nunca más volverá a brillar en ti la luz de ninguna lámpara ni jamás volverá a oírse en ti la voz de un novio o de una novia. Porque tus comerciantes eran los magnates de la tierra y porque engañaste a todas las naciones con tus prácticas espiritistas.", [
    [23, "47:9", "Pero estas dos cosas te caerán encima de repente, en un solo día: perderás a tus hijos y quedarás viuda. Estas cosas te alcanzarán de lleno por tus muchas hechicerías y todos tus poderosos maleficios."],
    [48, "5:19, 20", "Ahora bien, las obras de la carne son evidentes, y son la inmoralidad sexual, la impureza, la conducta descarada, la idolatría, el espiritismo, las enemistades, las peleas, los celos, los arrebatos de ira, las riñas, las divisiones, la formación de sectas,"],
  ]],
  ["18:24", "Así es, en ella se encontró la sangre de profetas, de santos", [
    [66, "6:9, 10", "Cuando el Cordero abrió el quinto sello, vi debajo del altar las almas de los que habían sido asesinados por ser fieles a la palabra de Dios y por el testimonio que habían dado. Estos gritaban con voz fuerte: “Señor Soberano, santo y verdadero, ¿hasta cuándo te vas a contener de juzgar a los que viven en la tierra y de vengar en ellos nuestra sangre?”."],
    [66, "16:5, 6", "Entonces oí al ángel de las aguas decir: “Tú —aquel que es y que era, el Leal— eres justo porque has dictado estas sentencias. Como ellos derramaron la sangre de los santos y de los profetas, tú les has dado de beber sangre. Se lo merecen”."],
  ]],
  ["18:24", "y de todos los que han sido asesinados en la tierra”.", [
    [1, "9:6", "Si un hombre derrama la sangre de alguien, otra persona derramará la sangre de ese hombre, porque Dios hizo al ser humano a su imagen."],
    [24, "51:49", "“Babilonia no solo hizo caer a los que murieron de Israel, sino que en Babilonia también han caído los muertos de toda la tierra."],
  ]],
  ["19:1", "Después de esto oí algo como la voz fuerte de una gran multitud en el cielo. Ellos decían: “¡Alaben a Jah!", [
    [19, "150:6", "Que todo lo que respira alabe a Jah. ¡Alaben a Jah!"],
  ]],
  ["19:2", "porque sus juicios son verdaderos y justos;", [
    [5, "32:4", "Él es la Roca, todo lo que hace es perfecto, porque todos sus caminos son justos. Es un Dios fiel que nunca comete injusticias. Él es justo y recto."],
    [19, "19:9", "El temor de Jehová es puro, dura para siempre. Las sentencias de Jehová son verdaderas, totalmente justas."],
    [66, "15:3", "Estaban cantando la canción de Moisés, el esclavo de Dios, y la canción del Cordero. Decían: “Grandes y maravillosas son tus obras, Jehová Dios, el Todopoderoso. Justos y verdaderos son tus caminos, Rey de la eternidad."],
  ]],
  ["19:2", "porque ha ejecutado la sentencia contra la gran prostituta —la que corrompió la tierra con su inmoralidad sexual— y ha vengado la sangre de sus esclavos que había en las manos de ella”.", [
    [5, "32:43", "Alégrense, naciones, con su pueblo, porque él vengará la sangre de sus siervos, se vengará de sus adversarios y hará expiación por la tierra de su pueblo”."],
    [12, "9:7", "Tienes que acabar con la casa de tu señor Acab, y yo vengaré la sangre de mis siervos los profetas y de todos los siervos de Jehová que han muerto a manos de Jezabel."],
    [19, "79:10", "¿Por qué tendrían que decir las naciones “¿Dónde está su Dios?”? Que, ante nuestros ojos, las naciones se enteren de que has vengado la sangre derramada de tus siervos."],
    [66, "18:20", "”¡Oh, cielo, alégrate por lo que le ha pasado! ¡Alégrense también ustedes, los santos, los apóstoles y los profetas! Porque Dios ha actuado a favor de ustedes dictando su sentencia contra ella”."],
    [66, "18:24", "Así es, en ella se encontró la sangre de profetas, de santos y de todos los que han sido asesinados en la tierra”."],
  ]],
  ["19:3", "Y enseguida dijeron por segunda vez: “¡Alaben a Jah!", [
    [19, "117:1", "Alaben a Jehová, todas las naciones; denle gloria, todos los pueblos."],
  ]],
  ["19:3", "El humo de ella seguirá subiendo para siempre jamás”.", [
    [23, "34:10", "Ni de noche ni de día se extinguirá; su humo seguirá subiendo para siempre. Permanecerá devastada generación tras generación; nadie pasará por ella nunca jamás."],
  ]],
  ["19:4", "Los 24 ancianos", [
    [66, "4:4", "Alrededor del trono había 24 tronos, y en estos tronos vi sentados a 24 ancianos. Llevaban ropas blancas y una corona de oro en la cabeza."],
  ]],
  ["19:4", "y los cuatro seres vivientes", [
    [66, "4:6", "Delante del trono había una especie de mar de vidrio, parecido al cristal. En medio del trono y alrededor del trono había cuatro seres vivientes llenos de ojos por delante y por detrás."],
  ]],
  ["19:4", "cayeron de rodillas y adoraron a Dios, que está sentado en el trono, y dijeron: “¡Amén! ¡Alaben a Jah!”.", [
    [19, "106:48", "Alabado sea Jehová, el Dios de Israel, por toda la eternidad. Y que todo el pueblo diga “¡Amén!”. ¡Alaben a Jah!"],
  ]],
  ["19:5", "Además, del trono salió una voz, que dijo: “Alaben a nuestro Dios, todos ustedes, sus esclavos,", [
    [19, "134:1", "Alaben a Jehová, todos ustedes, siervos de Jehová, que por las noches sirven en la casa de Jehová."],
    [19, "135:1", "¡Alaben a Jah! Alaben el nombre de Jehová; alábenlo a él, siervos de Jehová,"],
  ]],
  ["19:5", "los que le temen, los pequeños y los grandes”.", [
    [19, "115:13", "Bendecirá a los que temen a Jehová, a los pequeños y a los grandes."],
  ]],
  ["19:6", "Y oí algo que sonaba como la voz de una gran multitud, como el sonido de muchas aguas y como el sonido de fuertes truenos. Ellos decían: “¡Alaben a Jah!", [
    [19, "113:1", "¡Alaben a Jah! Alábenlo, siervos de Jehová, alaben el nombre de Jehová."],
  ]],
  ["19:6", "¡Y es que Jehová nuestro Dios, el Todopoderoso,", [
    [2, "6:3", "Yo me aparecía a Abrahán, Isaac y Jacob como el Dios Todopoderoso, pero con respecto a mi nombre, Jehová, no me di a conocer a ellos."],
  ]],
  ["19:6", "ha empezado a reinar!", [
    [19, "97:1", "¡Jehová ha llegado a ser rey! Que se alegre la tierra. Que se alegren las numerosas islas."],
    [23, "52:7", "¡Qué hermosos son, en las montañas, los pies del que lleva buenas noticias, del que proclama la paz, del que trae buenas noticias de algo mejor, del que proclama la salvación, del que le dice a Sion “¡Tu Dios ha llegado a ser Rey!”!"],
    [66, "11:15", "El séptimo ángel tocó su trompeta. Entonces hubo fuertes voces en el cielo, que decían: “El reino del mundo ha llegado a ser el Reino de nuestro Señor y de su Cristo, y él reinará para siempre jamás”."],
  ]],
  ["19:8", "Así es, a ella se le ha concedido ir vestida de lino de calidad, resplandeciente y limpio, ya que el lino de calidad representa los actos justos de los santos”.", [
    [23, "61:10", "Estaré muy alegre por causa de Jehová. Todo mi ser estará feliz gracias a mi Dios. Porque él me ha vestido con la ropa de la salvación; me ha envuelto con la túnica de la justicia, igual que el novio que lleva un turbante como de sacerdote, e igual que la novia que se arregla con sus adornos."],
    [49, "5:25-27", "Esposos, sigan amando a sus esposas, tal como el Cristo también amó a la congregación y se entregó por ella para santificarla purificándola con el baño de agua por medio de la palabra, para presentar a la congregación ante sí mismo en todo su esplendor, sin manchas ni arrugas ni ninguna de esas cosas, sino santa y sin ningún defecto."],
    [66, "14:4", "Estos son los que no se contaminaron con mujeres; de hecho, son vírgenes. Son los que van siguiendo al Cordero vaya donde vaya. Fueron comprados de entre la humanidad como primicias para Dios y para el Cordero,"],
  ]],
  ["19:9", "Y el ángel me dijo: “Escribe esto: ‘Felices los invitados a la cena de la boda del Cordero’”.", [
    [40, "22:2", "“El Reino de los cielos puede compararse a un rey que hizo un banquete de boda para su hijo."],
    [40, "25:10", "Pero, mientras iban a comprarlo, vino el novio. Las vírgenes que estaban preparadas entraron con él al banquete de boda, y la puerta se cerró."],
  ]],
  ["19:10", "Ante esto, caí a sus pies para adorarlo. Pero él me dijo: “¡Cuidado! ¡No hagas eso!", [
    [44, "10:25, 26", "Cuando Pedro entró en la casa, Cornelio fue a su encuentro, cayó a sus pies y le rindió homenaje. Pero Pedro lo levantó diciéndole: “Ponte de pie. Yo también soy solo un hombre”."],
    [66, "22:8, 9", "Yo, Juan, fui el que oyó y vio estas cosas. Después de verlas y oírlas, caí a los pies del ángel que me había mostrado estas cosas para adorarlo. Pero él me dijo: “¡Cuidado! ¡No hagas eso! Yo solo soy un esclavo como tú y tus hermanos, los profetas, y como los que obedecen las palabras de este rollo. Adora a Dios”."],
  ]],
  ["19:10", "Yo solo soy un esclavo como tú y tus hermanos, que tienen la misión de dar testimonio acerca de Jesús.", [
    [40, "28:19, 20", "Así que vayan y hagan discípulos de gente de todas las naciones. Bautícenlos en el nombre del Padre, del Hijo y del espíritu santo. Enséñenles a obedecer todo lo que yo les he mandado. Y, recuerden, estaré con ustedes todos los días hasta la conclusión del sistema”."],
    [44, "1:8", "Pero recibirán poder cuando el espíritu santo venga sobre ustedes. Y serán mis testigos en Jerusalén, en toda Judea y Samaria, y hasta la parte más lejana de la tierra”."],
  ]],
  ["19:10", "¡Adora a Dios!", [
    [40, "4:10", "Jesús entonces le contestó: “¡Vete, Satanás! Porque está escrito: ‘Adora a Jehová tu Dios y sírvele solo a él’”."],
    [43, "4:23", "Pero viene la hora —de hecho, ha llegado ya— en que los auténticos adoradores del Padre lo adorarán con espíritu y con verdad. Porque el Padre sin duda está buscando a personas así para que lo adoren."],
  ]],
  ["19:10", "Porque el testimonio acerca de Jesús es lo que inspira las profecías”.", [
    [42, "24:27", "Y, empezando por Moisés y todos los Profetas, les explicó cosas que se decían de él en todas las Escrituras."],
    [44, "10:43", "Todos los profetas dan testimonio de él, de que todos los que ponen su fe en él reciben el perdón de los pecados mediante su nombre”."],
    [60, "1:10, 11", "Sobre esta salvación hicieron una investigación minuciosa y una búsqueda cuidadosa los profetas que profetizaron acerca de la bondad inmerecida reservada para ustedes. Siguieron investigando a qué momento en particular o a qué época respecto a Cristo señalaba el espíritu dentro de ellos, cuando testificaba de antemano acerca de los sufrimientos que le esperaban a Cristo y de la gloria que vendría después."],
  ]],
  ["19:11", "Vi el cielo abierto; y en esto apareció un caballo blanco.", [
    [66, "6:2", "Y vi entonces un caballo blanco. Su jinete tenía un arco. Se le dio una corona, y salió venciendo para completar su victoria."],
  ]],
  ["19:11", "Su jinete se llama Fiel", [
    [66, "1:5", "y de parte de Jesucristo, el Testigo Fiel, el Primogénito de los muertos y el Gobernante de los reyes de la tierra. Al que nos ama y nos liberó de nuestros pecados por medio de su propia sangre"],
  ]],
  ["19:11", "y Verdadero,", [
    [43, "1:14", "La Palabra llegó a ser carne y vivió entre nosotros, y vimos su gloria, una gloria como la que le corresponde a un hijo unigénito de parte de su padre. Y estaba lleno de favor divino y verdad."],
    [66, "3:14", "”Escríbele al ángel de la congregación de Laodicea: Esto es lo que dice el Amén, el testigo fiel y verdadero, el principio de la creación de Dios:"],
  ]],
  ["19:11", "y juzga y guerrea con justicia.", [
    [23, "11:4, 5", "Juzgará a los desfavorecidos con justicia, y reprenderá con rectitud por el bien de los mansos de la tierra. Golpeará la tierra con la vara de su boca y ejecutará a los malvados con el soplo de sus labios. La justicia será el cinturón de su cintura, y la fidelidad, el cinturón de sus caderas."],
    [58, "1:8, 9", "Pero del Hijo dice: “Dios es tu trono para siempre jamás, y el cetro de tu Reino es el cetro de rectitud. Amaste la justicia y odiaste la maldad. Por eso Dios, tu Dios, te ungió a ti con el aceite de alegría más que a tus compañeros”."],
  ]],
  ["19:12", "Sus ojos son una llama de fuego,", [
    [66, "1:13, 14", "En medio de los candelabros vi a alguien como un hijo del hombre vestido con una túnica que le llegaba hasta los pies, y llevaba una banda de oro a la altura del pecho. Además, su cabeza y su cabello eran blancos como la lana blanca, como la nieve, y sus ojos eran como una llama de fuego."],
  ]],
  ["19:13", "Va vestido con un manto manchado de sangre, y se le llama por este nombre: La Palabra", [
    [43, "1:1", "En el principio la Palabra existía, la Palabra estaba con Dios y la Palabra era un dios."],
  ]],
  ["19:15", "De la boca de él sale una espada larga y afilada", [
    [53, "2:8", "Entonces será revelado el hombre que desafía la ley, a quien el Señor Jesús eliminará con el espíritu de su boca y destruirá por medio de la manifestación de su presencia."],
    [66, "1:13", "En medio de los candelabros vi a alguien como un hijo del hombre vestido con una túnica que le llegaba hasta los pies, y llevaba una banda de oro a la altura del pecho."],
    [66, "1:16", "En la mano derecha tenía siete estrellas; de su boca salía una espada de dos filos, larga y afilada, y su rostro era como el sol cuando brilla con toda su fuerza."],
  ]],
  ["19:15", "para atacar a las naciones. Y las pastoreará con vara de hierro.", [
    [19, "2:9", "Las quebrarás con un cetro de hierro y las harás pedazos como a una vasija de barro”."],
    [66, "2:26, 27", "Al que venza y se mantenga en mis caminos hasta el fin le daré autoridad sobre las naciones, así como yo he recibido autoridad de mi Padre. Y él pastoreará a la gente con vara de hierro, de modo que serán hechos pedazos como vasijas de barro."],
  ]],
  ["19:15", "Además, pisa las uvas en el lagar del furor de la ira de Dios, el Todopoderoso.", [
    [29, "3:13", "Pasen la hoz, porque la cosecha está madura. Bajen y pisen, porque el lagar de vino está lleno. Las tinas de los lagares rebosan, porque su maldad es abundante."],
    [66, "14:19, 20", "El ángel metió la hoz en la tierra y cortó la vid de la tierra, y la arrojó en el gran lagar de la furia de Dios. La vid se pisó fuera de la ciudad, y salió sangre del lagar hasta la altura de los frenos de los caballos por una distancia de 1.600 estadios."],
  ]],
  ["19:16", "Y en su manto, a la altura del muslo, tiene un nombre escrito: Rey de reyes y Señor de señores.", [
    [40, "28:18", "Jesús se acercó y les dijo: “Se me ha dado toda la autoridad en el cielo y en la tierra."],
    [50, "2:9-11", "Por esta razón, Dios lo elevó a un puesto superior y bondadosamente le dio el nombre que está por encima de todo otro nombre, para que en el nombre de Jesús se doblen todas las rodillas —las de quienes están en el cielo, en la tierra y bajo el suelo— y toda lengua reconozca públicamente que Jesucristo es Señor para la gloria de Dios el Padre."],
    [54, "6:15", "la cual el feliz y único Poderoso hará evidente en los tiempos fijados para ello. Él es Rey de los que gobiernan como reyes y Señor de los que gobiernan como señores,"],
    [66, "17:14", "Lucharán contra el Cordero, pero el Cordero los vencerá porque es Señor de señores y Rey de reyes. Los que están con él —los que son llamados, escogidos y fieles— también vencerán”."],
  ]],
  ["19:17", "También vi a un ángel de pie en el sol. Él gritó con voz fuerte y les dijo a todas las aves que vuelan en medio del cielo: “¡Vengan aquí! Reúnanse para la gran cena de Dios.", [
    [26, "39:4", "Caerás en las montañas de Israel, tú, todas tus tropas y los pueblos que te acompañen. Te daré como alimento a todo tipo de ave rapaz y a los animales salvajes del campo”’."],
    [26, "39:17", "”En cuanto a ti, hijo del hombre, esto es lo que dice el Señor Soberano Jehová: ‘Diles a toda clase de aves y a todos los animales salvajes del campo: “Júntense y vengan. Reúnanse alrededor de mi sacrificio, el que estoy preparando para ustedes, un gran sacrificio en las montañas de Israel. Comerán carne y beberán sangre."],
  ]],
  ["19:18", "Coman carne de reyes, de comandantes militares y de hombres poderosos,", [
    [26, "39:18", "Comerán la carne de los poderosos y beberán la sangre de los jefes de la tierra —los carneros, los corderos, las cabras y los toros—, todos los animales engordados de Basán."],
  ]],
  ["19:18", "y carne de caballos y de sus jinetes;", [
    [26, "39:20", "”‘A mi mesa, ustedes se saciarán de caballos y de conductores de carros, de poderosos y de todo tipo de guerreros’, afirma el Señor Soberano Jehová."],
  ]],
  ["19:19", "Y vi a la bestia salvaje, a los reyes de la tierra y a sus ejércitos, todos reunidos para guerrear contra el jinete de aquel caballo y contra su ejército.", [
    [66, "16:14", "De hecho, son mensajes inspirados por demonios y realizan señales; se dirigen a los reyes de toda la tierra habitada con el fin de reunirlos para la guerra del gran día de Dios, el Todopoderoso."],
    [66, "16:16", "Y reunieron a los reyes en el lugar que en hebreo se llama Armagedón."],
  ]],
  ["19:20", "Y la bestia salvaje fue atrapada, y junto con ella el falso profeta", [
    [66, "16:13", "Y vi tres mensajes inspirados impuros parecidos a ranas salir de la boca del dragón, de la boca de la bestia salvaje y de la boca del falso profeta."],
  ]],
  ["19:20", "que realizó delante de ella las señales con las que engañó a los que recibieron la marca de la bestia salvaje", [
    [66, "13:16, 17", "A todos —pequeños y grandes, ricos y pobres, libres y esclavos— les impone la obligación de ser marcados en la mano derecha o en la frente para que nadie pueda comprar o vender excepto la persona que tenga la marca, el nombre de la bestia salvaje o el número de su nombre."],
  ]],
  ["19:20", "y a los que adoran a la imagen de ella.", [
    [66, "13:15", "Y se le permitió darle aliento de vida a la imagen de la bestia salvaje, para que la imagen de la bestia salvaje hablara e hiciera matar a todos los que se negaran a adorar a la imagen de la bestia salvaje."],
  ]],
  ["19:20", "Mientras todavía estaban vivos, los dos fueron arrojados al lago de fuego que arde con azufre.", [
    [40, "10:28", "Y no teman a los que matan el cuerpo pero no pueden matar el alma. Más bien, teman al que puede destruir tanto el alma como el cuerpo en la Gehena."],
    [61, "2:6", "Y, al reducir a cenizas las ciudades de Sodoma y Gomorra, las condenó y así le puso un ejemplo a la gente irreverente de lo que va a pasar."],
    [65, "1:7", "Igualmente, Sodoma y Gomorra y las ciudades de alrededor se entregaron a la inmoralidad sexual grave y buscaron satisfacer deseos carnales contrarios a la naturaleza. Al haber sufrido el castigo judicial de fuego eterno, están puestas delante de nosotros como un ejemplo que sirve de advertencia."],
    [66, "20:14", "La muerte y la Tumba fueron arrojadas al lago de fuego. El lago de fuego representa la muerte segunda."],
  ]],
  ["19:21", "Pero al resto se le dio muerte con la espada larga que salía de la boca del jinete de aquel caballo.", [
    [66, "2:16", "Así que arrepiéntete. Si no lo haces, vendré pronto y guerrearé contra ellos con la espada larga de mi boca."],
    [66, "6:2", "Y vi entonces un caballo blanco. Su jinete tenía un arco. Se le dio una corona, y salió venciendo para completar su victoria."],
  ]],
  ["19:21", "Y todas las aves se saciaron con la carne de ellos.", [
    [26, "39:4", "Caerás en las montañas de Israel, tú, todas tus tropas y los pueblos que te acompañen. Te daré como alimento a todo tipo de ave rapaz y a los animales salvajes del campo”’."],
  ]],
  ["20:1", "Vi a un ángel que bajaba del cielo con la llave del abismo", [
    [66, "9:1", "El quinto ángel tocó su trompeta. Entonces vi una estrella que había caído del cielo a la tierra, y se le dio la llave del hoyo del abismo."],
  ]],
  ["20:2", "Atrapó al dragón,", [
    [66, "12:3", "Y se vio en el cielo otra señal: apareció un dragón grande de color de fuego que tenía 7 cabezas y 10 cuernos, y en sus cabezas había 7 coronas;"],
  ]],
  ["20:2", "la serpiente original,", [
    [1, "3:1", "Ahora bien, de todos los animales salvajes del campo que Jehová Dios había hecho, la serpiente era el más cauteloso. Ella le preguntó a la mujer: “¿De veras les dijo Dios que no pueden comer de todos los árboles del jardín?”."],
  ]],
  ["20:2", "que es el Diablo", [
    [43, "8:44", "Ustedes son hijos de su padre, el Diablo, y quieren cumplir los deseos de su padre. Él en sus comienzos fue un asesino. No se mantuvo fiel a la verdad porque no hay verdad en él. Cada vez que dice una mentira, habla de acuerdo con su forma de ser, porque es un mentiroso y el padre de la mentira."],
  ]],
  ["20:2", "y Satanás,", [
    [38, "3:1", "Y me mostró al sumo sacerdote Josué, que estaba de pie delante del ángel de Jehová, y a su derecha estaba Satanás de pie para oponerse a él."],
    [66, "12:9", "Así que hacia abajo fue arrojado el gran dragón, la serpiente original, al que llaman Diablo y Satanás, que está engañando a toda la tierra habitada. Él fue arrojado a la tierra, y sus ángeles fueron arrojados con él."],
  ]],
  ["20:3", "Y lo arrojó al abismo,", [
    [66, "9:11", "Sobre ellas tienen un rey: el ángel del abismo. Su nombre en hebreo es Abadón, y en griego es Apolión."],
  ]],
  ["20:3", "donde lo encerró, y selló la entrada para que no volviera a engañar a las naciones hasta que se terminaran los 1.000 años. Después de eso tiene que ser liberado por un poco de tiempo.", [
    [66, "20:7", "Pero, en cuanto hayan terminado los 1.000 años, Satanás será liberado de su prisión"],
  ]],
  ["20:4", "Vi tronos, y a los que se sentaron en ellos se les dio autoridad para juzgar. Así es, vi las almas de los que habían sido ejecutados por el testimonio que dieron acerca de Jesús y por hablar de Dios, quienes no habían adorado ni a la bestia salvaje ni a su imagen y no habían recibido la marca ni en la frente ni en la mano.", [
    [66, "13:15-17", "Y se le permitió darle aliento de vida a la imagen de la bestia salvaje, para que la imagen de la bestia salvaje hablara e hiciera matar a todos los que se negaran a adorar a la imagen de la bestia salvaje. A todos —pequeños y grandes, ricos y pobres, libres y esclavos— les impone la obligación de ser marcados en la mano derecha o en la frente para que nadie pueda comprar o vender excepto la persona que tenga la marca, el nombre de la bestia salvaje o el número de su nombre."],
  ]],
  ["20:4", "Estos llegaron a vivir y reinaron con el Cristo", [
    [40, "19:28", "Jesús les dijo: “Les aseguro que, cuando llegue el tiempo de hacerlo todo nuevo y el Hijo del Hombre se siente en su trono glorioso, ustedes, los que me han seguido, se sentarán en 12 tronos y juzgarán a las 12 tribus de Israel."],
    [42, "22:28-30", "”Ahora bien, ustedes son los que en mis pruebas se han mantenido a mi lado. Y yo hago un pacto con ustedes para un reino, así como mi Padre ha hecho un pacto conmigo, para que coman y beban a mi mesa en mi Reino y se sienten en tronos para juzgar a las 12 tribus de Israel."],
    [55, "2:12", "si seguimos aguantando, también reinaremos con él; si lo negamos, él también nos negará;"],
    [66, "1:6", "—y que hizo que fuéramos un reino y sacerdotes para su Dios y Padre—, a él vayan la gloria y el poder para siempre. Amén."],
  ]],
  ["20:5", "Esta es la primera resurrección.", [
    [46, "15:23", "Pero cada uno en su debido orden: Cristo como primicias, y después los que le pertenecen al Cristo durante su presencia."],
    [46, "15:52", "en un momento, en un abrir y cerrar de ojos, durante el toque de la última trompeta. Porque la trompeta sonará y los muertos serán resucitados incorruptibles, y nosotros seremos cambiados."],
    [50, "3:10, 11", "Mi objetivo es conocerlo a él, conocer el poder de su resurrección y pasar por sus sufrimientos, sometiéndome a una muerte como la suya, para ver si de algún modo puedo alcanzar la resurrección más temprana de entre los muertos."],
    [52, "4:16", "porque el Señor mismo descenderá del cielo con una orden, con voz de arcángel y con la trompeta de Dios, y los que están muertos en unión con Cristo resucitarán primero."],
  ]],
  ["20:5", "(El resto de los muertos", [
    [44, "24:15", "Y tengo esperanza en Dios, esperanza que también tienen estos hombres, de que va a haber una resurrección tanto de justos como de injustos."],
  ]],
  ["20:6", "Feliz y santo el que tiene parte en la primera resurrección;", [
    [66, "14:13", "Y oí una voz que venía del cielo y decía: “Escribe esto: ‘Felices los muertos que mueren en unión con el Señor a partir de ahora; sí, dice el espíritu, que descansen de sus agotadoras tareas, pues las cosas que hicieron van con ellos’”."],
  ]],
  ["20:6", "la muerte segunda", [
    [66, "2:11", "El que tenga oídos, que oiga lo que el espíritu les dice a las congregaciones: al que venza jamás le hará daño la muerte segunda’."],
    [66, "20:14", "La muerte y la Tumba fueron arrojadas al lago de fuego. El lago de fuego representa la muerte segunda."],
  ]],
  ["20:6", "no tiene autoridad sobre ellos,", [
    [46, "15:54", "Pero, cuando esto que es corruptible se vista de incorrupción y esto que es mortal se vista de inmortalidad, entonces se cumplirá lo que está escrito: “La muerte es eliminada para siempre”."],
  ]],
  ["20:6", "sino que serán sacerdotes", [
    [60, "2:9", "Pero ustedes son “un pueblo escogido, un sacerdocio real, una nación santa, un pueblo que es una propiedad especial, para que anuncien por todas partes las excelencias” del que los llamó de la oscuridad a su luz maravillosa."],
  ]],
  ["20:6", "de Dios y del Cristo, y reinarán con él por los 1.000 años.", [
    [66, "1:6", "—y que hizo que fuéramos un reino y sacerdotes para su Dios y Padre—, a él vayan la gloria y el poder para siempre. Amén."],
    [66, "5:9, 10", "Y cantan una canción nueva que dice: “Mereces tomar el rollo y abrir sus sellos, porque fuiste sacrificado y con tu sangre compraste para Dios personas de toda tribu, lengua, pueblo y nación. Tú hiciste que fueran un reino y sacerdotes al servicio de nuestro Dios. Y ellos reinarán sobre la tierra”."],
  ]],
  ["20:9", "Y estas avanzaron por toda la tierra y rodearon el campamento de los santos y la ciudad amada. Pero bajó fuego del cielo y las consumió.", [
    [12, "1:10", "Pero Elías le contestó al jefe de los 50: “Bueno, si soy un hombre de Dios, que baje fuego del cielo y te devore a ti con tus 50 hombres”. Y bajó fuego del cielo y lo devoró a él con sus 50 hombres."],
  ]],
  ["20:10", "El Diablo, que las estuvo engañando, fue arrojado al lago de fuego y azufre, donde ya estaban tanto la bestia salvaje", [
    [66, "13:1", "Él se quedó de pie en la arena del mar. Entonces vi una bestia salvaje que subía del mar. Tenía 10 cuernos y 7 cabezas. En sus cuernos llevaba 10 coronas y en sus cabezas nombres blasfemos."],
  ]],
  ["20:10", "como el falso profeta.", [
    [66, "19:20", "Y la bestia salvaje fue atrapada, y junto con ella el falso profeta que realizó delante de ella las señales con las que engañó a los que recibieron la marca de la bestia salvaje y a los que adoran a la imagen de ella. Mientras todavía estaban vivos, los dos fueron arrojados al lago de fuego que arde con azufre."],
  ]],
  ["20:11", "Vi un gran trono blanco y al que estaba sentado en él.", [
    [66, "4:2, 3", "Después de eso, enseguida llegué a estar bajo la influencia del espíritu. Y entonces vi un trono en el cielo, y alguien estaba sentado en el trono. El que estaba sentado tenía la apariencia del jaspe y del sardio, y alrededor del trono había un arcoíris que parecía una esmeralda."],
  ]],
  ["20:11", "La tierra y el cielo huyeron de su presencia", [
    [61, "3:7", "Pero, por esa misma palabra, los cielos y la tierra que existen ahora están reservados para el fuego y guardados hasta el día de juicio y de la destrucción de la gente irreverente."],
  ]],
  ["20:12", "Y vi a los muertos —los grandes y los pequeños— de pie delante del trono, y se abrieron rollos. Pero se abrió otro rollo: el rollo de la vida.", [
    [2, "32:33", "Sin embargo, Jehová le respondió a Moisés: “Borraré de mi libro al que haya pecado contra mí."],
    [19, "69:28", "Que sean borrados del libro de los vivos y que no estén inscritos entre los justos."],
    [27, "12:1", "”Durante ese tiempo se levantará Miguel, el gran príncipe que está de pie a favor de tu pueblo. Y habrá un tiempo de angustia como el que no habrá habido desde que comenzó a existir una nación hasta ese tiempo. Durante ese tiempo se salvará tu pueblo, todo el que esté anotado en el libro."],
  ]],
  ["20:12", "Y, de acuerdo con lo que estaba escrito en los rollos, se juzgó a los muertos por sus acciones.", [
    [43, "5:28, 29", "No se asombren de esto, porque viene la hora en que todos los que están en las tumbas oirán su voz y saldrán: los que hicieron cosas buenas, para una resurrección de vida, y los que hicieron cosas malas, para una resurrección de juicio."],
  ]],
  ["20:13", "El mar entregó a los muertos que había en él, y la muerte y la Tumba entregaron a los muertos que había en ellas. Y cada uno fue juzgado por sus acciones.", [
    [44, "10:42", "También él nos ordenó que le predicáramos al pueblo y que diéramos un testimonio completo de que él es a quien Dios ha nombrado juez de vivos y de muertos."],
  ]],
  ["20:14", "La muerte y la Tumba fueron arrojadas al lago de fuego.", [
    [23, "25:8", "Él eliminará la muerte para siempre, y el Señor Soberano Jehová secará las lágrimas de todos los rostros. Quitará de toda la tierra la deshonra de su pueblo, porque Jehová mismo lo ha dicho."],
    [46, "15:26", "Y el último enemigo, la muerte, será destruido."],
  ]],
  ["20:14", "El lago de fuego", [
    [40, "5:22", "Pero yo les digo que tendrá que responder ante el tribunal de justicia todo el que siga furioso con su hermano. Y todo el que insulte con desprecio a su hermano tendrá que responder ante el Tribunal Supremo. Pero todo el que le diga ‘¡Eres un estúpido despreciable!’ se arriesga a acabar en la Gehena de fuego."],
    [40, "18:9", "También, si tu ojo te hace tropezar, arráncatelo y échalo lejos. Es preferible que alcances la vida con un solo ojo a que con los dos ojos seas echado a la Gehena de fuego."],
    [66, "21:8", "Pero a los cobardes, a los que no tienen fe, a los que son sucios y repugnantes, a los asesinos, a los que son sexualmente inmorales, a los que practican el espiritismo, a los idólatras y a todos los mentirosos les espera el lago que arde con fuego y azufre, que representa la muerte segunda”."],
  ]],
  ["20:14", "representa la muerte segunda.", [
    [66, "2:11", "El que tenga oídos, que oiga lo que el espíritu les dice a las congregaciones: al que venza jamás le hará daño la muerte segunda’."],
    [66, "20:6", "Feliz y santo el que tiene parte en la primera resurrección; la muerte segunda no tiene autoridad sobre ellos, sino que serán sacerdotes de Dios y del Cristo, y reinarán con él por los 1.000 años."],
  ]],
  ["20:15", "Además, los que no aparecían inscritos en el libro de la vida", [
    [66, "17:8", "La bestia salvaje que viste era pero ya no es, y aun así está a punto de subir del abismo, y se encamina a la destrucción. Los habitantes de la tierra —aquellos que desde la fundación del mundo no han tenido sus nombres escritos en el rollo de la vida— se asombrarán cuando vean que la bestia salvaje era pero ya no es y aun así estará presente."],
  ]],
  ["20:15", "fueron arrojados al lago de fuego.", [
    [20, "10:7", "Al recuerdo del justo le corresponde una bendición, pero el nombre del malvado se pudrirá."],
  ]],
  ["21:1", "Entonces vi un nuevo cielo y una nueva tierra;", [
    [23, "65:17", "Porque, ¡miren!, voy a crear unos nuevos cielos y una nueva tierra; y las cosas del pasado no serán recordadas ni vendrán al corazón."],
    [23, "66:22", "“Porque, tal como los nuevos cielos y la nueva tierra que voy a hacer permanecerán delante de mí —afirma Jehová—, así también permanecerán la descendencia y el nombre de ustedes”."],
    [61, "3:13", "Pero hay unos nuevos cielos y una nueva tierra que esperamos según su promesa, y en ellos reinará la justicia."],
  ]],
  ["21:1", "porque el cielo anterior y la tierra anterior habían desaparecido,", [
    [61, "3:10", "Sin embargo, el día de Jehová vendrá como un ladrón. Ese día los cielos desaparecerán con un estruendo, y los elementos, intensamente calientes, se disolverán, y la tierra y las obras que hay en ella serán puestas al descubierto."],
    [66, "20:11", "Vi un gran trono blanco y al que estaba sentado en él. La tierra y el cielo huyeron de su presencia y no se les volvió a ver."],
  ]],
  ["21:1", "y el mar", [
    [23, "57:20", "“Pero los malvados son como el mar agitado que no puede calmarse, cuyas aguas siguen arrojando algas y fango."],
  ]],
  ["21:2", "También vi la santa ciudad, la Nueva Jerusalén, bajando del cielo, desde donde está Dios.", [
    [66, "3:12", "”’Al que venza lo haré columna en el templo de mi Dios, y ya nunca saldrá de ahí. Sobre él escribiré el nombre de mi Dios, el nombre de la ciudad de mi Dios —la Nueva Jerusalén que baja del cielo, desde donde está mi Dios— y mi nuevo nombre."],
  ]],
  ["21:2", "Y estaba preparada como una novia arreglada para su esposo.", [
    [66, "19:7", "Estemos felices y radiantes de alegría, y démosle gloria porque ha llegado la boda del Cordero y ya está lista su esposa."],
  ]],
  ["21:3", "Luego oí una voz fuerte que salía del trono y decía: “¡Mira! La tienda de Dios está con la humanidad. Él residirá con ellos y ellos serán su pueblo. Dios mismo estará con ellos.", [
    [26, "37:27", "Mi tienda estará con ellos; yo seré su Dios y ellos serán mi pueblo."],
  ]],
  ["21:4", "Y les secará toda lágrima de sus ojos,", [
    [66, "7:17", "Porque el Cordero, que está en medio del trono, los pastoreará y los guiará a manantiales de aguas de vida. Y Dios les secará toda lágrima de sus ojos”."],
  ]],
  ["21:4", "y la muerte ya no existirá,", [
    [23, "25:8", "Él eliminará la muerte para siempre, y el Señor Soberano Jehová secará las lágrimas de todos los rostros. Quitará de toda la tierra la deshonra de su pueblo, porque Jehová mismo lo ha dicho."],
    [46, "15:26", "Y el último enemigo, la muerte, será destruido."],
  ]],
  ["21:4", "ni habrá más tristeza ni llanto ni dolor.", [
    [23, "35:10", "Los que Jehová rescató volverán y vendrán a Sion con gritos de alegría. Felicidad infinita coronará sus cabezas. Estarán llenos de alegría y felicidad; la tristeza y los suspiros se esfumarán."],
    [23, "65:19", "Y me alegraré por Jerusalén y me sentiré feliz por mi pueblo; ya no se oirá más en ella el sonido del llanto ni los gritos de angustia”."],
  ]],
  ["21:5", "El que estaba sentado en el trono", [
    [66, "4:2, 3", "Después de eso, enseguida llegué a estar bajo la influencia del espíritu. Y entonces vi un trono en el cielo, y alguien estaba sentado en el trono. El que estaba sentado tenía la apariencia del jaspe y del sardio, y alrededor del trono había un arcoíris que parecía una esmeralda."],
  ]],
  ["21:5", "dijo: “¡Mira! Estoy haciendo nuevas todas las cosas”.", [
    [61, "3:13", "Pero hay unos nuevos cielos y una nueva tierra que esperamos según su promesa, y en ellos reinará la justicia."],
  ]],
  ["21:6", "Y me dijo: “¡Ya se han hecho realidad! Yo soy el Alfa y el Omega, el principio y el fin.", [
    [66, "1:8", "“Yo soy el Alfa y el Omega —dice Jehová Dios—, aquel que es y que era y que viene, el Todopoderoso”."],
    [66, "22:13", "Yo soy el Alfa y el Omega, el primero y el último, el principio y el fin."],
  ]],
  ["21:6", "A todo el que tenga sed le daré de beber gratis del manantial del agua de la vida.", [
    [19, "36:9", "En ti está la fuente de la vida; gracias a tu luz podemos ver la luz."],
    [23, "55:1", "¡Vengan todos ustedes, los sedientos! ¡Vengan por agua! Ustedes, los que no tienen dinero, ¡vengan, compren y coman! Sí, vengan, compren vino y leche, sin dinero y sin pagar nada."],
    [66, "7:17", "Porque el Cordero, que está en medio del trono, los pastoreará y los guiará a manantiales de aguas de vida. Y Dios les secará toda lágrima de sus ojos”."],
    [66, "22:1", "Entonces él me mostró un río de agua de vida, claro como el cristal, que salía del trono de Dios y del Cordero,"],
  ]],
  ["21:8", "Pero a los cobardes, a los que no tienen fe,", [
    [62, "5:10", "La persona que pone su fe en el Hijo de Dios lleva el testimonio en su interior. La persona que no tiene fe en Dios lo hace quedar como mentiroso, porque no ha puesto su fe en el testimonio que Dios dio sobre su Hijo."],
  ]],
  ["21:8", "a los que son sucios y repugnantes, a los asesinos,", [
    [62, "3:15", "Todo el que odia a su hermano es un asesino, y ustedes saben que en ningún asesino permanece la vida eterna."],
  ]],
  ["21:8", "a los que son sexualmente inmorales,", [
    [49, "5:5", "Porque ustedes saben y entienden muy bien que nadie que sea sexualmente inmoral, nadie que sea impuro y nadie que sea codicioso —que es ser idólatra— tiene herencia en el Reino del Cristo y de Dios."],
  ]],
  ["21:8", "a los que practican el espiritismo, a los idólatras y a todos los mentirosos", [
    [43, "8:44", "Ustedes son hijos de su padre, el Diablo, y quieren cumplir los deseos de su padre. Él en sus comienzos fue un asesino. No se mantuvo fiel a la verdad porque no hay verdad en él. Cada vez que dice una mentira, habla de acuerdo con su forma de ser, porque es un mentiroso y el padre de la mentira."],
  ]],
  ["21:8", "les espera el lago que arde con fuego y azufre,", [
    [66, "19:20", "Y la bestia salvaje fue atrapada, y junto con ella el falso profeta que realizó delante de ella las señales con las que engañó a los que recibieron la marca de la bestia salvaje y a los que adoran a la imagen de ella. Mientras todavía estaban vivos, los dos fueron arrojados al lago de fuego que arde con azufre."],
  ]],
  ["21:8", "que representa la muerte segunda”.", [
    [20, "10:7", "Al recuerdo del justo le corresponde una bendición, pero el nombre del malvado se pudrirá."],
    [58, "10:26, 27", "Porque, si después de haber recibido el conocimiento exacto de la verdad practicamos el pecado a propósito, ya no queda ningún sacrificio por los pecados. Solo quedan una aterradora perspectiva de juicio y la furia ardiente que consumirá a los opositores."],
    [66, "2:11", "El que tenga oídos, que oiga lo que el espíritu les dice a las congregaciones: al que venza jamás le hará daño la muerte segunda’."],
    [66, "20:6", "Feliz y santo el que tiene parte en la primera resurrección; la muerte segunda no tiene autoridad sobre ellos, sino que serán sacerdotes de Dios y del Cristo, y reinarán con él por los 1.000 años."],
  ]],
  ["21:9", "Uno de los siete ángeles que tenían los siete tazones llenos de las siete últimas plagas", [
    [66, "15:1", "Vi en el cielo otra señal, grande y maravillosa: siete ángeles con siete plagas. Estas son las últimas, porque por medio de ellas la furia de Dios llegará a su fin."],
  ]],
  ["21:9", "vino y me dijo: “Ven, que te voy a mostrar a la novia, la esposa del Cordero”.", [
    [66, "19:7", "Estemos felices y radiantes de alegría, y démosle gloria porque ha llegado la boda del Cordero y ya está lista su esposa."],
  ]],
  ["21:10", "Así que, por medio del espíritu, me llevó a una montaña grande y alta, y me mostró la santa ciudad de Jerusalén, que bajaba del cielo, desde donde está Dios,", [
    [58, "12:22", "Pero ustedes se han acercado a un monte Sion y a una ciudad del Dios vivo —la Jerusalén celestial—, a miríadas de ángeles"],
    [66, "3:12", "”’Al que venza lo haré columna en el templo de mi Dios, y ya nunca saldrá de ahí. Sobre él escribiré el nombre de mi Dios, el nombre de la ciudad de mi Dios —la Nueva Jerusalén que baja del cielo, desde donde está mi Dios— y mi nuevo nombre."],
    [66, "21:2", "También vi la santa ciudad, la Nueva Jerusalén, bajando del cielo, desde donde está Dios. Y estaba preparada como una novia arreglada para su esposo."],
  ]],
  ["21:11", "y que tenía la gloria de Dios.", [
    [23, "60:1, 2", "“Levántate, oh, mujer, despide luz, porque tu luz ha venido. La gloria de Jehová brilla sobre ti. ¡Mira! La oscuridad cubrirá la tierra y densas tinieblas a las naciones; pero sobre ti brillará Jehová, y sobre ti se verá su gloria."],
  ]],
  ["21:11", "Su brillo era como el de una piedra preciosísima, como jaspe con destellos cristalinos.", [
    [2, "24:9, 10", "Pues bien, Moisés, Aarón, Nadab, Abihú y 70 ancianos de Israel subieron a la montaña y vieron al Dios de Israel. Bajo los pies de él había algo parecido a un suelo de zafiro, tan puro como los cielos."],
  ]],
  ["21:13", "Al este había tres puertas, al norte tres puertas, al sur tres puertas y al oeste tres puertas.", [
    [66, "22:14", "Felices los que lavan sus túnicas largas para tener derecho a los árboles de la vida y para entrar en la ciudad por sus puertas."],
  ]],
  ["21:14", "Además, la muralla de la ciudad tenía por fundamentos 12 piedras, y en ellas estaban los 12 nombres de los 12 apóstoles", [
    [40, "10:2-4", "Estos son los nombres de los 12 apóstoles: primero Simón (al que llaman Pedro) y su hermano Andrés; Santiago hijo de Zebedeo y su hermano Juan; Felipe y Bartolomé; Tomás y Mateo el cobrador de impuestos; Santiago hijo de Alfeo, y Tadeo; Simón el Cananita, y Judas Iscariote (el que más tarde traicionó a Jesús)."],
    [42, "6:13-16", "Cuando se hizo de día, llamó a sus discípulos y eligió a 12 de ellos, a los que llamó apóstoles: Simón (a quien también llamó Pedro), su hermano Andrés, Santiago, Juan, Felipe, Bartolomé, Mateo, Tomás, Santiago hijo de Alfeo, Simón (al que llaman el Entusiasta), Judas hijo de Santiago, y Judas Iscariote (el que se volvió traidor)."],
    [44, "1:13", "Cuando llegaron, subieron al cuarto de arriba donde se alojaban. Estaban Pedro, Juan, Santiago y Andrés, Felipe y Tomás, Bartolomé y Mateo, Santiago hijo de Alfeo, Simón el Entusiasta y Judas hijo de Santiago."],
  ]],
  ["21:15", "El que hablaba conmigo tenía un instrumento de medir, una caña de oro, para medir la ciudad, las puertas y la muralla.", [
    [26, "40:3", "Cuando me llevó allí, vi a un hombre de aspecto parecido al del cobre. En la mano tenía una cuerda de lino y una caña de medir, y estaba de pie a la entrada."],
    [26, "40:5", "Vi un muro que rodeaba el templo por fuera. El hombre tenía en la mano una caña de medir de seis codos (a cada codo se le había añadido un palmo menor). Él empezó a medir el muro, que tenía una caña de ancho por una caña de alto."],
  ]],
  ["21:18", "La muralla era de jaspe", [
    [66, "4:3", "El que estaba sentado tenía la apariencia del jaspe y del sardio, y alrededor del trono había un arcoíris que parecía una esmeralda."],
    [66, "21:10, 11", "Así que, por medio del espíritu, me llevó a una montaña grande y alta, y me mostró la santa ciudad de Jerusalén, que bajaba del cielo, desde donde está Dios, y que tenía la gloria de Dios. Su brillo era como el de una piedra preciosísima, como jaspe con destellos cristalinos."],
  ]],
  ["21:22", "No vi ningún templo en ella, porque Jehová Dios, el Todopoderoso,", [
    [2, "6:3", "Yo me aparecía a Abrahán, Isaac y Jacob como el Dios Todopoderoso, pero con respecto a mi nombre, Jehová, no me di a conocer a ellos."],
  ]],
  ["21:23", "La ciudad no necesita que el sol o la luna brillen sobre ella, porque la gloria de Dios la ilumina", [
    [23, "60:19, 20", "El sol ya no será tu luz de día ni te alumbrará el resplandor de la luna. Porque Jehová será para ti una luz eterna, tu Dios será tu hermosura. Ya no se pondrá tu sol, tampoco menguará tu luna; porque Jehová será para ti una luz eterna y tus días de duelo habrán terminado."],
    [66, "22:5", "Tampoco volverá a haber noche, y no necesitarán la luz de una lámpara ni la luz del sol, porque Jehová Dios los iluminará, y ellos reinarán para siempre jamás."],
  ]],
  ["21:23", "y su lámpara es el Cordero.", [
    [43, "1:9", "La luz verdadera que alumbra a todo tipo de personas estaba a punto de venir al mundo."],
    [44, "26:13", "cuando al mediodía vi en el camino, oh, rey, una luz del cielo más brillante que el sol, y nos envolvió a mí y a los que iban conmigo."],
    [44, "26:15", "Pero yo le dije: ‘¿Quién eres, Señor?’. Y el Señor me contestó: ‘Soy Jesús, a quien tú persigues."],
    [58, "1:3", "Él es el reflejo de la gloria de Dios y la representación exacta de su mismísimo ser, y sostiene todo con su poderosa palabra. Y, después de habernos purificado de nuestros pecados, se sentó a la derecha de la Majestad en las alturas."],
  ]],
  ["21:24", "Las naciones caminarán gracias a su luz,", [
    [23, "60:3", "Naciones acudirán a tu luz, y reyes a tu brillante esplendor."],
  ]],
  ["21:25", "Sus puertas no se cerrarán en todo el día, porque allí no habrá noche.", [
    [23, "60:11", "Tus puertas estarán siempre abiertas; no se cerrarán ni de día ni de noche, para que te traigan los recursos de las naciones, con sus reyes al frente."],
    [23, "60:20", "Ya no se pondrá tu sol, tampoco menguará tu luna; porque Jehová será para ti una luz eterna y tus días de duelo habrán terminado."],
  ]],
  ["21:26", "Y llevarán a ella la gloria y el honor de las naciones.", [
    [23, "60:5", "En ese tiempo, verás esto y te pondrás radiante, tu corazón latirá con fuerza y rebosará de alegría, porque las riquezas del mar se dirigirán a ti; los recursos de las naciones vendrán a ti."],
  ]],
  ["21:27", "Pero nada que esté contaminado ni nadie que haga algo repugnante y engañoso entrará jamás en ella.", [
    [19, "5:6", "acabarás con los que dicen mentiras. Jehová detesta a la gente violenta y que engaña."],
    [23, "52:1", "¡Despierta! ¡Despierta! ¡Vístete de fuerza, oh, Sion! ¡Ponte tus hermosas prendas de vestir, oh, Jerusalén, la ciudad santa! Porque ya no volverán a entrar en ti los incircuncisos e impuros."],
    [46, "6:9, 10", "¿O es que no saben que los injustos no heredarán el Reino de Dios? No se engañen. Las personas que son sexualmente inmorales, los idólatras, los adúlteros, los hombres que se someten a actos homosexuales, los hombres que practican la homosexualidad, los ladrones, los codiciosos, los borrachos, los injuriadores y los extorsionadores no heredarán el Reino de Dios."],
    [48, "5:19-21", "Ahora bien, las obras de la carne son evidentes, y son la inmoralidad sexual, la impureza, la conducta descarada, la idolatría, el espiritismo, las enemistades, las peleas, los celos, los arrebatos de ira, las riñas, las divisiones, la formación de sectas, la envidia, las borracheras, las fiestas descontroladas y cosas como estas. Les aviso, como ya les advertí antes, que los que practican estas cosas no heredarán el Reino de Dios."],
    [66, "21:8", "Pero a los cobardes, a los que no tienen fe, a los que son sucios y repugnantes, a los asesinos, a los que son sexualmente inmorales, a los que practican el espiritismo, a los idólatras y a todos los mentirosos les espera el lago que arde con fuego y azufre, que representa la muerte segunda”."],
  ]],
  ["21:27", "Solo entrarán los que estén inscritos en el rollo de la vida del Cordero.", [
    [27, "12:1", "”Durante ese tiempo se levantará Miguel, el gran príncipe que está de pie a favor de tu pueblo. Y habrá un tiempo de angustia como el que no habrá habido desde que comenzó a existir una nación hasta ese tiempo. Durante ese tiempo se salvará tu pueblo, todo el que esté anotado en el libro."],
    [50, "4:3", "Y a ti, que eres un colaborador de verdad, también te pido que sigas ayudando a estas mujeres que se han esforzado a favor de las buenas noticias junto conmigo y con Clemente y también con el resto de mis colaboradores, quienes tienen su nombre escrito en el libro de la vida."],
    [66, "13:8", "Y todos los que viven en la tierra la adorarán. Desde la fundación del mundo, no se ha escrito el nombre de ninguno de ellos en el rollo de la vida del Cordero que fue sacrificado."],
  ]],
  ["22:1", "Entonces él me mostró un río de agua de vida,", [
    [26, "47:1", "Entonces él me llevó de vuelta a la entrada del templo, y allí vi agua saliendo de debajo del umbral del templo; corría hacia el este, porque la fachada del templo daba al este. El agua salía de debajo del lado derecho del templo, al sur del altar."],
  ]],
  ["22:1", "claro como el cristal, que salía del trono de Dios y del Cordero,", [
    [43, "1:29", "Al día siguiente, Juan vio a Jesús viniendo hacia él y dijo: “¡Miren, el Cordero de Dios que quita el pecado del mundo!"],
  ]],
  ["22:2", "y corría por el centro de la calle principal de la ciudad. En las dos orillas del río había árboles de vida que producían 12 cosechas y que daban fruto cada mes. Las hojas de los árboles eran para curar a las naciones.", [
    [26, "47:12", "”En las dos orillas del río crecerá todo tipo de árboles frutales. Sus hojas no se marchitarán ni su fruto se estropeará. Cada mes darán nuevos frutos, porque el agua que los riega sale del santuario. Su fruto servirá de alimento, y sus hojas, para sanar”."],
  ]],
  ["22:3", "Y ya no habrá ninguna maldición, sino que el trono de Dios y del Cordero", [
    [66, "3:21", "Al que venza le concederé sentarse conmigo en mi trono, así como yo vencí y me senté con mi Padre en su trono."],
  ]],
  ["22:4", "verán su rostro", [
    [40, "5:8", "”Felices los que tienen un corazón puro, porque verán a Dios."],
  ]],
  ["22:4", "y tendrán el nombre de él en la frente.", [
    [66, "14:1", "Entonces vi al Cordero de pie en el monte Sion, y con él 144.000 que llevan escritos en la frente el nombre de él y el nombre de su Padre."],
  ]],
  ["22:5", "Tampoco volverá a haber noche,", [
    [66, "21:25", "Sus puertas no se cerrarán en todo el día, porque allí no habrá noche."],
  ]],
  ["22:5", "y no necesitarán la luz de una lámpara ni la luz del sol, porque Jehová Dios los iluminará,", [
    [23, "60:19, 20", "El sol ya no será tu luz de día ni te alumbrará el resplandor de la luna. Porque Jehová será para ti una luz eterna, tu Dios será tu hermosura. Ya no se pondrá tu sol, tampoco menguará tu luna; porque Jehová será para ti una luz eterna y tus días de duelo habrán terminado."],
    [62, "1:5", "Este es el mensaje que oímos de él y que les estamos anunciando: Dios es luz y en él no hay oscuridad alguna."],
  ]],
  ["22:5", "y ellos reinarán para siempre jamás.", [
    [27, "7:18", "Pero los santos del Supremo recibirán el reino y poseerán el reino para siempre, sí, para siempre jamás’."],
    [66, "3:21", "Al que venza le concederé sentarse conmigo en mi trono, así como yo vencí y me senté con mi Padre en su trono."],
  ]],
  ["22:6", "El ángel me dijo: “Estas palabras son fieles y verdaderas.", [
    [56, "1:2", "y que se basa en la esperanza de la vida eterna que Dios, que no puede mentir, prometió hace mucho tiempo"],
  ]],
  ["22:6", "Así es, Jehová, el Dios que inspiró a los profetas,", [
    [55, "3:16", "Toda la Escritura está inspirada por Dios y es útil para enseñar, para censurar, para rectificar las cosas y para educar de acuerdo con lo que está bien,"],
  ]],
  ["22:7", "Mira, vengo pronto.", [
    [66, "16:15", "“¡Escucha! Vengo como un ladrón. Feliz el que se mantiene despierto y con la ropa puesta, para que no ande desnudo y la gente vea su vergüenza”."],
    [66, "22:20", "”El que da testimonio de estas cosas dice: ‘Sí, vengo pronto’”. “¡Amén! Ven, Señor Jesús”."],
  ]],
  ["22:7", "Feliz el que obedece las palabras de la profecía de este rollo”.", [
    [43, "13:17", "Ahora que saben estas cosas, serán felices si las ponen en práctica."],
    [66, "1:3", "Feliz el que lea en voz alta las palabras de esta profecía y felices los que oigan y obedezcan las cosas escritas en ella, ya que el tiempo fijado está cerca."],
  ]],
  ["22:9", "Pero él me dijo: “¡Cuidado! ¡No hagas eso! Yo solo soy un esclavo como tú y tus hermanos, los profetas, y como los que obedecen las palabras de este rollo. Adora a Dios”.", [
    [40, "4:10", "Jesús entonces le contestó: “¡Vete, Satanás! Porque está escrito: ‘Adora a Jehová tu Dios y sírvele solo a él’”."],
    [44, "10:25, 26", "Cuando Pedro entró en la casa, Cornelio fue a su encuentro, cayó a sus pies y le rindió homenaje. Pero Pedro lo levantó diciéndole: “Ponte de pie. Yo también soy solo un hombre”."],
    [66, "19:10", "Ante esto, caí a sus pies para adorarlo. Pero él me dijo: “¡Cuidado! ¡No hagas eso! Yo solo soy un esclavo como tú y tus hermanos, que tienen la misión de dar testimonio acerca de Jesús. ¡Adora a Dios! Porque el testimonio acerca de Jesús es lo que inspira las profecías”."],
  ]],
  ["22:12", "”‘¡Escucha! Vengo pronto, y traigo conmigo la recompensa que voy a dar, para pagarle a cada uno según sus hechos.", [
    [19, "62:12", "El amor leal también es tuyo, oh, Jehová, porque tú le pagas a cada uno según sus acciones."],
    [23, "40:10", "¡Mira! El Señor Soberano Jehová vendrá con poder, y con su brazo gobernará. ¡Mira! Lleva consigo la recompensa que da, y tiene delante el salario que paga."],
    [45, "2:6", "Y él le dará a cada uno lo que merece por sus obras:"],
  ]],
  ["22:13", "Yo soy el Alfa y el Omega,", [
    [23, "44:6", "Esto es lo que dice Jehová, el Rey de Israel y su Recomprador, Jehová de los ejércitos: ‘Yo soy el primero y yo soy el último. No hay ningún Dios aparte de mí."],
    [23, "48:12", "Escúchame, oh, Jacob, y tú, Israel, a quien he llamado. Yo soy el mismo. Yo soy el primero, y también soy el último."],
    [66, "1:8", "“Yo soy el Alfa y el Omega —dice Jehová Dios—, aquel que es y que era y que viene, el Todopoderoso”."],
    [66, "21:6", "Y me dijo: “¡Ya se han hecho realidad! Yo soy el Alfa y el Omega, el principio y el fin. A todo el que tenga sed le daré de beber gratis del manantial del agua de la vida."],
  ]],
  ["22:14", "Felices los que lavan sus túnicas largas", [
    [62, "1:7", "Sin embargo, si andamos en la luz, así como él mismo está en la luz, estamos unidos entre nosotros, y la sangre de su Hijo Jesús nos limpia de todo pecado."],
  ]],
  ["22:14", "para tener derecho a los árboles de la vida", [
    [66, "2:7", "El que tenga oídos, que oiga lo que el espíritu les dice a las congregaciones: al que venza le concederé comer del árbol de la vida, que está en el paraíso de Dios’."],
  ]],
  ["22:14", "y para entrar en la ciudad por sus puertas.", [
    [66, "21:10", "Así que, por medio del espíritu, me llevó a una montaña grande y alta, y me mostró la santa ciudad de Jerusalén, que bajaba del cielo, desde donde está Dios,"],
    [66, "21:12", "Tenía una muralla grande y alta, y 12 puertas con 12 ángeles en las puertas, y los nombres de las 12 tribus de los hijos de Israel estaban escritos en las puertas."],
  ]],
  ["22:15", "Afuera están los perros, los que practican el espiritismo, los que son sexualmente inmorales, los asesinos, los idólatras y todos los que aman la mentira y tienen la costumbre de mentir’.", [
    [48, "5:19-21", "Ahora bien, las obras de la carne son evidentes, y son la inmoralidad sexual, la impureza, la conducta descarada, la idolatría, el espiritismo, las enemistades, las peleas, los celos, los arrebatos de ira, las riñas, las divisiones, la formación de sectas, la envidia, las borracheras, las fiestas descontroladas y cosas como estas. Les aviso, como ya les advertí antes, que los que practican estas cosas no heredarán el Reino de Dios."],
    [49, "5:5", "Porque ustedes saben y entienden muy bien que nadie que sea sexualmente inmoral, nadie que sea impuro y nadie que sea codicioso —que es ser idólatra— tiene herencia en el Reino del Cristo y de Dios."],
    [66, "21:8", "Pero a los cobardes, a los que no tienen fe, a los que son sucios y repugnantes, a los asesinos, a los que son sexualmente inmorales, a los que practican el espiritismo, a los idólatras y a todos los mentirosos les espera el lago que arde con fuego y azufre, que representa la muerte segunda”."],
  ]],
  ["22:16", "”‘Yo, Jesús, envié a mi ángel para darles testimonio a ustedes de estas cosas para el bien de las congregaciones. Yo soy la raíz y la descendencia de David", [
    [23, "11:1", "Del tocón de Jesé crecerá una ramita, y un brote de sus raíces dará fruto."],
    [23, "11:10", "Ese día la raíz de Jesé se levantará como una señal para los pueblos. Las naciones acudirán a él en busca de guía, y su lugar de descanso llegará a ser glorioso."],
    [23, "53:2", "Él surgirá delante de él como una ramita, como una raíz en tierra reseca. No tiene un aspecto digno ni ningún esplendor; y, cuando lo vemos, su apariencia no nos atrae."],
    [24, "23:5", "“Miren, se acercan los días —afirma Jehová— en que haré que surja de David un brote justo. Y un rey gobernará y mostrará entendimiento y defenderá la justicia y la rectitud en la tierra."],
    [24, "33:15", "En esos días y en ese tiempo haré que brote para David un brote justo, que impartirá justicia y rectitud en la tierra."],
    [66, "5:5", "Pero uno de los ancianos me dijo: “No llores más. Mira, el León de la tribu de Judá, la raíz de David, ha vencido. Así que él puede abrir el rollo y sus siete sellos”."],
  ]],
  ["22:16", "y la brillante estrella de la mañana’”.", [
    [4, "24:17", "yo lo veré, pero no ahora; yo lo contemplaré, pero no pronto. Una estrella saldrá de Jacob y un cetro se levantará de Israel. Él de veras le partirá la frente a Moab y el cráneo a todos los hijos de la violencia."],
    [66, "2:28", "También le daré la estrella de la mañana."],
  ]],
  ["22:17", "El espíritu y la novia", [
    [66, "21:9", "Uno de los siete ángeles que tenían los siete tazones llenos de las siete últimas plagas vino y me dijo: “Ven, que te voy a mostrar a la novia, la esposa del Cordero”."],
  ]],
  ["22:17", "no dejan de decir “¡Ven!”. Y todo el que oiga diga “¡Ven!”. Y todo el que tenga sed venga.", [
    [43, "4:14", "El que beba del agua que yo le daré nunca más tendrá sed. Más bien, el agua que yo le daré se convertirá dentro de él en un manantial que brotará para dar vida eterna”."],
  ]],
  ["22:17", "Todo el que lo desee, que tome gratis el agua de la vida.", [
    [23, "55:1", "¡Vengan todos ustedes, los sedientos! ¡Vengan por agua! Ustedes, los que no tienen dinero, ¡vengan, compren y coman! Sí, vengan, compren vino y leche, sin dinero y sin pagar nada."],
    [43, "7:37", "El último día, el gran día de la fiesta, Jesús se puso de pie y dijo con voz fuerte: “Si alguien tiene sed, que venga a mí y beba."],
    [66, "7:17", "Porque el Cordero, que está en medio del trono, los pastoreará y los guiará a manantiales de aguas de vida. Y Dios les secará toda lágrima de sus ojos”."],
    [66, "21:6", "Y me dijo: “¡Ya se han hecho realidad! Yo soy el Alfa y el Omega, el principio y el fin. A todo el que tenga sed le daré de beber gratis del manantial del agua de la vida."],
  ]],
  ["22:18", "“A todos los que oyen las palabras de la profecía de este rollo yo les declaro: si alguien les añade algo a estas cosas,", [
    [5, "4:2", "No deben añadirle nada a lo que les estoy mandando ni deben quitarle nada, para que obedezcan los mandamientos de Jehová su Dios que les estoy mandando."],
    [5, "12:32", "Asegúrense de hacer todo lo que les estoy mandando. No deben añadirle ni quitarle nada."],
    [48, "1:8", "Sin embargo, si alguien —incluso si fuera uno de nosotros o un ángel del cielo— les predicara algo distinto de las buenas noticias que nosotros les hemos predicado, que sea maldito."],
    [62, "4:3", "Pero ningún mensaje inspirado que no reconoce a Jesús proviene de Dios. Ese es el mensaje inspirado del anticristo, el que ustedes oyeron que vendría y que ya está en el mundo."],
    [63, "1:9", "Nadie que va más allá de las enseñanzas del Cristo y no permanece en ellas tiene a Dios. El que sí permanece en esas enseñanzas es el que tiene tanto al Padre como al Hijo."],
  ]],
  ["22:18", "Dios le añadirá a él las plagas que están escritas en este rollo;", [
    [66, "15:1", "Vi en el cielo otra señal, grande y maravillosa: siete ángeles con siete plagas. Estas son las últimas, porque por medio de ellas la furia de Dios llegará a su fin."],
  ]],
  ["22:19", "y, si alguien les quita algo a las palabras del rollo de esta profecía, Dios le quitará su parte de los árboles de la vida", [
    [66, "2:7", "El que tenga oídos, que oiga lo que el espíritu les dice a las congregaciones: al que venza le concederé comer del árbol de la vida, que está en el paraíso de Dios’."],
  ]],
  ["22:19", "y de la santa ciudad,", [
    [66, "21:2", "También vi la santa ciudad, la Nueva Jerusalén, bajando del cielo, desde donde está Dios. Y estaba preparada como una novia arreglada para su esposo."],
  ]],
  ["22:20", "”El que da testimonio de estas cosas dice: ‘Sí, vengo pronto’”.", [
    [66, "3:11", "Vengo pronto. Sigue aferrándote a lo que tienes para que nadie te quite tu corona."],
    [66, "22:7", "Mira, vengo pronto. Feliz el que obedece las palabras de la profecía de este rollo”."],
  ]],
];
