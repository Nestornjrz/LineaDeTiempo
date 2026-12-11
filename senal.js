/* Datos de «La señal de los últimos días» (senal.html).
   - SENAL_TEXTOS: por pestaña, lo que dice la Biblia (b: versículos de la Traducción del Nuevo Mundo de 2019,
     copiados letra por letra de wol.jw.org), lo que explican las publicaciones (i: con su fuente; solo se ve con
     «Mostrar lo que no está en la Biblia») y de dónde salen las cifras (datos).
   - SENAL_GUERRAS, SENAL_HAMBRES, SENAL_EPIDEMIAS: n nombre, s y e años (e: null si sigue), m muertos (la cifra
     central más citada; null si no hay total: entonces min es la cifra parcial más alta, y se muestra «al menos»),
     min y max (las estimaciones más baja y más alta), lugar, f y u (la fuente y su dirección) y nota.
   - SENAL_TERREMOTOS: lo mismo, con y (año) y mag (magnitud: la del USGS desde 1900, y antes la del NCEI).
   - SENAL_SISMOS: terremotos de magnitud 7 o más (m7) y de 8 o más (m8) por década, del catálogo del USGS.
   - SENAL_POBLACION: la población mundial (Our World in Data: HYDE, Gapminder y ONU), para «por cada 100 000».
   Las cifras no son de la Biblia ni de las publicaciones: son de fuentes históricas generales (por decisión del
   usuario) y casi todas son aproximadas. */
const SENAL_TEXTOS = {
 "todo": {
  "b": [
   {
    "r": "Mateo 24:3",
    "t": "Mientras él estaba sentado en el monte de los Olivos, los discípulos se le acercaron en privado y le preguntaron: “Dinos, ¿cuándo pasarán esas cosas, y qué señal habrá de tu presencia y de la conclusión del sistema?”."
   },
   {
    "r": "Mateo 24:6",
    "t": "Ustedes oirán de guerras y noticias de guerras. Cuidado, no se alarmen, porque estas cosas tienen que suceder, pero todavía no es el fin."
   },
   {
    "r": "Mateo 24:7",
    "t": "Porque peleará nación contra nación y reino contra reino, y habrá hambre y terremotos en un lugar tras otro."
   },
   {
    "r": "Mateo 24:8",
    "t": "Todo esto es el principio de grandes sufrimientos."
   },
   {
    "r": "Lucas 21:10",
    "t": "Entonces les dijo: “Peleará nación contra nación y reino contra reino."
   },
   {
    "r": "Lucas 21:11",
    "t": "Habrá grandes terremotos y, en un lugar tras otro, hambre y epidemias. Y se verán escenas espantosas y grandes señales del cielo."
   }
  ],
  "i": [
   {
    "t": "Según las publicaciones, Jesús dio una señal compuesta: muchas cosas que se verían al mismo tiempo, en todo el mundo, durante su presencia y los últimos días.",
    "f": "jw.org, «¿Cuál es la señal de “los últimos días” o “los tiempos finales”?»",
    "u": "https://www.jw.org/es/enseñanzas-bíblicas/preguntas/ultimos-dias-señal-profecias-fin/"
   },
   {
    "t": "Explican que estas cosas ya habían ocurrido antes, pero por separado y en pocos lugares; lo que distingue a los últimos días es que se dan todas juntas, en todo el mundo y en un grado nunca visto.",
    "f": "La Atalaya núm. 2 de 2016, «Hacer caso de las advertencias puede salvarle la vida»",
    "u": "https://wol.jw.org/es/wol/d/r4/lp-s/2016166"
   },
   {
    "t": "Según las publicaciones, los últimos días empezaron en 1914, cuando comenzó la Primera Guerra Mundial y Jesús empezó a gobernar como Rey en el cielo. En los gráficos, la línea naranja marca ese año.",
    "f": "La Atalaya de julio de 2022, «El Reino de Dios ya está gobernando»",
    "u": "https://wol.jw.org/es/wol/d/r4/lp-s/2022480"
   },
   {
    "t": "También relacionan estos rasgos con los jinetes de Apocalipsis 6: el del caballo rojo representa la guerra; el del negro, el hambre, y el del pálido, la muerte por epidemias y otras causas.",
    "f": "La Atalaya núm. 3 de 2017, «¿Qué representan los jinetes del Apocalipsis?»",
    "u": "https://wol.jw.org/es/wol/d/r4/lp-s/2017086"
   }
  ],
  "datos": "Las cifras no son de la Biblia ni de las publicaciones: son de fuentes históricas generales (cada pestaña dice las suyas), y casi todas son aproximadas. Cada pestaña tiene la lista de los acontecimientos que se cuentan, con su fuente. Como cada rasgo tiene cifras muy distintas, cada uno tiene su propia escala. Algunas muertes se cuentan en dos rasgos (por ejemplo, el hambre que causó una guerra), así que no se deben sumar."
 },
 "guerras": {
  "b": [
   {
    "r": "Mateo 24:6",
    "t": "Ustedes oirán de guerras y noticias de guerras. Cuidado, no se alarmen, porque estas cosas tienen que suceder, pero todavía no es el fin."
   },
   {
    "r": "Mateo 24:7",
    "t": "Porque peleará nación contra nación y reino contra reino, y habrá hambre y terremotos en un lugar tras otro."
   },
   {
    "r": "Lucas 21:10",
    "t": "Entonces les dijo: “Peleará nación contra nación y reino contra reino."
   }
  ],
  "i": [
   {
    "t": "Las publicaciones dicen que desde 1914 han muerto en las guerras más de 100 millones de personas, y que nunca antes había muerto tanta gente por las guerras.",
    "f": "¿Qué nos enseña la Biblia?, capítulo 9",
    "u": "https://wol.jw.org/es/wol/d/r4/lp-s/1102015149"
   },
   {
    "t": "Explican que el jinete del caballo rojo de Apocalipsis 6:4, que quita «la paz de la tierra», representa la guerra en los últimos días.",
    "f": "La Atalaya núm. 3 de 2017, «¿Qué representan los jinetes del Apocalipsis?»",
    "u": "https://wol.jw.org/es/wol/d/r4/lp-s/2017086"
   }
  ],
  "datos": "Las cifras son de la Enciclopedia Británica, de comisiones de la verdad, de estudios de población y de organismos como la ONU, PRIO y UCDP (cada guerra tiene la suya). Están las guerras desde 1800 con al menos 300 000 muertos y las de América Latina con al menos 50 000. Cuentan los soldados y los civiles, también los que murieron de hambre o de enfermedades por la guerra; por eso algunas muertes también están en la pestaña «Hambre». Si no hay una cifra de consenso, se cuenta la estimación más baja («al menos»). Las cifras de las guerras que siguen (Ucrania, Gaza, Sudán) son provisionales."
 },
 "hambres": {
  "b": [
   {
    "r": "Mateo 24:7",
    "t": "Porque peleará nación contra nación y reino contra reino, y habrá hambre y terremotos en un lugar tras otro."
   },
   {
    "r": "Lucas 21:11",
    "t": "Habrá grandes terremotos y, en un lugar tras otro, hambre y epidemias. Y se verán escenas espantosas y grandes señales del cielo."
   }
  ],
  "i": [
   {
    "t": "Según las publicaciones, en el siglo XX murieron de hambre unos 70 millones de personas, y el jinete del caballo negro de Apocalipsis 6:5, 6 representa el hambre en los últimos días.",
    "f": "La Atalaya núm. 3 de 2017, «¿Qué representan los jinetes del Apocalipsis?»",
    "u": "https://wol.jw.org/es/wol/d/r4/lp-s/2017086"
   }
  ],
  "datos": "Las cifras son sobre todo de la base de datos de hambrunas de la World Peace Foundation (Alex de Waal, 2025), que publica Our World in Data, con los rangos de otras estimaciones (Our World in Data de 2017, la Enciclopedia Británica y estudios de cada hambruna). Están las hambrunas de al menos 500 000 muertos, las de América Latina con cifras fiables y las recientes más graves. Muchas no las causó la sequía, sino la guerra o la política. No se cuenta el hambre de cada día, que hoy sufren cientos de millones de personas."
 },
 "terremotos": {
  "b": [
   {
    "r": "Mateo 24:7",
    "t": "Porque peleará nación contra nación y reino contra reino, y habrá hambre y terremotos en un lugar tras otro."
   },
   {
    "r": "Lucas 21:11",
    "t": "Habrá grandes terremotos y, en un lugar tras otro, hambre y epidemias. Y se verán escenas espantosas y grandes señales del cielo."
   }
  ],
  "i": [
   {
    "t": "Las publicaciones dicen que estos grandes terremotos causarían más sufrimiento y muertes que nunca antes.",
    "f": "jw.org, «¿Cuál es la señal de “los últimos días” o “los tiempos finales”?»",
    "u": "https://www.jw.org/es/enseñanzas-bíblicas/preguntas/ultimos-dias-señal-profecias-fin/"
   },
   {
    "t": "Explican que, como cada vez vive más gente en zonas de terremotos, el número de muertos y damnificados se ha disparado.",
    "f": "¡Despertad!, «La Biblia, un libro de profecías exactas. Parte 6»",
    "u": "https://wol.jw.org/es/wol/d/r4/lp-s/102012375"
   }
  ],
  "datos": "Las cifras son del Servicio Geológico de Estados Unidos (USGS) y de la base de terremotos importantes de la NOAA (NCEI). Están los terremotos con al menos 10 000 muertos, todos los de magnitud 8,5 o más y los de América Latina con al menos 1000 muertos; si hubo tsunami, sus muertos también se cuentan. Antes de 1900 hay menos datos y las magnitudes son estimadas."
 },
 "epidemias": {
  "b": [
   {
    "r": "Lucas 21:11",
    "t": "Habrá grandes terremotos y, en un lugar tras otro, hambre y epidemias. Y se verán escenas espantosas y grandes señales del cielo."
   }
  ],
  "i": [
   {
    "t": "Las publicaciones dicen que una parte de la señal es que habría enfermedades que se extenderían por todo el mundo.",
    "f": "jw.org, «¿Qué dice la Biblia sobre las pandemias?»",
    "u": "https://www.jw.org/es/enseñanzas-bíblicas/preguntas/biblia-pandemias-enfermedades/"
   },
   {
    "t": "Mencionan la gripe española, poco después de 1914, y la pandemia de COVID-19, y explican que el jinete del caballo pálido de Apocalipsis 6:8 representa la muerte por epidemias y otras causas.",
    "f": "La Atalaya núm. 3 de 2017, «¿Qué representan los jinetes del Apocalipsis?»",
    "u": "https://wol.jw.org/es/wol/d/r4/lp-s/2017086"
   }
  ],
  "datos": "Las cifras son de la OMS, los CDC (Estados Unidos), ONUSIDA y Our World in Data, y de estudios de cada epidemia. Están las epidemias de al menos 100 000 muertos y algunas recientes con menos. De las seis primeras pandemias de cólera no hay un total mundial: se cuenta la cifra más alta conocida de un solo lugar, así que fueron muchos más. No se cuentan las enfermedades que siempre están: hoy la tuberculosis mata a unos 1,1 millones de personas al año y el paludismo, a unos 630 000 (OMS)."
 }
};
const SENAL_GUERRAS = [
  {"n":"Guerras napoleónicas","s":1803,"e":1815,"m":5000000,"min":3250000,"max":7000000,"lugar":"Europa, Rusia y Egipto","f":"Historia de los muertos de las guerras napoleónicas (Wikipedia, con D. Gates y C. Esdaile)","u":"https://en.wikipedia.org/wiki/Napoleonic_Wars_casualties","nota":"Militares y civiles, también los que murieron de enfermedades."},
  {"n":"Independencia de México","s":1810,"e":1821,"m":null,"min":250000,"max":600000,"lugar":"México","f":"Wikipedia; Kuntz y Herranz (Universidad de Barcelona)","u":"https://en.wikipedia.org/wiki/Mexican_War_of_Independence","nota":"No hay un estudio demográfico moderno ni una cifra de consenso."},
  {"n":"Conquista francesa de Argelia","s":1830,"e":1871,"m":null,"min":500000,"max":1000000,"lugar":"Argelia","f":"Conquista francesa de Argelia (Wikipedia)","u":"https://en.wikipedia.org/wiki/French_conquest_of_Algeria","nota":"Cifra de 1830 a 1862; sobre todo civiles muertos por enfermedades y hambre."},
  {"n":"Rebelión Taiping","s":1850,"e":1864,"m":20000000,"min":20000000,"max":30000000,"lugar":"China","f":"Enciclopedia Británica","u":"https://www.britannica.com/event/Taiping-Rebellion","nota":"Incluye las muertes por hambre y por enfermedades."},
  {"n":"Guerra de Crimea","s":1853,"e":1856,"m":500000,"min":500000,"max":615000,"lugar":"Crimea, mar Negro, Cáucaso y Balcanes","f":"Enciclopedia Británica","u":"https://www.britannica.com/event/Crimean-War","nota":"La mayoría murió de enfermedades, sobre todo de cólera."},
  {"n":"Rebelión Panthay","s":1856,"e":1873,"m":1000000,"min":1000000,"max":1000000,"lugar":"Yunnan (China)","f":"Rebelión Panthay (Wikipedia)","u":"https://en.wikipedia.org/wiki/Panthay_Rebellion","nota":"Cifra poco sólida («hasta un millón»)."},
  {"n":"Rebelión de la India","s":1857,"e":1858,"m":800000,"min":800000,"max":2000000,"lugar":"India","f":"Rebelión de la India de 1857 (Wikipedia)","u":"https://en.wikipedia.org/wiki/Indian_Rebellion_of_1857","nota":"Sale de comparaciones de población e incluye muertes por hambre y epidemias. Cifra poco sólida."},
  {"n":"Guerra de Secesión","s":1861,"e":1865,"m":750000,"min":620000,"max":850000,"lugar":"Estados Unidos","f":"J. David Hacker (Universidad de Binghamton)","u":"https://discovere.binghamton.edu/news/civilwar-3826.html","nota":"Solo militares, también los que murieron de enfermedades. 620 000 es la cifra tradicional."},
  {"n":"Guerra del Paraguay (de la Triple Alianza)","s":1864,"e":1870,"m":300000,"min":150000,"max":500000,"lugar":"Paraguay, Brasil, Argentina y Uruguay","f":"Enciclopedia Británica","u":"https://www.britannica.com/place/Paraguay/War-of-the-Triple-Alliance","nota":"La población de Paraguay bajó de unos 525 000 a unos 221 000. Las cifras están muy discutidas."},
  {"n":"Guerra de los Diez Años","s":1868,"e":1878,"m":100000,"min":100000,"max":100000,"lugar":"Cuba","f":"Informe de Cánovas del Castillo a las Cortes (en Wikipedia)","u":"https://es.wikipedia.org/wiki/Guerra_de_los_Diez_A%C3%B1os","nota":"Cifra oficial española de la época. La mayoría de los soldados españoles murió de enfermedades."},
  {"n":"Guerra de Independencia de Cuba","s":1895,"e":1898,"m":170000,"min":60000,"max":200000,"lugar":"Cuba","f":"J. L. Tone (2006); Journal of Latin American Studies","u":"https://www.cambridge.org/core/journals/journal-of-latin-american-studies/article/abs/urban-guajiros-colonial-reconcentracion-rural-displacement-and-criminalisation-in-western-cuba-18951902/EA037B73194AA56D2DB4D3F97D1330F4","nota":"Solo los civiles muertos por la «reconcentración» (hambre y enfermedades); además murieron decenas de miles de soldados españoles. Estos muertos también están en la pestaña «Hambre»."},
  {"n":"Guerra de los Mil Días","s":1899,"e":1902,"m":100000,"min":25000,"max":100000,"lugar":"Colombia y Panamá","f":"Banco de la República de Colombia (Meisel y Romero, 2017)","u":"https://www.banrep.gov.co/es/chee-43","nota":"100 000 es la cifra más repetida; el estudio concluye que no pasaría de esa cifra."},
  {"n":"Revolución mexicana","s":1910,"e":1920,"m":1000000,"min":500000,"max":2000000,"lugar":"México","f":"Robert McCaa, «Missing millions» (Universidad de Minnesota)","u":"https://users.pop.umn.edu/~rmccaa/missmill/mxrev.htm","nota":"Un millón es la cifra más citada; McCaa calcula unos 1,4 millones de muertes de más, con el hambre y las epidemias."},
  {"n":"Primera Guerra Mundial","s":1914,"e":1918,"m":21500000,"min":15000000,"max":22000000,"lugar":"Mundial","f":"Enciclopedia Británica","u":"https://www.britannica.com/event/World-War-I/Killed-wounded-and-missing","nota":"8,5 millones de militares y unos 13 millones de civiles (hambre, enfermedades y matanzas). No incluye la gripe española."},
  {"n":"Guerra civil rusa","s":1917,"e":1922,"m":10000000,"min":7000000,"max":30000000,"lugar":"Rusia","f":"Enciclopedia Británica","u":"https://www.britannica.com/event/Russian-Civil-War","nota":"Sobre todo civiles muertos de hambre y de tifus (también están en las pestañas «Hambre» y «Epidemias»). Otras fuentes dan cifras más bajas."},
  {"n":"Guerra Cristera","s":1926,"e":1929,"m":90000,"min":90000,"max":250000,"lugar":"México","f":"Jean Meyer (en Americas Quarterly)","u":"https://americasquarterly.org/article/the-long-shadow-of-mexicos-war-over-catholicism/","nota":"90 000 es la estimación de Meyer; con los civiles, hasta 250 000."},
  {"n":"Guerra del Chaco","s":1932,"e":1935,"m":100000,"min":85000,"max":100000,"lugar":"Bolivia y Paraguay","f":"Enciclopedia Británica","u":"https://www.britannica.com/event/Chaco-War","nota":"Muchos murieron de enfermedades y de sed."},
  {"n":"Guerra civil española","s":1936,"e":1939,"m":500000,"min":344000,"max":1000000,"lugar":"España","f":"Enciclopedia Británica; S. Payne","u":"https://www.britannica.com/event/Spanish-Civil-War","nota":"Solo se puede estimar a grandes rasgos."},
  {"n":"Segunda Guerra Mundial","s":1939,"e":1945,"m":70000000,"min":35000000,"max":85000000,"lugar":"Mundial","f":"Enciclopedia Británica (de 35 a 60 millones); estimaciones actuales (de 70 a 85 millones)","u":"https://www.britannica.com/event/World-War-II/Costs-of-the-war","nota":"Incluye el Holocausto, las hambrunas (también en la pestaña «Hambre») y la guerra chino-japonesa desde 1937."},
  {"n":"Guerra civil china","s":1945,"e":1949,"m":null,"min":5600000,"max":null,"lugar":"China","f":"Enciclopedia Británica","u":"https://www.britannica.com/summary/Chinese-Civil-War","nota":"Unos 5 millones de civiles (combates, hambre y enfermedades) y unos 600 000 soldados nacionalistas, sin contar los comunistas."},
  {"n":"Primera guerra de Indochina","s":1946,"e":1954,"m":null,"min":377523,"max":842707,"lugar":"Vietnam, Laos y Camboya","f":"PRIO (muertos en combate)","u":"https://en.wikipedia.org/wiki/First_Indochina_War","nota":"El mínimo son los muertos en combate; no hay una cifra de consenso con los civiles."},
  {"n":"La Violencia","s":1948,"e":1958,"m":200000,"min":57737,"max":300000,"lugar":"Colombia","f":"Banco de la República de Colombia (Romero y Meisel, 2019)","u":"https://www.banrep.gov.co/es/analisis-demografico-violencia-colombia","nota":"200 000 es la cifra más citada; el estudio demográfico da 57 737 para 1949-1958."},
  {"n":"Guerra de Corea","s":1950,"e":1953,"m":3000000,"min":1500000,"max":4500000,"lugar":"Corea","f":"PRIO; Enciclopedia Británica (al menos 2,5 millones)","u":"https://www.britannica.com/event/Korean-War","nota":"Casi un millón murió en combate; los demás fueron civiles."},
  {"n":"Guerra de Independencia de Argelia","s":1954,"e":1962,"m":null,"min":400000,"max":1500000,"lugar":"Argelia","f":"Guerra de Argelia (Wikipedia); EBSCO","u":"https://en.wikipedia.org/wiki/Algerian_War","nota":"Los historiadores franceses dan unos 400 000; los argelinos, 1,5 millones."},
  {"n":"Primera guerra civil sudanesa","s":1955,"e":1972,"m":500000,"min":500000,"max":1000000,"lugar":"Sudán (sur)","f":"EBSCO Research Starters","u":"https://www.ebsco.com/research-starters/history/first-sudanese-civil-war-erupts","nota":"Incluye las muertes por hambre y por enfermedades."},
  {"n":"Guerra de Vietnam","s":1955,"e":1975,"m":3000000,"min":791000,"max":3800000,"lugar":"Vietnam, Laos y Camboya","f":"Enciclopedia Británica (cifras oficiales de Vietnam de 1995)","u":"https://www.britannica.com/event/Vietnam-War","nota":"Hasta 2 millones de civiles y más de 1,3 millones de combatientes."},
  {"n":"Guerra civil de Guatemala","s":1960,"e":1996,"m":200000,"min":200000,"max":200000,"lugar":"Guatemala","f":"Comisión para el Esclarecimiento Histórico","u":"https://www.impunitywatch.org/wp-content/uploads/docs/PolicyBrief_Impact_CEH_Report_on_Victims_Conflict_Guatemala_2020_eng.pdf","nota":"Más de 200 000 muertos y desaparecidos."},
  {"n":"Conflicto armado de Colombia","s":1964,"e":null,"m":450664,"min":450664,"max":800000,"lugar":"Colombia","f":"Comisión de la Verdad de Colombia (2022)","u":"https://www.eltiempo.com/justicia/paz-y-derechos-humanos/comision-de-la-verdad-el-horror-del-conflicto-en-cifras-683431","nota":"Homicidios documentados de 1985 a 2018; 8 de cada 10 eran civiles. Con los que no se registraron, podrían ser unos 800 000."},
  {"n":"Guerra civil de Nigeria (Biafra)","s":1967,"e":1970,"m":null,"min":500000,"max":3000000,"lugar":"Nigeria","f":"Enciclopedia Británica","u":"https://www.britannica.com/topic/Nigerian-civil-war","nota":"La mayoría murió de hambre en Biafra (también en la pestaña «Hambre»). Suele decirse «más de un millón»."},
  {"n":"Guerra de Liberación de Bangladés","s":1971,"e":1971,"m":null,"min":269000,"max":3000000,"lugar":"Bangladés","f":"BMJ (2008); Cambridge University Press; cifra oficial de Bangladés","u":"https://www.cambridge.org/core/books/civilianization-of-war/east-pakistanbangladesh-19711972-how-many-victims-who-and-why/A133E09382910B5E4332412FAD212721","nota":"Cifra muy discutida: los estudios dan de 269 000 a 1 millón, y la cifra oficial es de 3 millones."},
  {"n":"Guerra civil etíope","s":1974,"e":1991,"m":1400000,"min":1400000,"max":2000000,"lugar":"Etiopía y Eritrea","f":"Muertos de la guerra civil etíope (Wikipedia)","u":"https://en.wikipedia.org/wiki/Casualties_and_impact_of_the_Ethiopian_Civil_War","nota":"Cerca de 1 millón murió en la hambruna (también en la pestaña «Hambre»)."},
  {"n":"Guerra civil de Angola","s":1975,"e":2002,"m":500000,"min":340000,"max":500000,"lugar":"Angola","f":"Universidad Tufts (Mass Atrocity Endings)","u":"https://sites.tufts.edu/atrocityendings/?p=40","nota":"No hay una estadística definitiva."},
  {"n":"Guerra civil de Mozambique","s":1977,"e":1992,"m":1000000,"min":600000,"max":1000000,"lugar":"Mozambique","f":"Universidad Tufts (Mass Atrocity Endings); UNICEF","u":"https://sites.tufts.edu/atrocityendings/page/20","nota":"Incluye las dos hambrunas que causó la guerra."},
  {"n":"Guerra afgano-soviética","s":1979,"e":1989,"m":1000000,"min":500000,"max":3000000,"lugar":"Afganistán","f":"Guerra afgano-soviética (Wikipedia); Universidad Tufts","u":"https://en.wikipedia.org/wiki/Soviet%E2%80%93Afghan_War","nota":"Muertos afganos; además murieron unos 15 000 soldados soviéticos."},
  {"n":"Guerra civil de El Salvador","s":1979,"e":1992,"m":75000,"min":60326,"max":83775,"lugar":"El Salvador","f":"Hoover Green y Ball, Demographic Research (2019)","u":"https://www.demographic-research.org/Volumes/Vol41/27","nota":"75 000 es la cifra más citada."},
  {"n":"Guerra Irán-Irak","s":1980,"e":1988,"m":500000,"min":433700,"max":1250000,"lugar":"Irán e Irak","f":"Charles Kurzman (Universidad de Carolina del Norte)","u":"https://kurzman.unc.edu/death-tolls-of-the-iran-iraq-war","nota":"Se suele citar medio millón."},
  {"n":"Conflicto armado interno del Perú","s":1980,"e":2000,"m":69280,"min":61007,"max":77552,"lugar":"Perú","f":"Comisión de la Verdad y Reconciliación","u":"https://cverdad.org.pe/ingles/ifinal/conclusiones.php","nota":"Muertos y desaparecidos."},
  {"n":"Segunda guerra civil sudanesa","s":1983,"e":2005,"m":2000000,"min":1000000,"max":2000000,"lugar":"Sudán y el actual Sudán del Sur","f":"Segunda guerra civil sudanesa (Wikipedia)","u":"https://en.wikipedia.org/wiki/Second_Sudanese_Civil_War","nota":"Sobre todo civiles muertos de hambre y de enfermedades."},
  {"n":"Guerra civil y genocidio de Ruanda","s":1990,"e":1994,"m":800000,"min":500000,"max":1070014,"lugar":"Ruanda","f":"Enciclopedia Británica; Human Rights Watch","u":"https://www.britannica.com/event/Rwanda-genocide-of-1994","nota":"Casi todos fueron víctimas del genocidio de 1994."},
  {"n":"Guerra civil de Burundi","s":1993,"e":2005,"m":300000,"min":150000,"max":300000,"lugar":"Burundi","f":"Universidad Tufts (Mass Atrocity Endings)","u":"https://sites.tufts.edu/atrocityendings/?p=46","nota":"Sobre todo civiles."},
  {"n":"Segunda guerra del Congo","s":1998,"e":2003,"m":5400000,"min":900000,"max":7600000,"lugar":"República Democrática del Congo","f":"International Rescue Committee; Human Security Report","u":"https://www.nbcnews.com/id/wbna34958903","nota":"Muertes de más de 1998 a 2007, sobre todo por hambre y enfermedades. Otros estudios critican el método y dan cifras mucho más bajas."},
  {"n":"Guerra de Darfur","s":2003,"e":2020,"m":300000,"min":180000,"max":460000,"lugar":"Sudán (Darfur)","f":"ONU (2008); CRED","u":"https://www.aljazeera.com/news/africa/2008/04/200861501610486629.html","nota":"Muertes de más (violencia, hambre y enfermedades) de 2003 a 2008."},
  {"n":"Insurgencia de Boko Haram","s":2009,"e":null,"m":350000,"min":35000,"max":350000,"lugar":"Nigeria (nordeste) y lago Chad","f":"PNUD (2021)","u":"https://files.acquia.undp.org/public/migration/ng/Assessing-the-Impact-of-Conflict-on-Development-in-NE-Nigeria---The-Report.pdf","nota":"Hasta 2020. Unas 35 000 fueron muertes directas; las demás, por hambre y enfermedades, casi todas de niños pequeños."},
  {"n":"Guerra civil siria","s":2011,"e":2024,"m":528592,"min":350209,"max":606000,"lugar":"Siria","f":"Observatorio Sirio de Derechos Humanos","u":"https://www.arabnews.com/node/2584975/middle-east","nota":"Muertos documentados hasta la caída de Asad (diciembre de 2024). La ONU contó 350 209 de 2011 a 2021."},
  {"n":"Guerra civil de Sudán del Sur","s":2013,"e":2018,"m":383000,"min":190000,"max":383000,"lugar":"Sudán del Sur","f":"Escuela de Higiene y Medicina Tropical de Londres (2018)","u":"https://www.lshtm.ac.uk/newsevents/news/2018/war-south-sudan-estimated-have-led-almost-400000-excess-deaths","nota":"Muertes de más hasta abril de 2018; unas 190 000 fueron violentas."},
  {"n":"Guerra civil de Yemen","s":2014,"e":null,"m":377000,"min":150000,"max":377000,"lugar":"Yemen","f":"PNUD (2021)","u":"https://www.aljazeera.com/news/2021/11/23/un-yemen-recovery-possible-in-one-generation-if-war-stops-now","nota":"Proyección hasta finales de 2021. Cerca del 60 % son muertes por hambre, falta de agua y enfermedades."},
  {"n":"Guerra de Tigré","s":2020,"e":2022,"m":600000,"min":385000,"max":600000,"lugar":"Etiopía (Tigré, Amhara y Afar)","f":"Universidad de Gante","u":"https://martinplaut.com/2022/10/19/new-estimate-of-the-tigray-death-toll","nota":"Civiles muertos por la violencia, por falta de atención médica y por hambre. Otros estudios dan cifras mucho más bajas."},
  {"n":"Invasión rusa de Ucrania","s":2022,"e":null,"m":483000,"min":273000,"max":858000,"lugar":"Ucrania y Rusia","f":"CSIS (2026); Mediazona y BBC; ONU","u":"https://www.pbs.org/newshour/world/report-warns-combined-casualties-in-russias-war-on-ukraine-could-soon-hit-2-million","nota":"Provisional: soldados rusos y ucranianos (estimaciones hasta finales de 2025) y unos 18 000 civiles verificados por la ONU."},
  {"n":"Guerra de Gaza","s":2023,"e":null,"m":74808,"min":74808,"max":74808,"lugar":"Franja de Gaza e Israel","f":"Ministerio de Salud de Gaza, recogido por OCHA (diciembre de 2026)","u":"https://www.ochaopt.org/sites/default/files/Gaza_Reported_Impact_Snapshot_2_December_2026.pdf","nota":"Provisional: solo los palestinos muertos. No incluye a los unos 1200 muertos en Israel el 7 de octubre de 2023 ni a los soldados israelíes."},
  {"n":"Guerra civil de Sudán","s":2023,"e":null,"m":150000,"min":62000,"max":150000,"lugar":"Sudán","f":"Anadolu (2026); Universidad de Berkeley y Escuela de Higiene y Medicina Tropical de Londres; PRIO y UCDP","u":"https://www.aa.com.tr/en/world/factbox-3-years-of-war-the-human-cost-in-sudan/3906054","nota":"Provisional y muy incierta: «más de 150 000» es la cifra más repetida."},
];

const SENAL_HAMBRES = [
  {"n":"Hambruna de Agra","s":1837,"e":1838,"m":800000,"min":800000,"max":800000,"lugar":"India (norte)","f":"Cronología de hambrunas de la India británica (Wikipedia, con fuentes coloniales)","u":"https://en.wikipedia.org/wiki/Agra_famine_of_1837%E2%80%9338","nota":"Sequía. Fuente secundaria, sin rango."},
  {"n":"Gran hambruna irlandesa","s":1845,"e":1852,"m":1000000,"min":800000,"max":1000000,"lugar":"Irlanda","f":"Enciclopedia Británica; Ó Gráda y Boyle (1986)","u":"https://www.britannica.com/event/Great-Famine-Irish-history","nota":"Plaga de la papa y política británica. Unos 2 millones emigraron."},
  {"n":"Hambruna del Alto Doab","s":1860,"e":1861,"m":2000000,"min":2000000,"max":2000000,"lugar":"India (norte)","f":"Kumar y Raychaudhuri (1983), en Our World in Data (2017)","u":"https://ourworldindata.org/the-our-world-in-data-dataset-of-famines","nota":"Sequía."},
  {"n":"Hambruna de Orissa","s":1866,"e":1867,"m":1000000,"min":961043,"max":1000000,"lugar":"India (Orissa y Bihar)","f":"Comisión del Gobierno de la India (1867), en Our World in Data (2017)","u":"https://ourworldindata.org/the-our-world-in-data-dataset-of-famines","nota":"Sequía y mala gestión del gobierno colonial. 961 043 es el recuento oficial."},
  {"n":"Hambruna de Rajputana","s":1868,"e":1870,"m":1500000,"min":1500000,"max":1500000,"lugar":"India (Rajputana)","f":"Imperial Gazetteer of India (1907), en Our World in Data (2017)","u":"https://ourworldindata.org/the-our-world-in-data-dataset-of-famines","nota":"Sequía."},
  {"n":"Gran hambruna persa","s":1870,"e":1872,"m":500000,"min":500000,"max":1500000,"lugar":"Persia (Irán)","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Sequía."},
  {"n":"Gran hambruna india","s":1876,"e":1878,"m":6100000,"min":5500000,"max":8217692,"lugar":"India (sur y oeste)","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Sequía (El Niño) y exportación de grano."},
  {"n":"Hambruna del norte de China","s":1876,"e":1879,"m":9500000,"min":9000000,"max":13000000,"lugar":"China (norte)","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Sequía (El Niño)."},
  {"n":"Gran Sequía del Nordeste","s":1876,"e":1879,"m":500000,"min":400000,"max":1000000,"lugar":"Brasil (Ceará y el Nordeste)","f":"World Peace Foundation (2025), en Our World in Data; Senado de Brasil","u":"https://www12.senado.leg.br/noticias/especiais/arquivo-s/500-mil-mortes-doenca-fome-desvio-de-verbas-e-pedido-de-cpi-o-retrato-da-grande-seca-do-imperio","nota":"Sequía (El Niño) y epidemias (viruela y cólera)."},
  {"n":"Gran hambruna etíope","s":1888,"e":1892,"m":1500000,"min":1000000,"max":1500000,"lugar":"Etiopía","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Sequía, peste del ganado y guerra."},
  {"n":"Hambruna de la guerra mahdista","s":1888,"e":1892,"m":1500000,"min":1500000,"max":2000000,"lugar":"Sudán","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Guerra y sequía."},
  {"n":"Hambruna rusa de 1891","s":1891,"e":1895,"m":1300000,"min":375000,"max":1300000,"lugar":"Rusia (Volga)","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Sequía y exportación de grano. Muchos autores dan de 375 000 a 500 000; la cifra alta parece incluir el cólera."},
  {"n":"Reconcentración en Cuba","s":1895,"e":1898,"m":155000,"min":155000,"max":170000,"lugar":"Cuba","f":"World Peace Foundation (2025), en Our World in Data; John L. Tone (2006)","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Guerra: los campesinos fueron encerrados en campos."},
  {"n":"Hambruna india de 1896","s":1896,"e":1897,"m":5500000,"min":2600000,"max":5500000,"lugar":"India","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Sequía."},
  {"n":"Hambruna del norte de China de 1897","s":1897,"e":1901,"m":1000000,"min":1000000,"max":1000000,"lugar":"China (norte)","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Sequía y guerra (rebelión de los bóxers)."},
  {"n":"Hambruna india de 1899","s":1899,"e":1901,"m":1000000,"min":1000000,"max":4399579,"lugar":"India (oeste y centro)","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Sequía."},
  {"n":"Hambruna del Estado Libre del Congo","s":1899,"e":1905,"m":1300000,"min":1300000,"max":1300000,"lugar":"Congo","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Explotación colonial (caucho) y violencia."},
  {"n":"Hambruna de la guerra filipino-estadounidense","s":1899,"e":1902,"m":775000,"min":775000,"max":775000,"lugar":"Filipinas","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Guerra."},
  {"n":"Hambruna del Sahel","s":1913,"e":1914,"m":800000,"min":125000,"max":800000,"lugar":"África occidental (Sahel)","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Sequía."},
  {"n":"Hambruna de Serbia y los Balcanes","s":1914,"e":1918,"m":1000000,"min":1000000,"max":1000000,"lugar":"Serbia y los Balcanes","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Guerra (Primera Guerra Mundial)."},
  {"n":"Hambruna de Siria y el Líbano","s":1915,"e":1918,"m":500000,"min":350000,"max":500000,"lugar":"Siria y el Líbano","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Guerra: bloqueo, requisas y plaga de langostas."},
  {"n":"Hambre por el bloqueo de Alemania","s":1917,"e":1919,"m":763000,"min":763000,"max":763000,"lugar":"Alemania","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Guerra: bloqueo naval de los aliados. Es la cifra oficial alemana."},
  {"n":"Hambruna de la guerra civil rusa","s":1918,"e":1920,"m":4000000,"min":4000000,"max":4000000,"lugar":"Rusia","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Guerra civil y requisas."},
  {"n":"Hambruna del norte de China de 1920","s":1920,"e":1921,"m":500000,"min":500000,"max":500000,"lugar":"China (norte)","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Sequía."},
  {"n":"Hambruna rusa de 1921","s":1921,"e":1922,"m":5200000,"min":5000000,"max":9000000,"lugar":"Unión Soviética (Volga, sur de Rusia y Ucrania)","f":"World Peace Foundation (2025), en Our World in Data; Enciclopedia Británica","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Sequía, guerra civil y requisas de grano."},
  {"n":"Hambruna china de 1928","s":1928,"e":1930,"m":10000000,"min":3000000,"max":10000000,"lugar":"China (norte y noroeste)","f":"World Peace Foundation (2025), en Our World in Data; Enciclopedia Británica","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Sequía y guerra civil."},
  {"n":"Hambruna soviética de 1931 (Ucrania y Kazajistán)","s":1931,"e":1933,"m":6000000,"min":5500000,"max":8000000,"lugar":"Unión Soviética (Ucrania, Kazajistán y sur de Rusia)","f":"World Peace Foundation (2025), en Our World in Data; Enciclopedia Británica","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Política: colectivización forzosa y requisas. En Ucrania se la llama Holodomor."},
  {"n":"Hambruna de Sichuan","s":1934,"e":1936,"m":5000000,"min":5000000,"max":5000000,"lugar":"China (Sichuan)","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Sequía y guerra civil."},
  {"n":"Hambrunas de la guerra chino-japonesa","s":1937,"e":1945,"m":5000000,"min":5000000,"max":5000000,"lugar":"China (incluye Henán, 1942-1943)","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Guerra y sequía."},
  {"n":"Hambrunas de guerra en la Unión Soviética","s":1939,"e":1947,"m":2200000,"min":2200000,"max":2200000,"lugar":"Unión Soviética","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Guerra. Suma de tres registros de esa base de datos."},
  {"n":"Hambre en los guetos y campos nazis de Polonia","s":1940,"e":1945,"m":1000000,"min":1000000,"max":1000000,"lugar":"Polonia ocupada","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Genocidio: hambre provocada."},
  {"n":"Hambruna de la Polonia ocupada","s":1940,"e":1945,"m":500000,"min":500000,"max":500000,"lugar":"Polonia","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Guerra y ocupación."},
  {"n":"Sitio de Leningrado","s":1941,"e":1944,"m":1000000,"min":632253,"max":1000000,"lugar":"Unión Soviética (Leningrado)","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/famines","nota":"Guerra: asedio. La cifra soviética oficial era 632 253."},
  {"n":"Hambre en la Unión Soviética ocupada","s":1941,"e":1944,"m":4100000,"min":4100000,"max":4100000,"lugar":"Unión Soviética ocupada por Alemania","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Guerra: hambre provocada por la ocupación nazi."},
  {"n":"Prisioneros de guerra soviéticos","s":1941,"e":1944,"m":3300000,"min":3300000,"max":3300000,"lugar":"Alemania y Unión Soviética","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Genocidio y guerra: prisioneros que murieron de hambre en manos alemanas."},
  {"n":"Hambre en las tropas japonesas","s":1941,"e":1945,"m":1400000,"min":1400000,"max":1400000,"lugar":"Japón y sus frentes de guerra","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Guerra."},
  {"n":"Hambruna de Java","s":1942,"e":1945,"m":2400000,"min":2400000,"max":2400000,"lugar":"Indonesia (Java)","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Guerra: ocupación japonesa."},
  {"n":"Hambruna de Bengala","s":1943,"e":1943,"m":3000000,"min":1500000,"max":3000000,"lugar":"India británica (Bengala)","f":"World Peace Foundation (2025), en Our World in Data; Enciclopedia Británica","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Guerra, subida de precios y política colonial."},
  {"n":"Hambruna vietnamita","s":1944,"e":1945,"m":1000000,"min":600000,"max":2000000,"lugar":"Vietnam (norte)","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Guerra: ocupación japonesa y requisas. El máximo es la cifra vietnamita oficial."},
  {"n":"Hambruna soviética de posguerra","s":1946,"e":1947,"m":1100000,"min":600000,"max":2000000,"lugar":"Unión Soviética (Ucrania, Moldavia y Bielorrusia)","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Sequía y requisas."},
  {"n":"Gran hambruna china","s":1958,"e":1962,"m":36000000,"min":15000000,"max":45000000,"lugar":"China","f":"World Peace Foundation (2025), en Our World in Data; Enciclopedia Británica; Dikötter (2010)","u":"https://ourworldindata.org/famines","nota":"Política: el Gran Salto Adelante."},
  {"n":"Hambruna de Biafra","s":1968,"e":1970,"m":1300000,"min":500000,"max":2000000,"lugar":"Nigeria (Biafra)","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Guerra civil y bloqueo."},
  {"n":"Hambruna de Bangladés","s":1974,"e":1974,"m":1500000,"min":500000,"max":1500000,"lugar":"Bangladés","f":"World Peace Foundation (2025), en Our World in Data; Enciclopedia Británica","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Inundaciones, subida de precios y política. El gobierno reconoció solo 27 000."},
  {"n":"Hambruna de los jemeres rojos","s":1975,"e":1979,"m":1210000,"min":1000000,"max":2000000,"lugar":"Camboya","f":"World Peace Foundation (2025), en Our World in Data; Enciclopedia Británica","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Política: colectivización forzosa."},
  {"n":"Hambruna etíope de 1983","s":1983,"e":1985,"m":800000,"min":400000,"max":1000000,"lugar":"Etiopía (norte)","f":"World Peace Foundation (2025), en Our World in Data; Enciclopedia Británica","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Sequía, guerra civil y política del gobierno."},
  {"n":"Hambruna norcoreana","s":1995,"e":1997,"m":330000,"min":240000,"max":3500000,"lugar":"Corea del Norte","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Política, inundaciones y fin de la ayuda soviética. Las cifras altas son poco fiables."},
  {"n":"Hambruna de Darfur","s":2003,"e":2005,"m":200000,"min":200000,"max":200000,"lugar":"Sudán (Darfur)","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Guerra."},
  {"n":"Hambruna de Somalia","s":2010,"e":2012,"m":258000,"min":244000,"max":273000,"lugar":"Somalia (sur y centro)","f":"FSNAU (FAO) y FEWS NET (2013)","u":"https://fsnau.org/in-focus/technical-release-study-suggests-258000-somalis-died-due-severe-food-insecurity-and-famine-","nota":"Sequía y guerra. La mitad eran niños menores de 5 años."},
  {"n":"Asedios de la guerra de Siria","s":2012,"e":2023,"m":268000,"min":268000,"max":268000,"lugar":"Siria","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Guerra: ciudades sitiadas."},
  {"n":"Hambruna de Sudán del Sur","s":2014,"e":2018,"m":193000,"min":193000,"max":193000,"lugar":"Sudán del Sur","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Guerra civil."},
  {"n":"Hambruna de Yemen","s":2016,"e":2021,"m":223000,"min":131000,"max":226000,"lugar":"Yemen","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Guerra y bloqueo; incluye muertes por enfermedades."},
  {"n":"Hambruna del nordeste de Nigeria","s":2016,"e":2019,"m":340000,"min":340000,"max":340000,"lugar":"Nigeria (nordeste)","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/famines","nota":"Guerra (Boko Haram)."},
  {"n":"Hambruna de la República Centroafricana","s":2020,"e":2023,"m":553000,"min":553000,"max":553000,"lugar":"República Centroafricana","f":"World Peace Foundation (2025), en Our World in Data","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Guerra. Solo hay esta estimación."},
  {"n":"Hambruna de Tigré","s":2021,"e":2023,"m":336000,"min":150000,"max":336000,"lugar":"Etiopía (Tigré)","f":"World Peace Foundation (2025), en Our World in Data; Universidad de Gante","u":"https://ourworldindata.org/grapher/famines-and-the-deaths-in-them","nota":"Guerra y bloqueo."},
  {"n":"Sequía de Somalia","s":2022,"e":2024,"m":71100,"min":71100,"max":71100,"lugar":"Somalia","f":"Escuela de Higiene y Medicina Tropical de Londres, para UNICEF y la OMS (2025)","u":"https://www.unicef.org/somalia/press-releases/71000-drought-related-excess-deaths","nota":"Sequía y guerra. Se evitó que llegara a declararse hambruna."},
  {"n":"Hambruna de Sudán","s":2023,"e":null,"m":null,"min":61202,"max":null,"lugar":"Sudán (Darfur, Kordofán y Jartum)","f":"IPC y FAO (hambruna confirmada en 2024 y 2025); The Lancet Global Health (2025)","u":"https://www.fao.org/newsroom/detail/famine-conditions-confirmed-in-sudan-fasher-and-kadugli-as-hunger-and-malnutrition-ease-where-conflict-subsides/en","nota":"Guerra civil y asedios. No hay una estimación nacional: la única cifra (61 202) es de las muertes por todas las causas solo en el estado de Jartum, de abril de 2023 a junio de 2024."},
  {"n":"Hambruna de Gaza","s":2023,"e":2025,"m":466,"min":466,"max":null,"lugar":"Franja de Gaza","f":"IPC y OMS (hambruna confirmada en agosto de 2025); Ministerio de Salud de Gaza","u":"https://www.who.int/news/item/22-08-2025-famine-confirmed-for-first-time-in-gaza","nota":"Guerra y bloqueo. 466 son las muertes por desnutrición registradas; no hay una estimación de todas las muertes."},
];

const SENAL_TERREMOTOS = [
  {"n":"Jalisco, Oaxaca y Michoacán (México)","y":1806,"mag":7.5,"m":2000,"min":2000,"max":2000,"f":"NOAA NCEI","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/1577","nota":"Magnitud del NCEI (el USGS no la tiene en su catálogo)."},
  {"n":"Caracas y La Guaira (Venezuela)","y":1812,"mag":7.7,"m":26000,"min":26000,"max":26000,"f":"NOAA NCEI","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/1605","nota":"Magnitud del NCEI. Cifra del NCEI. Hubo tsunami."},
  {"n":"Shanxi (China)","y":1815,"mag":6.8,"m":13000,"min":13000,"max":13000,"f":"NOAA NCEI","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/1619","nota":"Magnitud del NCEI."},
  {"n":"Bali (Indonesia)","y":1815,"mag":7.3,"m":11453,"min":11453,"max":11453,"f":"NOAA NCEI","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/1620","nota":"Magnitud del NCEI. 10.253 por el terremoto y el resto por el tsunami."},
  {"n":"Sumbawa (Indonesia)","y":1818,"mag":8.5,"m":null,"min":null,"max":null,"f":"NOAA NCEI","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/6642","nota":"Magnitud estimada del NCEI; sin cifra de muertos. Tsunami."},
  {"n":"Morelos, Guerrero y Ciudad de México (México)","y":1818,"mag":8.2,"m":2000,"min":2000,"max":2000,"f":"NOAA NCEI","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/1631","nota":"Magnitud del NCEI. Tsunami."},
  {"n":"Copiapó (Chile)","y":1819,"mag":8.5,"m":null,"min":null,"max":null,"f":"NOAA NCEI","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/1638","nota":"Magnitud estimada del NCEI; sin cifra de muertos. Tsunami."},
  {"n":"Alepo y Antioquía (Siria y Turquía)","y":1822,"mag":null,"m":20000,"min":20000,"max":20000,"f":"NOAA NCEI","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/1660","nota":"Sin magnitud en el NCEI. Tsunami."},
  {"n":"Valparaíso (Chile)","y":1822,"mag":8.5,"m":72,"min":72,"max":72,"f":"NOAA NCEI","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/1669","nota":"Magnitud estimada del NCEI. Tsunami."},
  {"n":"Valdivia (Chile)","y":1837,"mag":8.5,"m":16,"min":16,"max":16,"f":"NOAA NCEI","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/1800","nota":"Magnitud estimada del NCEI. Muertos por el tsunami."},
  {"n":"Cabo Haitiano (Haití)","y":1842,"mag":7.6,"m":5300,"min":5000,"max":5300,"f":"USGS (magnitud); NOAA NCEI (muertos)","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/1840","nota":"El NCEI da magnitud 8,0. 5.000 por el terremoto y unos 300 por el tsunami."},
  {"n":"Guadalupe (Antillas)","y":1843,"mag":8.5,"m":5000,"min":5000,"max":5000,"f":"USGS (magnitud); NOAA NCEI (muertos)","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/1846","nota":"Pointe-à-Pitre destruida. Tsunami. Departamento francés del Caribe."},
  {"n":"Zenkoji, Nagano (Japón)","y":1847,"mag":7.4,"m":12000,"min":12000,"max":12000,"f":"NOAA NCEI","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/1887","nota":"Magnitud del NCEI."},
  {"n":"Xichang, Sichuan (China)","y":1850,"mag":7.5,"m":20650,"min":20650,"max":20650,"f":"NOAA NCEI","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/1905","nota":"Magnitud del NCEI."},
  {"n":"Shiraz (Irán)","y":1853,"mag":null,"m":13000,"min":13000,"max":13000,"f":"NOAA NCEI","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/1942","nota":"Sin magnitud en el NCEI."},
  {"n":"Cumaná (Venezuela)","y":1853,"mag":6.7,"m":1000,"min":1000,"max":1000,"f":"NOAA NCEI","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/1948","nota":"Magnitud del NCEI. Tsunami."},
  {"n":"San Salvador (El Salvador)","y":1854,"mag":null,"m":1000,"min":1000,"max":1000,"f":"NOAA NCEI","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/1957","nota":"Sin magnitud en el NCEI."},
  {"n":"Basilicata y Campania (Italia)","y":1857,"mag":6.5,"m":10000,"min":10000,"max":10000,"f":"NOAA NCEI","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/2013","nota":"Magnitud del NCEI. Gran terremoto napolitano."},
  {"n":"Erzurum (Turquía)","y":1859,"mag":6.1,"m":15000,"min":15000,"max":15000,"f":"NOAA NCEI","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/2036","nota":"Magnitud del NCEI."},
  {"n":"Sumatra (Indonesia)","y":1861,"mag":8.5,"m":1105,"min":1105,"max":1105,"f":"NOAA NCEI","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/2043","nota":"Magnitud estimada del NCEI. Muertos por el tsunami."},
  {"n":"Mendoza (Argentina)","y":1861,"mag":null,"m":14000,"min":14000,"max":14000,"f":"NOAA NCEI","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/2044","nota":"Sin magnitud en el NCEI. Cifra del NCEI."},
  {"n":"Arica (Chile; entonces Perú)","y":1868,"mag":8.5,"m":25000,"min":25000,"max":25000,"f":"NOAA NCEI","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/2139","nota":"Magnitud estimada del NCEI. Con un gran tsunami. Cifra del NCEI."},
  {"n":"Ibarra (Ecuador) y sur de Colombia","y":1868,"mag":7.7,"m":70000,"min":20000,"max":70000,"f":"NOAA NCEI; fuentes ecuatorianas","u":"https://elmercurio.com.ec/?p=1274416","nota":"Magnitud del NCEI. Cifra discutida: el NCEI da 70.000; fuentes ecuatorianas, unos 20.000."},
  {"n":"Cúcuta (Colombia)","y":1875,"mag":7.5,"m":1001,"min":1001,"max":1001,"f":"NOAA NCEI","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/2233","nota":"Magnitud del NCEI. Cúcuta destruida."},
  {"n":"Iquique (Chile; entonces Perú)","y":1877,"mag":8.3,"m":2385,"min":2385,"max":2385,"f":"NOAA NCEI","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/2248","nota":"Magnitud del NCEI. 103 por el terremoto y el resto por el tsunami."},
  {"n":"Gansu (China)","y":1879,"mag":8,"m":22000,"min":22000,"max":22000,"f":"NOAA NCEI","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/2272","nota":"Magnitud del NCEI."},
  {"n":"Çeşme y Esmirna (Turquía)","y":1883,"mag":7.3,"m":15000,"min":15000,"max":15000,"f":"NOAA NCEI","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/2331","nota":"Magnitud del NCEI."},
  {"n":"Quchan (Irán)","y":1893,"mag":6.6,"m":18000,"min":18000,"max":18000,"f":"NOAA NCEI","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/2434","nota":"Magnitud del NCEI."},
  {"n":"Sanriku (Japón)","y":1896,"mag":8.3,"m":27122,"min":27122,"max":27122,"f":"NOAA NCEI","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/2489","nota":"Magnitud del NCEI. Casi todos murieron por el tsunami."},
  {"n":"Mindanao (Filipinas)","y":1897,"mag":8.6,"m":null,"min":null,"max":null,"f":"NOAA NCEI","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/2519","nota":"Magnitud estimada del NCEI (20 de septiembre). Tsunami. Sin cifra de muertos."},
  {"n":"Mindanao, Zamboanga y Sulu (Filipinas)","y":1897,"mag":8.7,"m":13,"min":13,"max":13,"f":"NOAA NCEI","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/2520","nota":"Magnitud estimada del NCEI (21 de septiembre). Tsunami."},
  {"n":"Quetzaltenango y San Marcos (Guatemala)","y":1902,"mag":7.5,"m":2000,"min":2000,"max":2000,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/official19020419022400000"},
  {"n":"Kangra (India)","y":1905,"mag":7.9,"m":19000,"min":19000,"max":19000,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/iscgem16957848"},
  {"n":"Costa de Ecuador y Colombia","y":1906,"mag":8.8,"m":1000,"min":500,"max":1500,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/official19060131153610_30","nota":"Casi todos por el tsunami (el USGS: entre 500 y 1.500)."},
  {"n":"Valparaíso (Chile)","y":1906,"mag":8.2,"m":3882,"min":3882,"max":4000,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/iscgemsup16957911","nota":"Tsunami. El NCEI da 4.000."},
  {"n":"Karatag (Tayikistán)","y":1907,"mag":7.4,"m":12000,"min":12000,"max":12000,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/iscgem16957975"},
  {"n":"Mesina y Reggio (Italia)","y":1908,"mag":7.1,"m":72000,"min":72000,"max":110000,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/iscgem16958009","nota":"Terremoto, tsunami e incendios. El NCEI da 78.000-80.000; algunas estimaciones, hasta 110.000 (USGS)."},
  {"n":"Avezzano (Italia)","y":1915,"mag":6.7,"m":32610,"min":29978,"max":32610,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/iscgem913880","nota":"El NCEI da 29.978. Según el USGS, unos 3.000 más murieron en los meses siguientes."},
  {"n":"Ciudad de Guatemala (Guatemala)","y":1917,"mag":6,"m":2650,"min":2650,"max":2650,"f":"NOAA NCEI","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/3101","nota":"Terremotos de 1917-1918; magnitud del NCEI (no está en el catálogo del USGS)."},
  {"n":"Haiyuan, Ningxia (China)","y":1920,"mag":7.9,"m":200000,"min":200000,"max":235502,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/iscgem912687","nota":"Muchos murieron por deslizamientos de tierra. El NCEI da 235.502."},
  {"n":"Ningxia/Qinghai (China)","y":1921,"mag":6.2,"m":10000,"min":10000,"max":10000,"f":"NOAA NCEI","u":"https://www.ngdc.noaa.gov/hazel/view/hazards/earthquake/event-more-info/10861","nota":"Solo en el NCEI; no está en la lista de 1.000+ muertos del USGS. Dudoso."},
  {"n":"Atacama (Chile)","y":1922,"mag":8.5,"m":700,"min":500,"max":700,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/official19221111043251_30","nota":"Tsunami. El NCEI: 500 por el terremoto, 700 en total."},
  {"n":"Kanto: Tokio y Yokohama (Japón)","y":1923,"mag":8,"m":105385,"min":105385,"max":142800,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/iscgem911526","nota":"Gran incendio. 105.385 es la cifra revisada (NCEI); la lista antigua del USGS daba 142.800. Magnitud ComCat 7,96 (antes 7,9)."},
  {"n":"Gulang, Gansu (China)","y":1927,"mag":7.7,"m":40900,"min":40900,"max":40912,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/iscgem909273"},
  {"n":"Managua (Nicaragua)","y":1931,"mag":6.1,"m":2500,"min":2450,"max":2500,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/iscgem906694","nota":"Terremoto e incendio. El NCEI da 2.450."},
  {"n":"Fuyun, Xinjiang (China)","y":1931,"mag":7.9,"m":10000,"min":10000,"max":10000,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/iscgem906933"},
  {"n":"Bihar (India) y Nepal","y":1934,"mag":8,"m":10700,"min":10600,"max":10700,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/iscgem904745"},
  {"n":"Quetta (Pakistán)","y":1935,"mag":7.6,"m":30000,"min":30000,"max":60000,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/iscgem904311","nota":"Cifra discutida: el USGS da 30.000 y el NCEI 60.000."},
  {"n":"Mar de Banda (Indonesia)","y":1938,"mag":8.5,"m":null,"min":null,"max":null,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/official19380201190422_30","nota":"Tsunami en las islas Banda y Kai. Sin cifra de muertos."},
  {"n":"Chillán (Chile)","y":1939,"mag":7.9,"m":28000,"min":28000,"max":30000,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/iscgem901785","nota":"El NCEI da 30.000."},
  {"n":"Erzincan (Turquía)","y":1939,"mag":7.8,"m":32700,"min":32700,"max":32700,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/iscgem902291"},
  {"n":"San Juan (Argentina)","y":1944,"mag":6.9,"m":10000,"min":8000,"max":10000,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/iscgem899270","nota":"El USGS da 8.000 y dice que algunas estimaciones llegan a 10.000 (la cifra del NCEI)."},
  {"n":"Isla Unimak, Alaska (EE. UU.)","y":1946,"mag":8.6,"m":168,"min":168,"max":168,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/official19460401122901_30","nota":"Casi todos por el tsunami (Hawái)."},
  {"n":"Costa nordeste (República Dominicana)","y":1946,"mag":7.8,"m":1790,"min":1790,"max":1790,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/iscgem898498","nota":"Con el tsunami. Cifra del NCEI; no la pude confirmar con otra fuente."},
  {"n":"Áncash (Perú)","y":1946,"mag":6.8,"m":1400,"min":800,"max":1400,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/iscgem898660","nota":"Deslizamientos. El NCEI da 800."},
  {"n":"Asjabad (Turkmenistán)","y":1948,"mag":7.2,"m":110000,"min":10000,"max":110000,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/iscgem897583","nota":"Según el USGS, muchas fuentes daban 10.000, pero en 1988 se informó que fueron 110.000."},
  {"n":"Jait (Tayikistán)","y":1949,"mag":7.5,"m":12000,"min":3500,"max":12000,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/iscgem896645","nota":"Deslizamiento que sepultó Jait. El NCEI da 3.500."},
  {"n":"Ambato (Ecuador)","y":1949,"mag":6.5,"m":5050,"min":5050,"max":6000,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/iscgem896736","nota":"El NCEI da 6.000."},
  {"n":"Assam (India) y Tíbet (China)","y":1950,"mag":8.6,"m":1526,"min":1526,"max":1530,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/official19500815140934_30","nota":"Deslizamientos e inundaciones."},
  {"n":"Jucuapa (El Salvador)","y":1951,"mag":6.2,"m":1100,"min":1100,"max":1100,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/official19510506230800000","nota":"Cifra del NCEI."},
  {"n":"Cosigüina (Nicaragua)","y":1951,"mag":5.8,"m":1000,"min":1000,"max":1000,"f":"USGS (lista archivada)","u":"https://web.archive.org/web/20141205123740/http://earthquake.usgs.gov/earthquakes/world/world_deaths.php","nota":"Abrió un costado del volcán y el lodo destruyó Potosí. Magnitud de esa lista (en ComCat hay sismos de 5,9 y 6,1 esos días)."},
  {"n":"Kamchatka (Rusia)","y":1952,"mag":9,"m":2336,"min":2336,"max":10000,"f":"USGS (magnitud); NOAA NCEI; Wikipedia","u":"https://earthquake.usgs.gov/earthquakes/eventpage/official19521104165830_30","nota":"Tsunami que destruyó Severo-Kurilsk; la URSS lo ocultó. 2.336 es la cifra más citada (Wikipedia, que da estimaciones de hasta 14.000); el NCEI da 10.000."},
  {"n":"Islas Andreanof, Alaska (EE. UU.)","y":1957,"mag":8.6,"m":2,"min":2,"max":2,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/official19570309142233_30","nota":"Tsunami."},
  {"n":"Agadir (Marruecos)","y":1960,"mag":5.9,"m":15000,"min":13100,"max":15000,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/iscgem878424","nota":"Moderado pero muy mortal. El NCEI da 13.100."},
  {"n":"Valdivia (Chile)","y":1960,"mag":9.5,"m":1886,"min":1655,"max":2226,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/official19600522191120_30","nota":"El mayor registrado. USGS: unos 1.655 en Chile y, por el tsunami, 61 en Hawái, 138 en Japón y 32 en Filipinas (1.886); el NCEI da 2.226."},
  {"n":"Buin Zahra (Irán)","y":1962,"mag":7,"m":12225,"min":12225,"max":12225,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/iscgem17292570"},
  {"n":"Islas Kuriles (Rusia)","y":1963,"mag":8.5,"m":null,"min":null,"max":null,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/official19631013051759_30","nota":"Sin cifra de muertos."},
  {"n":"Alaska (EE. UU.)","y":1964,"mag":9.2,"m":139,"min":139,"max":139,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/official19640328033616_30","nota":"Casi todos por el tsunami (NCEI: 15 por el terremoto, 139 en total)."},
  {"n":"Islas Rata, Alaska (EE. UU.)","y":1965,"mag":8.7,"m":null,"min":null,"max":null,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/official19650204050122_30","nota":"Sin muertos registrados."},
  {"n":"Dasht-e Bayaz (Irán)","y":1968,"mag":7.1,"m":12000,"min":10488,"max":12000,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/iscgem818488","nota":"El NCEI da 10.488."},
  {"n":"Tonghai, Yunnan (China)","y":1970,"mag":7.1,"m":15621,"min":10000,"max":15621,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/iscgem799712","nota":"El NCEI da 15.621; la lista antigua del USGS, 10.000."},
  {"n":"Áncash y Yungay (Perú)","y":1970,"mag":7.9,"m":70000,"min":66794,"max":70000,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/iscgem796163","nota":"Unos 50.000 muertos y 20.000 desaparecidos (USGS); un alud sepultó Yungay. El NCEI da 66.794."},
  {"n":"Managua (Nicaragua)","y":1972,"mag":6.3,"m":5000,"min":5000,"max":10000,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/iscgem766571","nota":"Cifra discutida: el USGS da 5.000 y el NCEI 10.000."},
  {"n":"Zhaotong, Yunnan y Sichuan (China)","y":1974,"mag":6.8,"m":20000,"min":20000,"max":20000,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/usp000069p"},
  {"n":"Guatemala","y":1976,"mag":7.5,"m":23000,"min":23000,"max":23000,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/usp0000ex3"},
  {"n":"Tangshan (China)","y":1976,"mag":7.5,"m":242769,"min":242769,"max":655000,"f":"USGS; NOAA NCEI; Enciclopedia Británica","u":"https://earthquake.usgs.gov/earthquakes/eventpage/usp0000hjg","nota":"Cifra oficial 242.769; estimaciones de hasta 655.000 (USGS, Británica)."},
  {"n":"Tabas (Irán)","y":1978,"mag":7.4,"m":15000,"min":15000,"max":20000,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/usp0000wjx","nota":"El NCEI da 20.000."},
  {"n":"Michoacán y Ciudad de México (México)","y":1985,"mag":8,"m":9500,"min":9500,"max":35000,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/usp0002jwe","nota":"Según algunas fuentes, hasta 35.000 (USGS)."},
  {"n":"San Salvador (El Salvador)","y":1986,"mag":5.7,"m":1000,"min":1000,"max":1100,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/usp0002yu9","nota":"El USGS: al menos 1.000; el NCEI 1.100."},
  {"n":"Napo (Ecuador) y Colombia","y":1987,"mag":7.2,"m":5000,"min":1000,"max":5000,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/usp000330w","nota":"USGS: unos 1.000 muertos y 4.000 desaparecidos; el NCEI da 5.000."},
  {"n":"Spitak (Armenia)","y":1988,"mag":6.8,"m":25000,"min":25000,"max":25000,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/usp0003pmm"},
  {"n":"Manjil y Rudbar (Irán)","y":1990,"mag":7.4,"m":40000,"min":40000,"max":50000,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/usp0004arq","nota":"Entre 40.000 y 50.000 (USGS)."},
  {"n":"Latur (India)","y":1993,"mag":6.2,"m":9748,"min":9748,"max":11000,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/usp000618c","nota":"El USGS da 9.748 y el NCEI 11.000 (por eso entra en la lista)."},
  {"n":"Armenia, Quindío (Colombia)","y":1999,"mag":6.1,"m":1185,"min":1185,"max":1885,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/usp00091q3","nota":"Más de 700 desaparecidos (USGS)."},
  {"n":"Izmit (Turquía)","y":1999,"mag":7.6,"m":17118,"min":17118,"max":17118,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/usp0009d4z"},
  {"n":"Guyarat (India)","y":2001,"mag":7.7,"m":20085,"min":20005,"max":20085,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/usp000a8ds"},
  {"n":"Bam (Irán)","y":2003,"mag":6.6,"m":31000,"min":31000,"max":31000,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/usp000cg2d"},
  {"n":"Sumatra y océano Índico","y":2004,"mag":9.1,"m":227898,"min":227898,"max":283100,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/official20041226005853450_30","nota":"Casi todos por el tsunami, en 10 países (USGS). 227.898 es la cifra más citada; el USGS hoy da más de 283.100 muertos y 14.100 desaparecidos."},
  {"n":"Nías y Simeulue (Indonesia)","y":2005,"mag":8.6,"m":1303,"min":1303,"max":1319,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/official20050328160936530_30","nota":"Tsunami pequeño."},
  {"n":"Cachemira (Pakistán e India)","y":2005,"mag":7.6,"m":86000,"min":76213,"max":86000,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/usp000e12e","nota":"El NCEI da 76.213."},
  {"n":"Sichuan (China)","y":2008,"mag":7.9,"m":87587,"min":69195,"max":87587,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/usp000g650","nota":"69.195 muertos y 18.392 desaparecidos (USGS)."},
  {"n":"Puerto Príncipe (Haití)","y":2010,"mag":7,"m":316000,"min":100000,"max":316000,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/usp000h60h","nota":"Cifra oficial 316.000; otras estimaciones, menos de 100.000 (USGS)."},
  {"n":"Maule (Chile)","y":2010,"mag":8.8,"m":523,"min":523,"max":558,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/official20100227063411530_30","nota":"Con el tsunami; 24 desaparecidos más (USGS)."},
  {"n":"Tohoku (Japón)","y":2011,"mag":9.1,"m":18423,"min":15703,"max":20350,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/official20110311054624120_30","nota":"Casi todos por el tsunami; accidente nuclear de Fukushima. USGS: 15.703 muertos y 4.647 desaparecidos."},
  {"n":"Océano Índico frente a Sumatra","y":2012,"mag":8.6,"m":10,"min":10,"max":10,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/official20120411083836720_20","nota":"2 muertos y 8 por ataques al corazón (USGS)."},
  {"n":"Nippes (Haití)","y":2021,"mag":7.2,"m":2248,"min":2248,"max":2248,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/us6000f65h"},
  {"n":"Kahramanmaraş (Turquía y Siria)","y":2023,"mag":7.8,"m":58875,"min":56697,"max":58875,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/us6000jllz","nota":"USGS: 50.399 en Turquía y 8.476 en Siria; el NCEI da 56.697. Dos terremotos (7,8 y 7,5) el mismo día."},
  {"n":"Kamchatka (Rusia)","y":2025,"mag":8.8,"m":1,"min":1,"max":1,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/us6000qw60","nota":"Tsunami en el Pacífico; el USGS solo menciona heridos y el NCEI 1 muerto."},
  {"n":"Norte de Venezuela (La Guaira)","y":2026,"mag":7.5,"m":6509,"min":6500,"max":6509,"f":"USGS; NOAA NCEI","u":"https://earthquake.usgs.gov/earthquakes/eventpage/us6000t7zp","nota":"Dos terremotos (7,2 y 7,5). USGS (24 ago. 2026): al menos 6.500 muertos y unos 50.000 desaparecidos."},
];

const SENAL_EPIDEMIAS = [
  {"n":"Cólera: 1.ª pandemia","s":1817,"e":1824,"m":null,"min":100000,"max":null,"lugar":"Asia y Oriente Medio","f":"Historia del cólera (Wikipedia, con la Enciclopedia Británica)","u":"https://en.wikipedia.org/wiki/History_of_cholera","nota":"No hay un total mundial fiable: solo en Java murieron más de 100 000, y en la India, cientos de miles."},
  {"n":"Cólera: 2.ª pandemia","s":1826,"e":1837,"m":null,"min":130000,"max":null,"lugar":"Asia, Rusia, Europa, Norteamérica y Egipto","f":"Boletín de la OMS; Rosenberg, «The Cholera Years» (1987)","u":"https://en.wikipedia.org/wiki/History_of_cholera","nota":"No hay un total mundial fiable: 130 000 solo en Egipto (1831), unos 100 000 en Hungría y otros 100 000 en Francia."},
  {"n":"Cólera: 3.ª pandemia","s":1846,"e":1860,"m":null,"min":589000,"max":null,"lugar":"Mundial","f":"Historia del cólera (Wikipedia, con varios estudios)","u":"https://en.wikipedia.org/wiki/History_of_cholera","nota":"No hay un total mundial fiable: de 589 000 a 800 000 solo en Vietnam y Camboya (1849), 236 000 en España y 200 000 en México."},
  {"n":"Peste: 3.ª pandemia","s":1855,"e":1959,"m":12000000,"min":10000000,"max":15000000,"lugar":"Asia (sobre todo la India y China) y luego todo el mundo","f":"Enciclopedia Británica; Guerrant, Walker y Weller, «Tropical Infectious Diseases»","u":"https://www.britannica.com/science/plague/History","nota":"Empezó en China en 1855 y se extendió por el mundo desde Hong Kong en 1894. Unos 10 millones murieron en la India."},
  {"n":"Cólera: 4.ª pandemia","s":1863,"e":1875,"m":null,"min":165000,"max":null,"lugar":"Mundial","f":"Smallman-Raynor y Cliff (2004); Byrne (2008)","u":"https://en.wikipedia.org/wiki/History_of_cholera","nota":"No hay un total mundial fiable: 165 000 solo en el Imperio austriaco (1866), 115 000 en Alemania y 113 000 en Italia."},
  {"n":"Cólera: 5.ª pandemia","s":1881,"e":1896,"m":null,"min":267890,"max":null,"lugar":"Asia, Europa, América y África","f":"Enciclopedia Británica (edición de 1911)","u":"https://en.wikipedia.org/wiki/History_of_cholera","nota":"No hay un total mundial fiable: 267 890 solo en Rusia (1892), unos 250 000 en Europa (1883-1887) y 120 000 en España."},
  {"n":"Gripe rusa","s":1889,"e":1890,"m":1000000,"min":1000000,"max":4000000,"lugar":"Mundial","f":"Valleron y otros (2010); Our World in Data","u":"https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11696589/","nota":"La cifra más citada es 1 millón; Our World in Data da 4 millones."},
  {"n":"Cólera: 6.ª pandemia","s":1899,"e":1923,"m":null,"min":800000,"max":null,"lugar":"Asia, Rusia, Oriente Medio y Europa oriental","f":"Enciclopedia Británica","u":"https://en.wikipedia.org/wiki/History_of_cholera","nota":"No hay un total mundial fiable: más de 800 000 solo en la India, más de 500 000 en Rusia y 200 000 en Filipinas."},
  {"n":"Viruela en el siglo XX","s":1900,"e":1977,"m":300000000,"min":300000000,"max":500000000,"lugar":"Mundial","f":"D. A. Henderson (director del programa de la OMS para erradicarla), en Our World in Data","u":"https://ourworldindata.org/smallpox-is-the-only-human-disease-to-be-eradicated-heres-how-the-world-achieved-it","nota":"No fue una sola epidemia: estaba siempre presente, hasta que se erradicó. El último caso natural fue en Somalia en 1977."},
  {"n":"Enfermedad del sueño en Uganda","s":1900,"e":1920,"m":250000,"min":250000,"max":250000,"lugar":"África oriental (Uganda)","f":"Fèvre y otros, Emerging Infectious Diseases (CDC), 2004","u":"https://wwwnc.cdc.gov/eid/article/10/4/02-0626_article","nota":"Murió cerca de un tercio de la población de Busoga."},
  {"n":"Gripe española","s":1918,"e":1920,"m":50000000,"min":17400000,"max":100000000,"lugar":"Mundial","f":"CDC; Johnson y Mueller (2002); Spreeuwenberg y otros (2018); Our World in Data","u":"https://ourworldindata.org/spanish-flu-largest-influenza-pandemic-in-history","nota":"50 millones es la cifra más citada (CDC)."},
  {"n":"Tifus en Rusia","s":1918,"e":1922,"m":3000000,"min":2000000,"max":3000000,"lugar":"Rusia y Europa oriental","f":"K. D. Patterson, Medical History (1993)","u":"https://www.cambridge.org/core/services/aop-cambridge-core/content/view/S0025727300058725","nota":"Durante la guerra civil rusa: de 20 a 30 millones de casos."},
  {"n":"Gripe asiática","s":1957,"e":1958,"m":1100000,"min":700000,"max":4000000,"lugar":"Mundial","f":"CDC; OMS","u":"https://archive.cdc.gov/www_cdc_gov/flu/pandemic-resources/1957-1958-pandemic.html","nota":"Virus H2N2. La OMS da de 1 a 4 millones."},
  {"n":"Cólera: 7.ª pandemia","s":1961,"e":null,"m":null,"min":900000,"max":null,"lugar":"Mundial (hoy, sobre todo África y Asia)","f":"OMS; Our World in Data","u":"https://www.who.int/news-room/fact-sheets/detail/cholera","nota":"Sigue activa. Unos 900 000 muertos notificados a la OMS de 1960 a 2021, pero son muchos más: la OMS calcula de 21 000 a 143 000 muertos al año."},
  {"n":"Gripe de Hong Kong","s":1968,"e":1969,"m":1000000,"min":1000000,"max":4000000,"lugar":"Mundial","f":"CDC; OMS","u":"https://archive.cdc.gov/www_cdc_gov/flu/pandemic-resources/1968-pandemic.html","nota":"Virus H3N2. La OMS da de 1 a 4 millones."},
  {"n":"VIH/sida","s":1981,"e":null,"m":44200000,"min":36700000,"max":55000000,"lugar":"Mundial (sobre todo África subsahariana)","f":"ONUSIDA (2026)","u":"https://www.unaids.org/sites/default/files/2026-11/20261124_Global_HIV_Factsheet.pdf","nota":"Muertos desde el principio de la epidemia hasta 2025. En 2025 murieron unos 570 000; en 2004, el peor año, 2,1 millones."},
  {"n":"Cólera en América Latina","s":1991,"e":1997,"m":11875,"min":11875,"max":11875,"lugar":"América Latina (empezó en Perú; 21 países)","f":"Organización Panamericana de la Salud","u":"https://paho.org/sites/default/files/Cholera-Americas-D-PAHO.pdf","nota":"1 199 804 casos. Solo en Perú, de 1991 a 1993, hubo cerca de 1 millón de casos."},
  {"n":"Gripe A (H1N1)","s":2009,"e":2010,"m":284500,"min":151700,"max":575400,"lugar":"Mundial","f":"CDC (Dawood y otros, The Lancet Infectious Diseases, 2012)","u":"https://archive.cdc.gov/www_cdc_gov/flu/pandemic-resources/2009-h1n1-pandemic.html","nota":"Estimación de los muertos del primer año."},
  {"n":"Cólera en Haití","s":2010,"e":2019,"m":9792,"min":9792,"max":9792,"lugar":"Haití","f":"OMS (2022); Organización Panamericana de la Salud","u":"https://www.who.int/emergencies/disease-outbreak-news/item/2022-DON415","nota":"820 000 casos. Son los muertos notificados; probablemente fueron más. Volvió en 2022."},
  {"n":"Ébola en África occidental","s":2014,"e":2016,"m":11325,"min":11325,"max":11325,"lugar":"Guinea, Liberia y Sierra Leona","f":"CDC","u":"https://www.cdc.gov/vhf/ebola/history/2014-2016-outbreak/index.html","nota":"Más de 28 600 casos. Son los muertos notificados; probablemente fueron más."},
  {"n":"COVID-19","s":2019,"e":null,"m":7119300,"min":7119300,"max":25700000,"lugar":"Mundial","f":"OMS; The Economist (exceso de mortalidad)","u":"https://data.who.int/dashboards/covid19/deaths","nota":"7,1 millones son las muertes notificadas a la OMS hasta noviembre de 2026. Contando las que no se diagnosticaron, The Economist calcula unos 25,7 millones de muertes de más hasta junio de 2024, y la OMS, 14,9 millones solo en 2020 y 2021."},
];

const SENAL_SISMOS = {"f":"Servicio Geológico de Estados Unidos (USGS), catálogo ComCat","u":"https://earthquake.usgs.gov/earthquakes/search/","nota":"Según el USGS, el número de terremotos de magnitud 7 o más se mantiene bastante constante, unos 16 al año desde 1900. En las primeras décadas el catálogo está incompleto: pueden faltar terremotos de magnitud 7 a 7,6. La década de 2020 llega hasta 2025.","m7":{"1900":148,"1910":132,"1920":107,"1930":115,"1940":119,"1950":88,"1960":126,"1970":121,"1980":110,"1990":154,"2000":143,"2010":160,"2020":84},"m8":{"1900":7,"1910":10,"1920":6,"1930":6,"1940":10,"1950":7,"1960":10,"1970":6,"1980":4,"1990":6,"2000":13,"2010":11,"2020":4}};
const SENAL_POBLACION = {f:'Our World in Data (HYDE 2023, Gapminder 2022 y ONU 2024)', u:'https://ourworldindata.org/grapher/population', p:{"1800":983104755,"1810":1020150076,"1820":1089507052,"1830":1162497339,"1840":1219617217,"1850":1275602897,"1860":1298027373,"1870":1340168478,"1880":1414583216,"1890":1520891633,"1900":1627273655,"1910":1767417985,"1920":1895426673,"1930":2071786711,"1940":2291979566,"1950":2493092852,"1960":3015470889,"1970":3694683794,"1980":4447606240,"1990":5327803106,"2000":6171702992,"2010":7021732143,"2020":7887001289,"2023":8091734933}};
