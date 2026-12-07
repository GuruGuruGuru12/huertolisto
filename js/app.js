(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clp = n => "$" + Math.round(n).toLocaleString("es-CL");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const catNombre = id => (CATEGORIAS.find(c => c.id === id) || {}).nombre || "";
  const waLink = texto => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`;

  const ICONO_WA = `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3z"/></svg>`;

  /* ---------- Ilustraciones por categoría (se usan si no hay foto) ---------- */
  const V = "#163a24";
  const ICONOS = {
    interior: `<path d="M32 46V24"/><path d="M32 30c-10-2-16-10-14-18 9 1 15 8 14 18z"/><path d="M32 36c9-1 15-8 14-17-9 0-14 7-14 17z"/><path d="M33 24c-3-4-8-8-12-7"/><path d="M20 46h24l-3 12H23z"/>`,
    exterior: `<circle cx="32" cy="20" r="6"/><path d="M32 8v-2M32 34v-2M20 20h-2M46 20h-2M24 12l-1-1M41 29l-1-1M24 28l-1 1M41 11l-1 1"/><path d="M32 58V40"/><path d="M32 46c-6 0-10-4-10-9 6 0 10 4 10 9zM32 44c6 0 10-4 10-9-6 0-10 4-10 9z"/><path d="M16 58h32"/>`,
    almacigos: `<path d="M32 50V30" /><path d="M32 34c-8 0-12-6-12-12 7 0 12 5 12 12z"/><path d="M32 30c0-8 5-13 13-13 0 8-5 13-13 13z"/><path d="M18 50h28l-3 8H21z"/>`,
    aromaticas: `<path d="M32 58V20"/><path d="M32 26c-6-2-9-7-8-12 6 1 9 6 8 12z"/><path d="M32 34c6-2 9-7 8-12-6 1-9 6-8 12z"/><path d="M32 42c-6-2-9-7-8-12 6 1 9 6 8 12z"/><path d="M32 50c6-2 9-7 8-12-6 1-9 6-8 12z"/>`,
    frutales: `<path d="M32 22c0-5 3-9 8-10"/><path d="M32 22c-9-5-20 1-18 14 2 12 10 20 18 18 8 2 16-6 18-18 2-13-9-19-18-14z"/><path d="M34 16c4-4 9-3 11 0-4 3-8 3-11 0z"/>`,
    semillas: `<rect x="18" y="12" width="28" height="40" rx="3"/><path d="M18 22h28"/><ellipse cx="27" cy="36" rx="3" ry="4.5"/><ellipse cx="37" cy="40" rx="3" ry="4.5"/><ellipse cx="31" cy="45" rx="3" ry="4.5"/>`,
    sustratos: `<path d="M18 20h28l-2 36H20z"/><path d="M18 20c2-4 6-6 14-6s12 2 14 6"/><path d="M24 34h16M24 42h16"/>`,
    maceteros: `<path d="M14 26h36v6H14z"/><path d="M17 32h30l-4 24H21z"/><path d="M22 40h20"/>`,
    herramientas: `<path d="M20 44 38 26"/><path d="M36 20c4-4 10-4 12 0s-2 10-6 12l-4-4z"/><path d="M16 48l4-4 4 4-4 4z"/><path d="M44 44 30 30"/><path d="M42 50l8-8"/>`,
    kits: `<path d="M12 28h40v26H12z"/><path d="M10 22h44v6H10z"/><path d="M32 22v32"/><path d="M32 22c-4-8-14-8-12-2 2 4 12 2 12 2zM32 22c4-8 14-8 12-2-2 4-12 2-12 2z"/>`,
  };
  const FONDOS = { interior: "#e3ede6", exterior: "#eef0dd", almacigos: "#e5efe3", aromaticas: "#e8f0e4", frutales: "#f6e9e1", semillas: "#f3eedf", sustratos: "#efe6da", maceteros: "#f2e4d8", herramientas: "#e4ebe8", kits: "#e9eee2" };
  const icono = (cat, tam = 34) => `<svg viewBox="0 0 64 64" width="${tam}" height="${tam}" fill="none" stroke="${V}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONOS[cat] || ICONOS.almacigos}</svg>`;
  const ilustracion = cat => `<svg viewBox="0 0 64 64" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${esc(catNombre(cat))}"><rect width="64" height="64" fill="${FONDOS[cat] || "#e7efe8"}"/><g transform="translate(16 16) scale(.5)" fill="none" stroke="${V}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${ICONOS[cat] || ICONOS.almacigos}</g></svg>`;
  const foto = p => p.imagen ? `<img src="${esc(p.imagen)}" alt="${esc(p.nombre)}" loading="lazy">` : ilustracion(p.categoria);

  /* ---------- Estado ---------- */
  const estado = { categoria: "todas", texto: "", orden: "destacados" };
  let lista = JSON.parse(localStorage.getItem("hl-lista") || "[]");
  const guardar = () => { localStorage.setItem("hl-lista", JSON.stringify(lista)); pintarLista(); };

  /* ---------- Categorías ---------- */
  $("#cats").innerHTML = CATEGORIAS.map(c => `
    <button class="cat" data-cat="${c.id}">
      <span class="ico">${icono(c.id)}</span>
      <span><strong>${esc(c.nombre)}</strong><span>${esc(c.descripcion)}</span></span>
    </button>`).join("");
  $("#chips").innerHTML = [`<button class="chip" data-cat="todas" aria-pressed="true">Todos</button>`]
    .concat(CATEGORIAS.map(c => `<button class="chip" data-cat="${c.id}" aria-pressed="false">${esc(c.nombre)}</button>`)).join("");

  const elegirCategoria = cat => {
    estado.categoria = cat;
    $$("#chips .chip").forEach(b => b.setAttribute("aria-pressed", b.dataset.cat === cat));
    pintarCatalogo();
  };
  $("#cats").addEventListener("click", e => { const b = e.target.closest(".cat"); if (!b) return; elegirCategoria(b.dataset.cat); $("#catalogo").scrollIntoView(); });
  $("#chips").addEventListener("click", e => { const b = e.target.closest(".chip"); if (b) elegirCategoria(b.dataset.cat); });
  $("#buscar").addEventListener("input", e => { estado.texto = e.target.value.trim().toLowerCase(); pintarCatalogo(); });
  $("#orden").addEventListener("change", e => { estado.orden = e.target.value; pintarCatalogo(); });

  /* ---------- Catálogo ---------- */
  const normal = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  function pintarCatalogo() {
    const t = normal(estado.texto);
    let items = PRODUCTOS.filter(p =>
      (estado.categoria === "todas" || p.categoria === estado.categoria) &&
      (!t || normal(p.nombre + " " + p.descripcion + " " + catNombre(p.categoria)).includes(t)));
    const ord = {
      destacados: (a, b) => (b.destacado - a.destacado) || (b.stock - a.stock),
      "precio-asc": (a, b) => a.precio - b.precio,
      "precio-desc": (a, b) => b.precio - a.precio,
      nombre: (a, b) => a.nombre.localeCompare(b.nombre, "es"),
    }[estado.orden];
    items = items.slice().sort(ord);
    $("#resultado").textContent = `${items.length} producto${items.length === 1 ? "" : "s"}` + (estado.categoria !== "todas" ? ` en ${catNombre(estado.categoria)}` : "");
    $("#grilla").innerHTML = items.length ? items.map(tarjeta).join("") : `<p class="vacio">No encontramos productos con esa búsqueda. ¿Buscas algo especial? <a href="${waLink("Hola Huerto Listo, estoy buscando: " + estado.texto)}" target="_blank" rel="noopener">Pregúntanos por WhatsApp</a>.</p>`;
  }
  const tarjeta = p => `
    <article class="producto">
      <button class="foto" data-ver="${p.id}" aria-label="Ver ${esc(p.nombre)}">
        ${foto(p)}
        ${!p.stock ? `<span class="etiqueta agotado">Agotado</span>` : p.destacado ? `<span class="etiqueta">Destacado</span>` : ""}
      </button>
      <div class="info">
        <span class="categoria">${esc(catNombre(p.categoria))}</span>
        <h3>${esc(p.nombre)}</h3>
        <span class="unidad">${esc(p.unidad)}</span>
        <span class="precio">${clp(p.precio)}</span>
        <div class="botones">
          <button class="btn-chico lleno" data-agregar="${p.id}" ${p.stock ? "" : "disabled"}>Agregar a consulta</button>
          <a class="btn-chico wa" href="${waLink(`Hola Huerto Listo, quiero consultar por: ${p.nombre} (${p.unidad}) - ${clp(p.precio)}`)}" target="_blank" rel="noopener" aria-label="Consultar por WhatsApp">${ICONO_WA}</a>
        </div>
      </div>
    </article>`;

  $("#grilla").addEventListener("click", e => {
    const ver = e.target.closest("[data-ver]"); if (ver) return abrirFicha(ver.dataset.ver);
    const ag = e.target.closest("[data-agregar]"); if (ag) agregar(ag.dataset.agregar, 1);
  });

  /* ---------- Ficha de producto ---------- */
  function abrirFicha(id) {
    const p = PRODUCTOS.find(x => x.id === id); if (!p) return;
    $("#ficha").innerHTML = `
      <button class="cerrar" data-cerrar aria-label="Cerrar">×</button>
      <div class="foto">${foto(p)}</div>
      <div class="cuerpo">
        <span class="categoria" style="font-size:.8rem;letter-spacing:.08em;text-transform:uppercase;color:var(--gris)">${esc(catNombre(p.categoria))}</span>
        <h2 style="margin:0">${esc(p.nombre)}</h2>
        <span class="unidad" style="color:var(--gris)">${esc(p.unidad)}</span>
        <span class="precio">${clp(p.precio)}</span>
        <p>${esc(p.descripcion)}</p>
        ${p.stock ? `
          <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
            <div class="cantidad"><button data-menos>−</button><input id="cant" type="number" min="1" value="1" aria-label="Cantidad"><button data-mas>+</button></div>
            <button class="btn btn-primario" data-agregar-ficha="${p.id}">Agregar a consulta</button>
          </div>` : `<p><strong>Agotado por ahora.</strong> Escríbenos y te avisamos cuando vuelva.</p>`}
        <a class="btn btn-whatsapp" style="justify-content:center" target="_blank" rel="noopener" href="${waLink(`Hola Huerto Listo, quiero consultar por: ${p.nombre} (${p.unidad}) - ${clp(p.precio)}`)}">${ICONO_WA} Consultar por WhatsApp</a>
      </div>`;
    $("#ficha").classList.add("abierta"); $("#fondo").classList.add("abierto");
  }
  $("#ficha").addEventListener("click", e => {
    const c = $("#cant");
    if (e.target.closest("[data-menos]")) c.value = Math.max(1, +c.value - 1);
    if (e.target.closest("[data-mas]")) c.value = +c.value + 1;
    const ag = e.target.closest("[data-agregar-ficha]"); if (ag) { agregar(ag.dataset.agregarFicha, Math.max(1, +c.value || 1)); cerrarTodo(); }
    if (e.target.closest("[data-cerrar]")) cerrarTodo();
  });

  /* ---------- Lista de consulta (sin pago) ---------- */
  function agregar(id, cant) {
    const it = lista.find(x => x.id === id);
    if (it) it.cant += cant; else lista.push({ id, cant });
    guardar(); toast("Agregado a tu lista de consulta");
  }
  function pintarLista() {
    const filas = lista.map(it => ({ ...it, p: PRODUCTOS.find(p => p.id === it.id) })).filter(x => x.p);
    const n = filas.reduce((s, x) => s + x.cant, 0);
    $("#cuenta").textContent = n;
    const total = filas.reduce((s, x) => s + x.cant * x.p.precio, 0);
    $("#items").innerHTML = filas.length ? filas.map(x => `
      <div class="item">
        <div class="mini">${foto(x.p)}</div>
        <div><strong>${esc(x.p.nombre)}</strong><br><small>${x.cant} × ${clp(x.p.precio)}</small></div>
        <div style="text-align:right">
          <div class="cantidad" style="transform:scale(.85);transform-origin:right"><button data-l-menos="${x.id}">−</button><input value="${x.cant}" readonly aria-label="Cantidad"><button data-l-mas="${x.id}">+</button></div><br>
          <button class="quitar" data-quitar="${x.id}">Quitar</button>
        </div>
      </div>`).join("") : `<p class="vacio">Tu lista está vacía. Agrega productos del catálogo para consultar disponibilidad y precio final.</p>`;
    $("#total").textContent = clp(total);
    const texto = "Hola Huerto Listo, quiero consultar por estos productos:\n" +
      filas.map(x => `• ${x.cant} × ${x.p.nombre} (${x.p.unidad}) - ${clp(x.cant * x.p.precio)}`).join("\n") +
      `\n\nTotal referencial: ${clp(total)}\n¿Tienen disponibilidad y cómo coordinamos la entrega?`;
    const b = $("#enviar-lista");
    b.href = waLink(texto);
    b.style.pointerEvents = filas.length ? "" : "none"; b.style.opacity = filas.length ? "" : ".5";
  }
  $("#items").addEventListener("click", e => {
    const m = e.target.closest("[data-l-menos]"), p = e.target.closest("[data-l-mas]"), q = e.target.closest("[data-quitar]");
    if (m) { const it = lista.find(x => x.id === m.dataset.lMenos); it.cant--; if (it.cant < 1) lista = lista.filter(x => x !== it); }
    if (p) lista.find(x => x.id === p.dataset.lMas).cant++;
    if (q) lista = lista.filter(x => x.id !== q.dataset.quitar);
    if (m || p || q) guardar();
  });
  $("#vaciar").addEventListener("click", () => { lista = []; guardar(); });
  $("#abrir-lista").addEventListener("click", () => { $("#lista").classList.add("abierta"); $("#fondo").classList.add("abierto"); });
  $("#cerrar-lista").addEventListener("click", cerrarTodo);

  function cerrarTodo() { $("#ficha").classList.remove("abierta"); $("#lista").classList.remove("abierta"); $("#fondo").classList.remove("abierto"); }
  $("#fondo").addEventListener("click", cerrarTodo);
  document.addEventListener("keydown", e => { if (e.key === "Escape") cerrarTodo(); });

  let tt; function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("visible"); clearTimeout(tt); tt = setTimeout(() => el.classList.remove("visible"), 1800); }

  /* ---------- Carrusel de destacados ---------- */
  const dest = PRODUCTOS.filter(p => p.destacado);
  $("#carrusel").innerHTML = dest.map(tarjeta).join("");
  $("#carrusel").addEventListener("click", e => {
    const ver = e.target.closest("[data-ver]"); if (ver) return abrirFicha(ver.dataset.ver);
    const ag = e.target.closest("[data-agregar]"); if (ag) agregar(ag.dataset.agregar, 1);
  });
  const car = $("#carrusel");
  const paso = () => (car.firstElementChild?.offsetWidth || 240) + 20;
  const contador = () => { const i = Math.round(car.scrollLeft / paso()) + 1; $("#car-cont").textContent = `${Math.min(i, dest.length)} / ${dest.length}`; };
  $("#car-prev").addEventListener("click", () => car.scrollBy({ left: -paso(), behavior: "smooth" }));
  $("#car-next").addEventListener("click", () => car.scrollBy({ left: paso(), behavior: "smooth" }));
  car.addEventListener("scroll", contador); contador();
  $$("[data-ir-cat]").forEach(a => a.addEventListener("click", () => elegirCategoria(a.dataset.irCat)));

  /* ---------- Buscador de cabecera ---------- */
  $("#buscar-cab").addEventListener("submit", e => {
    e.preventDefault(); const v = $("#buscar-cab input").value;
    $("#buscar").value = v; estado.texto = v.trim().toLowerCase(); elegirCategoria("todas");
    $("#catalogo").scrollIntoView();
  });

  /* ---------- Contacto ---------- */
  $("#form-contacto").addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(e.target);
    window.open(waLink(`Hola Huerto Listo, soy ${f.get("nombre")}.\n${f.get("mensaje")}`), "_blank", "noopener");
  });
  $$("[data-wa]").forEach(a => a.href = waLink(a.dataset.wa || "Hola Huerto Listo, quiero hacer una consulta."));
  $$("[data-config]").forEach(el => el.textContent = CONFIG[el.dataset.config]);
  $$(".link-ig").forEach(a => a.href = `https://instagram.com/${CONFIG.instagram}`);
  $$(".link-fb").forEach(a => CONFIG.facebook ? a.href = CONFIG.facebook : a.remove());
  $$(".link-tt").forEach(a => CONFIG.tiktok ? a.href = `https://tiktok.com/@${CONFIG.tiktok}` : a.remove());
  $("#mapa").src = CONFIG.mapa;
  $("#link-mail").href = `mailto:${CONFIG.email}`;
  $("#anio").textContent = new Date().getFullYear();
  $(".btn-menu").addEventListener("click", () => $("nav.menu").classList.toggle("abierto"));
  $$("nav.menu a").forEach(a => a.addEventListener("click", () => $("nav.menu").classList.remove("abierto")));

  pintarCatalogo(); pintarLista();
})();
