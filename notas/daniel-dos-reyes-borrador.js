// BORRADOR para la pestaña «Los dos reyes» de «Daniel en gráficos» (todavía no lo carga ninguna página).
// Lo preparó un agente el 5 de diciembre de 2026; las citas de la TNM están comprobadas. Antes de
// usarlo, resolver las dudas de notas/daniel-pendientes.md (sección 1).
//
// «Los dos reyes»: tramos de Daniel 11:1–12:1, en el orden del texto, según las publicaciones.
// v: versículos · b: cita literal corta de la TNM 2019 · norte / sur: quién es el rey del norte o
// del sur en ese tramo (null si no lo hay o el tramo no habla de ellos) · de, a: años con signo
// (negativo = a.e.c.; null si no hay) · aprox: alguna de las dos fechas es aproximada · hecho: lo que
// pasó, según las publicaciones · f: publicación · u: documento de wol.
// Huecos: periodos sin rey del norte o sin rey del sur: {hueco:true, sin:'norte'|'sur', de, a, t, f, u}
// (sin es un campo añadido: dice qué rey falta). Algunos tramos llevan cambio: lo que decía antes el
// libro de Daniel (1999) y se ajustó en 2020.
// dp = «Prestemos atención a las profecías de Daniel» (1999): cap. 13 = 1101999032, cap. 14 = 1101999034,
// cap. 15 = 1101999035, cap. 16 = 1101999036. w20 = La Atalaya de mayo de 2020: art. 19 = 2020400,
// art. 20 = 2020401, gráfico «Reyes rivales en el tiempo del fin» = 2020408.

{v:'Da 11:1', b:'«en el primer año de Darío el medo, me puse de pie para apoyarlo y fortalecerlo»',
 norte:null, sur:null, de:-539, a:-538,
 hecho:'El ángel sitúa el comienzo del mensaje en el primer año de Darío el medo (539/538 a.e.c.). Según el libro de Daniel, el ángel no apoyó a Darío, sino a Miguel, el príncipe del pueblo de Daniel, en su lucha contra el demonio que era el príncipe de Medopersia.',
 f:'Prestemos atención a las profecías de Daniel, cap. 13, párr. 3', u:'1101999032'},

{v:'Da 11:2', b:'«Surgirán tres reyes más en Persia, y el cuarto acumulará mayores riquezas que todos los demás»',
 norte:null, sur:null, de:-539, a:-475,
 hecho:'Los tres reyes son Ciro el Grande, Cambises II y Darío I; el cuarto, Jerjes I, el rey Asuero de Ester. En 480 a.e.c. Jerjes lanzó contra Grecia una enorme expedición, pero los griegos lo vencieron en Salamina y, en 479 a.e.c., en Platea. Murió a fines de 475 a.e.c.',
 f:'Prestemos atención a las profecías de Daniel, cap. 13, párr. 4-7; «Toda Escritura es inspirada de Dios y provechosa», Estudio 3 (doc. 1101990130), sobre la muerte de Jerjes', u:'1101999032'},

{v:'Da 11:3', b:'«surgirá un rey poderoso que gobernará con gran poder y hará lo que quiera»',
 norte:null, sur:null, de:-336, a:-323,
 hecho:'Alejandro Magno subió al trono de Macedonia en 336 a.e.c., venció a Darío III en Gaugamela, y Grecia se convirtió en la potencia mundial. Murió en Babilonia en 323 a.e.c.',
 f:'Prestemos atención a las profecías de Daniel, cap. 13, párr. 8 y 9', u:'1101999032'},

{v:'Da 11:4', b:'«su reino será fragmentado y esparcido hacia los cuatro vientos de los cielos»',
 norte:null, sur:null, de:-323, a:-301,
 hecho:'El reino no pasó a su familia: su hermano y sus hijos fueron asesinados (en 317, 311 y 309 a.e.c.). Para 301 a.e.c., tras la batalla de Ipsos, cuatro de sus generales gobernaban el imperio: Casandro, Lisímaco, Seleuco I Nicátor y Tolomeo Lago.',
 f:'Prestemos atención a las profecías de Daniel, cap. 13, párr. 9-11', u:'1101999032'},

{v:'Da 11:5', b:'«el rey del sur, es decir, uno de sus príncipes, se volverá fuerte. Pero otro se impondrá»',
 norte:'Seleuco I Nicátor, rey de Siria', sur:'Tolomeo I, rey de Egipto', de:-305, a:-281,
 hecho:'De los cuatro reinos, solo dos siguieron teniendo un papel destacado. Tolomeo I, que se proclamó rey en 305 a.e.c., fue el primer rey del sur; Seleuco I Nicátor, rey de Siria, prevaleció sobre él y gobernó con gran poder. Fue asesinado en 281 a.e.c. Al principio del conflicto, Judá estaba bajo el rey del sur, y lo estuvo hasta 198 a.e.c.',
 f:'Prestemos atención a las profecías de Daniel, cap. 13, párr. 12-17', u:'1101999032'},

{v:'Da 11:6', b:'«la hija del rey del sur irá adonde está el rey del norte para establecer el pacto»',
 norte:'Antíoco II', sur:'Tolomeo II', de:-250, a:-246,
 hecho:'En 250 a.e.c. los dos reyes hicieron un acuerdo: Antíoco II se divorció de Laodice y se casó con Berenice, hija de Tolomeo II. Cuando Tolomeo II murió (246 a.e.c.), Antíoco II volvió con Laodice; ella hizo matar a Berenice y a su hijo, y envenenó a Antíoco II.',
 f:'Prestemos atención a las profecías de Daniel, cap. 13, párr. 18-20', u:'1101999032'},

{v:'Da 11:7-9', b:'«surgirá un brote de las raíces de ella»',
 norte:'Seleuco II', sur:'Tolomeo III', de:-246, a:-242, aprox:true,
 hecho:'Tolomeo III, hermano de Berenice, vengó su muerte: tomó la parte fortificada de Antioquía, mató a Laodice y volvió a Egipto con los dioses que los persas se habían llevado y con un gran botín. Seleuco II entró en el reino del rey del sur, pero fue derrotado y, alrededor de 242 a.e.c., volvió a Antioquía.',
 f:'Prestemos atención a las profecías de Daniel, cap. 13, párr. 21-23', u:'1101999032'},

{v:'Da 11:10-12', b:'«sus hijos se prepararán para la guerra y reunirán un ejército grande y numeroso»',
 norte:'Seleuco III y Antíoco III', sur:'Tolomeo IV', de:-223, a:-217, aprox:true,
 hecho:'Seleuco III fue asesinado antes de cumplir tres años de reinado, y su hermano Antíoco III atacó al rey del sur y conquistó ciudades de Judá. En 217 a.e.c., en Rafia, Tolomeo IV derrotó a su ejército, pero no aprovechó la victoria. (El año 223 a.e.c., comienzo del reinado de Antíoco III, es de Perspicacia, «Frigia»; el reinado de Seleuco III, anterior, no tiene fecha en las publicaciones.)',
 f:'Prestemos atención a las profecías de Daniel, cap. 13, párr. 24-26; Perspicacia para comprender las Escrituras, «Frigia» (doc. 1200003477)', u:'1101999032'},

{v:'Da 11:13-19', b:'«el rey del norte regresará y reunirá a una multitud más grande que la primera»',
 norte:'Antíoco III (Antíoco el Grande)', sur:'Tolomeo V', de:-201, a:-187, aprox:true,
 hecho:'Unos dieciséis años después de Rafia, Antíoco III volvió con un ejército mayor. En 198 a.e.c. tomó Sidón, y Judá («la Tierra Hermosa») pasó del rey del sur al del norte. Presionado por Roma, casó a su hija Cleopatra I con Tolomeo V (193 a.e.c.), pero ella se puso de parte de su esposo. Roma, «un comandante», lo venció (Magnesia, 190 a.e.c.); murió en 187 a.e.c. Le sucedieron Seleuco IV y Antíoco IV; a Tolomeo V, Tolomeo VI.',
 f:'Prestemos atención a las profecías de Daniel, cap. 13, párr. 27-36 y cuadro «Los reyes de Daniel 11:5-19»', u:'1101999032'},

{hueco:true, sin:'norte', de:-163, a:-30, aprox:true,
 t:'En 168 a.e.c. Roma obligó a Antíoco IV a salir de Egipto, y eso puso fin a la confrontación entre el rey del norte sirio y el rey del sur egipcio. Antíoco IV fue el último rey sirio que hizo de rey del norte: después de su muerte (163 a.e.c.), los reyes seléucidas que siguieron gobernando Siria ya no ocupan esa posición, porque Roma domina; Siria fue provincia romana desde 64 a.e.c. Los Tolomeos siguen siendo el rey del sur hasta 30 a.e.c. El siguiente rey del norte es Augusto (Da 11:20), cuando Roma ya ha subyugado a Siria y a Egipto. El libro no da el año exacto en que Augusto pasa a ser el rey del norte.',
 f:'Prestemos atención a las profecías de Daniel, cap. 14, párr. 1-4', u:'1101999034'},

{hueco:true, sin:'sur', de:-30, a:1870,
 t:'En 30 a.e.c. Egipto pasó a ser provincia romana y dejó de ser el rey del sur. El libro de Daniel (1999) ponía después a la reina Zenobia de Palmira como rey del sur en el siglo III (Da 11:25, 26), pero desde La Atalaya de mayo de 2020 ya no se dice eso: entre el siglo II y finales del XIX no hubo rey del norte ni rey del sur. El siguiente rey del sur es Gran Bretaña, que para 1870 era el mayor imperio del mundo.',
 f:'Prestemos atención a las profecías de Daniel, cap. 14, párr. 3 y 15; La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 5, 7 y nota b', u:'1101999034'},

{v:'Da 11:20', b:'«surgirá alguien que hará pasar un exactor por el reino espléndido»',
 norte:'Augusto (el Imperio romano)', sur:null, de:-30, a:14, aprox:true,
 hecho:'Octavio, César Augusto, el primer emperador romano, ocupó el lugar de Antíoco IV: el rey del norte pasó a ser el Imperio romano. En 2 a.e.c. ordenó un censo («un exactor»), y por ese decreto Jesús nació en Belén. Murió en agosto del año 14 de una enfermedad, no asesinado ni en una guerra. (El año 30 a.e.c. es el de la anexión de Egipto, cuando Roma pasa a ser la potencia mundial.)',
 f:'Prestemos atención a las profecías de Daniel, cap. 14, párr. 4-6 y recuadro «Se honra a uno y se desprecia al otro»', u:'1101999034'},

{v:'Da 11:21-24', b:'«surgirá alguien despreciado, y no le darán la majestad del reino»',
 norte:'Tiberio', sur:null, de:14, a:37,
 hecho:'Tiberio, el hijastro al que Augusto despreciaba, se apoderó del reino manipulando al Senado. En su reinado se destruyó al «Líder del pacto»: Jesús fue ejecutado en el año 33. Se hizo poderoso mediante la guardia pretoriana y murió en marzo del 37, considerado un tirano. Según el libro, sus sucesores (de Calígula a Adriano) siguieron siendo el rey del norte, aunque la profecía no los menciona.',
 f:'Prestemos atención a las profecías de Daniel, cap. 14, párr. 7-15', u:'1101999034'},

{hueco:true, sin:'norte', de:100, a:1871, aprox:true,
 t:'En algún momento del siglo II, la congregación cayó en manos de cristianos falsos, y hasta finales del siglo XIX no hubo un grupo organizado de siervos de Dios a los que atacar: por eso en ese tiempo no hubo rey del norte ni rey del sur. Ya no se dice que el emperador Aureliano (270-275 e.c.) fuera el rey del norte ni que la reina Zenobia fuera el rey del sur, como decía el libro de Daniel (caps. 13 y 14). El rey del norte reaparece en 1871 con el Imperio alemán. (La fecha de inicio es aproximada: las publicaciones solo dicen «el siglo segundo».)',
 f:'La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 5, 6 y 9, y nota b', u:'2020400'},

{v:'Da 11:25, 26', b:'«el rey del sur se preparará para la guerra con un ejército inmensamente grande y poderoso»',
 norte:'El Imperio alemán', sur:'Gran Bretaña; en la Primera Guerra Mundial, la alianza de Gran Bretaña y Estados Unidos', de:1871, a:1918,
 hecho:'En 1871, un año después de que Charles Russell y sus compañeros formaran su grupo de estudio de la Biblia, reapareció el rey del norte: el Imperio alemán, que desafió la supremacía de Gran Bretaña. En la Primera Guerra Mundial, Gran Bretaña y Estados Unidos formaron una poderosa alianza militar, que reunió «un ejército inmensamente grande y poderoso». Funcionarios de alto rango del imperio («los que comen sus manjares») ayudaron a derrocar la monarquía, y el ejército alemán fue arrasado.',
 cambio:'El libro de Daniel (1999) aplicaba estos versículos al emperador romano Aureliano (rey del norte) y a la reina Zenobia (rey del sur), en el siglo III.',
 f:'La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 7-10 y nota b', u:'2020400'},

{v:'Da 11:27, 28', b:'«se sentarán a una misma mesa diciéndose mentiras el uno al otro»',
 norte:'El Imperio alemán', sur:'Gran Bretaña', de:1871, a:1914,
 hecho:'Antes de la Primera Guerra Mundial, Alemania y Gran Bretaña se decían que deseaban la paz, pero era mentira: en 1914 estalló la guerra. En las décadas anteriores, Alemania había acumulado riquezas y era la segunda economía del mundo.',
 f:'La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 11', u:'2020400'},

{v:'Da 11:29, 30a', b:'«las naves de Kitim irán contra él, y él será humillado»',
 norte:'El Imperio alemán', sur:'Gran Bretaña y, después, la alianza de Gran Bretaña y Estados Unidos', de:1914, a:1918,
 hecho:'Alemania decidió luchar contra el rey del sur, pero fue derrotada. Según el libro de Daniel, «las naves de Kitim» fueron sobre todo las de Gran Bretaña, reforzadas después por la marina de Estados Unidos (1917); Alemania admitió su derrota en noviembre de 1918.',
 f:'La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 11; Prestemos atención a las profecías de Daniel, cap. 15, párr. 10-15', u:'2020400'},

{v:'Da 11:30b, 31a', b:'«profanarán el santuario, la fortaleza, y quitarán el sacrificio constante»',
 norte:'Alemania; desde 1933, la Alemania nazi', sur:'La alianza de Gran Bretaña y Estados Unidos', de:1918, a:1945,
 hecho:'Después de la derrota de 1918 vinieron en Alemania años de inestabilidad y la Gran Depresión, y Hitler fue nombrado canciller en enero de 1933. En la década de 1930 y sobre todo en la Segunda Guerra Mundial, el rey del norte atacó al pueblo de Dios: prohibió la obra y la predicación (eso es quitar «el sacrificio constante»), mató a cientos de siervos de Jehová y envió a miles a campos de concentración. Alemania se rindió el 7 de mayo de 1945.',
 f:'La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 13; Prestemos atención a las profecías de Daniel, cap. 15, párr. 16-22', u:'2020400'},

{v:'Da 11:31b', b:'«Y pondrán la cosa repugnante y devastadora»',
 norte:'La Unión Soviética y sus aliados', sur:'La alianza de Gran Bretaña y Estados Unidos', de:1945, a:null,
 hecho:'Los dos reyes cooperaron para colocar «la cosa repugnante y devastadora»: la Organización de las Naciones Unidas, fundada el 24 de octubre de 1945 (entre sus miembros, la Unión Soviética). Antes había sido la Sociedad de Naciones, inactiva durante la Segunda Guerra Mundial. Es «repugnante» porque promete la paz mundial, que solo el Reino de Dios puede traer, y «devastadora» porque tendrá un papel central en destruir las religiones falsas.',
 f:'La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 17 y 18, y gráfico «Reyes rivales en el tiempo del fin» (doc. 2020408); Prestemos atención a las profecías de Daniel, cap. 15, párr. 24', u:'2020400'},

{v:'Da 11:32-35', b:'«el pueblo que conoce a su Dios vencerá y hará lo que se proponga»',
 norte:'La Unión Soviética y sus aliados', sur:'La alianza de Gran Bretaña y Estados Unidos', de:1945, a:1991,
 hecho:'Después de la Segunda Guerra Mundial, la Unión Soviética y sus aliados se convirtieron en el rey del norte: prohibieron la predicación y enviaron a miles de testigos al destierro, pero no pudieron detener la obra. Según el libro de Daniel, los que «actúan perversamente contra el pacto» son los líderes de la cristiandad, que buscaron la amistad del gobierno soviético. Cuando la Unión Soviética cayó en 1991, el pueblo de Dios recibió «un poco de ayuda»: un periodo de libertad para predicar.',
 f:'La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 14, 15 y nota f; «¿Quién es “el rey del norte” hoy en día?», párr. 3; Prestemos atención a las profecías de Daniel, cap. 16, párr. 3-10', u:'2020400'},

{v:'Da 11:36-39', b:'«No mostrará respeto por el Dios de sus padres»',
 norte:'La Unión Soviética y sus aliados', sur:'La alianza de Gran Bretaña y Estados Unidos', de:1945, a:1991,
 hecho:'La Unión Soviética intentó acabar con las religiones (ya en 1918 había hecho que se enseñara el ateísmo en las escuelas). Dio gloria al «dios de las fortalezas»: gastó enormes cantidades de dinero en su ejército y produjo miles de armas nucleares. Con el tiempo, los dos reyes acumularon armamento suficiente para aniquilar a miles de millones de personas.',
 f:'La Atalaya, mayo de 2020, «“El rey del norte” en el tiempo del fin», párr. 16', u:'2020400'},

{v:'Da 11:40-43', b:'«En el tiempo del fin, el rey del sur se envolverá en un conflicto con él»',
 norte:'Rusia y sus aliados', sur:'La alianza de Gran Bretaña y Estados Unidos', de:1991, a:null, aprox:true,
 hecho:'Tras la caída de la Unión Soviética (1991), poco a poco Rusia y sus aliados se convirtieron en el rey del norte. El pasaje da una visión general del tiempo del fin: los dos reyes siguen luchando por controlar el mundo (la OTAN, la carrera armamentista, guerras en África, Asia y América Latina, la guerra cibernética). El rey del norte ha invadido una y otra vez «la Tierra Hermosa», el lugar simbólico donde el pueblo de Dios adora y predica: la Alemania nazi, la Unión Soviética y, en 2017, Rusia, que prohibió la obra, encarceló a hermanos y prohibió las publicaciones. En 2018 el Cuerpo Gobernante identificó a Rusia y sus aliados como el rey del norte. (La Atalaya dice que Da 11:40–12:1 habla del periodo que comienza en la década de 1990.)',
 f:'La Atalaya, mayo de 2020, «¿Quién es “el rey del norte” hoy en día?», párr. 3-9; «“El rey del norte” en el tiempo del fin», párr. 3; La Atalaya, agosto de 2023, «Las profecías bíblicas: mucho que aprender», párr. 15 y 16', u:'2020401'},

{v:'Da 11:44, 45', b:'«lo inquietarán informes desde el este y desde el norte, y saldrá furioso a aniquilar y destruir a muchos»',
 norte:'El rey del norte (hoy, Rusia y sus aliados), con las naciones de Gog de Magog', sur:'La alianza de Gran Bretaña y Estados Unidos', de:null, a:null,
 hecho:'Futuro. Es posible que describa el ataque final contra el pueblo de Dios: después del estallido de la gran tribulación, los reyes de la tierra formarán una coalición, «Gog de la tierra de Magog». Quizás los impulse el severo mensaje de condena que proclamarán los siervos de Jehová (el granizo de Ap 16:21). Los «muchos» que el rey del norte quiere destruir parecen ser los siervos de Jehová. El ataque desatará Armagedón: el rey del norte «llegará a su fin», igual que las otras naciones de Gog de Magog. El rey del sur tampoco desaparece a manos del rey del norte: seguirá existiendo hasta Armagedón.',
 cambio:'El libro de Daniel (1999) decía que el rey del norte de estos versículos estaba «todavía por surgir», que los informes «desde el naciente» podrían ser el acto de Jehová de poner en el corazón de los gobernantes destruir a Babilonia la Grande, y que Gog era Satanás. Desde 2015, Gog es una coalición de naciones (La Atalaya, 15 de mayo de 2015, págs. 29 y 30).',
 f:'La Atalaya, mayo de 2020, «¿Quién es “el rey del norte” hoy en día?», párr. 10 y 13-16', u:'2020401'},

{v:'Da 12:1', b:'«se levantará Miguel, el gran príncipe que está de pie a favor de tu pueblo»',
 norte:null, sur:null, de:1914, a:null,
 hecho:'Miguel es Jesucristo. Está «de pie» a favor del pueblo de Dios desde 1914, cuando se estableció su Reino en los cielos, y «se levantará» para destruir a sus enemigos en Armagedón, al final del «tiempo de angustia» (la gran tribulación). Se salvará «todo el que esté anotado en el libro»: los que sirven a Jehová y a Jesús.',
 f:'La Atalaya, mayo de 2020, «¿Quién es “el rey del norte” hoy en día?», párr. 17 y 18', u:'2020401'}
