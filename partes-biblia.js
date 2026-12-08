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
    2: {
      1: [["Esto es lo que dice", "These are the things", 6.72, 7.85]],
      2: [["También sé", "and that you cannot tolerate", 19.28, 22.21], ["y que pusiste", "and that you put", 23.04, 25.25], ["y descubriste", "and you found", 27.4, 30.77]],
      3: [["y has perseverado", "and you have persevered", 33.48, 36.73]],
      4: [["que has perdido", "that you have left", 41.05, 46.66]],
      5: [["Si no, vendré", "If you do not", 53.45, 60.16], ["a menos que", "unless you repent", 57.94, 67.14]],
      6: [["que odias", "that you hate", 62.61, 73.78], ["cosas que yo también", "which I also hate", 66.2, 77.78]],
      7: [["al que venza", "To the one who conquers", 74.53, 87.31], ["que está en el paraíso", "which is in the paradise", 78.17, 92.75]],
      8: [["Esto es lo que dice", "These are the things", 85.61, 101], ["el que estuvo muerto", "who became dead", 89.9, 106.22]],
      9: [["También conozco la blasfemia", "and the blasphemy", 97.84, 115.64], ["ellos son una sinagoga", "but they are a synagogue", 104.31, 121.15]],
      10: [["Mira, el Diablo", "Look! The Devil", 111.69, 129.15], ["Sé fiel", "Prove yourself faithful", 123.22, 140.57]],
      11: [["al que venza", "The one who conquers", 133.86, 154.39]],
      12: [["Esto es lo que dice", "These are the things", 142.84, 166.07]],
      13: [["A pesar de eso", "and yet you keep", 154.12, 177.99], ["Además, no renegaste", "and you did not deny", 158.36, 181.36], ["que fue asesinado", "who was killed", 165.88, 188.19]],
      14: [["que tienes ahí", "that you have there", 174.49, 197.33], ["quien le enseñó", "who taught", 178.8, 202.01]],
      15: [["tú también tienes", "you also have", 189.81, 214.88]],
      16: [["Si no lo haces", "If you do not", 197.29, 222.13]],
      17: [["al que venza", "To the one who conquers", 210.95, 237.84], ["y le daré una piedrecita", "and I will give him a white pebble", 213.74, 242.71], ["En ella hay escrito", "and written on the pebble", 216.17, 245.77]],
      18: [["Esto es lo que dice", "These are the things", 226.06, 258.68], ["el que tiene los ojos", "the one who has eyes", 229.59, 262.4]],
      19: [["Y sé que", "and that your deeds", 242.15, 274.73]],
      20: [["que toleras", "that you tolerate", 249.45, 284.45], ["que dice ser profetisa", "who calls herself", 252.31, 287.8], ["y engaña", "and she teaches", 254.25, 290.37]],
      21: [["pero ella no quiere", "but she is not willing", 265.5, 302.11]],
      22: [["y a los que cometen", "and those committing", 273.62, 311.67], ["a menos que", "unless they repent", 278.38, 315.78]],
      23: [["Así todas las congregaciones", "so that all the congregations", 287.31, 322.81], ["Y a cada uno", "and I will give to you", 294.75, 330.66]],
      24: [["“No les impongo", "I am not putting", 311.43, 349.71]],
      26: [["le daré autoridad", "I will give authority", 323.2, 365.14]],
    },
  },
};
