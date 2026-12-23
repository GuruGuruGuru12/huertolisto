/* Textos base de los posts de Instagram, uno por planta y en orden de publicación.
   - productos: ids del catálogo que muestra este post; la foto sale del primero que esté visible.
   - basicos y cuidados: una línea por fila, "ícono: texto"; los íconos están en ICONOS, js/posts.js.
   - usos: una frase por línea. *Así* se destaca una palabra.
   - fuente: de dónde salen la ciencia y el dato (no se muestra; la versión corta va en `texto`).
   Lo que se edita en el panel se guarda en Supabase y manda sobre este archivo. */
const POSTS = [
  {
    id: "romero", productos: ["romero"], nombre: "Romero", cientifico: "Salvia rosmarinus",
    descripcion: "Es de esas plantas *buenas para acompañar*: aguanta los olvidos, vive muchos años y cada vez que la rozas te deja el aroma en las manos.",
    basicos: "sol: Pleno sol\npoca agua: Poca agua\ntiempo: Vive muchos años",
    parentesco: "Viene del *Mediterráneo* y es primo de la menta.",
    hallazgo: "Por siglos lo llamamos *Rosmarinus*, hasta que los científicos miraron bien su parentesco: era una salvia. En 2019 la Royal Horticultural Society también le cambió el nombre.",
    usos: "Tira unas ramitas sobre las *papas al horno* y la cocina entera va a oler rico.\nCon pollo o cordero se luce, y en una *focaccia* recién hecha también.\nSi te sobra, guárdalo en *aceite* o mézclalo con sal.",
    precaucion: "",
    cuidados: "sol: Ponlo donde le llegue *harto sol*. Es feliz ahí.\npoca agua: Antes de regar, mete el dedo en la tierra. Si está seca *a 2 cm*, le toca.\nplato: Bótale el agua que quede en el plato, porque no le gusta tener los pies mojados.\npoda: Después de que florezca, dale un cortecito *suave*, sin llegar a la parte leñosa.",
    dato: "Su nombre viene del latín *ros marinus*, que significa \"rocío del mar\". ¿No es lindo?",
    fuente: "https://powo.science.kew.org/taxon/457138-1 · https://www.gardensillustrated.com/news/rosemary-salvia-rhs-reclassified/ · https://plants.ces.ncsu.edu/plants/salvia-rosmarinus/",
    texto: `¿Se les olvida regar? Tranquilos, el romero los perdona 🌿

Es una planta noble, de esas que acompañan por años. La rozan al pasar y ya huele rico toda la casa.

Pónganlo al sol, riéguenlo poquito y no le dejen agua en el plato. Con eso está feliz.

Y cuando hagan papas al horno, sáquenle unas ramitas. Después nos cuentan.

📚 Fuentes: Kew Gardens y Royal Horticultural Society.

¿Quieren saber qué plantas tenemos disponibles? Escríbannos, nos encanta conversar de plantas. También pueden mirar el link en la bio.

#HuertoListo #Romero #PlantasAromáticas #SantiagoDeChile`,
  },
  {
    id: "albahaca-morada", productos: ["albahaca-morada"], nombre: "Albahaca morada", cientifico: "Ocimum basilicum",
    descripcion: "La *coqueta* de la familia. Tiene hojas púrpura, un aroma intenso y alegra cualquier rincón donde la pongas.",
    basicos: "sol: 5 horas de sol\nagua: Riego medio\nfrio: Le teme al frío",
    parentesco: "Sus raíces están en el *Asia tropical*, y es prima de la menta.",
    hallazgo: "¿De dónde saca ese color? De las *antocianinas*, unos pigmentos que guarda en la capa de afuera de sus hojas. Un estudio de 2019 la comparó con la verde y ahí estaba la diferencia.",
    usos: "Haz el *pesto* de siempre, pero morado. En la mesa nadie lo va a dejar pasar.\nUnas hojitas en la *caprese* le dan color y un toque especiado.\nEn una *limonada* bien helada también queda preciosa.",
    precaucion: "",
    cuidados: "sol: Búscale una ventana con sol, *unas 5 horas* al día.\nagua: Riégala al pie, sin mojarle las hojas, cuando la tierra de arriba se seque.\npoda: Córtale las puntitas sin miedo. *Así se pone tupida*.\nflor: Si asoman flores, sácalas y te dura más.",
    dato: "A veces le sale una hoja con *partes verdes*. No está enferma: su color morado no siempre es estable.",
    fuente: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7020237/ (Prinsi et al., Plants, 2019) · https://pubmed.ncbi.nlm.nih.gov/10912675/ (J Hered, 2000)",
    texto: `Morada, aromática y un poquito coqueta 💜

Esta albahaca se roba las miradas en la ventana y también en el plato. Con ella, el pesto de siempre queda de otro color.

Denle unas 5 horas de sol, agua al pie y un cortecito en las puntas de vez en cuando. Se los agradece con más hojas.

¿Se animan a un pesto morado?

📚 Fuente: Prinsi y otros, revista Plants, 2019.

¿Quieren saber qué plantas tenemos disponibles? Escríbannos, nos encanta conversar de plantas. También pueden mirar el link en la bio.

#HuertoListo #Albahaca #HuertoEnCasa #SantiagoDeChile`,
  },
  {
    id: "tomate-cal-ace", productos: ["tomate-cal-ace"], nombre: "Tomate Cal Ace", cientifico: "Solanum lycopersicum",
    descripcion: "El tomate *de toda la vida*: redondo, firme y bien rojo. Pocas cosas se comparan con sacarlo de la mata y comérselo ahí mismo.",
    basicos: "sol: 6 horas de sol\nmucha agua: Harta agua\ntutor: Con tutor",
    parentesco: "Nació en *Sudamérica* y es primo de la papa y del ají.",
    hallazgo: "Lo rojo se lo da el *licopeno*. En un estudio de 2005 se vio que el cuerpo lo aprovecha mucho más cuando el tomate se cocina *con aceite de oliva*. La salsa de la abuela tenía razón.",
    usos: "Una *ensalada chilena* con tomate recién cortado es otra cosa.\nLos más maduros piden *salsa*, a fuego lento y sin apuro.\nY si la mata se entusiasma, haz *conservas* para el invierno.",
    precaucion: "las hojas y los tallos no se comen.",
    cuidados: "maceta: Dale espacio: una maceta de *20 litros* o un rincón del huerto.\nmucha agua: Riégalo al pie y parejo, para que los frutos *no se partan*.\ntutor: Ponle un tutor y ve amarrándolo mientras crece.\npoda: Sácale los brotes que salen entre el tallo y las hojas.",
    dato: "La palabra \"tomate\" viene del náhuatl *tomatl*. Los aztecas ya lo cultivaban en México.",
    fuente: "https://pubmed.ncbi.nlm.nih.gov/15927929/ (Fielding et al., 2005) · https://powo.science.kew.org/taxon/316947-2 · https://aihd.ku.edu/foods/tomatoes.html · https://www.covepa.cl/product/semilla-tomate-cal-ace-2g-best-garden-01",
    texto: `¿Se acuerdan del tomate con sabor a tomate? Este es 🍅

El Cal Ace es el de toda la vida: redondo, firme y bien rojo. Crece en maceta grande y necesita un tutor para afirmarse.

Quiere harto sol, agua pareja y un poco de paciencia. La recompensa llega en ensalada chilena.

Y si hacen salsa, pónganle aceite de oliva: así el cuerpo aprovecha mejor su licopeno.

📚 Fuente: Fielding y otros, Asia Pacific Journal of Clinical Nutrition, 2005.

¿Quieren saber qué plantas tenemos disponibles? Escríbannos, nos encanta conversar de plantas. También pueden mirar el link en la bio.

#HuertoListo #Tomate #HuertoEnCasa #SantiagoDeChile`,
  },
  {
    id: "hierba-buena", productos: ["hierba-buena-autorriego"], nombre: "Hierba buena", cientifico: "Mentha spicata",
    descripcion: "Fresca y *buena para compartir*. Mientras más la cosechas, más hojas te regala.",
    basicos: "semisombra: Sol suave\nmucha agua: Harta agua\ntiempo: Vive varios años",
    parentesco: "Crece silvestre desde *Europa hasta China*, y es prima del romero.",
    hallazgo: "Su olor viene de la *carvona*. Esa molécula tiene una gemela, igual pero al revés, como en un espejo. Y huele distinto: *a alcaravea*. Nuestra nariz nota la diferencia.",
    usos: "Una *agüita* después de almuerzo, de esas que alargan la sobremesa.\nEn verano, con *limonada* y mucho hielo.\nUnas hojas picadas le dan frescura a cualquier *ensalada*.",
    precaucion: "",
    cuidados: "semisombra: Le gusta la luz, pero *sin sol fuerte*.\nmucha agua: Es sedienta. Que la tierra *no se le seque*.\npoda: Córtale los tallos largos y se pone bien tupida.\nmaceta: Déjala sola en su maceta, porque es buena para invadir a las vecinas.",
    dato: "Tócale el tallo: *es cuadrado*. Y donde toca la tierra, echa raíces.",
    fuente: "https://plants.ces.ncsu.edu/plants/mentha-spicata · https://chem.libretexts.org/Ancillary_Materials/Exemplars_and_Case_Studies/Exemplars/Foods/Stereoisomerism_and_Smell",
    texto: `Hay plantas que huelen a sobremesa, y esta es una 🌱

La hierba buena sirve para la agüita, la limonada y el mojito. Lo mejor es que mientras más la cosechan, más hojas les regala.

Es sedienta, así que no la dejen secarse. Y mejor sola en su maceta, porque le encanta expandirse.

Hagan la prueba: tóquenle el tallo. ¡Es cuadrado!

📚 Fuentes: Universidad Estatal de Carolina del Norte y LibreTexts Chemistry.

¿Quieren saber qué plantas tenemos disponibles? Escríbannos, nos encanta conversar de plantas. También pueden mirar el link en la bio.

#HuertoListo #HierbaBuena #PlantasAromáticas #SantiagoDeChile`,
  },
  {
    id: "oregano", productos: ["oregano", "mini-huerto-tomillo-oregano", "mini-huerto-tomillo-oregano-florcita"], nombre: "Orégano", cientifico: "Origanum vulgare",
    descripcion: "El de la *pizza* y el del *pino*. Es resistente, agradecido y te acompaña fresco o seco durante el año.",
    basicos: "sol: Pleno sol\npoca agua: Poca agua\ntiempo: Vive varios años",
    parentesco: "Es de *Europa, el norte de África y Asia*, y primo de la menta.",
    hallazgo: "Ese aroma tan suyo se lo dan dos compuestos: el *carvacrol* y el *timol*. Una revisión de 2020 cuenta que juntos forman cerca de cuatro quintos de su aceite esencial.",
    usos: "Una pizza casera con orégano *de tu balcón* sabe a logro.\nEn el *pino* de las empanadas no puede faltar.\nCuelga unas ramas a secar y tienes *para el invierno*.",
    precaucion: "",
    cuidados: "sol: Mientras *más sol*, más contento.\npoca agua: Espera a que la tierra se seque *entre un riego y otro*.\npoda: Recórtale las puntas para que crezca parejito.\ncosecha: Para secarlo, corta las ramas antes de que florezca y cuélgalas boca abajo.",
    dato: "Su nombre viene del griego y significa *\"alegría de la montaña\"*.",
    fuente: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7765853 (Lombrea et al., IJMS, 2020) · https://extension.psu.edu/herb-garden-plants-oregano · https://plants.ces.ncsu.edu/plants/all/origanum-vulgare/",
    texto: `Su nombre significa "alegría de la montaña", y le queda perfecto 🍕

El orégano es de los más agradecidos del huerto: harto sol, poca agua y listo.

Úsenlo fresco en la pizza, o cuelguen unas ramitas en la cocina para secarlo. Además de útil, se ve lindo.

¿Son del equipo pizza o del equipo empanada?

📚 Fuentes: Lombrea y otros, 2020, y Penn State Extension.

¿Quieren saber qué plantas tenemos disponibles? Escríbannos, nos encanta conversar de plantas. También pueden mirar el link en la bio.

#HuertoListo #Orégano #PlantasAromáticas #SantiagoDeChile`,
  },
  {
    id: "aji-cristal", productos: ["aji-amarillo"], nombre: "Ají cristal", cientifico: "Capsicum baccatum",
    descripcion: "El *picante* de la mesa chilena. Lo cosechas amarillo y brillante, y con uno basta para despertar un pebre.",
    basicos: "sol: Pleno sol\nagua: Riego medio\nviento: Sin viento",
    parentesco: "Viene de los *Andes*, y es primo del tomate.",
    hallazgo: "Pica por la *capsaicina*, que despierta en nosotros un receptor del dolor. En 2002 se probó ese mismo receptor, pero de un pollo, y casi *ni se inmutó*.",
    usos: "En el *pebre*, picadito y con harto cilantro.\nEn *escabeche*, para tener siempre un frasco a mano.\nEn la *cazuela* o los porotos, entero y con respeto.",
    precaucion: "lávate las manos después de tocarlo y no te toques los ojos.",
    cuidados: "sol: Regálale el rincón *más soleado* que tengas.\nagua: Riégalo cuando la tierra se vea *seca arriba*, sin encharcarlo.\nabono: Un puñado de compost cada 3 semanas le cae muy bien.\ncosecha: Cosecha seguido, porque así se anima a *dar más*.",
    dato: "A las aves el ají *no les pica*. Se lo comen felices y van repartiendo sus semillas.",
    fuente: "https://scholars.duke.edu/publication/1003152 (Jordt y Julius, Cell, 2002) · https://www.scientificamerican.com/article/chilis-heat-deters-poor-s/ · https://www.biodiversidadalimentaria.cl/aji/",
    texto: `Un pebre con ají de la propia maceta sabe distinto 🌶️

El ají cristal es de los nuestros: amarillo, brillante y con ese picor que despierta el almuerzo.

Pónganlo al sol, lejos del viento, y coséchenlo seguido. Mientras más sacan, más da.

¿Cuánto picante aguantan ustedes?

📚 Fuente: Jordt y Julius, revista Cell, 2002.

¿Quieren saber qué plantas tenemos disponibles? Escríbannos, nos encanta conversar de plantas. También pueden mirar el link en la bio.

#HuertoListo #AjíCristal #HuertoEnCasa #SantiagoDeChile`,
  },
  {
    id: "boldo", productos: ["boldo"], nombre: "Boldo", cientifico: "Peumus boldus",
    descripcion: "Un *pedacito de Chile* en tu casa. Siempre verde, de hojas aromáticas y sin ningún apuro por crecer.",
    basicos: "semisombra: Sol de mañana\nagua: Riego medio\ntiempo: Vive muchos años",
    parentesco: "Es *chileno de verdad*: crece silvestre aquí y en ningún otro lugar.",
    hallazgo: "En sus hojas está la *boldina*, su compuesto más conocido. La agencia de medicamentos de Europa reconoce el boldo solo por su *uso tradicional* en la digestión.",
    usos: "La *agüita de boldo* de toda la vida, con una o dos hojas, después de una comida contundente.\nUna hoja en el *guiso*, como si fuera laurel.",
    precaucion: "no se recomienda en embarazo, lactancia, menores de 18 años ni con problemas de hígado o vesícula. Si la molestia sigue, consulta a un médico.",
    cuidados: "semisombra: Le gusta la luz y el *sol de la mañana*.\nfrio: En sus primeros inviernos, *cuídalo de las heladas*.\nabono: En primavera, regálale un poco de compost.\ncosecha: Sácale hojas de distintas ramas, para no dejar ninguna pelada.",
    dato: "Hay boldos *macho* y boldos *hembra*. Solo ellas dan fruto.",
    fuente: "https://revistas.usal.es/index.php/0211-9714/article/view/6007 (San Martín y Doll, 1998) · https://www.e-lactancia.org/media/papers/Boldo-EMA2009.pdf",
    texto: `¿Quién no se tomó una agüita de boldo donde la abuela? 🌳

El boldo crece silvestre solo en Chile. Es siempre verde, huele increíble y puede vivir en una maceta grande. Eso sí, es tranquilo para crecer.

Denle sol de mañana y cuídenlo de las heladas los primeros inviernos.

Su agüita es de uso tradicional para la digestión. No se recomienda en embarazo, lactancia, menores de 18 ni con problemas de hígado o vesícula.

📚 Fuentes: San Martín y Doll, 1998, y Agencia Europea de Medicamentos, 2009.

¿Quieren saber qué plantas tenemos disponibles? Escríbannos, nos encanta conversar de plantas. También pueden mirar el link en la bio.

#HuertoListo #Boldo #PlantasNativas #SantiagoDeChile`,
  },
  {
    id: "poroto-verde", productos: ["poroto-verde", "poroto-verde-enredadera"], nombre: "Poroto verde", cientifico: "Phaseolus vulgaris",
    descripcion: "Ideal para *cultivar con niños*: crece rápido, se nota día a día y pronto llega a la mesa.",
    basicos: "sol: Pleno sol\nmucha agua: Harta agua\ncosecha: Cosecha seguida",
    parentesco: "Viene de *México y los Andes*, y es primo de la arveja.",
    hallazgo: "En 2014, al leer su genoma, se confirmó algo bonito: nuestros antepasados lo domesticaron *dos veces*, por separado. Una en Mesoamérica y otra en los Andes.",
    usos: "Salteados con un poco de *ajo* desaparecen del plato.\nFríos, en *ensalada*, salvan un almuerzo de verano.\nY en el *charquicán*, como en casa.",
    precaucion: "cocínalos siempre, porque crudos pueden caer mal.",
    cuidados: "sol: Ponlo a *pleno sol*, donde no corra mucho viento.\nmucha agua: No lo dejes con sed: sin agua, *se le caen las flores*.\ntutor: Si es de los que trepan, ayúdalo a encontrar su tutor.\ncosecha: Sácale las vainas tiernas cada 2 o 3 días.",
    dato: "*Mejora la tierra* donde vive: unas bacterias en sus raíces lo ayudan a tomar nitrógeno del aire.",
    fuente: "https://pubmed.ncbi.nlm.nih.gov/24908249/ (Schmutz et al., Nature Genetics, 2014) · https://herbaria.plants.ox.ac.uk/bol/plants400/Profiles/OP/Phaseolus",
    texto: `Si quieren entusiasmar a un niño con el huerto, partan por aquí 🫛

El poroto verde crece rápido y siempre hay algo nuevo que mirar: una hoja, una flor, la primera vaina.

Pide sol, harta agua y que lo cosechen seguido. Mientras más sacan, más da.

Y es buen vecino: deja la tierra mejor de lo que la encontró.

📚 Fuente: Schmutz y otros, Nature Genetics, 2014.

¿Quieren saber qué plantas tenemos disponibles? Escríbannos, nos encanta conversar de plantas. También pueden mirar el link en la bio.

#HuertoListo #PorotoVerde #HuertoEnCasa #SantiagoDeChile`,
  },
  {
    id: "tomillo", productos: ["tomillo", "mini-huerto-tomillo-oregano", "mini-huerto-tomillo-oregano-florcita"], nombre: "Tomillo", cientifico: "Thymus vulgaris",
    descripcion: "*Chiquitito* de hoja, grande de aroma. Pide poco y siempre está listo para salvar una comida.",
    basicos: "sol: Pleno sol\npoca agua: Poca agua\ntiempo: Vive varios años",
    parentesco: "Es del *sur de Europa*, de España a Italia, y primo de la menta.",
    hallazgo: "Su compuesto estrella es el *timol*. Una revisión de 2022 lo señala como el principal responsable de la *actividad antioxidante* que muestra el tomillo en el laboratorio.",
    usos: "Unas ramitas en la *cazuela* o las lentejas, y ya huele a casa.\nEn el *pollo al horno*, debajo de la piel.\nMezclado con *mantequilla*, sobre pan caliente.",
    precaucion: "",
    cuidados: "sol: Déjalo donde *más pegue el sol*.\npoca agua: Riégalo poquito. Prefiere *pasar algo de sed*.\npoda: Recórtale las puntas para que no se ponga leñoso.\ncosecha: Coséchalo antes de que florezca: ahí tiene más aroma.",
    dato: "Su nombre se relaciona con el griego *thymos*, que significa \"coraje\".",
    fuente: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9147557 (Halat et al., Nutrients, 2022)",
    texto: `Chiquitito, pero con carácter 🌿

Al tomillo le basta con sol y un poco de agua. A cambio, perfuma la cazuela, las lentejas y el pollo del domingo.

Nuestro consejo: mézclenlo con mantequilla y pónganla sobre pan caliente. De nada.

¿Y saben qué? Su nombre se relaciona con una palabra griega que significa "coraje".

📚 Fuente: Halat y otros, revista Nutrients, 2022.

¿Quieren saber qué plantas tenemos disponibles? Escríbannos, nos encanta conversar de plantas. También pueden mirar el link en la bio.

#HuertoListo #Tomillo #PlantasAromáticas #SantiagoDeChile`,
  },
  {
    id: "pimenton-amarillo", productos: ["pimenton-amarillo"], nombre: "Pimentón amarillo", cientifico: "Capsicum annuum",
    descripcion: "*Dulce y alegre*. Primero se asoma verde y, si le tienes paciencia, se pinta de amarillo.",
    basicos: "sol: Sol y calor\nagua: Riego medio\nmaceta: 10 a 15 litros",
    parentesco: "Es de *México, Centro y Sudamérica*, y primo del tomate.",
    hallazgo: "Esperar vale la pena: su *vitamina C aumenta* al madurar. Un estudio de 2005 midió 107 mg por cada 100 g en pimentones verdes y 154 mg en los rojos, ya maduros.",
    usos: "Crudo y en *tiritas*, para picar mientras cocinas.\nA la *parrilla*, hasta que la piel se ponga negra y quede dulce.\n*Relleno* y al horno, para un almuerzo sin apuro.",
    precaucion: "",
    cuidados: "calor: Es friolento. Búscale el lugar *más calentito* y con sol.\nagua: Riégalo cuando la tierra de arriba *esté seca*.\ntutor: Ponle un apoyo, porque sus frutos pesan.\ncosecha: Córtalo con tijera cuando esté *amarillo entero*.",
    dato: "El pimentón verde no es otra planta: es *el mismo fruto*, cosechado antes de tiempo.",
    fuente: "https://pubmed.ncbi.nlm.nih.gov/16019314/ (Int J Food Sci Nutr, 2005) · https://www.ucd.ie/foodandhealth/t4media/PlantFoods%20ISSUE%2010%20Bell%20peppers.pdf",
    texto: `La paciencia tiene sabor, y es dulce 💛

El pimentón amarillo parte verde. Si lo esperan un poco, se pinta entero y se pone más dulce y con más vitamina C.

Le gusta el calor, el sol y un tutor donde apoyarse cuando vienen los frutos.

¿Ustedes lo prefieren crudo, relleno o a la parrilla?

📚 Fuente: International Journal of Food Sciences and Nutrition, 2005.

¿Quieren saber qué plantas tenemos disponibles? Escríbannos, nos encanta conversar de plantas. También pueden mirar el link en la bio.

#HuertoListo #Pimentón #HuertoEnCasa #SantiagoDeChile`,
  },
  {
    id: "albahaca-genovesa", productos: ["mini-huerto-albahaca"], nombre: "Albahaca genovesa", cientifico: "Ocimum basilicum",
    descripcion: "La albahaca *del pesto*. Basta pasarle la mano por encima para que huela a verano.",
    basicos: "sol: Con sol\nagua: Riego medio\nfrio: Le teme al frío",
    parentesco: "Sus raíces están en el *Asia tropical*, y es prima de la menta.",
    hallazgo: "Su aroma es una mezcla bien pensada. El *linalol* pone lo dulce y floral, y el *eugenol* ese toque que recuerda al clavo de olor.",
    usos: "*Pesto* casero, con aceite de oliva, ajo, queso y nueces.\nCon *tomate* y un poco de sal, no necesita más.\nEn la pasta caliente, *al final*, para que no pierda el aroma.",
    precaucion: "",
    cuidados: "sol: Una ventana o terraza *con sol* es su lugar favorito.\nplato: Riégala al pie y *no le dejes agua* en el plato.\npoda: Córtale las puntas seguido y te devuelve más hojas.\nfrio: Antes del invierno, haz pesto o congela hojas en aceite.",
    dato: "Su nombre viene del griego *basileus*, que significa \"rey\".",
    fuente: "https://link.springer.com/article/10.1007/s10722-024-02170-5 (Bazzicalupo et al., 2024) · https://www.dictionary.com/browse/Basil",
    texto: `Pásenle la mano por encima y van a oler el verano 🌿

La albahaca genovesa es la del pesto. Pero con tomate, un poco de sal y pan también arma una fiesta.

Denle sol, agua al pie y córtenle las puntas sin miedo: mientras más la usan, más crece.

Antes de que llegue el frío, hagan pesto y guarden un poco de verano.

📚 Fuente: Bazzicalupo y otros, Genetic Resources and Crop Evolution, 2024.

¿Quieren saber qué plantas tenemos disponibles? Escríbannos, nos encanta conversar de plantas. También pueden mirar el link en la bio.

#HuertoListo #Albahaca #Pesto #SantiagoDeChile`,
  },
  {
    id: "suculentas", productos: ["suculentas"], nombre: "Suculentas", cientifico: "Echeveria y otros géneros",
    descripcion: "Perfectas para *empezar*. Guardan su propia agua en las hojas, así que no se enojan si te olvidas de ellas.",
    basicos: "sol: Mucha luz\npoca agua: Muy poca agua\ntiempo: Viven muchos años",
    parentesco: "Las echeverias crecen desde *Texas hasta Argentina*.",
    hallazgo: "Muchas viven *al revés que nosotros*: abren sus poros de noche, cuando está fresco, y los cierran de día. Así pierden menos agua.",
    usos: "Alegran el *escritorio*, la ventana o ese rincón que estaba vacío.\nSon un *regalo* que dura mucho más que un ramo.\nCon una hoja sana puedes *sacar otra* y regalársela a alguien.",
    precaucion: "son de adorno, no se comen. Déjalas lejos de las mascotas.",
    cuidados: "sol: Dales mucha luz. Si se estiran, *la están buscando*.\npoca agua: En verano, riégalas *cada 10 a 15 días*, con la tierra bien seca.\nfrio: En invierno les basta con una vez al mes.\nplato: Nunca les dejes agua en el plato.",
    dato: "Las echeverias llevan el apellido de *Atanasio Echeverría*, un dibujante de plantas.",
    fuente: "https://vcbio.science.ru.nl/en/virtuallessons/leaf/succulents · https://plants.ces.ncsu.edu/plants/echeveria/",
    texto: `¿Creen que no tienen mano para las plantas? Les presentamos a las suculentas 🪴

Guardan su propia agua en las hojas, así que perdonan los olvidos y hasta las vacaciones.

Solo piden mucha luz, agua cada 10 a 15 días en verano y nada de plato mojado.

Y cuando se encariñen, saquen una hojita y hagan otra para regalar.

📚 Fuentes: Universidad Radboud y Universidad Estatal de Carolina del Norte.

¿Quieren saber qué plantas tenemos disponibles? Escríbannos, nos encanta conversar de plantas. También pueden mirar el link en la bio.

#HuertoListo #Suculentas #PlantasEnCasa #SantiagoDeChile`,
  },
];
