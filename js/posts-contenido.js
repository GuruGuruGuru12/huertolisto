/* Textos base de los posts de Instagram, uno por planta y en orden de publicación.
   - productos: ids del catálogo que muestra este post; la foto sale del primero que esté visible.
   - ficha, usos y cuidados: una línea por fila, "Título: texto". *Así* se destaca una palabra.
   - fuente: de dónde salen la ciencia y el dato (no se muestra; la versión corta va en `texto`).
   Lo que se edita en el panel se guarda en Supabase y manda sobre este archivo. */
const POSTS = [
  {
    id: "romero", productos: ["romero"], nombre: "Romero", cientifico: "Salvia rosmarinus", familia: "Lamiáceas, la misma de la menta", origen: "Mediterráneo",
    descripcion: "Arbusto erguido, aromático y *muy resistente*. Vive muchos años y sus flores celestes *atraen abejas*.",
    ficha: "Luz: pleno sol\nRiego: poco\nTamaño: hasta 1,5 m en el suelo\nVida: muchos años",
    hallazgo: "Se llamaba *Rosmarinus officinalis*. Los estudios de parentesco mostraron que en realidad es una salvia, y en 2019 la Royal Horticultural Society adoptó su nombre nuevo.",
    usos: "Al horno: con papas, pollo, cordero y verduras\nEn la masa: panes y focaccias\nPara guardar: aceites aromatizados y sal de romero",
    precaucion: "",
    cuidados: "Luz: déjalo a pleno sol, afuera o en la ventana más luminosa\nRiego: solo cuando la tierra esté seca a *2 cm de profundidad*\nPlato: vacíalo después de regar, para que no se pudran las raíces\nPoda: suave, después de la floración y sin cortar la parte leñosa",
    dato: "Su nombre viene del latín *ros marinus*: rocío del mar.",
    fuente: "https://powo.science.kew.org/taxon/457138-1 · https://www.gardensillustrated.com/news/rosemary-salvia-rhs-reclassified/ · https://plants.ces.ncsu.edu/plants/salvia-rosmarinus/",
    texto: `Si se les olvida regar, el romero es para ustedes 🌿

Resiste harto, vive muchos años y queda perfecto con papas al horno, pollo o focaccia.

☀️ Pleno sol
💧 Poca agua, solo con la tierra seca
🪴 El plato siempre vacío después de regar

¿Sabían que es pariente de la salvia? Por eso su nombre científico cambió a Salvia rosmarinus.

📚 Fuentes: Kew Gardens y Royal Horticultural Society.

¿Quieren saber qué plantas tenemos disponibles? Pregúntennos por mensaje o entren al link en la bio.

#HuertoListo #Romero #PlantasAromáticas #SantiagoDeChile`,
  },
  {
    id: "albahaca-morada", productos: ["albahaca-morada"], nombre: "Albahaca morada", cientifico: "Ocimum basilicum", familia: "Lamiáceas, la misma de la menta", origen: "Asia tropical",
    descripcion: "Albahaca de hojas *color púrpura*, con aroma intenso y un toque especiado. Decora tanto como sabe.",
    ficha: "Luz: 5 horas de sol o más\nRiego: medio, siempre al pie\nTemperatura: sufre bajo 10 °C\nVida: de primavera a otoño",
    hallazgo: "Su color viene de las *antocianinas*, pigmentos que se guardan en la capa de afuera de la hoja. Un estudio de 2019 comparó albahacas verdes y moradas, y en las hojas moradas predominan estos pigmentos.",
    usos: "En frío: ensaladas y caprese, para dar color\nPesto: igual que con la verde, pero morado\nEn la mesa: pastas, pizzas y salsas de tomate\nPara tomar: limonadas",
    precaucion: "",
    cuidados: "Luz: ventana soleada o terraza, con al menos *5 horas de sol*\nRiego: al pie y sin mojar las hojas, cuando la tierra de arriba esté seca\nPoda: corta las puntas sobre un par de hojas, para que se ramifique\nFlores: córtalas apenas aparezcan y dura más",
    dato: "El morado *no siempre es estable*: a veces la misma planta saca hojas con partes verdes.",
    fuente: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7020237/ (Prinsi et al., Plants, 2019) · https://pubmed.ncbi.nlm.nih.gov/10912675/ (J Hered, 2000)",
    texto: `¿Pesto morado? Con esta albahaca se puede 💜

La albahaca morada tiene aroma intenso, un toque especiado y le da color a cualquier plato.

☀️ Al menos 5 horas de sol al día
💧 Riego al pie, cuando la tierra de arriba esté seca
✂️ Corten las puntas para que se ramifique

Su color viene de las antocianinas, unos pigmentos que se guardan en la hoja.

📚 Fuente: Prinsi y otros, revista Plants, 2019.

¿Quieren saber qué plantas tenemos disponibles? Pregúntennos por mensaje o entren al link en la bio.

#HuertoListo #Albahaca #HuertoEnCasa #SantiagoDeChile`,
  },
  {
    id: "tomate-cal-ace", productos: ["tomate-cal-ace"], nombre: "Tomate Cal Ace", cientifico: "Solanum lycopersicum", familia: "Solanáceas, la misma de la papa", origen: "Sudamérica, con el Perú como cuna",
    descripcion: "El tomate *tradicional*: frutos redondos, firmes y carnosos, de color rojo intenso.",
    ficha: "Luz: 6 horas de sol o más\nRiego: abundante y parejo\nSoporte: tutor de 1,5 m\nVida: una temporada",
    hallazgo: "El tomate tiene *licopeno*, el pigmento que lo hace rojo. En un estudio de 2005, el cuerpo absorbió mucho más licopeno cuando el tomate se cocinó *con aceite de oliva*.",
    usos: "En fresco: ensalada chilena o en sándwich\nCocinado: salsas y sofritos\nAl horno: relleno\nPara guardar: conservas",
    precaucion: "las hojas y los tallos no se comen.",
    cuidados: "Maceta: de al menos *20 litros*, o directo al huerto\nRiego: profundo, al pie y parejo, para que los frutos no se partan\nTutor: amárrala a medida que crece\nBrotes: saca los chupones que salen entre el tallo y las hojas",
    dato: "La palabra tomate viene del náhuatl *tomatl*. Los aztecas ya lo cultivaban en México.",
    fuente: "https://pubmed.ncbi.nlm.nih.gov/15927929/ (Fielding et al., 2005) · https://powo.science.kew.org/taxon/316947-2 · https://aihd.ku.edu/foods/tomatoes.html · https://www.covepa.cl/product/semilla-tomate-cal-ace-2g-best-garden-01",
    texto: `El tomate del verano también cabe en una maceta 🍅

El Cal Ace es el tradicional: redondo, firme y carnoso. Va perfecto en ensalada chilena o en salsa.

☀️ Al menos 6 horas de sol
💧 Riego profundo y parejo, siempre al pie
🪴 Maceta de 20 litros o más, con tutor

Un dato para la cocina: con aceite de oliva, el cuerpo aprovecha mejor el licopeno del tomate cocido.

📚 Fuente: Fielding y otros, Asia Pacific Journal of Clinical Nutrition, 2005.

¿Quieren saber qué plantas tenemos disponibles? Pregúntennos por mensaje o entren al link en la bio.

#HuertoListo #Tomate #HuertoEnCasa #SantiagoDeChile`,
  },
  {
    id: "hierba-buena", productos: ["hierba-buena-autorriego"], nombre: "Hierba buena", cientifico: "Mentha spicata", familia: "Lamiáceas, la misma del romero", origen: "De Europa a China",
    descripcion: "Fresca, frondosa y de *crecimiento rápido*. Mientras más la cosechas, más hojas saca.",
    ficha: "Luz: sol suave o semisombra\nRiego: alto, tierra siempre húmeda\nTamaño: 30 a 60 cm\nVida: varios años",
    hallazgo: "Su aroma viene de la *carvona*. Esa molécula tiene una gemela, igual pero en espejo, que huele a *alcaravea*. Nuestra nariz distingue una de la otra.",
    usos: "Para tomar: infusiones, limonadas y mojitos\nEn fresco: ensaladas y salsas\nTradición: en agüita después de comer",
    precaucion: "",
    cuidados: "Luz: indirecta y abundante, o sol suave\nRiego: que la tierra *no se seque*\nPoda: despunta los tallos largos para que se ponga tupida\nMaceta: déjala sola, porque se expande sobre las demás",
    dato: "Sus tallos son *cuadrados* y echan raíces donde tocan la tierra. Por eso conviene tenerla en maceta.",
    fuente: "https://plants.ces.ncsu.edu/plants/mentha-spicata · https://chem.libretexts.org/Ancillary_Materials/Exemplars_and_Case_Studies/Exemplars/Foods/Stereoisomerism_and_Smell",
    texto: `Limonada, mojito o agüita: la hierba buena sirve para todo 🌱

Crece rápido y, mientras más la cosechan, más hojas saca.

⛅ Sol suave o semisombra
💧 Tierra siempre húmeda
🪴 Sola en su maceta, porque se expande harto

Tóquenle el tallo: es cuadrado, igual que en otras plantas de su familia.

📚 Fuentes: Universidad Estatal de Carolina del Norte y LibreTexts Chemistry.

¿Quieren saber qué plantas tenemos disponibles? Pregúntennos por mensaje o entren al link en la bio.

#HuertoListo #HierbaBuena #PlantasAromáticas #SantiagoDeChile`,
  },
  {
    id: "oregano", productos: ["oregano", "mini-huerto-tomillo-oregano", "mini-huerto-tomillo-oregano-florcita"], nombre: "Orégano", cientifico: "Origanum vulgare", familia: "Lamiáceas, la misma de la menta", origen: "Europa, norte de África y Asia",
    descripcion: "*Resistente* y fácil de cosechar. Fresco es suave, y seco se guarda *todo el año*.",
    ficha: "Luz: pleno sol\nRiego: poco\nTamaño: hasta 90 cm\nVida: varios años",
    hallazgo: "Su aroma viene de dos compuestos, el *carvacrol* y el *timol*. Según una revisión de 2020, juntos forman entre el 78 y el 85% de su aceite esencial.",
    usos: "Clásicos: pizzas, pastas y salsa de tomate\nA la chilena: pino, empanadas y carnes\nEn frío: ensaladas y aliños\nPara guardar: seco, en un frasco cerrado",
    precaucion: "",
    cuidados: "Luz: pleno sol\nRiego: deja *secar la tierra* entre un riego y otro\nPoda: recorta las puntas para que no se abra\nSecado: corta ramas antes de que florezca y cuélgalas boca abajo",
    dato: "Su nombre viene del griego y significa *alegría de la montaña*.",
    fuente: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7765853 (Lombrea et al., IJMS, 2020) · https://extension.psu.edu/herb-garden-plants-oregano · https://plants.ces.ncsu.edu/plants/all/origanum-vulgare/",
    texto: `El orégano de la pizza puede salir de su balcón 🍕

Es resistente, pide poca agua y se puede secar en casa para tener todo el año.

☀️ Pleno sol
💧 Poca agua: dejen secar la tierra entre riegos
✂️ Para secarlo, corten las ramas antes de que florezca

Su nombre viene del griego y significa "alegría de la montaña".

📚 Fuentes: Lombrea y otros, 2020, y Penn State Extension.

¿Quieren saber qué plantas tenemos disponibles? Pregúntennos por mensaje o entren al link en la bio.

#HuertoListo #Orégano #PlantasAromáticas #SantiagoDeChile`,
  },
  {
    id: "aji-cristal", productos: ["aji-amarillo"], nombre: "Ají cristal", cientifico: "Capsicum baccatum", familia: "Solanáceas, la misma del tomate", origen: "Andes de Sudamérica",
    descripcion: "Un *clásico chileno*: se cosecha amarillo y brillante, y tiene un picor que se nota.",
    ficha: "Luz: pleno sol\nRiego: medio, sin encharcar\nLugar: protegido del viento\nVida: una temporada",
    hallazgo: "Pica por la *capsaicina*, que activa en nosotros un receptor del dolor. En 2002 se probó que el mismo receptor, en las aves, casi *no reacciona*.",
    usos: "En fresco: pebre y salsas\nPara guardar: en escabeche\nEn la olla: cazuelas, porotos y guisos",
    precaucion: "lávate las manos después de tocar el fruto y no te toques los ojos.",
    cuidados: "Luz: el lugar más soleado que tengas, sin viento\nRiego: cuando la tierra esté *seca en la superficie*\nAbono: compost o humus cada 3 semanas\nCosecha: seguido, así da más flores y frutos",
    dato: "Las aves comen ají *sin sentir el picor* y dejan sus semillas enteras en otros lugares.",
    fuente: "https://scholars.duke.edu/publication/1003152 (Jordt y Julius, Cell, 2002) · https://www.scientificamerican.com/article/chilis-heat-deters-poor-s/ · https://www.biodiversidadalimentaria.cl/aji/",
    texto: `Para el pebre, nada como el ají de la propia maceta 🌶️

El ají cristal es un clásico chileno: se cosecha amarillo y brillante, y va bien en pebre, escabeche y cazuela.

☀️ Pleno sol y sin viento
💧 Riego cuando la superficie esté seca
✂️ Cosechen seguido para que dé más

¿Sabían que a las aves no les pica? Así ayudan a repartir sus semillas.

📚 Fuente: Jordt y Julius, revista Cell, 2002.

¿Quieren saber qué plantas tenemos disponibles? Pregúntennos por mensaje o entren al link en la bio.

#HuertoListo #AjíCristal #HuertoEnCasa #SantiagoDeChile`,
  },
  {
    id: "boldo", productos: ["boldo"], nombre: "Boldo", cientifico: "Peumus boldus", familia: "Monimiáceas", origen: "Chile, y de ningún otro lugar",
    descripcion: "Árbol *nativo de Chile*, siempre verde y de hojas muy aromáticas. Crece lento y puede vivir en maceta.",
    ficha: "Luz: sol de mañana\nRiego: medio\nTamaño: árbol, crece lento\nVida: muchos años",
    hallazgo: "Su hoja contiene *boldina*, su alcaloide más conocido. En Europa, la agencia de medicamentos reconoce el boldo solo por su *uso tradicional* en la digestión.",
    usos: "Tradición: agüita de una o dos hojas por taza, después de comidas pesadas\nEn la olla: una hoja en guisos y carnes, como el laurel",
    precaucion: "no se recomienda en embarazo, lactancia, menores de 18 años ni con problemas de hígado o vesícula. Si la molestia sigue, consulta a un médico.",
    cuidados: "Luz: lugar luminoso, con *sol de mañana*\nFrío: protégelo de las heladas fuertes los primeros inviernos\nAbono: compost en primavera\nCosecha: hojas maduras de distintas ramas, sin dejar ninguna pelada",
    dato: "Hay boldos *macho* y boldos *hembra*. Solo las hembras dan fruto.",
    fuente: "https://revistas.usal.es/index.php/0211-9714/article/view/6007 (San Martín y Doll, 1998) · https://www.e-lactancia.org/media/papers/Boldo-EMA2009.pdf",
    texto: `Un árbol chileno que cabe en su terraza 🌳

El boldo crece de forma natural solo en Chile. Es siempre verde, muy aromático y puede vivir en maceta.

⛅ Lugar luminoso, con sol de mañana
💧 Riego medio
❄️ Protección de heladas los primeros inviernos

Su agüita es de uso tradicional para la digestión. No se recomienda en embarazo, lactancia, menores de 18 ni con problemas de hígado o vesícula.

📚 Fuentes: San Martín y Doll, 1998, y Agencia Europea de Medicamentos, 2009.

¿Quieren saber qué plantas tenemos disponibles? Pregúntennos por mensaje o entren al link en la bio.

#HuertoListo #Boldo #PlantasNativas #SantiagoDeChile`,
  },
  {
    id: "poroto-verde", productos: ["poroto-verde", "poroto-verde-enredadera"], nombre: "Poroto verde", cientifico: "Phaseolus vulgaris", familia: "Fabáceas, la misma de la arveja", origen: "México y los Andes",
    descripcion: "Crece *rápido* y da vainas tiernas durante varias semanas. Hay plantas bajas y otras que trepan.",
    ficha: "Luz: pleno sol\nRiego: 2 a 3 veces por semana en verano\nSoporte: tutor, si es trepador\nVida: una temporada",
    hallazgo: "Al leer su genoma, en 2014 se confirmó que el poroto se domesticó *dos veces*, por separado: una en Mesoamérica y otra en los Andes.",
    usos: "Simple: salteado o al vapor\nEn frío: ensaladas\nDe la casa: guisos, budín y charquicán",
    precaucion: "cocínalos siempre. Los porotos crudos pueden caer mal.",
    cuidados: "Luz: pleno sol y sin viento\nRiego: profundo y al pie. Si falta agua, *se caen las flores*\nGuía: enrolla las puntas nuevas en el tutor\nCosecha: vainas jóvenes, cada 2 o 3 días",
    dato: "Toma *nitrógeno del aire* con ayuda de bacterias que viven en sus raíces. Por eso mejora la tierra.",
    fuente: "https://pubmed.ncbi.nlm.nih.gov/24908249/ (Schmutz et al., Nature Genetics, 2014) · https://herbaria.plants.ox.ac.uk/bol/plants400/Profiles/OP/Phaseolus",
    texto: `Del macetero a la olla en pocos pasos 🫛

El poroto verde crece rápido y da vainas durante varias semanas. Mientras más cosechan, más produce.

☀️ Pleno sol
💧 Riego profundo, sobre todo cuando está en flor
✂️ Cosechen las vainas jóvenes cada 2 o 3 días

Además mejora la tierra: toma nitrógeno del aire con ayuda de bacterias en sus raíces.

📚 Fuente: Schmutz y otros, Nature Genetics, 2014.

¿Quieren saber qué plantas tenemos disponibles? Pregúntennos por mensaje o entren al link en la bio.

#HuertoListo #PorotoVerde #HuertoEnCasa #SantiagoDeChile`,
  },
  {
    id: "tomillo", productos: ["tomillo", "mini-huerto-tomillo-oregano", "mini-huerto-tomillo-oregano-florcita"], nombre: "Tomillo", cientifico: "Thymus vulgaris", familia: "Lamiáceas, la misma de la menta", origen: "Sur de Europa, de España a Italia",
    descripcion: "Hojas *chiquititas* y aroma grande. Es un clásico de la cocina mediterránea y pide poca atención.",
    ficha: "Luz: pleno sol\nRiego: poco\nTamaño: arbusto bajo\nVida: varios años",
    hallazgo: "Su compuesto más conocido es el *timol*. Una revisión de 2022 lo señala como el principal responsable de la *actividad antioxidante* del tomillo en el laboratorio.",
    usos: "En la olla: guisos, cazuelas y legumbres\nAl horno: pollo, pescado y carnes\nPara untar: mantequilla con hierbas",
    precaucion: "",
    cuidados: "Luz: pleno sol\nRiego: poco. Prefiere la tierra *más bien seca*\nPoda: recorta las puntas para que no se ponga leñoso\nCosecha: antes de que florezca, cuando tiene más aroma",
    dato: "Su nombre se relaciona con el griego *thymos*, que significa coraje o fuerza.",
    fuente: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9147557 (Halat et al., Nutrients, 2022)",
    texto: `Hojas chiquititas, aroma grande: así es el tomillo 🌿

Va bien en legumbres, cazuelas, pollo al horno y mantequilla con hierbas.

☀️ Pleno sol
💧 Poca agua: prefiere la tierra más bien seca
✂️ Recorten las puntas para que no se ponga leñoso

Su nombre se relaciona con una palabra griega que significa coraje.

📚 Fuente: Halat y otros, revista Nutrients, 2022.

¿Quieren saber qué plantas tenemos disponibles? Pregúntennos por mensaje o entren al link en la bio.

#HuertoListo #Tomillo #PlantasAromáticas #SantiagoDeChile`,
  },
  {
    id: "pimenton-amarillo", productos: ["pimenton-amarillo"], nombre: "Pimentón amarillo", cientifico: "Capsicum annuum", familia: "Solanáceas, la misma del tomate", origen: "México, Centro y Sudamérica",
    descripcion: "Frutos *dulces y carnosos* que parten verdes y se ponen amarillos al madurar.",
    ficha: "Luz: pleno sol y calor\nRiego: medio\nMaceta: 10 a 15 litros\nVida: una temporada",
    hallazgo: "Su *vitamina C* aumenta al madurar. Un estudio de 2005 midió 107 mg por cada 100 g en pimentones verdes y 154 mg en los rojos ya maduros.",
    usos: "En crudo: ensaladas y para untar\nEn la sartén: salteados y sofritos\nAl fuego: asado a la parrilla\nAl horno: relleno",
    precaucion: "",
    cuidados: "Luz: el lugar más *cálido y soleado*\nRiego: cuando la tierra de arriba esté seca\nTutor: corto, para sostener el peso de los frutos\nCosecha: con tijera, cuando esté amarillo entero",
    dato: "El pimentón verde no es otra planta: es el *mismo fruto*, cosechado antes de madurar.",
    fuente: "https://pubmed.ncbi.nlm.nih.gov/16019314/ (Int J Food Sci Nutr, 2005) · https://www.ucd.ie/foodandhealth/t4media/PlantFoods%20ISSUE%2010%20Bell%20peppers.pdf",
    texto: `¿Verde o amarillo? Es el mismo pimentón, con más tiempo al sol 💛

Primero sale verde y después se pone amarillo, dulce y carnoso.

☀️ El lugar más cálido y soleado
💧 Riego cuando la tierra de arriba esté seca
🪴 Maceta de 10 a 15 litros, con un tutor corto

Mientras más maduro, más vitamina C tiene.

📚 Fuente: International Journal of Food Sciences and Nutrition, 2005.

¿Quieren saber qué plantas tenemos disponibles? Pregúntennos por mensaje o entren al link en la bio.

#HuertoListo #Pimentón #HuertoEnCasa #SantiagoDeChile`,
  },
  {
    id: "albahaca-genovesa", productos: ["mini-huerto-albahaca"], nombre: "Albahaca genovesa", cientifico: "Ocimum basilicum", familia: "Lamiáceas, la misma de la menta", origen: "Asia tropical",
    descripcion: "La albahaca del *pesto*: hojas grandes, tiernas y muy aromáticas.",
    ficha: "Luz: ventana o terraza con sol\nRiego: medio, siempre al pie\nAbono: suave, cada 2 semanas\nVida: de primavera a otoño",
    hallazgo: "El aroma de la albahaca es una mezcla. El *linalol* aporta lo dulce y floral, y el *eugenol*, el toque que recuerda al clavo de olor.",
    usos: "Pesto: con aceite de oliva, ajo, queso y frutos secos\nEn frío: caprese y ensaladas\nEn caliente: pastas y pizzas, al final de la cocción\nPara tomar: limonada de albahaca",
    precaucion: "",
    cuidados: "Luz: ventana o terraza soleada\nRiego: al pie, y *sin dejar agua en el plato*\nPoda: despunta sobre un par de hojas para que crezca tupida\nFrío: antes del invierno, haz pesto o congela las hojas en aceite",
    dato: "Su nombre viene del griego *basileus*, que significa rey.",
    fuente: "https://link.springer.com/article/10.1007/s10722-024-02170-5 (Bazzicalupo et al., 2024) · https://www.dictionary.com/browse/Basil",
    texto: `Pesto fresco, sin salir a comprar la albahaca 🌿

La albahaca genovesa tiene hojas grandes, tiernas y muy aromáticas.

☀️ Ventana o terraza con sol
💧 Riego al pie, sin agua en el plato
✂️ Corten las puntas seguido para que crezca tupida

Antes del frío, hagan pesto o congelen las hojas en aceite.

📚 Fuente: Bazzicalupo y otros, Genetic Resources and Crop Evolution, 2024.

¿Quieren saber qué plantas tenemos disponibles? Pregúntennos por mensaje o entren al link en la bio.

#HuertoListo #Albahaca #Pesto #SantiagoDeChile`,
  },
  {
    id: "suculentas", productos: ["suculentas"], nombre: "Suculentas", cientifico: "Echeveria y otros géneros", familia: "Crasuláceas, entre otras", origen: "Las echeverias, de Texas a Argentina",
    descripcion: "Guardan agua en sus hojas, así que *casi no piden riego*. Hay de muchas formas y colores.",
    ficha: "Luz: mucha, con algo de sol\nRiego: muy poco\nTierra: que drene bien\nVida: muchos años",
    hallazgo: "Muchas suculentas abren sus *poros de noche* y los cierran de día. Así toman aire cuando está más fresco y *pierden menos agua*.",
    usos: "Decorar: escritorios, ventanas y terrazas\nRegalar: duran mucho y piden poco\nMultiplicar: una hoja sana puede dar otra planta",
    precaucion: "son ornamentales, no se comen. Déjalas lejos de las mascotas.",
    cuidados: "Luz: mucha. Si se estiran, *les falta luz*\nVerano: riega cada 10 a 15 días, con la tierra completamente seca\nInvierno: basta una vez al mes\nPlato: nunca le dejes agua",
    dato: "Las echeverias llevan el apellido de *Atanasio Echeverría*, un dibujante de plantas.",
    fuente: "https://vcbio.science.ru.nl/en/virtuallessons/leaf/succulents · https://plants.ces.ncsu.edu/plants/echeveria/",
    texto: `¿Viajan harto o se les olvida regar? Partan por una suculenta 🪴

Guardan agua en sus hojas, así que aguantan bien entre un riego y otro.

☀️ Mucha luz: si se estiran, les falta
💧 Cada 10 a 15 días en verano y una vez al mes en invierno
🚫 Nunca con agua en el plato

Muchas abren sus poros de noche para no perder agua con el calor del día.

📚 Fuentes: Universidad Radboud y Universidad Estatal de Carolina del Norte.

¿Quieren saber qué plantas tenemos disponibles? Pregúntennos por mensaje o entren al link en la bio.

#HuertoListo #Suculentas #PlantasEnCasa #SantiagoDeChile`,
  },
];
