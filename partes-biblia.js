/* Las «partes» de cada versículo (frases más cortas), para escuchar por partes en la pestaña
   «Escuchar» de apocalipsis.html: primero una parte en un idioma, luego en el otro, y la siguiente.
   PARTES_BIBLIA[libro][capítulo][versículo] = [[inicio en español, inicio en inglés, segundo en español, segundo en inglés], …]
   Cada corte es donde empieza una parte nueva: sus primeras palabras, tal cual están en el texto del
   versículo (audio-biblia.js), y el segundo del MP3 en que empieza (la mitad de la pausa anterior).
   Solo se corta donde los dos idiomas tienen la misma frase, así que las partes van de a pares.
   Los versículos que no están aquí se escuchan enteros. Los cortes se eligen a mano; los segundos los
   busca node herramientas/partes-audio.cjs (con Whisper y las pausas del audio) y se revisan a oído.
   Después de cambiarlo, ejecuta node herramientas/validar-partes.cjs. */
const PARTES_BIBLIA = {
  66: {
    1: {
      1: [["para mostrarles", "to show his slaves", 7.27, 11.57], ["Jesucristo envió", "And he sent", 12.29, 16.23]],
      2: [["y del testimonio", "and to the witness", 22.16, 25.59]],
      3: [["ya que el tiempo", "for the appointed time", 36.53, 42.17]],
      4: [["Que reciban", "May you have", 45.29, 51.54], ["de parte de los siete espíritus", "and from the seven spirits", 52.33, 59.52]],
      5: [["Al que nos ama", "To him who loves us", 65.46, 72.62]],
      6: [["a él vayan", "yes, to him be", 76.21, 84.75]],
      7: [["y a causa de él", "and all the tribes", 90.6, 99.72]],
      8: [["aquel que es", "“the One who is", 103.35, 114.47]],
      9: [["estuve en la isla", "was on the island", 119.61, 131.89]],
      10: [["y oí detrás", "and I heard behind", 130.19, 143.69]],
      11: [["y envíaselo", "and send it", 139.06, 152.88], ["Éfeso", "in Ephʹe·sus", 142.49, 156.42]],
      12: [["vi siete candelabros", "I saw seven golden lampstands", 157.12, 173.05]],
      13: [["y llevaba una banda", "and wearing a golden sash", 167.44, 183.58]],
      14: [["y sus ojos", "and his eyes", 177.24, 193.99]],
      15: [["y su voz", "and his voice", 185.05, 201.86]],
      16: [["de su boca salía", "and out of his mouth", 192.67, 210.3], ["y su rostro", "and his countenance", 198.05, 215.82]],
      17: [["Y él puso", "And he laid", 207.55, 226.63], ["“No tengas miedo", "“Do not be afraid", 211.84, 231]],
      18: [["Estuve muerto", "and I became dead", 218.93, 237.75], ["y tengo las llaves", "and I have the keys", 223.97, 243.3]],
      19: [["las cosas que están sucediendo", "and the things that are", 230.85, 250.21]],
      20: [["las siete estrellas representan", "The seven stars mean", 244.85, 263.93], ["y los siete candelabros representan", "and the seven lampstands mean", 249.92, 269.25]],
    },
  },
};
