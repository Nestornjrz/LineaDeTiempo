/* Audio de la Traducción del Nuevo Mundo (jw.org), versículo por versículo.
   Lo genera herramientas/bajar-audio.cjs: no lo cambies a mano.
   AUDIO_BIBLIA[libro][capítulo][idioma] = {u, d, v}
     u  la dirección del MP3 del capítulo en jw.org (el audio se escucha desde allí, no se copia)
     d  lo que dura el MP3, en segundos
     v  de cada versículo, [dónde empieza, cuánto dura], en segundos (las marcas del audio de jw.org)
   Idiomas: es = Traducción del Nuevo Mundo (revisión del 2019); en = New World Translation (2013 Revision). */
const AUDIO_BIBLIA = {
  66: {
    1: {
      es: {u:'https://cfp2.jw-cdn.org/a/79071e/1/o/nwt_66_Re_S_01.mp3', d:256.84,
        v:[[4.346,14.698],[19.044,8.809],[27.855,12.501],[40.357,16.215],[56.573,14.524],[71.098,11.924],[83.023,16.533],[99.557,10.239],[109.797,16.895],[126.693,8.164],[134.858,17.583],[152.441,7.743],[160.185,10.815],[171.001,9.727],[180.73,8.724],[189.454,13.589],[203.045,14.164],[217.209,10.644],[227.855,9.749],[237.605,19.384]]},
      en: {u:'https://cfp2.jw-cdn.org/a/dad4357/1/o/nwt_66_Re_E_01.mp3', d:277.008,
        v:[[6.989,15.5],[22.49,10.383],[32.874,13.397],[46.272,17.151],[63.424,16.276],[79.701,12.01],[91.712,17.471],[109.184,12.975],[122.16,17.492],[139.653,8.17],[147.824,20.524],[168.349,7.727],[176.077,11.684],[187.762,9.661],[197.424,9.079],[206.504,15.201],[221.706,14.517],[236.224,11.369],[247.594,8.186],[255.781,18.916]]},
    },
  },
};
