/* Lee productos y datos de la tienda desde Supabase (los que edita el panel /admin).
   Si la base no responde en 4 s, el sitio usa js/productos.js tal cual. Luego arranca app.js. */
(async () => {
  const URL = "https://nmtdnhdazghegpfmxmyd.supabase.co/rest/v1/";
  const KEY = "sb_publishable_37MCa_IyYBW5gze6TAdE7w_0cxIFftA"; // clave pública: solo lee lo que permiten las reglas
  const leer = ruta => fetch(URL + ruta, { headers: { apikey: KEY }, signal: AbortSignal.timeout(4000) })
    .then(r => r.ok ? r.json() : Promise.reject(new Error("HTTP " + r.status)));
  try {
    const [productos, tienda] = await Promise.all([leer("productos?select=*&order=orden,nombre"), leer("tienda?select=datos")]);
    PRODUCTOS.splice(0, PRODUCTOS.length, ...productos.map(p => ({ ...p, stock: p.cantidad > 0 })));
    if (tienda[0]) Object.assign(CONFIG, tienda[0].datos);
  } catch (e) {
    console.warn("Usando el catálogo local (js/productos.js):", e);
  }
  if (CONFIG.aviso) document.querySelector(".aviso").textContent = CONFIG.aviso;
  const tel = document.querySelector("#link-tel");
  if (tel && /^569\d{8}$/.test(CONFIG.whatsapp)) {
    tel.href = "tel:+" + CONFIG.whatsapp;
    tel.textContent = CONFIG.whatsapp.replace(/^56(9)(\d{4})(\d{4})$/, "+56 $1 $2 $3");
  }
  document.body.append(Object.assign(document.createElement("script"), { src: "js/app.js?v=3" }));
})();
