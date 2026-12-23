# Sitio Huerto Listo (huertolisto.cl)

Sitio catálogo estático (HTML, CSS y JavaScript, sin servidor ni base de datos). No tiene pago en línea: el cliente arma una "lista de consulta" y la envía por WhatsApp.

## Qué editar
- `js/productos.js`
  - `CONFIG`: número de WhatsApp (formato 569XXXXXXXX), correo, Instagram, Facebook, TikTok, horario, dirección de venta presencial y mapa.
  - `CATEGORIAS`: categorías del catálogo.
  - `PRODUCTOS`: nombre, categoría, precio, formato, foto, stock, destacado, íconos, descripción, usos culinarios y medicinales, y cuidados por etapa.
- Fotos: guárdalas en `img/productos/` (verticales 3:4, idealmente 900x1200 px en .jpg) y pon la ruta en `imagen`, por ejemplo `"img/productos/albahaca.jpg"`. Sin foto se muestra un dibujo por categoría.

## Publicar en Vercel (huertolisto.cl)
1. En Vercel: Add New > Project > importa este repositorio. Framework Preset: "Other". No requiere comando de build.
2. En el proyecto: Settings > Domains > agrega `huertolisto.cl` y `www.huertolisto.cl`.
3. Si el dominio ya está en Vercel, queda conectado de inmediato. Cada cambio que se suba a `main` se publica solo.

Proyecto Vercel: `huertolisto1`, conectado a este repositorio (rama `main`).

## Panel de administración (huertolisto.cl/admin)
- Datos en Supabase, proyecto "Huerto Listo" (`nmtdnhdazghegpfmxmyd`). Tablas: `productos`, `tienda` (una fila con los textos), `pedidos`, `pedido_cambios` (historial), `admins` (correos que pueden entrar). Fotos en el bucket `productos`.
- El sitio lee productos y textos desde Supabase (`js/datos.js`). Si la base no responde, usa `js/productos.js`, que queda como respaldo y ya no es la fuente principal.
- Pedidos y ventas se registran solo con las funciones `guardar_pedido` y `cambiar_estado`: calculan el total, descuentan el stock y lo devuelven al cancelar, y anotan el historial.
- Se entra con correo y contraseña. Agregar otro administrador: (1) en Supabase > SQL Editor: `insert into admins values ('correo@ejemplo.cl');` (2) en Authentication > Users > Add user > Create new user, con ese correo, una contraseña temporal y "Auto Confirm User" marcado. Cada uno la cambia en el panel con "Cambiar contraseña".
- La dirección de venta presencial y el mapa se ocultan en el sitio mientras la dirección esté vacía o diga "por definir". Se editan en la pestaña Tienda.
- Una venta presencial nueva puede corregir el stock: si figura menos de lo vendido, el panel pide confirmar y lo sube antes de registrar.
- Al cambiar `js/admin.js` o `css/admin.css`, sube el número `?v=` en `admin.html` para que el navegador no use la copia vieja.

## Posts de Instagram (pestaña Posts del panel)
- Cada martes y viernes toca una planta. El panel arma 7 láminas (1080x1440) y el texto; se descargan o comparten y se suben a mano. Al tocar "Marcar como publicado" pasa la siguiente, y al terminar todas vuelve a la que lleva más tiempo sin salir.
- Textos base y fuentes: `js/posts-contenido.js`. Diseño de las láminas, calendario y pestaña: `js/posts.js`. Letras: `fonts/`.
- Lo que se edita en el panel se guarda en la tabla `posts` de Supabase (solo administradores) y manda sobre los textos base.
- Un producto nuevo aparece solo en el calendario como "Le faltan textos" hasta completar su ciencia y su dato curioso. Un producto oculto no sale.
- Cuidados básicos y Cuidados llevan un ícono por línea, escrito así: `sol: le encanta el sol`. Los nombres de los íconos salen en el panel y se dibujan en `ICONOS` (`js/posts.js`).
- Prueba: `node pruebas/posts.test.js`.
- Al cambiar `js/posts.js` o `js/posts-contenido.js`, sube su `?v=` en `admin.html`.
