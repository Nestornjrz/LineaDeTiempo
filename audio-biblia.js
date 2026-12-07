/* Audio de la Traducción del Nuevo Mundo (jw.org), versículo por versículo.
   Lo genera herramientas/bajar-audio.cjs: no lo cambies a mano.
   AUDIO_BIBLIA[libro][capítulo][idioma] = {u, d, v, t}
     u  la dirección del MP3 del capítulo en jw.org (el audio se escucha desde allí, no se copia)
     d  lo que dura el MP3, en segundos
     v  de cada versículo, [dónde empieza, cuánto dura], en segundos (las marcas del audio de jw.org)
     t  el texto de cada versículo, copiado de wol.jw.org letra por letra (sin las notas ni las
        referencias); «
» marca un párrafo nuevo dentro del versículo
   Idiomas: es = Traducción del Nuevo Mundo (revisión del 2019); en = New World Translation (2013 Revision). */
const AUDIO_BIBLIA = {
  66: {
    1: {
      es: {u:'https://cfp2.jw-cdn.org/a/79071e/1/o/nwt_66_Re_S_01.mp3', d:256.84,
        v:[[4.346,14.698],[19.044,8.809],[27.855,12.501],[40.357,16.215],[56.573,14.524],[71.098,11.924],[83.023,16.533],[99.557,10.239],[109.797,16.895],[126.693,8.164],[134.858,17.583],[152.441,7.743],[160.185,10.815],[171.001,9.727],[180.73,8.724],[189.454,13.589],[203.045,14.164],[217.209,10.644],[227.855,9.749],[237.605,19.384]],
        t:[
          "Una revelación de Jesucristo, que Dios le dio, para mostrarles a sus esclavos las cosas que tienen que suceder dentro de poco. Jesucristo envió a su ángel y, por medio de este, se la presentó en señales a su esclavo Juan,",
          "quien dio testimonio de la palabra dada por Dios y del testimonio dado por Jesucristo, sí, de todas las cosas que vio.",
          "Feliz el que lea en voz alta las palabras de esta profecía y felices los que oigan y obedezcan las cosas escritas en ella, ya que el tiempo fijado está cerca.",
          "De Juan a las siete congregaciones que están en la provincia de Asia:\nQue reciban bondad inmerecida y paz de parte de “aquel que es y que era y que viene”, de parte de los siete espíritus que están delante de su trono",
          "y de parte de Jesucristo, el Testigo Fiel, el Primogénito de los muertos y el Gobernante de los reyes de la tierra.\nAl que nos ama y nos liberó de nuestros pecados por medio de su propia sangre",
          "—y que hizo que fuéramos un reino y sacerdotes para su Dios y Padre—, a él vayan la gloria y el poder para siempre. Amén.",
          "¡Miren! Vendrá con las nubes y todo ojo lo verá, hasta los que lo traspasaron; y a causa de él todas las tribus de la tierra se golpearán el pecho de dolor. Sí, amén.",
          "“Yo soy el Alfa y el Omega —dice Jehová Dios—, aquel que es y que era y que viene, el Todopoderoso”.",
          "Yo, Juan, hermano y compañero de ustedes en la persecución, en el reino y en el aguante en unión con Jesús, estuve en la isla llamada Patmos por hablar acerca de Dios y por dar testimonio acerca de Jesús.",
          "Por inspiración llegué a estar en el día del Señor, y oí detrás de mí una voz poderosa, como el sonido de una trompeta,",
          "que decía: “Escribe en un rollo lo que ves y envíaselo a las siete congregaciones: Éfeso, Esmirna, Pérgamo, Tiatira, Sardis, Filadelfia y Laodicea”.",
          "Me volví para ver quién hablaba conmigo y, al volverme, vi siete candelabros de oro.",
          "En medio de los candelabros vi a alguien como un hijo del hombre vestido con una túnica que le llegaba hasta los pies, y llevaba una banda de oro a la altura del pecho.",
          "Además, su cabeza y su cabello eran blancos como la lana blanca, como la nieve, y sus ojos eran como una llama de fuego.",
          "Sus pies eran como el cobre refinado cuando brilla en el horno, y su voz era como el sonido de muchas aguas.",
          "En la mano derecha tenía siete estrellas; de su boca salía una espada de dos filos, larga y afilada, y su rostro era como el sol cuando brilla con toda su fuerza.",
          "Cuando lo vi, caí como muerto a sus pies.\nY él puso su mano derecha sobre mí y me dijo: “No tengas miedo. Yo soy el Primero y el Último,",
          "y el que vive. Estuve muerto, pero ahora vivo para siempre jamás, y tengo las llaves de la muerte y de la Tumba.",
          "Así que escribe las cosas que viste, las cosas que están sucediendo ahora y las cosas que sucederán después de estas.",
          "Este es el secreto sagrado de las siete estrellas que viste en mi mano derecha y de los siete candelabros de oro: las siete estrellas representan a los ángeles de las siete congregaciones y los siete candelabros representan a las siete congregaciones.",
        ]},
      en: {u:'https://cfp2.jw-cdn.org/a/dad4357/1/o/nwt_66_Re_E_01.mp3', d:277.008,
        v:[[6.989,15.5],[22.49,10.383],[32.874,13.397],[46.272,17.151],[63.424,16.276],[79.701,12.01],[91.712,17.471],[109.184,12.975],[122.16,17.492],[139.653,8.17],[147.824,20.524],[168.349,7.727],[176.077,11.684],[187.762,9.661],[197.424,9.079],[206.504,15.201],[221.706,14.517],[236.224,11.369],[247.594,8.186],[255.781,18.916]],
        t:[
          "A revelation by Jesus Christ, which God gave him, to show his slaves the things that must shortly take place. And he sent his angel and presented it in signs through him to his slave John,",
          "who bore witness to the word God gave and to the witness Jesus Christ gave, yes, to all the things he saw.",
          "Happy is the one who reads aloud and those who hear the words of this prophecy and who observe the things written in it, for the appointed time is near.",
          "John to the seven congregations that are in the province of Asia:\nMay you have undeserved kindness and peace from “the One who is and who was and who is coming,” and from the seven spirits that are before his throne,",
          "and from Jesus Christ, “the Faithful Witness,” “the firstborn from the dead,” and “the Ruler of the kings of the earth.”\nTo him who loves us and who set us free from our sins by means of his own blood—",
          "and he made us to be a kingdom, priests to his God and Father—yes, to him be the glory and the might forever. Amen.",
          "Look! He is coming with the clouds, and every eye will see him, and those who pierced him; and all the tribes of the earth will beat themselves in grief because of him. Yes, Amen.",
          "“I am the Alʹpha and the O·meʹga,” says Jehovah God, “the One who is and who was and who is coming, the Almighty.”",
          "I John, your brother and a sharer with you in the tribulation and kingdom and endurance in association with Jesus, was on the island called Patʹmos for speaking about God and bearing witness concerning Jesus.",
          "By inspiration I came to be in the Lord’s day, and I heard behind me a strong voice like that of a trumpet,",
          "saying: “What you see, write in a scroll and send it to the seven congregations: in Ephʹe·sus, in Smyrʹna, in Perʹga·mum, in Thy·a·tiʹra, in Sarʹdis, in Philadelphia, and in La·o·di·ceʹa.”",
          "I turned to see who was speaking with me, and when I turned, I saw seven golden lampstands,",
          "and in the midst of the lampstands someone like a son of man, clothed in a garment that reached down to the feet and wearing a golden sash around his chest.",
          "Moreover, his head and his hair were white as white wool, as snow, and his eyes were like a fiery flame,",
          "and his feet were like fine copper when glowing in a furnace, and his voice was like the sound of many waters.",
          "And he had in his right hand seven stars, and out of his mouth a sharp, long, two-edged sword was protruding, and his countenance was like the sun when it shines at its brightest.",
          "When I saw him, I fell as dead at his feet.\nAnd he laid his right hand on me and said: “Do not be afraid. I am the First and the Last,",
          "and the living one, and I became dead, but look! I am living forever and ever, and I have the keys of death and of the Grave.",
          "So write down the things you saw, and the things that are, and the things that will take place after these.",
          "As for the sacred secret of the seven stars that you saw in my right hand and of the seven golden lampstands: The seven stars mean the angels of the seven congregations, and the seven lampstands mean the seven congregations.",
        ]},
    },
  },
};
