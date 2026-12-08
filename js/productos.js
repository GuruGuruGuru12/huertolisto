/* =========================================================
   CATÁLOGO HUERTO LISTO
   Edita este archivo para agregar, quitar o cambiar productos.
   - precio: número en pesos chilenos, sin puntos (ej: 5000)
   - imagen: ruta a la foto (ej: "img/productos/romero.jpg"), idealmente vertical 3:4.
   - stock: true = disponible, false = agotado
   - destacado: true = aparece en "Productos destacados"
   - iconos: íconos pequeños de la tarjeta. Opciones:
       "sol" (pleno sol), "semisombra", "riego-bajo", "riego-medio", "riego-alto",
       "culinaria", "medicinal", "ornamental", "perenne", "anual", "autorriego", "polinizadores"
   - culinario / medicinal: lista de usos (puede quedar vacía [])
   - cuidados: tres etapas, cada una con su texto
   ========================================================= */

const CONFIG = {
  whatsapp: "56948531208",          // formato 569XXXXXXXX, sin + ni espacios
  email: "contacto@huertolisto.cl",
  instagram: "huerto_listo",        // usuario de Instagram sin @
  ciudad: "Santiago, Chile",
  horario: "Lunes a sábado, 10:00 a 19:00",
  direccionVentaPresencial: "Feria / punto de venta (por definir)",
  diasDespacho: "miércoles y sábado",  // <-- días de despacho reales
  facebook: "",                     // <-- URL de Facebook (vacío = se oculta)
  tiktok: "",                       // <-- usuario de TikTok sin @ (vacío = se oculta)
  // Mapa: busca tu punto en Google Maps > Compartir > Insertar mapa, y pega aquí la URL del src
  mapa: "https://www.google.com/maps?q=Santiago,+Chile&output=embed",
};

const CATEGORIAS = [
  { id: "aromaticas", nombre: "Hierbas aromáticas", descripcion: "Sabor y aroma para tu cocina" },
  { id: "hortalizas", nombre: "Hortalizas", descripcion: "Tomates, pimentones, ajíes y porotos" },
  { id: "mini-huertos", nombre: "Mini huertos", descripcion: "Varias plantas listas en un solo contenedor" },
  { id: "medicinales", nombre: "Plantas medicinales", descripcion: "Para infusiones tradicionales" },
  { id: "suculentas", nombre: "Suculentas", descripcion: "Decorativas y de muy bajo riego" },
];

/* Etapas de cuidado (títulos que se muestran en la ficha) */
const ETAPAS = ["Recién llegada (primeras 2 semanas)", "Crecimiento", "Madurez y cosecha"];

const PRODUCTOS = [
  {
    id: "hierba-buena", nombre: "Hierba buena", categoria: "aromaticas", precio: 8500,
    unidad: "Planta adulta en maceta", imagen: "img/productos/hierba-buena.jpg", stock: true, destacado: true,
    iconos: ["semisombra", "riego-alto", "culinaria", "medicinal", "perenne"],
    descripcion: "Planta de hierba buena frondosa y lista para cosechar. Aroma fresco y dulce, ideal para tener a mano en la cocina o la terraza.",
    culinario: ["Infusiones frías y calientes", "Mojitos, limonadas y jugos", "Ensaladas, tabule y salsas de yogur", "Postres con frutas y chocolate"],
    medicinal: ["En infusión, uso tradicional para aliviar la digestión pesada y la hinchazón", "Su aroma refresca y ayuda a despejar la nariz"],
    cuidados: [
      "Ubícala con luz abundante pero sin sol fuerte de tarde. Riega cuando la superficie de la tierra se vea seca; no la dejes secarse por completo.",
      "Crece rápido y se expande: si quieres que tupa, corta las puntas cada 2 a 3 semanas. Abona con humus de lombriz una vez al mes en primavera y verano.",
      "Cosecha ramas desde arriba, sin quitar más de un tercio de la planta. Si florece, corta las flores para que siga dando hojas. En invierno puede perder hojas y rebrota en primavera."
    ],
  },
  {
    id: "hierba-buena-autorriego", nombre: "Hierba buena en maceta autorregante", categoria: "aromaticas", precio: 5000,
    unidad: "Planta en crecimiento, maceta autorregante", imagen: "img/productos/hierba-buena-autoregante.jpg", stock: true, destacado: true,
    iconos: ["semisombra", "riego-alto", "autorriego", "culinaria", "medicinal", "perenne"],
    descripcion: "Hierba buena joven en maceta autorregante: tiene un depósito de agua en la base que mantiene la tierra húmeda por más días. Perfecta si viajas o se te olvida regar.",
    culinario: ["Infusiones frías y calientes", "Mojitos, limonadas y jugos", "Ensaladas y salsas frescas"],
    medicinal: ["En infusión, uso tradicional para la digestión y el malestar estomacal"],
    cuidados: [
      "Llena el depósito de la maceta y déjala con luz indirecta abundante. Revisa el nivel de agua cada 3 o 4 días.",
      "Está en pleno crecimiento: mantén el depósito con agua y despunta los tallos más largos para que se ramifique. Abono suave cada mes.",
      "Cuando esté frondosa, cosecha seguido desde las puntas. Si las raíces salen por abajo, trasplántala a una maceta más grande."
    ],
  },
  {
    id: "albahaca-morada", nombre: "Albahaca morada", categoria: "aromaticas", precio: 5000,
    unidad: "Maceta con plato", imagen: "img/productos/albahaca-morada.jpg", stock: true, destacado: true,
    iconos: ["sol", "riego-medio", "culinaria", "medicinal", "anual"],
    descripcion: "Albahaca de hojas color púrpura, con aroma intenso y un toque especiado. Tan bonita como sabrosa: decora la mesa y la cocina.",
    culinario: ["Ensaladas y caprese (aporta color)", "Pesto morado y aceites aromatizados", "Pastas, pizzas y salsas de tomate", "Vinagres y limonadas"],
    medicinal: ["En infusión, uso tradicional como digestiva y para aliviar gases"],
    cuidados: [
      "Necesita mucha luz: ventana soleada o terraza con al menos 5 horas de sol. Riega al pie, sin mojar las hojas, cuando la tierra superficial esté seca.",
      "Corta la punta de cada tallo sobre un par de hojas para que se ramifique. Protégela del frío y del viento: bajo 10 °C sufre.",
      "Cosecha hojas desde arriba y corta los botones florales apenas aparezcan para alargar su vida. Es de temporada cálida: dura de primavera a otoño."
    ],
  },
  {
    id: "romero", nombre: "Romero", categoria: "aromaticas", precio: 5000,
    unidad: "Maceta con plato", imagen: "img/productos/romero.jpg", stock: true, destacado: false,
    iconos: ["sol", "riego-bajo", "culinaria", "medicinal", "perenne", "polinizadores"],
    descripcion: "Romero erguido y aromático, muy resistente. Vive muchos años y sus flores celestes atraen abejas.",
    culinario: ["Carnes asadas, pollo y cordero", "Papas y verduras al horno", "Panes, focaccias y aceites aromatizados", "Marinadas y sal de romero"],
    medicinal: ["En infusión, uso tradicional como tónico y digestivo", "Su aceite se usa tradicionalmente en friegas para dolores musculares"],
    cuidados: [
      "Déjalo a pleno sol. Riega solo cuando la tierra esté seca a 2 cm de profundidad; vacía el plato después de regar para que no se pudran las raíces.",
      "Poca agua y nada de abono en exceso: así concentra más aroma. Pódalo ligeramente después de la floración para mantenerlo compacto.",
      "Cosecha ramitas durante todo el año, sin cortar la parte leñosa. En invierno riega aún menos."
    ],
  },
  {
    id: "tomillo", nombre: "Tomillo", categoria: "aromaticas", precio: 5000,
    unidad: "Maceta autorregante", imagen: "img/productos/tomillo.jpg", stock: true, destacado: true,
    iconos: ["sol", "riego-bajo", "autorriego", "culinaria", "medicinal", "perenne"],
    descripcion: "Tomillo frondoso de hojas pequeñas y aroma intenso, en maceta autorregante. Un clásico de la cocina mediterránea, fácil de mantener.",
    culinario: ["Guisos, cazuelas y legumbres", "Pollo, pescado y carnes al horno", "Salsas de tomate y estofados", "Mantequillas y aceites de hierbas"],
    medicinal: ["En infusión, uso tradicional para aliviar la tos y la congestión", "Gárgaras tradicionales para la garganta irritada"],
    cuidados: [
      "Pleno sol. Como es una maceta autorregante, llena el depósito solo hasta la mitad: el tomillo prefiere la tierra más bien seca.",
      "Deja que el depósito se vacíe por completo antes de volver a llenarlo. Recorta las puntas para que no se ponga leñoso.",
      "Cosecha ramitas antes de la floración, cuando tienen más aroma. Después de florecer, pódalo un tercio para renovarlo."
    ],
  },
  {
    id: "oregano", nombre: "Orégano", categoria: "aromaticas", precio: 4000,
    unidad: "Maceta básica", imagen: "img/productos/oregano.jpg", stock: true, destacado: false,
    iconos: ["sol", "riego-bajo", "culinaria", "medicinal", "perenne", "polinizadores"],
    descripcion: "Orégano en maceta, listo para cosechar. Fresco tiene un sabor suave; seco se intensifica. Muy resistente y perenne.",
    culinario: ["Pizzas, pastas y salsas de tomate", "Empanadas, pino y carnes", "Ensaladas y aliños con aceite de oliva", "Secado para guardar todo el año"],
    medicinal: ["En infusión, uso tradicional para la digestión y como apoyo en resfríos"],
    cuidados: [
      "Ubícalo a pleno sol. Riega moderadamente y deja secar la tierra entre riegos.",
      "Recorta las puntas para que se ramifique y no se abra. Con poca agua y mucho sol gana más sabor.",
      "Corta ramas justo antes de que florezca y cuélgalas boca abajo en un lugar seco para secarlas. Pódalo a ras al final del otoño y rebrota en primavera."
    ],
  },
  {
    id: "boldo", nombre: "Boldo", categoria: "medicinales", precio: 10000,
    unidad: "Maceta autorregante grande", imagen: "img/productos/boldo.jpg", stock: true, destacado: true,
    iconos: ["semisombra", "riego-medio", "autorriego", "medicinal", "culinaria", "perenne"],
    descripcion: "Boldo, árbol nativo de Chile, en maceta autorregante grande. De hojas aromáticas y siempre verdes, ideal para tener tu propia planta para agüitas.",
    culinario: ["Una hoja aromatiza guisos y carnes como el laurel (en pequeña cantidad)"],
    medicinal: ["En infusión (1 o 2 hojas por taza), uso tradicional chileno para el malestar estomacal y la digestión pesada", "Precaución: no se recomienda en embarazo, lactancia, niños ni en personas con problemas de hígado o vesícula. Úsalo por periodos cortos."],
    cuidados: [
      "Lugar luminoso con sol de mañana. Mantén el depósito con agua y protégelo de heladas fuertes los primeros inviernos.",
      "Crece lento: abónalo con compost en primavera. Puedes podarlo levemente para darle forma.",
      "Cosecha hojas maduras de distintas ramas, sin desnudar ninguna. Con los años puede pasarse a una maceta mayor o al jardín."
    ],
  },
  {
    id: "tomate-cal-ace", nombre: "Tomate tradicional Cal Ace", categoria: "hortalizas", precio: 5000,
    unidad: "Planta en maceta", imagen: "img/productos/tomate-cal-ace.jpg", stock: true, destacado: true,
    iconos: ["sol", "riego-alto", "culinaria", "anual"],
    descripcion: "Planta de tomate variedad Cal Ace: da frutos grandes, firmes y carnosos, de sabor tradicional. Crecimiento compacto, buena para maceta grande o huerto.",
    culinario: ["Ensalada chilena y a la chilena con cebolla", "Salsas, sofritos y conservas", "Rellenos, al horno o en sándwich"],
    medicinal: ["Sus frutos aportan licopeno y vitamina C (alimento, no tratamiento)", "Precaución: las hojas y tallos no son comestibles"],
    cuidados: [
      "Trasplántala a una maceta de al menos 20 litros o al huerto, enterrando un poco más el tallo. Mínimo 6 horas de sol. Riega profundo y al pie.",
      "Pon un tutor y amárrala a medida que crece. Quita los brotes que salen entre el tallo y las hojas (chupones). Abona con compost cada 3 semanas.",
      "Riega de forma pareja para evitar que los frutos se partan. Cosecha cuando estén rojos y firmes: de 70 a 80 días desde el trasplante."
    ],
  },
  {
    id: "pimenton-amarillo", nombre: "Pimentón amarillo", categoria: "hortalizas", precio: 6000,
    unidad: "Planta en maceta", imagen: "img/productos/pimenton-amarillo.jpg", stock: true, destacado: false,
    iconos: ["sol", "riego-medio", "culinaria", "anual"],
    descripcion: "Planta de pimentón amarillo ya con flores. Da frutos dulces y carnosos que pasan de verde a amarillo intenso al madurar.",
    culinario: ["Ensaladas y crudités", "Salteados, sofritos y pino", "Asados a la parrilla o rellenos al horno"],
    medicinal: ["Muy rico en vitamina C, especialmente cuando está maduro (alimento, no tratamiento)"],
    cuidados: [
      "Trasplanta a una maceta de 10 a 15 litros en el lugar más cálido y soleado. Riega cuando la tierra superficial esté seca.",
      "Pon un tutor corto para sostener el peso de los frutos. Abona cada 3 semanas; evita el exceso de nitrógeno, que da muchas hojas y poca fruta.",
      "Cosecha cuando el fruto esté totalmente amarillo, cortándolo con tijera. Si lo cosechas verde, la planta produce más."
    ],
  },
  {
    id: "aji-amarillo", nombre: "Mini huerto ají amarillo (cristal)", categoria: "hortalizas", precio: 8000,
    unidad: "Maceta con varias plantas", imagen: "img/productos/aji-amarillo.jpg", stock: true, destacado: false,
    iconos: ["sol", "riego-medio", "culinaria", "anual"],
    descripcion: "Maceta con plantas de ají cristal, de frutos amarillo pálido y picor medio. Un clásico chileno para tener tu propio ají fresco.",
    culinario: ["Pebre y salsas", "Ají en escabeche o en conserva", "Cazuelas, porotos y guisos", "Ají seco molido (cacho de cabra o cristal)"],
    medicinal: ["Contiene capsaicina y vitamina C (alimento, no tratamiento). Lava tus manos después de manipular el fruto."],
    cuidados: [
      "Sol pleno y lugar protegido del viento. Riega cuando la tierra esté seca en la superficie, sin encharcar.",
      "Si quieres plantas más grandes, sepáralas en macetas individuales o al huerto. Abona cada 3 semanas con compost o humus.",
      "Cosecha los ajíes cuando estén amarillos y brillantes. Mientras más cosechas, más flores y frutos da."
    ],
  },
  {
    id: "poroto-verde", nombre: "Huerto poroto verde", categoria: "hortalizas", precio: 16000,
    unidad: "Macetero cuadrado grande", imagen: "img/productos/poroto-verde.jpg", stock: true, destacado: true,
    iconos: ["sol", "riego-medio", "culinaria", "anual"],
    descripcion: "Macetero grande con varias plantas de poroto verde en crecimiento. Producen vainas tiernas durante varias semanas, y mejoran la tierra.",
    culinario: ["Porotos verdes salteados o al vapor", "Ensaladas tibias y de vainitas", "Guisos, budín y charquicán"],
    medicinal: ["Las vainas aportan fibra, folatos y vitamina K (alimento, no tratamiento)"],
    cuidados: [
      "Pleno sol. Riega profundo 2 o 3 veces por semana en verano, siempre al pie y sin mojar las hojas.",
      "Si alguna guía se alarga, dale un soporte. Mantén la tierra húmeda en floración: si le falta agua, se caen las flores.",
      "Cosecha las vainas jóvenes, antes de que se marquen los granos, cada 2 o 3 días. Mientras más cosechas, más produce."
    ],
  },
  {
    id: "poroto-verde-enredadera", nombre: "Huerto poroto verde enredadera con tutor", categoria: "hortalizas", precio: 16000,
    unidad: "Maceta con estructura de tutor", imagen: "img/productos/poroto-verde-enredadera.jpg", stock: true, destacado: false,
    iconos: ["sol", "riego-medio", "culinaria", "anual", "polinizadores"],
    descripcion: "Poroto verde trepador con su propio tutor instalado. Crece hacia arriba, ocupa poco espacio en el suelo y es ideal para balcones.",
    culinario: ["Porotos verdes salteados o al vapor", "Ensaladas de vainitas", "Guisos, budín y charquicán"],
    medicinal: ["Las vainas aportan fibra, folatos y vitamina K (alimento, no tratamiento)"],
    cuidados: [
      "Pleno sol y lugar protegido del viento. Riega profundo al pie; la maceta no debe secarse por completo.",
      "Guía las puntas nuevas alrededor del tutor. Puedes agregar hilos o una malla si crece más que la estructura.",
      "Cosecha vainas tiernas cada 2 o 3 días. Al terminar la temporada, corta la planta y deja la raíz en la tierra: aporta nitrógeno."
    ],
  },
  {
    id: "mini-huerto-albahaca", nombre: "Mini huerto de albahaca", categoria: "mini-huertos", precio: 6000,
    unidad: "Jardinera con varias plantas", imagen: "img/productos/mini-huerto-albahaca.jpg", stock: true, destacado: false,
    iconos: ["sol", "riego-medio", "culinaria", "medicinal", "anual"],
    descripcion: "Jardinera con varias plantas de albahaca genovesa de hoja grande. Suficiente albahaca para tus ensaladas y pestos de toda la temporada.",
    culinario: ["Pesto genovés", "Caprese y ensaladas", "Pastas, pizzas y salsas de tomate", "Limonada de albahaca"],
    medicinal: ["En infusión, uso tradicional como digestiva y relajante suave"],
    cuidados: [
      "Ventana o terraza soleada. Riega al pie cuando la tierra superficial esté seca; no la dejes en un plato con agua.",
      "Despunta cada planta sobre un par de hojas para que crezcan tupidas. Abono líquido suave cada 2 semanas.",
      "Cosecha seguido desde las puntas y corta las flores. Antes del frío, haz pesto o congela las hojas en aceite."
    ],
  },
  {
    id: "mini-huerto-tomillo-oregano", nombre: "Mini huerto tomillo y orégano", categoria: "mini-huertos", precio: 8000,
    unidad: "Macetero de tela con costura decorativa", imagen: "img/productos/mini-huerto-tomillo-oregano.jpg", stock: true, destacado: true,
    iconos: ["sol", "riego-bajo", "culinaria", "medicinal", "perenne"],
    descripcion: "Dúo de aromáticas en macetero de tela: tomillo y orégano juntos, dos hierbas que comparten cuidados. Un regalo bonito y útil.",
    culinario: ["Mezcla de hierbas para pizzas, pastas y carnes", "Guisos, legumbres y estofados", "Aceites y sales aromatizadas"],
    medicinal: ["En infusión, uso tradicional para la tos y la digestión"],
    cuidados: [
      "Pleno sol. El macetero de tela drena muy bien: riega cuando la tierra esté seca a 2 cm, de preferencia en la mañana.",
      "Recorta las puntas de ambas plantas para que ninguna tape a la otra. No necesitan mucho abono.",
      "Cosecha antes de la floración para más aroma. Pódalas un tercio al final del verano para renovarlas."
    ],
  },
  {
    id: "mini-huerto-tomillo-oregano-florcita", nombre: "Mini huerto tomillo, orégano y florcita", categoria: "mini-huertos", precio: 8000,
    unidad: "Bolsa de cultivo con tela de drenaje", imagen: "img/productos/mini-huerto-tomillo-oregano-florcita.jpg", stock: true, destacado: false,
    iconos: ["sol", "riego-bajo", "culinaria", "medicinal", "perenne", "polinizadores"],
    descripcion: "Bolsa de cultivo de tela con asa que combina tomillo, orégano y una planta florida. La tela de drenaje evita el exceso de agua y airea las raíces.",
    culinario: ["Mezcla de hierbas para pizzas, pastas y carnes", "Guisos, legumbres y estofados", "Aliños y aceites aromatizados"],
    medicinal: ["En infusión, uso tradicional del tomillo y el orégano para la tos y la digestión"],
    cuidados: [
      "Pleno sol o mucha luz. Riega cuando la tierra esté seca a 2 cm; la tela se seca más rápido que una maceta plástica.",
      "Recorta las puntas para mantener el conjunto compacto y retira las flores secas para que siga floreciendo.",
      "Cosecha tomillo y orégano antes de su floración. Si se seca rápido en verano, coloca la bolsa sobre un plato."
    ],
  },
  {
    id: "suculentas", nombre: "Suculentas variedades", categoria: "suculentas", precio: 3500,
    unidad: "Maceta con mezcla de suculentas (precio por maceta)", imagen: "img/productos/suculentas.jpg", stock: true, destacado: false,
    iconos: ["sol", "riego-bajo", "ornamental", "perenne"],
    descripcion: "Macetas con mezclas de suculentas de distintas formas y colores. Decorativas, casi sin mantención y perfectas para regalar.",
    culinario: [],
    medicinal: ["Planta ornamental: no es para consumo. Mantenla fuera del alcance de mascotas."],
    cuidados: [
      "Lugar con mucha luz y algo de sol directo. No las riegues la primera semana para que se adapten.",
      "Riega solo cuando la tierra esté completamente seca: cada 10 a 15 días en verano y una vez al mes en invierno. Nunca dejes agua en el plato.",
      "Si se estiran, les falta luz. Puedes reproducirlas poniendo una hoja sana sobre tierra seca hasta que eche raíces."
    ],
  },
];
