/* Panel de administración de Huerto Listo.
   La seguridad vive en Supabase (reglas RLS y funciones guardar_pedido / cambiar_estado / metricas):
   esta página solo muestra y envía. Las claves de abajo son públicas. */
(() => {
  const SUPABASE_URL = "https://nmtdnhdazghegpfmxmyd.supabase.co";
  const SUPABASE_KEY = "sb_publishable_37MCa_IyYBW5gze6TAdE7w_0cxIFftA";
  const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const clp = n => "$" + Math.round(n || 0).toLocaleString("es-CL");
  const fecha = s => new Date(s).toLocaleString("es-CL", { timeZone: "America/Santiago", dateStyle: "short", timeStyle: "short" });
  const ESTADOS = ["pendiente", "confirmado", "pagado", "entregado", "cancelado"];
  const ATENDER = ["pendiente", "confirmado", "pagado"];
  const PAGOS = ["efectivo", "transferencia", "tarjeta"];
  const ORIGENES = { whatsapp: "WhatsApp", presencial: "Venta presencial", otro: "Otro" };
  const ICONOS = ["sol", "semisombra", "riego-bajo", "riego-medio", "riego-alto", "culinaria", "medicinal", "ornamental", "perenne", "anual", "autorriego", "polinizadores"];
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const slug = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);

  let tt;
  function toast(t, error = false) {
    const el = $("#toast");
    ($("dialog[open]") || document.body).append(el); // un diálogo abierto tapa todo lo que está fuera de él
    el.textContent = t; el.classList.toggle("error", error); el.classList.add("visible");
    clearTimeout(tt); tt = setTimeout(() => el.classList.remove("visible"), error ? 6000 : 2500);
  }
  // Muestra el error de Supabase en palabras simples
  const fallo = (e, accion) => { console.error(e); toast(`${accion}: ${e?.message || e}`, true); };

  const st = { pedidos: [], productos: [], cambios: new Map(), tienda: null };

  /* ---------- Entrar ---------- */
  async function iniciar() {
    const { data: { session } } = await sb.auth.getSession();
    session ? entrarPanel() : mostrarLogin();
  }
  function mostrarLogin(msg = "", error = false) {
    $("#panel").hidden = true; $("#login").hidden = false;
    $("#login-msg").textContent = msg; $("#login-msg").classList.toggle("error", error);
  }
  $("#f-entrar").addEventListener("submit", async e => {
    e.preventDefault();
    const btn = $("#f-entrar button"); btn.disabled = true;
    const { error } = await sb.auth.signInWithPassword({ email: $("#l-correo").value.trim().toLowerCase(), password: $("#l-clave").value });
    btn.disabled = false;
    if (error) return mostrarLogin(/invalid/i.test(error.message) ? "Correo o contraseña incorrectos." : "No pudimos entrar: " + error.message, true);
    $("#l-clave").value = ""; entrarPanel();
  });
  $("#cambiar-clave").addEventListener("click", () => { $("#c-nueva").value = ""; $("#d-clave").showModal(); });
  $("#f-clave").addEventListener("submit", async e => {
    e.preventDefault();
    const { error } = await sb.auth.updateUser({ password: $("#c-nueva").value });
    if (error) return fallo(error, "No se cambió la contraseña");
    $("#d-clave").close(); toast("Contraseña cambiada");
  });
  $("#salir").addEventListener("click", async () => {
    if (st.cambios.size && !confirm("Tienes cambios sin guardar. ¿Salir igual?")) return;
    st.cambios.clear(); await sb.auth.signOut(); mostrarLogin("Sesión cerrada.");
  });

  let entrando = false;
  async function entrarPanel() {
    if (entrando) return; entrando = true;
    try {
      const { data: admin, error } = await sb.rpc("es_admin");
      if (error || !admin) { await sb.auth.signOut(); return mostrarLogin("Tu cuenta existe, pero no es administradora.", true); }
      $("#login").hidden = true; $("#panel").hidden = false;
      await Promise.all([cargarPedidos(), cargarProductos(), cargarTienda()]);
      formProducto(null);
    } finally { entrando = false; }
  }

  /* ---------- Pestañas ---------- */
  $(".tabs").addEventListener("click", e => {
    const b = e.target.closest("[data-tab]"); if (!b) return;
    $$(".tabs [data-tab]").forEach(x => x.setAttribute("aria-selected", x === b));
    $$(".tab").forEach(s => s.hidden = s.id !== "t-" + b.dataset.tab);
    if (b.dataset.tab === "metricas") cargarMetricas();
    if (b.dataset.tab === "gastos") cargarGastos();
    if (b.dataset.tab === "agregar" && !$("#f-producto").dataset.id) formProducto(null);
  });
  const irA = tab => $(`.tabs [data-tab="${tab}"]`).click();
  addEventListener("beforeunload", e => { if (st.cambios.size) { e.preventDefault(); e.returnValue = ""; } });
  document.addEventListener("click", e => { if (e.target.closest("[data-cerrar]")) e.target.closest("dialog").close(); });

  /* ---------- Pedidos ---------- */
  $("#p-estado").insertAdjacentHTML("beforeend", ESTADOS.map(s => `<option value="${s}">${cap(s)}</option>`).join(""));
  async function cargarPedidos() {
    const { data, error } = await sb.from("pedidos").select("*").order("creado", { ascending: false }).limit(200);
    if (error) return fallo(error, "No se cargaron los pedidos");
    st.pedidos = data; pintarPedidos();
  }
  const filtrados = () => {
    const f = $("#p-estado").value, t = $("#p-buscar").value.trim().toLowerCase();
    return st.pedidos.filter(p =>
      (!f || (f === "atender" ? ATENDER.includes(p.estado) : p.estado === f)) &&
      (!t || `#${p.id} ${p.id} ${p.nombre} ${p.telefono} ${p.correo}`.toLowerCase().includes(t)));
  };
  function pintarPedidos() {
    const n = st.pedidos.filter(p => ATENDER.includes(p.estado)).length;
    $("#n-atender").textContent = n || "";
    document.title = (n ? `(${n}) ` : "") + "Panel | Huerto Listo";
    const lista = filtrados();
    $("#lista-pedidos").innerHTML = lista.length ? lista.map(tarjetaPedido).join("") : `<p class="nota">No hay pedidos con este filtro.</p>`;
  }
  function tarjetaPedido(p) {
    const sig = ESTADOS[ESTADOS.indexOf(p.estado) + 1];
    const tel = p.telefono.replace(/\D/g, "");
    const wa = tel && `https://wa.me/${tel.length === 9 ? "56" + tel : tel}?text=${encodeURIComponent(`Hola ${p.nombre || ""}, te escribo por tu pedido #${p.id} de ${clp(p.total)} en Huerto Listo.`)}`;
    return `<article class="tarjeta" data-pedido="${p.id}">
      <div class="cab"><strong>#${p.id}</strong><span class="estado ${p.estado}">${cap(p.estado)}</span>
        <span class="nota">${fecha(p.creado)} · ${ORIGENES[p.origen]}</span><span class="total">${clp(p.total)}</span></div>
      <ul>${p.items.map(i => `<li>${i.cantidad} × ${esc(i.nombre)} · ${clp(i.precio)}</li>`).join("")}</ul>
      <div class="datos">
        <span>Cliente: ${esc(p.nombre) || "sin nombre"}</span>
        ${p.telefono ? `<span>Teléfono: ${esc(p.telefono)}</span>` : ""}
        ${p.correo ? `<span>Correo: ${esc(p.correo)}</span>` : ""}
        <span>Pago: ${cap(p.forma_pago)}</span>
        ${p.descuento ? `<span>Cupón ${esc(p.cupon)}: −${clp(p.descuento)} (subtotal ${clp(p.subtotal)})</span>` : ""}
      </div>
      ${p.nota ? `<p class="nota">Nota: ${esc(p.nota)}</p>` : ""}
      <div class="botonera">
        ${sig && sig !== "cancelado" ? `<button class="btn chico" data-estado="${sig}">Marcar ${sig}</button>` : ""}
        ${wa ? `<a class="btn sec chico" target="_blank" rel="noopener" href="${wa}">WhatsApp</a>` : ""}
        <button class="btn sec chico" data-editar>Editar</button>
        <details class="mas"><summary>Más</summary><div class="botonera">
          ${ESTADOS.slice(0, 4).filter(s => s !== p.estado && s !== sig).map(s => `<button class="btn sec chico" data-estado="${s}">Pasar a ${s}</button>`).join("")}
          <button class="btn sec chico" data-historial>Historial</button>
          ${p.estado === "cancelado" ? "" : `<button class="btn peligro chico" data-estado="cancelado">Cancelar pedido</button>`}
        </div></details>
      </div></article>`;
  }
  $("#p-estado").addEventListener("change", pintarPedidos);
  $("#p-buscar").addEventListener("input", pintarPedidos);
  $("#lista-pedidos").addEventListener("click", e => {
    const card = e.target.closest("[data-pedido]"); if (!card) return;
    const id = +card.dataset.pedido;
    if (e.target.closest("[data-estado]")) cambiarEstado(id, e.target.closest("[data-estado]").dataset.estado);
    if (e.target.closest("[data-editar]")) abrirPedido(st.pedidos.find(p => p.id === id));
    if (e.target.closest("[data-historial]")) verHistorial(id);
  });
  async function cambiarEstado(id, estado) {
    if (estado === "cancelado" && !confirm(`¿Cancelar el pedido #${id}? Su stock vuelve al catálogo.`)) return;
    const { data, error } = await sb.rpc("cambiar_estado", { p_id: id, p_estado: estado });
    if (error) return fallo(error, "No se cambió el estado");
    st.pedidos = st.pedidos.map(p => p.id === id ? data : p); pintarPedidos();
    toast(`Pedido #${id}: ${estado}`); cargarProductos();
  }
  async function verHistorial(id) {
    const { data, error } = await sb.from("pedido_cambios").select("*").eq("pedido", id).order("cuando", { ascending: false });
    if (error) return fallo(error, "No se cargó el historial");
    const resumen = x => !x ? "" : x.items ? `${x.items.map(i => `${i.cantidad}× ${esc(i.nombre)}`).join(", ")} · ${clp(x.total)}` : esc(x.estado);
    $("#historial").innerHTML = `<h2>Historial del pedido #${id}</h2>` + data.map(c => `<div class="tarjeta">
      <strong>${esc(c.motivo)}</strong> <span class="nota">${fecha(c.cuando)} · ${esc(c.quien)}</span>
      ${c.antes ? `<div class="nota">Antes: ${resumen(c.antes)}</div>` : ""}<div class="nota">Después: ${resumen(c.despues)}</div></div>`).join("");
    $("#d-historial").showModal();
  }
  $("#p-csv").addEventListener("click", () => {
    const filas = [["numero", "fecha", "estado", "origen", "cliente", "telefono", "correo", "productos", "subtotal", "cupon", "descuento", "total", "pago", "nota"]]
      .concat(filtrados().map(p => [p.id, fecha(p.creado), p.estado, p.origen, p.nombre, p.telefono, p.correo,
        p.items.map(i => `${i.cantidad} x ${i.nombre} (${i.precio})`).join("; "), p.subtotal, p.cupon, p.descuento, p.total, p.forma_pago, p.nota]));
    // Comillas siempre y sin fórmulas: Excel ejecuta celdas que empiezan con = + - @
    const csv = filas.map(f => f.map(v => `"${String(v ?? "").replace(/^([=+\-@])/, "'$1").replace(/"/g, '""')}"`).join(";")).join("\r\n");
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv" })), download: `pedidos-${new Date().toISOString().slice(0, 10)}.csv` });
    a.click(); URL.revokeObjectURL(a.href);
  });

  /* ---------- Formulario de pedido (nuevo, venta presencial o editar) ---------- */
  $$("[data-nuevo]").forEach(b => b.addEventListener("click", () => abrirPedido(null, b.dataset.nuevo)));
  function abrirPedido(p, origen = "whatsapp", items = []) {
    const f = $("#f-pedido");
    const ed = !!p, rapida = !ed && origen === "presencial";
    p = p || { origen, estado: origen === "presencial" ? "entregado" : "pendiente", items, forma_pago: rapida ? "" : "efectivo", nombre: "", telefono: "", correo: "", nota: "", cupon: "", descuento: 0 };
    const cupTipo = p.descuento ? "$" : "%", cupValor = p.descuento || "";
    const opciones = sel => `<option value="">Elige un producto…</option>` + st.productos.map(x =>
      `<option value="${esc(x.id)}" ${x.id === sel ? "selected" : ""}>${esc(x.nombre)} (${x.cantidad} disp.)</option>`).join("");
    f.dataset.id = ed ? p.id : "";
    f.innerHTML = `
      <h2>${ed ? `Editar pedido #${p.id}` : p.origen === "presencial" ? "Venta presencial" : "Nuevo pedido"}</h2>
      <fieldset><legend>Productos</legend>
        <div id="pf-items">${(p.items.length ? p.items : [{}]).map(i => filaItem(i, opciones)).join("")}</div>
        <button type="button" class="btn sec chico" id="pf-mas">+ Agregar producto</button>
      </fieldset>
      <fieldset class="pagos"><legend>Forma de pago</legend>${PAGOS.map(s => `<label><input type="radio" name="pf-pago" value="${s}" required ${s === p.forma_pago ? "checked" : ""}> ${cap(s)}</label>`).join("")}</fieldset>
      <details class="mas-datos" ${rapida ? "" : "open"}><summary>Más datos (cliente, descuento, nota)</summary><div class="form">
      <div class="doble">
        <div><label for="pf-origen">Origen</label><select id="pf-origen">${Object.entries(ORIGENES).map(([k, v]) => `<option value="${k}" ${k === p.origen ? "selected" : ""}>${v}</option>`).join("")}</select></div>
        ${ed ? "" : `<div><label for="pf-estado">Estado inicial</label><select id="pf-estado">${ESTADOS.slice(0, 4).map(s => `<option value="${s}" ${s === p.estado ? "selected" : ""}>${cap(s)}</option>`).join("")}</select></div>`}
      </div>
      <div class="doble">
        <div><label for="pf-cupon">Cupón (nombre)</label><input id="pf-cupon" value="${esc(p.cupon)}" placeholder="Ej: FERIA"></div>
        <div><label for="pf-cvalor">Descuento</label><div class="item-fila" style="grid-template-columns:1fr 70px">
          <input id="pf-cvalor" type="number" min="0" inputmode="numeric" value="${cupValor}">
          <select id="pf-ctipo" aria-label="Tipo de descuento"><option ${cupTipo === "%" ? "selected" : ""}>%</option><option ${cupTipo === "$" ? "selected" : ""}>$</option></select></div></div>
      </div>
      <div class="doble">
        <div><label for="pf-nombre">Nombre del cliente</label><input id="pf-nombre" value="${esc(p.nombre)}" autocomplete="off"></div>
        <div><label for="pf-tel">Teléfono</label><input id="pf-tel" type="tel" value="${esc(p.telefono)}" placeholder="9 1234 5678"></div>
      </div>
      <div><label for="pf-correo">Correo</label><input id="pf-correo" type="email" value="${esc(p.correo)}"></div>
      <div><label for="pf-nota">Nota</label><textarea id="pf-nota">${esc(p.nota)}</textarea></div>
      </div></details>
      ${ed ? `<div><label for="pf-motivo">Motivo del cambio (obligatorio si cambian los productos)</label><input id="pf-motivo"></div>` : ""}
      <div class="resumen" id="pf-resumen"></div>
      <div class="botonera"><button class="btn" id="pf-guardar">${ed ? "Guardar cambios" : "Registrar"}</button><button type="button" class="btn sec" data-cerrar>Cancelar</button></div>`;
    f._opciones = opciones;
    calcular(); $("#d-pedido").showModal();
  }
  const filaItem = (i, opciones) => `<div class="item-fila">
      <select data-i="id" aria-label="Producto">${opciones(i.id)}</select>
      <label>Cantidad<input data-i="cantidad" type="number" min="1" inputmode="numeric" value="${i.cantidad || 1}"></label>
      <label>Precio c/u<input data-i="precio" type="number" min="0" inputmode="numeric" value="${i.precio ?? ""}"></label>
      <button type="button" class="link" data-quitar aria-label="Quitar producto">✕</button></div>`;
  const leerItems = () => $$("#pf-items .item-fila").map(r => ({
    id: $("[data-i=id]", r).value, cantidad: +$("[data-i=cantidad]", r).value, precio: $("[data-i=precio]", r).value === "" ? null : +$("[data-i=precio]", r).value,
  })).filter(i => i.id);
  // Vista previa: el total definitivo lo calcula la base de datos con el mismo orden (productos → cupón)
  function calcular() {
    const items = leerItems();
    const sub = items.reduce((s, i) => s + i.cantidad * (i.precio ?? 0), 0);
    const v = +$("#pf-cvalor").value || 0, tipo = $("#pf-ctipo").value;
    const desc = tipo === "%" ? Math.round(sub * Math.min(v, 100) / 100) : Math.min(v, sub);
    $("#pf-resumen").innerHTML = `<div><span>Subtotal</span><span>${clp(sub)}</span></div>${desc ? `<div><span>Descuento</span><span>−${clp(desc)}</span></div>` : ""}<div class="tot"><span>Total</span><span>${clp(sub - desc)}</span></div>`;
  }
  $("#f-pedido").addEventListener("input", calcular);
  $("#f-pedido").addEventListener("change", e => {
    const sel = e.target.closest("[data-i=id]"); if (!sel) return;
    const prod = st.productos.find(x => x.id === sel.value);
    if (prod) $("[data-i=precio]", sel.closest(".item-fila")).value = prod.precio;
    calcular();
  });
  $("#f-pedido").addEventListener("click", e => {
    const f = $("#f-pedido");
    if (e.target.closest("#pf-mas")) { $("#pf-items").insertAdjacentHTML("beforeend", filaItem({}, f._opciones)); }
    if (e.target.closest("[data-quitar]")) { e.target.closest(".item-fila").remove(); calcular(); }
  });
  // Un campo con error dentro de "Más datos" cerrado no se vería: se abre
  $("#f-pedido").addEventListener("invalid", e => { const d = e.target.closest("details"); if (d) d.open = true; }, true);
  // En la feria la planta está en la mano: si el stock quedó corto, lo sube a lo vendido (con confirmación)
  async function corregirStock(items) {
    await cargarProductos();
    const pedido = {};
    items.forEach(i => pedido[i.id] = (pedido[i.id] || 0) + i.cantidad);
    const cortos = st.productos.filter(p => pedido[p.id] > p.cantidad);
    if (!cortos.length) return true;
    if (!confirm(`Falta stock:\n${cortos.map(p => `• ${p.nombre}: figuran ${p.cantidad} y vendes ${pedido[p.id]}`).join("\n")}\n\n¿Corregir el stock y registrar la venta?`)) return false;
    for (const p of cortos) {
      const { data, error } = await sb.from("productos").update({ cantidad: pedido[p.id] }).eq("id", p.id).eq("actualizado", p.actualizado).select();
      if (error) { fallo(error, "No se corrigió el stock"); return false; }
      if (!data.length) { toast(`El stock de ${p.nombre} cambió recién. Vuelve a tocar Registrar.`, true); return false; }
    }
    return true;
  }
  $("#f-pedido").addEventListener("submit", async e => {
    e.preventDefault();
    const f = e.target, id = f.dataset.id ? +f.dataset.id : null;
    const items = leerItems();
    if (!items.length) return toast("Agrega al menos un producto.", true);
    const datos = {
      origen: $("#pf-origen").value, estado: $("#pf-estado")?.value, items,
      cupon: { nombre: $("#pf-cupon").value.trim(), tipo: $("#pf-ctipo").value, valor: +$("#pf-cvalor").value || 0 },
      nombre: $("#pf-nombre").value.trim(), telefono: $("#pf-tel").value.trim(), correo: $("#pf-correo").value.trim(),
      nota: $("#pf-nota").value.trim(), forma_pago: $("[name=pf-pago]:checked", f).value,
    };
    const btn = $("#pf-guardar"); btn.disabled = true;
    if (!id && datos.origen === "presencial" && !await corregirStock(items)) { btn.disabled = false; return; }
    const { data, error } = await sb.rpc("guardar_pedido", { p_id: id, p_datos: datos, p_motivo: $("#pf-motivo")?.value || "" });
    btn.disabled = false;
    if (error) return fallo(error, "No se guardó");
    $("#d-pedido").close(); toast(id ? `Pedido #${id} actualizado` : `Pedido #${data.id} registrado por ${clp(data.total)}`);
    await Promise.all([cargarPedidos(), cargarProductos()]);
  });

  /* ---------- Productos ---------- */
  async function cargarProductos() {
    const { data, error } = await sb.from("productos").select("*").order("orden").order("nombre");
    if (error) return fallo(error, "No se cargaron los productos");
    st.productos = data; pintarProductos();
  }
  const valor = p => ({ ...p, ...(st.cambios.get(p.id) || {}) });
  function pintarProductos() {
    const t = slug($("#pr-buscar").value), f = $("#pr-filtro").value;
    const lista = st.productos.map(valor).filter(p => (!t || slug(p.nombre + " " + p.id).includes(t)) &&
      (!f || (f === "agotado" ? p.cantidad === 0 : p[f])));
    $("#lista-productos").innerHTML = lista.length ? lista.map(p => `
      <article class="tarjeta prod ${st.cambios.has(p.id) ? "sucio" : ""}" data-prod="${esc(p.id)}">
        ${p.imagen ? `<img src="${esc(p.imagen)}" alt="" loading="lazy">` : `<span class="sinfoto"></span>`}
        <div><strong>${esc(p.nombre)}</strong><div class="nota">${esc(p.unidad)}</div>
          <div class="botonera"><button class="btn sec chico" data-editar-prod>Editar</button><button class="btn sec chico" data-vendi>Vendí 1</button><button class="btn peligro chico" data-borrar-prod aria-label="Eliminar ${esc(p.nombre)}">Eliminar</button></div></div>
        <div class="campos">
          <div><label>Precio</label><input type="number" min="0" inputmode="numeric" data-campo="precio" value="${p.precio}" aria-label="Precio de ${esc(p.nombre)}"></div>
          <div><label>Cantidad</label><input type="number" min="0" inputmode="numeric" data-campo="cantidad" value="${p.cantidad}" aria-label="Cantidad de ${esc(p.nombre)}"></div>
          <label class="check"><input type="checkbox" data-campo="destacado" ${p.destacado ? "checked" : ""}> Destacado</label>
          <label class="check"><input type="checkbox" data-campo="oculto" ${p.oculto ? "checked" : ""}> Ocultar</label>
        </div></article>`).join("") : `<p class="nota">No hay productos con este filtro.</p>`;
    $("#pr-guardar").disabled = !st.cambios.size;
    $("#pr-guardar").textContent = st.cambios.size ? `Guardar cambios (${st.cambios.size})` : "Guardar cambios";
  }
  $("#pr-buscar").addEventListener("input", pintarProductos);
  $("#pr-filtro").addEventListener("change", pintarProductos);
  $("#lista-productos").addEventListener("change", e => {
    const inp = e.target.closest("[data-campo]"); if (!inp) return;
    const id = inp.closest("[data-prod]").dataset.prod, orig = st.productos.find(p => p.id === id);
    const v = inp.type === "checkbox" ? inp.checked : Math.max(0, Math.round(+inp.value || 0));
    const c = { ...(st.cambios.get(id) || {}), [inp.dataset.campo]: v };
    Object.keys(c).forEach(k => c[k] === orig[k] && delete c[k]);
    Object.keys(c).length ? st.cambios.set(id, c) : st.cambios.delete(id);
    pintarProductos();
  });
  $("#lista-productos").addEventListener("click", e => {
    const card = e.target.closest("[data-prod]"); if (!card) return;
    const p = st.productos.find(x => x.id === card.dataset.prod);
    if (e.target.closest("[data-editar-prod]")) { formProducto(p); irA("agregar"); }
    if (e.target.closest("[data-borrar-prod]")) borrarProducto(p.id);
    if (e.target.closest("[data-vendi]")) abrirPedido(null, "presencial", [{ id: p.id, cantidad: 1, precio: p.precio }]);
  });
  // Guarda solo si nadie cambió el producto desde que se leyó (columna actualizado)
  $("#pr-guardar").addEventListener("click", async () => {
    $("#pr-guardar").disabled = true;
    let choques = 0, errores = 0;
    for (const [id, c] of st.cambios) {
      const orig = st.productos.find(p => p.id === id);
      const { data, error } = await sb.from("productos").update(c).eq("id", id).eq("actualizado", orig.actualizado).select();
      if (error) { errores++; fallo(error, `No se guardó ${orig.nombre}`); continue; }
      // Cambió en otra parte (otro admin o un pedido que movió el stock): se descarta para no pisarlo
      if (!data.length) { choques++; st.cambios.delete(id); continue; }
      st.cambios.delete(id);
    }
    if (choques) toast(`${choques} producto(s) cambiaron mientras editabas (otro admin o un pedido). Revisa y vuelve a editarlos.`, true);
    else if (!errores) toast("Cambios guardados");
    const pendientes = new Map(st.cambios); await cargarProductos(); st.cambios = pendientes; pintarProductos();
  });

  /* ---------- Agregar / editar producto ---------- */
  function formProducto(p) {
    const f = $("#f-producto"), ed = !!p;
    p = p || { nombre: "", categoria: CATEGORIAS[0].id, precio: "", cantidad: 1, unidad: "", imagen: "", descripcion: "", iconos: [], culinario: [], medicinal: [], cuidados: [], destacado: false, oculto: false };
    f.dataset.id = ed ? p.id : "";
    f._version = p.actualizado;
    $("#fp-titulo").textContent = ed ? `Editar: ${p.nombre}` : "Agregar producto";
    f.innerHTML = `
      <div><label for="fp-nombre">Nombre</label><input id="fp-nombre" required maxlength="120" value="${esc(p.nombre)}"></div>
      <div class="doble">
        <div><label for="fp-cat">Categoría</label><select id="fp-cat">${CATEGORIAS.map(c => `<option value="${c.id}" ${c.id === p.categoria ? "selected" : ""}>${esc(c.nombre)}</option>`).join("")}</select></div>
        <div><label for="fp-unidad">Formato</label><input id="fp-unidad" value="${esc(p.unidad)}" placeholder="Ej: Maceta con plato"></div>
      </div>
      <div class="doble">
        <div><label for="fp-precio">Precio</label><input id="fp-precio" type="number" min="0" required inputmode="numeric" value="${p.precio}"></div>
        <div><label for="fp-cant">Cantidad en stock</label><input id="fp-cant" type="number" min="0" required inputmode="numeric" value="${p.cantidad}"></div>
      </div>
      <div><label for="fp-foto">Foto (vertical, se ajusta sola)</label>
        ${p.imagen ? `<img class="foto-prev" src="${esc(p.imagen)}" alt="Foto actual">` : ""}
        <input id="fp-foto" type="file" accept="image/jpeg,image/png,image/webp"></div>
      <div><label for="fp-desc">Descripción</label><textarea id="fp-desc">${esc(p.descripcion)}</textarea></div>
      <fieldset><legend>Íconos</legend><div class="iconos">${ICONOS.map(k => `<label class="check"><input type="checkbox" value="${k}" ${p.iconos.includes(k) ? "checked" : ""}> ${k}</label>`).join("")}</div></fieldset>
      <div><label for="fp-culi">Usos culinarios (uno por línea)</label><textarea id="fp-culi">${esc(p.culinario.join("\n"))}</textarea></div>
      <div><label for="fp-medi">Usos medicinales (uno por línea)</label><textarea id="fp-medi">${esc(p.medicinal.join("\n"))}</textarea></div>
      <fieldset><legend>Cuidados por etapa</legend>${ETAPAS.map((t, i) => `<label for="fp-cui${i}">${esc(t)}</label><textarea id="fp-cui${i}">${esc(p.cuidados[i] || "")}</textarea>`).join("")}</fieldset>
      <label class="check"><input type="checkbox" id="fp-dest" ${p.destacado ? "checked" : ""}> Destacado</label>
      <label class="check"><input type="checkbox" id="fp-ocul" ${p.oculto ? "checked" : ""}> Ocultar de la tienda</label>
      <div class="botonera"><button class="btn" id="fp-guardar">${ed ? "Guardar producto" : "Agregar producto"}</button>
        ${ed ? `<button type="button" class="btn sec" id="fp-nuevo">Cancelar</button><button type="button" class="btn peligro" id="fp-borrar">Eliminar producto</button>` : ""}</div>`;
  }
  // Achica la foto en el navegador (JPEG) para que cargue rápido en el sitio
  async function achicar(file, max) {
    const img = await createImageBitmap(file);
    const k = Math.min(1, max / Math.max(img.width, img.height));
    const c = Object.assign(document.createElement("canvas"), { width: Math.round(img.width * k), height: Math.round(img.height * k) });
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    return new Promise(r => c.toBlob(r, "image/jpeg", 0.85));
  }
  $("#f-producto").addEventListener("click", async e => {
    if (e.target.closest("#fp-nuevo")) { formProducto(null); irA("productos"); }
    if (e.target.closest("#fp-borrar") && await borrarProducto($("#f-producto").dataset.id)) irA("productos");
  });
  async function borrarProducto(id) {
    const nombre = st.productos.find(p => p.id === id).nombre;
    if (!confirm(`¿Eliminar "${nombre}" para siempre? No se puede deshacer.\n\nPara sacarlo solo por un tiempo, usa Ocultar.`)) return false;
    const { data, error } = await sb.from("productos").delete().eq("id", id).select("id");
    if (error || !data.length) { fallo(error || "ya no existe o no tienes permiso", "No se eliminó"); await cargarProductos(); return false; }
    st.cambios.delete(id);
    if ($("#f-producto").dataset.id === id) formProducto(null);
    toast(`"${nombre}" eliminado`); await cargarProductos();
    return true;
  }
  $("#f-producto").addEventListener("submit", async e => {
    e.preventDefault();
    const f = e.target, ed = f.dataset.id, lineas = s => s.split("\n").map(x => x.trim()).filter(Boolean);
    const datos = {
      nombre: $("#fp-nombre").value.trim(), categoria: $("#fp-cat").value, unidad: $("#fp-unidad").value.trim(),
      precio: Math.max(0, Math.round(+$("#fp-precio").value)), cantidad: Math.max(0, Math.round(+$("#fp-cant").value)),
      descripcion: $("#fp-desc").value.trim(), iconos: $$(".iconos input:checked", f).map(x => x.value),
      culinario: lineas($("#fp-culi").value), medicinal: lineas($("#fp-medi").value),
      cuidados: ETAPAS.map((_, i) => $(`#fp-cui${i}`).value.trim()), destacado: $("#fp-dest").checked, oculto: $("#fp-ocul").checked,
    };
    const id = ed || slug(datos.nombre);
    if (!id) return toast("El nombre necesita letras o números.", true);
    const btn = $("#fp-guardar"); btn.disabled = true;
    try {
      const file = $("#fp-foto").files[0];
      if (file) {
        // -g es la foto grande y -600 la de las tarjetas: app.js deduce una de la otra
        const base = `${id}-${Date.now()}`, ruta = `${base}-g.jpg`;
        for (const [nombre, max] of [[`${base}-600.jpg`, 800], [ruta, 1200]]) {
          const { error } = await sb.storage.from("productos").upload(nombre, await achicar(file, max), { contentType: "image/jpeg" });
          if (error) return fallo(error, "No se subió la foto");
        }
        datos.imagen = sb.storage.from("productos").getPublicUrl(ruta).data.publicUrl;
      }
      if (ed) {
        const { data, error } = await sb.from("productos").update(datos).eq("id", id).eq("actualizado", f._version).select();
        if (error) return fallo(error, "No se guardó");
        if (!data.length) return toast("Otro administrador guardó cambios mientras editabas. Recarga la página.", true);
      } else {
        const orden = Math.max(0, ...st.productos.map(p => p.orden)) + 1;
        const { error } = await sb.from("productos").insert({ id, orden, ...datos });
        if (error) return fallo(error, error.code === "23505" ? "Ya existe un producto con ese nombre" : "No se agregó");
      }
      st.cambios.delete(id);
      toast(ed ? "Producto guardado" : "Producto agregado"); formProducto(null); await cargarProductos(); irA("productos");
    } finally { btn.disabled = false; }
  });

  /* ---------- Tienda ---------- */
  const CAMPOS_TIENDA = [
    ["aviso", "Aviso de la barra superior"], ["whatsapp", "WhatsApp (formato 569XXXXXXXX)"], ["horario", "Horario"],
    ["direccionVentaPresencial", "Dirección de venta presencial (vacía = se oculta junto con el mapa)"], ["ciudad", "Ciudad"], ["email", "Correo de contacto"],
    ["instagram", "Instagram (sin @)"], ["facebook", "Facebook (URL, vacío = se oculta)"], ["tiktok", "TikTok (sin @, vacío = se oculta)"],
    ["mapa", "Mapa (URL de Google Maps > Compartir > Insertar mapa)"],
  ];
  async function cargarTienda() {
    const { data, error } = await sb.from("tienda").select("*").eq("id", 1).single();
    if (error) return fallo(error, "No se cargaron los datos de la tienda");
    st.tienda = data;
    $("#f-tienda").innerHTML = CAMPOS_TIENDA.map(([k, t]) => `<div><label for="ft-${k}">${t}</label><input id="ft-${k}" data-k="${k}" value="${esc(data.datos[k])}"></div>`).join("")
      + `<div class="botonera"><button class="btn">Guardar</button></div>`;
  }
  $("#f-tienda").addEventListener("submit", async e => {
    e.preventDefault();
    const datos = { ...st.tienda.datos };
    $$("#f-tienda [data-k]").forEach(i => datos[i.dataset.k] = i.value.trim());
    if (datos.whatsapp && !/^569\d{8}$/.test(datos.whatsapp)) return toast("El WhatsApp debe ser 569 seguido de 8 números.", true);
    if (datos.mapa && !/^https:\/\/(www\.)?google\.[a-z.]+\/maps/.test(datos.mapa)) return toast("El mapa debe ser una URL de Google Maps.", true);
    const { data, error } = await sb.from("tienda").update({ datos }).eq("id", 1).eq("actualizado", st.tienda.actualizado).select();
    if (error) return fallo(error, "No se guardó");
    if (!data.length) return toast("Otro administrador guardó cambios mientras editabas. Recarga la página.", true);
    st.tienda = data[0]; toast("Datos de la tienda guardados");
  });

  const tabla = (titulo, cols, filas) => `<h3>${titulo}</h3>${filas.length ? `<table><thead><tr>${cols.map(c => `<th class="${c[2] || ""}">${c[0]}</th>`).join("")}</tr></thead>
      <tbody>${filas.map(f => `<tr>${cols.map(c => `<td class="${c[2] || ""}">${c[1](f)}</td>`).join("")}</tr>`).join("")}</tbody></table>` : `<p class="nota">Sin datos.</p>`}`;

  /* ---------- Gastos ---------- */
  const CATEGORIAS_GASTO = ["Producción: Plantas y semillas", "Producción: Tierra y abono", "Producción: Maceteros y contenedores", "Ferias y permisos", "Transporte", "Publicidad", "Software y dominio", "Herramientas y equipamiento", "Impuestos", "Otros gastos"];
  const CANALES = ["Venta presencial", "WhatsApp / Instagram", "Por mayor", "Otro"];
  const DOCUMENTOS = ["", "Boleta", "Factura", "Recibo / Comprobante", "Sin Documento"];
  const hoy = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/Santiago" }); // AAAA-MM-DD
  const pesos = s => /^\$?\s*(\d+|\d{1,3}(\.\d{3})+)$/.test(s.trim()) ? +s.replace(/\D/g, "") : NaN; // 15000 o 15.000
  const lista = (ops, sel) => (ops.includes(sel) ? ops : [...ops, sel]).map(o => `<option value="${esc(o)}" ${o === sel ? "selected" : ""}>${esc(o) || "—"}</option>`).join("");
  $("#g-mes").value = hoy().slice(0, 7);
  $("#g-mes").addEventListener("change", cargarGastos);

  let pedidoGastos = 0;
  async function cargarGastos() {
    const mes = $("#g-mes").value || ($("#g-mes").value = hoy().slice(0, 7));
    const [a, m] = mes.split("-").map(Number);
    const desde = mes + "-01", hasta = m === 12 ? `${a + 1}-01-01` : `${a}-${String(m + 1).padStart(2, "0")}-01`;
    if (!$("#f-gasto").innerHTML) formGasto({});
    const turno = ++pedidoGastos;
    const [r, g, f] = await Promise.all([
      sb.rpc("finanzas_mes", { p_mes: desde }),
      sb.from("gastos").select("*").gte("fecha", desde).lt("fecha", hasta).order("fecha", { ascending: false }).order("id", { ascending: false }),
      sb.from("finanzas").select("*").eq("id", 1).single(),
    ]);
    if (turno !== pedidoGastos) return; // se eligió otro mes mientras cargaba
    const error = r.error || g.error || f.error;
    if (error) return fallo(error, "No se cargaron los gastos");
    st.gastos = g.data; st.finanzas = f.data;
    pintarGastos(r.data);
    if (!$("#f-finanzas").contains(document.activeElement)) formFinanzas();
  }
  function pintarGastos(d) {
    const util = d.ventas - d.gastos, pct = d.ventas ? ` · ${Math.round(util / d.ventas * 100)}% de margen` : "";
    const kpi = (t, v, nota = "") => `<div class="kpi"><small>${t}</small><strong>${clp(v).replace("$-", "−$")}</strong><small>${nota}</small></div>`;
    $("#g-resumen").innerHTML = `<div class="kpis">
      ${kpi("Ventas del mes", d.ventas)}${kpi("Gastos del mes", d.gastos, `${clp(d.compras)} en producción`)}
      ${kpi("Utilidad", util, `Ventas menos gastos${pct}`)}
      ${kpi("Margen estimado de lo vendido", d.ventas * (100 - d.costo_pct) / 100, `Con costo de ${d.costo_pct}% del precio`)}
      ${d.por_pagar ? kpi("Por pagar", d.por_pagar) : ""}</div>`;
    $("#lista-gastos").innerHTML = st.gastos.map(x => `<article class="tarjeta" data-gasto="${x.id}">
      <div class="cab"><strong>${esc(x.categoria)}</strong><span class="estado ${x.pendiente ? "pendiente" : ""}">${x.tipo === "ingreso" ? (x.pendiente ? "Ingreso por cobrar" : "Otro ingreso") : (x.pendiente ? "Por pagar" : "Gasto")}</span>
        <span class="nota">${x.fecha.split("-").reverse().join("/")}</span><span class="total">${clp(x.monto)}</span></div>
      <div class="nota">${[x.detalle, x.proveedor, x.metodo, `${x.documento} ${x.numero}`.trim(), x.fijo ? "Fijo" : ""].filter(Boolean).map(esc).join(" · ")}</div>
      <div class="botonera"><button class="btn sec chico" data-editar-gasto>Editar</button><button class="btn peligro chico" data-borrar-gasto>Borrar</button></div></article>`).join("") || `<p class="nota">Nada anotado en este mes. Las ventas de Pedidos ya están sumadas arriba.</p>`;
    $("#g-tablas").innerHTML =
      tabla("Ventas por canal", [["Canal", x => esc(x.canal)], ["Ventas", x => x.n, "n"], ["Monto", x => clp(x.monto), "n"]], d.por_canal) +
      tabla("Gastos por categoría", [["Categoría", x => esc(x.categoria)], ["Monto", x => clp(x.monto), "n"]], d.por_categoria);
  }

  function formGasto(x) {
    const f = $("#f-gasto"), ing = x.tipo === "ingreso";
    f.dataset.id = x.id || "";
    $("#g-titulo").textContent = x.id ? "Editar lo anotado" : "Anotar";
    f.innerHTML = `
      <div class="doble">
        <div><label for="fg-tipo">Tipo</label><select id="fg-tipo"><option value="gasto">Gasto</option><option value="ingreso" ${ing ? "selected" : ""}>Otro ingreso (venta que no está en Pedidos)</option></select></div>
        <div><label for="fg-fecha">Fecha</label><input id="fg-fecha" type="date" required value="${x.fecha || hoy()}"></div>
      </div>
      <div class="doble">
        <div><label for="fg-monto">Monto</label><input id="fg-monto" inputmode="numeric" autocomplete="off" required placeholder="Ej: 15.000" value="${x.monto ? x.monto.toLocaleString("es-CL") : ""}"></div>
        <div><label for="fg-cat">${ing ? "Canal" : "Categoría"}</label><select id="fg-cat">${lista(ing ? CANALES : CATEGORIAS_GASTO, x.categoria || (ing ? CANALES : CATEGORIAS_GASTO)[0])}</select></div>
      </div>
      <div class="doble">
        <div><label for="fg-det">Detalle</label><input id="fg-det" maxlength="300" value="${esc(x.detalle)}"></div>
        <div><label for="fg-prov">${ing ? "Cliente" : "Proveedor"}</label><input id="fg-prov" maxlength="120" value="${esc(x.proveedor)}"></div>
      </div>
      <div class="doble">
        <div><label for="fg-met">Método de pago</label><select id="fg-met">${lista(["", ...PAGOS.map(cap)], x.metodo || "")}</select></div>
        <div class="doble"><div><label for="fg-doc">Documento</label><select id="fg-doc">${lista(DOCUMENTOS, x.documento || "")}</select></div>
          <div><label for="fg-num">Número</label><input id="fg-num" maxlength="40" value="${esc(x.numero)}"></div></div>
      </div>
      <label class="check" ${ing ? "hidden" : ""}><input type="checkbox" id="fg-fijo" ${x.fijo ? "checked" : ""}> Gasto fijo (se repite todos los meses)</label>
      <label class="check"><input type="checkbox" id="fg-pend" ${x.pendiente ? "checked" : ""}> ${ing ? "Falta cobrarlo" : "Falta pagarlo"}</label>
      <div class="botonera"><button class="btn" id="fg-guardar">${x.id ? "Guardar cambios" : "Anotar"}</button>${x.id ? `<button type="button" class="btn sec" id="fg-cancelar">Cancelar</button>` : ""}</div>`;
  }
  const leerGasto = () => {
    const tipo = $("#fg-tipo").value;
    return { tipo, fecha: $("#fg-fecha").value, monto: pesos($("#fg-monto").value), categoria: $("#fg-cat").value, detalle: $("#fg-det").value.trim(), proveedor: $("#fg-prov").value.trim(),
      fijo: tipo === "gasto" && $("#fg-fijo").checked, metodo: $("#fg-met").value, documento: $("#fg-doc").value, numero: $("#fg-num").value.trim(), pendiente: $("#fg-pend").checked };
  };
  $("#f-gasto").addEventListener("change", e => {
    if (e.target.id === "fg-tipo") { formGasto({ ...leerGasto(), id: +$("#f-gasto").dataset.id || null, categoria: "" }); $("#fg-tipo").focus(); }
  });
  $("#f-gasto").addEventListener("click", e => { if (e.target.closest("#fg-cancelar")) formGasto({}); });
  $("#f-gasto").addEventListener("submit", async e => {
    e.preventDefault();
    const id = +e.target.dataset.id || null, datos = leerGasto(), btn = $("#fg-guardar");
    if (!(datos.monto > 0 && datos.monto <= 2147483647)) { $("#fg-monto").focus(); return toast("Escribe el monto en pesos, por ejemplo 15.000.", true); }
    btn.disabled = true;
    const { data, error } = await (id ? sb.from("gastos").update(datos).eq("id", id) : sb.from("gastos").insert(datos)).select();
    btn.disabled = false;
    if (error || !data.length) return fallo(error || "ya no existe o no tienes permiso", "No se guardó");
    toast(id ? "Cambios guardados" : `Anotado: ${clp(datos.monto)}`);
    formGasto(id ? {} : { tipo: datos.tipo, categoria: datos.categoria, fecha: datos.fecha }); // listo para la siguiente boleta
    if (!id) $("#fg-monto").focus();
    $("#g-mes").value = datos.fecha.slice(0, 7); cargarGastos();
  });
  $("#lista-gastos").addEventListener("click", async e => {
    const card = e.target.closest("[data-gasto]"); if (!card) return;
    const x = st.gastos.find(g => g.id === +card.dataset.gasto);
    if (e.target.closest("[data-editar-gasto]")) { formGasto(x); $("#g-titulo").scrollIntoView({ block: "center" }); $("#fg-monto").focus({ preventScroll: true }); }
    if (e.target.closest("[data-borrar-gasto]")) {
      if (!confirm(`¿Borrar "${x.categoria}" por ${clp(x.monto)}? No se puede deshacer.`)) return;
      const { data, error } = await sb.from("gastos").delete().eq("id", x.id).select("id");
      if (error || !data.length) fallo(error || "ya no existe o no tienes permiso", "No se borró"); else toast("Borrado");
      if (+$("#f-gasto").dataset.id === x.id) formGasto({});
      cargarGastos();
    }
  });

  function formFinanzas() {
    const x = st.finanzas;
    $("#f-finanzas").innerHTML = `
      <div><label for="ff-pct">Costo estimado de una planta (% de su precio)</label><input id="ff-pct" type="number" min="0" max="100" step="1" required inputmode="numeric" value="${x.costo_pct}"></div>
      <div><label for="ff-url">Dirección del Apps Script (termina en /exec)</label><input id="ff-url" type="url" value="${esc(x.hoja_url)}" placeholder="https://script.google.com/macros/s/…/exec"></div>
      <div class="botonera"><button class="btn">Guardar</button></div>
      <div><label for="ff-clave">Clave de la hoja</label><input id="ff-clave" type="password" readonly autocomplete="off" value="${esc(x.clave)}">
        <div class="botonera"><button type="button" class="btn sec chico" id="ff-copiar">Copiar clave</button><button type="button" class="btn peligro chico" id="ff-cambiar">Cambiar clave</button></div>
        <p class="nota">Quien tenga la clave puede leer tus ventas y gastos. Pégala solo en la hoja, en Configuracion, celda B19.</p></div>`;
  }
  async function guardarFinanzas(cambios, ok) {
    const { data, error } = await sb.from("finanzas").update(cambios).eq("id", 1).select();
    if (error || !data.length) return fallo(error || "no tienes permiso", "No se guardó");
    st.finanzas = data[0]; formFinanzas(); toast(ok); cargarGastos();
  }
  $("#f-finanzas").addEventListener("submit", e => {
    e.preventDefault();
    const hoja_url = $("#ff-url").value.trim();
    if (hoja_url && !/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(hoja_url)) return toast("La dirección debe partir con https://script.google.com/macros/s/ y terminar en /exec.", true);
    guardarFinanzas({ costo_pct: +$("#ff-pct").value, hoja_url }, "Ajustes guardados");
  });
  $("#f-finanzas").addEventListener("click", async e => {
    if (e.target.closest("#ff-copiar")) {
      try { await navigator.clipboard.writeText(st.finanzas.clave); toast("Clave copiada"); } catch (err) { fallo(err, "No se copió"); }
    }
    if (e.target.closest("#ff-cambiar") && confirm("¿Cambiar la clave? La hoja deja de actualizarse hasta que pegues la nueva en Configuracion, celda B19."))
      guardarFinanzas({ clave: [...crypto.getRandomValues(new Uint8Array(32))].map(b => b.toString(16).padStart(2, "0")).join("") }, "Clave cambiada. Cópiala en la hoja.");
  });
  // El Apps Script de la hoja cambia una fecha y con eso Google vuelve a pedir los datos. Sin cabeceras propias, o lo rechaza.
  $("#g-hoja").addEventListener("click", async () => {
    const x = st.finanzas, btn = $("#g-hoja");
    if (!x?.hoja_url) { $("#t-gastos details.mas-datos").open = true; $("#ff-url")?.focus(); return toast("Primero conecta la hoja: falta la dirección del Apps Script.", true); }
    btn.disabled = true; btn.textContent = "Actualizando…";
    try {
      const r = await fetch(x.hoja_url, { method: "POST", body: x.clave, signal: AbortSignal.timeout(30000) });
      const res = (await r.text()).trim();
      if (res === "ok") toast("Google Sheets se está actualizando. Puede tardar un minuto.");
      else if (res === "clave") toast("La clave de la hoja no coincide. Cópiala de nuevo en Configuracion, celda B19.", true);
      else throw new Error("la hoja respondió algo inesperado");
    } catch (err) { fallo(err, "No se actualizó Google Sheets"); }
    finally { btn.disabled = false; btn.textContent = "Actualizar Google Sheets"; }
  });

  /* ---------- Métricas ---------- */
  $("#m-dias").addEventListener("change", cargarMetricas);
  async function cargarMetricas() {
    const dias = $("#m-dias").value;
    const { data: m, error } = await sb.rpc("metricas", { p_dias: dias ? +dias : null });
    if (error) return fallo(error, "No se cargaron las métricas");
    const a = m.resumen.actual, b = m.resumen.anterior || {};
    const comp = (k, dinero) => {
      if (!dias) return "";
      const d = a[k] - (b[k] || 0);
      return `<small>${d >= 0 ? "▲" : "▼"} ${dinero ? clp(Math.abs(d)) : Math.abs(d)} vs período anterior</small>`;
    };
    const kpi = (t, k, dinero) => `<div class="kpi"><small>${t}</small><strong>${dinero ? clp(a[k]) : a[k]}</strong>${comp(k, dinero)}</div>`;
    const max = Math.max(1, ...m.por_dia.map(d => d.monto || 0));
    $("#metricas").innerHTML = `
      <div class="kpis">${kpi("Pedidos", "pedidos")}${kpi("Monto (sin cancelados)", "monto", true)}${kpi("Cobrado (pagado + entregado)", "cobrado", true)}${kpi("Cancelados", "cancelados")}</div>
      <h3>Ventas por día</h3>
      <div class="barras" role="img" aria-label="Monto vendido por día">${m.por_dia.map(d => `<span style="height:${Math.round((d.monto || 0) / max * 100)}%" title="${d.dia}: ${clp(d.monto)} (${d.pedidos} pedidos)"></span>`).join("") || `<p class="nota">Sin ventas en el período.</p>`}</div>
      <p class="nota">Por estado: ${Object.entries(m.por_estado).map(([k, v]) => `${cap(k)} ${v}`).join(" · ") || "—"}<br>
      Por origen: ${Object.entries(m.por_origen).map(([k, v]) => `${ORIGENES[k]} ${v}`).join(" · ") || "—"}</p>
      ${tabla("Productos más vendidos", [["Producto", r => esc(r.nombre)], ["Unidades", r => r.cantidad, "n"], ["Monto", r => clp(r.monto), "n"]], m.top_productos)}
      ${tabla("Stock más valioso", [["Producto", r => esc(r.nombre)], ["Cantidad", r => r.cantidad, "n"], ["Valor", r => clp(r.valor), "n"]], m.stock_valor)}`;
  }

  iniciar();
})();
