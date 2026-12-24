# Sitio Huerto Listo (huertolisto.cl)

Sitio catálogo estático (HTML, CSS y JavaScript, sin servidor ni base de datos). No tiene pago en línea: el cliente arma una "lista de consulta" y la envía por WhatsApp.

## Qué editar
- `js/productos.js`
  - `CONFIG`: número de WhatsApp (formato 569XXXXXXXX), correo, Instagram, Facebook, TikTok, horario, dirección de venta presencial y mapa.
  - `CATEGORIAS`: categorías del catálogo.
  - `PRODUCTOS`: nombre, categoría, precio, formato, foto, stock, destacado, íconos, descripción, usos culinarios y medicinales, y cuidados por etapa.
- Fotos: guárdalas en `img/productos/` (verticales 3:4, idealmente 900x1200 px en .jpg) y pon la ruta en `imagen`, por ejemplo `"img/productos/albahaca.jpg"`. Sin foto se muestra un dibujo por categoría. Para que carguen rápido en las tarjetas, agrega también una copia de 600 px de ancho en `img/productos/600/`, con el mismo nombre y en .webp; si falta, se usa la original. El panel crea ambas versiones solo.

## Publicar en Vercel (huertolisto.cl)
1. En Vercel: Add New > Project > importa este repositorio. Framework Preset: "Other". No requiere comando de build.
2. En el proyecto: Settings > Domains > agrega `huertolisto.cl` y `www.huertolisto.cl`.
3. Si el dominio ya está en Vercel, queda conectado de inmediato. Cada cambio que se suba a `main` se publica solo.

Proyecto Vercel: `huertolisto1`, conectado a este repositorio (rama `main`).

## Panel de administración (huertolisto.cl/admin)
- Datos en Supabase, proyecto "Huerto Listo" (`nmtdnhdazghegpfmxmyd`). Tablas: `gastos` y `finanzas` (ver más abajo), `productos`, `tienda` (una fila con los textos), `pedidos`, `pedido_cambios` (historial), `admins` (correos que pueden entrar). Fotos en el bucket `productos`.
- El sitio lee productos y textos desde Supabase (`js/datos.js`). Si la base no responde, usa `js/productos.js`, que queda como respaldo y ya no es la fuente principal.
- Pedidos y ventas se registran solo con las funciones `guardar_pedido` y `cambiar_estado`: calculan el total, descuentan el stock y lo devuelven al cancelar, y anotan el historial.
- Se entra con correo y contraseña. Agregar otro administrador: (1) en Supabase > SQL Editor: `insert into admins values ('correo@ejemplo.cl');` (2) en Authentication > Users > Add user > Create new user, con ese correo, una contraseña temporal y "Auto Confirm User" marcado. Cada uno la cambia en el panel con "Cambiar contraseña".
- La dirección de venta presencial y el mapa se ocultan en el sitio mientras la dirección esté vacía o diga "por definir". Se editan en la pestaña Tienda.
- Una venta presencial nueva puede corregir el stock: si figura menos de lo vendido, el panel pide confirmar y lo sube antes de registrar.
- Al cambiar `js/admin.js` o `css/admin.css`, sube el número `?v=` en `admin.html` para que el navegador no use la copia vieja.

## Gastos y Google Sheets
- Pestaña Gastos del panel: compras, boletas y otros ingresos, con el resumen del mes. Las ventas de Pedidos en estado Pagado o Entregado se suman solas, en el mes en que se crearon. "Otro ingreso" es solo para ventas que no están en Pedidos; anotar una misma venta en ambos lados la cuenta dos veces.
- Base de datos: `supabase/gastos.sql` (se puede correr de nuevo sin perder datos). Solo los administradores leen `gastos`, `finanzas` e `ingresos`.
- Los costos no van en `productos`, porque esa tabla la lee cualquiera desde el sitio. El margen usa un porcentaje estimado que se cambia en Gastos.
- La función `supabase/functions/hoja` entrega los datos a Google Sheets como CSV. Se despliega sin verificar JWT (`supabase functions deploy hoja --no-verify-jwt`): la protege la clave de `finanzas`, que se copia y se cambia desde el panel.
- El panel es la fuente y la hoja solo lee. El botón "Actualizar Google Sheets" llama al Apps Script de la hoja, que cambia la fecha de `Configuracion!B21` y con eso Google vuelve a pedir los datos.
- El repositorio es público: no subas montos, la clave ni la dirección del Apps Script.
