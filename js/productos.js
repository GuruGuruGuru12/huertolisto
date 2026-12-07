/* =========================================================
   CATÁLOGO HUERTO LISTO
   Edita este archivo para agregar, quitar o cambiar productos.
   - precio: número en pesos chilenos, sin puntos (ej: 2990)
   - imagen: ruta a la foto (ej: "img/productos/tomate.jpg").
             Si la dejas vacía "" se muestra un dibujo por categoría.
   - stock: true = disponible, false = agotado
   - destacado: true = aparece en "Destacados"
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
  { id: "interior", nombre: "Plantas de interior", descripcion: "Para dar vida a tu casa u oficina" },
  { id: "exterior", nombre: "Plantas de exterior", descripcion: "Para jardín, patio y terraza" },
  { id: "almacigos", nombre: "Almácigos", descripcion: "Plantines listos para trasplantar" },
  { id: "aromaticas", nombre: "Hierbas aromáticas", descripcion: "Para la cocina y el jardín" },
  { id: "frutales", nombre: "Frutales", descripcion: "Arbustos y árboles en maceta" },
  { id: "semillas", nombre: "Semillas", descripcion: "Sobres de semillas seleccionadas" },
  { id: "sustratos", nombre: "Sustratos y abonos", descripcion: "Tierra, compost y humus" },
  { id: "maceteros", nombre: "Maceteros", descripcion: "Para patio, terraza y balcón" },
  { id: "herramientas", nombre: "Herramientas", descripcion: "Lo básico para tu huerto" },
  { id: "kits", nombre: "Kits de huerto", descripcion: "Todo listo para empezar" },
];

const PRODUCTOS = [
  { id: "hierba-buena", nombre: "Hierba buena", categoria: "aromaticas", precio: 8500, unidad: "maceta", imagen: "img/productos/hierba-buena.jpg", stock: true, destacado: true,
    descripcion: "Planta de hierba buena frondosa, lista para cosechar. Ideal para infusiones, mojitos, jugos y ensaladas. Prefiere media sombra y riego frecuente, sin encharcar." },

  { id: "monstera", nombre: "Monstera deliciosa", categoria: "interior", precio: 7990, unidad: "maceta 14 cm", imagen: "", stock: true, destacado: true,
    descripcion: "Clásica de interior, de hojas grandes y recortadas. Luz indirecta y riego moderado." },
  { id: "pothos", nombre: "Potus dorado", categoria: "interior", precio: 3990, unidad: "maceta colgante 12 cm", imagen: "", stock: true, destacado: false,
    descripcion: "Muy resistente y fácil de cuidar. Ideal para principiantes y lugares con poca luz." },
  { id: "sansevieria", nombre: "Sansevieria", categoria: "interior", precio: 9990, unidad: "maceta 15 cm", imagen: "", stock: true, destacado: false,
    descripcion: "Purifica el aire y necesita muy poco riego. Tolera poca luz." },
  { id: "lavanda", nombre: "Lavanda", categoria: "exterior", precio: 3490, unidad: "maceta 14 cm", imagen: "", stock: true, destacado: true,
    descripcion: "Aromática y atrae polinizadores. Pleno sol y poco riego." },
  { id: "suculentas", nombre: "Trío de suculentas", categoria: "exterior", precio: 4990, unidad: "3 macetas 8 cm", imagen: "", stock: true, destacado: false,
    descripcion: "Tres suculentas variadas, perfectas para terrazas soleadas." },
  { id: "jazmin", nombre: "Jazmín de leche", categoria: "exterior", precio: 8990, unidad: "bolsa 3 L", imagen: "", stock: false, destacado: false,
    descripcion: "Trepadora de flores blancas muy perfumadas. Ideal para rejas y pérgolas." },

  { id: "tomate-cherry", nombre: "Almácigo de tomate cherry", categoria: "almacigos", precio: 1500, unidad: "bandeja 1 unidad", imagen: "", stock: true, destacado: true,
    descripcion: "Plantín de tomate cherry de 4 a 6 semanas, listo para trasplantar a maceta o huerto. Necesita sol directo." },
  { id: "lechuga", nombre: "Almácigo de lechuga (6 un.)", categoria: "almacigos", precio: 2500, unidad: "bandeja 6 unidades", imagen: "", stock: true, destacado: true,
    descripcion: "Seis plantines de lechuga mixta. Cosecha en 45 a 60 días. Ideal para principiantes." },
  { id: "zapallo-italiano", nombre: "Almácigo de zapallo italiano", categoria: "almacigos", precio: 1500, unidad: "unidad", imagen: "", stock: true, destacado: false,
    descripcion: "Plantín vigoroso de zapallo italiano. Requiere espacio y riego constante." },
  { id: "pimenton", nombre: "Almácigo de pimentón", categoria: "almacigos", precio: 1500, unidad: "unidad", imagen: "", stock: false, destacado: false,
    descripcion: "Plantín de pimentón rojo. Prefiere lugares cálidos y soleados." },

  { id: "albahaca", nombre: "Albahaca", categoria: "aromaticas", precio: 2990, unidad: "maceta 12 cm", imagen: "", stock: true, destacado: true,
    descripcion: "Albahaca genovesa en maceta. Perfecta para pesto y ensaladas." },
  { id: "romero", nombre: "Romero", categoria: "aromaticas", precio: 2990, unidad: "maceta 12 cm", imagen: "", stock: true, destacado: false,
    descripcion: "Romero rastrero, resistente y de bajo riego." },
  { id: "menta", nombre: "Menta", categoria: "aromaticas", precio: 2490, unidad: "maceta 10 cm", imagen: "", stock: true, destacado: false,
    descripcion: "Menta fresca para infusiones y tragos. Crece rápido: mejor en maceta propia." },
  { id: "cilantro", nombre: "Cilantro", categoria: "aromaticas", precio: 2490, unidad: "maceta 10 cm", imagen: "", stock: true, destacado: false,
    descripcion: "Cilantro listo para cosechar. Riego frecuente y media sombra en verano." },

  { id: "frutilla", nombre: "Planta de frutilla", categoria: "frutales", precio: 3490, unidad: "maceta 14 cm", imagen: "", stock: true, destacado: true,
    descripcion: "Frutilla productiva, ideal para maceteros colgantes y jardineras." },
  { id: "arandano", nombre: "Arándano", categoria: "frutales", precio: 8990, unidad: "bolsa 3 L", imagen: "", stock: true, destacado: false,
    descripcion: "Arbusto de arándano de 2 años. Necesita sustrato ácido." },
  { id: "limonero", nombre: "Limonero en maceta", categoria: "frutales", precio: 19990, unidad: "bolsa 10 L", imagen: "", stock: true, destacado: false,
    descripcion: "Limonero injertado, apto para maceta grande o plantar en tierra." },

  { id: "semillas-tomate", nombre: "Semillas de tomate", categoria: "semillas", precio: 1290, unidad: "sobre", imagen: "", stock: true, destacado: false,
    descripcion: "Sobre de semillas de tomate. Siembra en almácigo de agosto a octubre." },
  { id: "semillas-mix", nombre: "Mix de semillas de hortalizas", categoria: "semillas", precio: 4990, unidad: "pack 5 sobres", imagen: "", stock: true, destacado: false,
    descripcion: "Lechuga, zanahoria, rabanito, acelga y cilantro. Con instrucciones de siembra." },

  { id: "tierra-hoja", nombre: "Tierra de hoja", categoria: "sustratos", precio: 3990, unidad: "saco 25 L", imagen: "", stock: true, destacado: false,
    descripcion: "Tierra de hoja harneada, lista para maceteros y jardineras." },
  { id: "compost", nombre: "Compost orgánico", categoria: "sustratos", precio: 4490, unidad: "saco 20 L", imagen: "", stock: true, destacado: false,
    descripcion: "Compost maduro para mejorar la tierra del huerto." },
  { id: "humus", nombre: "Humus de lombriz", categoria: "sustratos", precio: 4990, unidad: "saco 5 kg", imagen: "", stock: true, destacado: true,
    descripcion: "Abono 100% natural. Mezclar 1 parte de humus por 3 de tierra." },

  { id: "macetero-greca", nombre: "Macetero de greda", categoria: "maceteros", precio: 3990, unidad: "20 cm", imagen: "", stock: true, destacado: false,
    descripcion: "Macetero de greda con plato. También disponible en otros tamaños, consulta." },
  { id: "jardinera", nombre: "Jardinera rectangular", categoria: "maceteros", precio: 6990, unidad: "60 cm", imagen: "", stock: true, destacado: false,
    descripcion: "Jardinera plástica resistente al sol, ideal para balcones." },
  { id: "bolsa-cultivo", nombre: "Bolsa de cultivo textil", categoria: "maceteros", precio: 2990, unidad: "15 L", imagen: "", stock: true, destacado: false,
    descripcion: "Bolsa de geotextil que favorece el drenaje y la aireación de raíces." },

  { id: "kit-herramientas", nombre: "Set de herramientas de mano", categoria: "herramientas", precio: 7990, unidad: "3 piezas", imagen: "", stock: true, destacado: false,
    descripcion: "Pala, trasplantador y rastrillo de mano." },
  { id: "pulverizador", nombre: "Pulverizador 1 L", categoria: "herramientas", precio: 2990, unidad: "unidad", imagen: "", stock: true, destacado: false,
    descripcion: "Pulverizador manual para riego fino y aplicación de bioinsumos." },

  { id: "kit-balcon", nombre: "Kit Huerto Balcón", categoria: "kits", precio: 19990, unidad: "kit", imagen: "", stock: true, destacado: true,
    descripcion: "Jardinera de 60 cm, tierra de hoja, humus y 6 almácigos a elección. Todo listo para armar tu primer huerto." },
  { id: "kit-aromaticas", nombre: "Kit Aromáticas de cocina", categoria: "kits", precio: 14990, unidad: "kit", imagen: "", stock: true, destacado: false,
    descripcion: "Albahaca, romero, menta y cilantro con sus maceteros. Un regalo perfecto." },
];
