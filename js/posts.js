/* Pestaña "Posts" del panel: arma el carrusel de Instagram de cada planta (martes y viernes).
   Los textos base están en js/posts-contenido.js; lo que se edita aquí se guarda en la tabla posts.
   admin.js llama a Posts.crear() y le pasa la conexión y los avisos. */
const Posts = (() => {
  /* ---------- Calendario ---------- */
  const INICIO = "2026-12-29"; // primer post: el viernes 25 era Navidad
  const DIAS = [2, 5]; // martes y viernes
  const hoy = () => new Date().toLocaleDateString("sv-SE", { timeZone: "America/Santiago" }); // AAAA-MM-DD
  // Próximas n fechas de publicación desde `desde`; si hoy ya se publicó, hoy no cuenta
  function fechas(n, desde, yaHoy) {
    const f = new Date((desde > INICIO ? desde : INICIO) + "T12:00:00Z"), out = [];
    while (out.length < n) {
      const s = f.toISOString().slice(0, 10);
      if (DIAS.includes(f.getUTCDay()) && !(yaHoy && s === desde)) out.push(s);
      f.setUTCDate(f.getUTCDate() + 1);
    }
    return out;
  }
  // Primero las que nunca se han publicado (en su orden) y después la publicada hace más tiempo: la rueda no se acaba
  const ordenar = lista => [...lista].sort((a, b) => (a.publicado || "").localeCompare(b.publicado || "") || a.orden - b.orden);
  const fechaLarga = s => new Date(s + "T12:00:00Z").toLocaleDateString("es-CL", { timeZone: "UTC", weekday: "long", day: "numeric", month: "long" });

  /* ---------- Campos ---------- */
  const CAMPOS = [ // [clave, título, filas, lámina, ayuda]
    ["nombre", "Nombre de la planta", 1, "1 · Portada"],
    ["descripcion", "Descripción", 3, "2 · Cómo es"],
    ["ficha", "Ficha técnica (4 líneas)", 4, "2 · Cómo es", "Una por línea, así: Luz: pleno sol"],
    ["cientifico", "Nombre científico", 1, "3 · Ciencia"],
    ["familia", "Familia", 1, "3 · Ciencia"],
    ["origen", "Origen", 1, "3 · Ciencia"],
    ["hallazgo", "Qué dice la ciencia", 4, "3 · Ciencia", "Con una fuente confiable, que se nombra en el texto de la publicación"],
    ["usos", "Usos", 4, "4 · Usos", "Uno por línea, así: Al horno: con papas y pollo"],
    ["precaucion", "Precaución (opcional)", 2, "4 · Usos"],
    ["cuidados", "Cuidados", 5, "5 · Cuidados", "Uno por línea, así: Riego: cuando la tierra esté seca"],
    ["dato", "Dato curioso", 3, "6 · Dato curioso"],
    ["cierre", "Invitación a preguntar", 2, "7 · Cierre"],
  ];
  const OPCIONALES = ["precaucion"];
  const CIERRE = "Escríbenos por mensaje directo o WhatsApp y te contamos qué tenemos hoy.";
  const LARGO_TEXTO = 2200; // límite de Instagram

  // Producto del catálogo que todavía no tiene post escrito: parte con lo que ya dice su ficha
  const desdeProducto = p => ({
    id: p.id, productos: [p.id], nombre: p.nombre, descripcion: p.descripcion, ficha: "", cientifico: "", familia: "", origen: "", hallazgo: "",
    usos: p.culinario.join("\n"), precaucion: "", cuidados: p.cuidados.filter(Boolean).join("\n"), dato: "",
    texto: `${p.nombre} 🌿\n\n${p.descripcion}\n\n¿Quieren saber qué plantas tenemos disponibles? Escríbannos por mensaje o entren al link en la bio.\n\n#HuertoListo #HuertoEnCasa #SantiagoDeChile`,
  });
  // Un post por planta con al menos un producto visible en la tienda
  function armarPlantas(contenido, productos, filas) {
    const visibles = new Map(productos.filter(p => !p.oculto).map(p => [p.id, p]));
    const cubiertos = new Set(contenido.flatMap(c => c.productos));
    return [...contenido, ...[...visibles.values()].filter(p => !cubiertos.has(p.id)).map(desdeProducto)]
      .map((base, orden) => {
        const fila = filas.get(base.id), foto = base.productos.map(id => visibles.get(id)).find(p => p?.imagen)?.imagen || "";
        const datos = { cierre: CIERRE, ...base, ...fila?.contenido };
        const falta = [...CAMPOS.filter(([k]) => !OPCIONALES.includes(k) && !String(datos[k] || "").trim()).map(c => c[1]),
          ...(String(datos.texto || "").trim() ? [] : ["Texto de la publicación"]), ...(foto ? [] : ["Foto del producto"])];
        return { id: base.id, orden, base: { cierre: CIERRE, ...base }, datos, foto, falta, publicado: fila?.publicado || null, version: fila?.actualizado, visible: base.productos.some(id => visibles.has(id)) };
      }).filter(p => p.visible);
  }

  /* ---------- Láminas (1080x1440; lo importante queda dentro de un recorte 4:5) ---------- */
  const W = 1080, H = 1440, M = 72, ANCHO = W - 2 * M;
  const VERDE = "#163a24", TIERRA = "#96602c", CREMA = "#f7f4ec", CLARO = "#e7efe8", LINEA = "#cfdbd1", OCRE = "#e3b57c";
  // Zona útil [x, y, ancho, alto] de las fotos del catálogo que traen bandas borrosas
  const RECORTES = {
    "img/productos/oregano.jpg": [.09, 0, .82, 1], "img/productos/romero.jpg": [.09, 0, .82, 1],
    "img/productos/tomate-cal-ace.jpg": [.12, 0, .76, 1], "img/productos/poroto-verde-enredadera.jpg": [.105, 0, .79, 1],
    "img/productos/pimenton-amarillo.jpg": [.42, .245, .58, .505], "img/productos/mini-huerto-albahaca.jpg": [0, .2, .92, .6],
  };
  const osw = s => `600 ${s}px Oswald`, nun = (s, p = 500) => `${p} ${s}px Nunito`;
  const imagenes = new Map();
  function imagen(src) {
    if (!imagenes.has(src)) imagenes.set(src, new Promise((ok, mal) => {
      const i = new Image(); i.crossOrigin = "anonymous"; // las fotos subidas vienen de Supabase
      i.onload = () => ok(i); i.onerror = () => { imagenes.delete(src); mal(new Error("no cargó la foto " + src)); };
      i.src = /^https:/.test(src) ? src + "?laminas" : src; // otra dirección: la lista de productos ya guardó en caché la misma foto sin permiso para el canvas
    }));
    return imagenes.get(src);
  }
  const fuentes = () => Promise.all([osw(40), nun(40), nun(40, 600), nun(40, 700)].map(f => document.fonts.load(f, "ñ")));

  function foto(x, img, src, X, Y, w, h, r = 0, foco = .5) { // foco: qué parte se ve si sobra alto (0 = arriba)
    const [a, b, c, d] = RECORTES[src] || [0, 0, 1, 1];
    let sx = a * img.width, sy = b * img.height, sw = c * img.width, sh = d * img.height;
    if (sw / sh > w / h) { const n = sh * w / h; sx += (sw - n) / 2; sw = n; } else { const n = sw * h / w; sy += (sh - n) * foco; sh = n; }
    x.save(); x.beginPath(); x.roundRect(X, Y, w, h, r); x.clip(); x.drawImage(img, sx, sy, sw, sh, X, Y, w, h); x.restore();
  }
  // Escribe (o solo mide, con o.medir) texto con *palabras destacadas*. Devuelve el alto usado; Y es el borde de arriba
  function escribir(x, t, X, Y, o) {
    const { s, max, color = VERDE, hi = TIERRA, fuente = nun(s), fuerte = nun(s, 700), centro = false, medir = false } = o, lh = o.lh || Math.round(s * 1.36);
    x.textAlign = "left"; x.textBaseline = "alphabetic";
    let alto = 0, marca = false;
    for (const parrafo of String(t).split("\n")) {
      const palabras = parrafo.split(/\s+/).filter(Boolean).map(p => {
        let w = 0;
        const partes = p.split("*").map((txt, i) => { if (i) marca = !marca; x.font = marca ? fuerte : fuente; const m = x.measureText(txt).width; w += m; return { txt, marca, m }; });
        return { partes, w };
      });
      x.font = fuente; const esp = x.measureText(" ").width, lineas = [[]]; let ancho = 0;
      for (const p of palabras) {
        if (p.w > max) alto = Infinity; // una palabra sola no cabe
        const actual = lineas.at(-1);
        if (actual.length && ancho + esp + p.w > max) { lineas.push([p]); ancho = p.w; } else { ancho += (actual.length ? esp : 0) + p.w; actual.push(p); }
      }
      for (const l of lineas) {
        if (!medir) {
          let px = centro ? X + (max - l.reduce((a, p) => a + p.w, esp * (l.length - 1))) / 2 : X;
          for (const p of l) { for (const q of p.partes) { x.font = q.marca ? fuerte : fuente; x.fillStyle = q.marca ? hi : color; x.fillText(q.txt, px, Y + alto + s); px += q.m; } px += esp; }
        }
        alto += lh;
      }
    }
    return alto;
  }
  // El tamaño más grande con el que `medir(s)` cabe en `alto`; si ni el mínimo cabe, avisa
  function tamano(medir, alto, grande, chico, avisos, que) {
    for (let s = grande; s >= chico; s -= 2) if (medir(s) <= alto) return s;
    avisos.push(`${que}: el texto no cabe, acórtalo`); return chico;
  }
  const lineas = t => String(t).split("\n").map(l => l.trim()).filter(Boolean).map(l => { const i = l.indexOf(":"); return i > 0 && i < 32 ? [l.slice(0, i), l.slice(i + 1).trim()] : ["", l]; });
  function logo(x, img, y = 62, w = 300) { x.drawImage(img, (W - w) / 2, y, w, w * img.height / img.width); }
  function titulo(x, t, o = {}) { escribir(x, t, M, 168, { s: 92, max: ANCHO, fuente: osw(92), fuerte: osw(92), centro: true, lh: 110, ...o }); }
  // Lista de "Título: texto" con una línea fina entre filas, repartida en el alto disponible
  function filas(x, lista, Y, alto, avisos, que) {
    const fila = (s, [t, d], y, medir) => {
      const a = t ? escribir(x, t.toUpperCase(), M, y, { s, max: ANCHO, fuente: osw(s), fuerte: osw(s), color: TIERRA, medir }) : 0;
      return a + escribir(x, d.charAt(0).toUpperCase() + d.slice(1), M, y + a, { s, max: ANCHO, medir });
    };
    const total = s => lista.reduce((a, f) => a + fila(s, f, 0, true), 0) + (lista.length - 1) * 44;
    const s = tamano(total, alto, 58, 34, avisos, que), aire = 44 + Math.min(50, Math.max(0, alto - total(s)) / lista.length);
    let y = Y;
    lista.forEach((f, i) => {
      y += fila(s, f, y);
      if (i < lista.length - 1) { x.fillStyle = LINEA; x.fillRect(M, y + aire / 2, ANCHO, 2); y += aire; }
    });
  }
  const panel = (x, Y, h, color = CLARO) => { x.fillStyle = color; x.beginPath(); x.roundRect(M, Y, ANCHO, h, 20); x.fill(); };

  const LAMINAS = [
    function portada(x, d, r, avisos) {
      logo(x, r.logo, 62, 330);
      const [uno, ...resto] = d.nombre.toUpperCase().split(/\s+/), l = [uno, resto.join(" ")].filter(Boolean);
      const mide = s => { x.font = osw(s); return Math.max(...l.map(t => x.measureText(t).width)); };
      const s = tamano(mide, ANCHO, 162, 80, avisos, "Portada");
      const arriba = 156 + (390 - l.length * s * 1.12) / 2;
      l.forEach((t, i) => escribir(x, t, M, arriba + i * s * 1.12, { s, max: ANCHO + 2, fuente: osw(s), color: i ? TIERRA : VERDE, centro: true }));
      x.fillStyle = VERDE; x.fillRect(0, 560, 340, H - 560);
      foto(x, r.foto, d.foto, 340, 560, W - 340, H - 560);
      // Nombre científico en vertical, como letrero de planta
      x.save(); x.translate(205, 1000); x.rotate(-Math.PI / 2); x.textAlign = "center"; x.fillStyle = CREMA;
      let c = 68; do { x.font = `italic ${nun(c, 600)}`; c -= 2; } while (x.measureText(d.cientifico).width > 760 && c > 30);
      x.fillText(d.cientifico, 0, 0); x.restore();
    },
    function comoEs(x, d, r, avisos) {
      logo(x, r.logo); titulo(x, "CÓMO *ES*");
      foto(x, r.foto, d.foto, M, 330, 420, 560, 20);
      const max = ANCHO - 420 - 44, mide = s => escribir(x, d.descripcion, 0, 0, { s, max, medir: true });
      const s = tamano(mide, 560, 48, 34, avisos, "Cómo es, descripción");
      escribir(x, d.descripcion, M + 464, 330 + (560 - mide(s)) / 2, { s, max });
      const f = lineas(d.ficha).slice(0, 4), w = ANCHO / 2 - 22;
      if (lineas(d.ficha).length > 4) avisos.push("Cómo es: la ficha técnica muestra solo 4 líneas");
      const s2 = tamano(z => Math.max(...f.map(([, v]) => escribir(x, v, 0, 0, { s: z, max: w, medir: true }))), 116, 42, 32, avisos, "Cómo es, ficha técnica");
      f.forEach(([t, v], i) => {
        const X = M + (i % 2) * (w + 44), Y = 940 + (i >> 1) * 220;
        x.fillStyle = LINEA; x.fillRect(X, Y, w, 2);
        escribir(x, t.toUpperCase(), X, Y + 16, { s: 38, max: w, fuente: osw(38), color: TIERRA });
        escribir(x, v.charAt(0).toUpperCase() + v.slice(1), X, Y + 74, { s: s2, max: w });
      });
    },
    function ciencia(x, d, r, avisos) {
      logo(x, r.logo); titulo(x, "SU *CIENCIA*");
      const fc = s => `italic ${nun(s, 700)}`;
      const s = tamano(z => { x.font = fc(z); return x.measureText(d.cientifico).width; }, ANCHO, 84, 44, avisos, "Ciencia, nombre científico");
      escribir(x, d.cientifico, M, 340, { s, max: ANCHO + 2, fuente: fc(s), centro: true });
      const w = ANCHO / 2 - 22, celdas = [["FAMILIA", d.familia], ["ORIGEN", d.origen]];
      const s2 = tamano(z => Math.max(...celdas.map(([, v]) => escribir(x, v, 0, 0, { s: z, max: w, medir: true }))), 170, 42, 32, avisos, "Ciencia, familia y origen");
      celdas.forEach(([t, v], i) => {
        const X = M + i * (w + 44); x.fillStyle = LINEA; x.fillRect(X, 500, w, 2);
        escribir(x, t, X, 516, { s: 38, max: w, fuente: osw(38), color: TIERRA });
        escribir(x, v, X, 574, { s: s2, max: w });
      });
      panel(x, 780, 590);
      escribir(x, "¿QUÉ DICE LA CIENCIA?", M + 48, 822, { s: 46, max: ANCHO - 96, fuente: osw(46) });
      const mide = z => escribir(x, d.hallazgo, 0, 0, { s: z, max: ANCHO - 96, medir: true }), s3 = tamano(mide, 410, 50, 34, avisos, "Ciencia, hallazgo");
      escribir(x, d.hallazgo, M + 48, 910 + (410 - mide(s3)) / 2, { s: s3, max: ANCHO - 96 });
    },
    function usos(x, d, r, avisos) {
      logo(x, r.logo); titulo(x, "CÓMO *SE USA*");
      let fin = 1370;
      if (d.precaucion.trim()) {
        const t = `*Precaución:* ${d.precaucion}`, h = escribir(x, t, 0, 0, { s: 34, max: ANCHO - 80, medir: true }) + 60;
        if (h > 420) avisos.push("Usos, precaución: el texto no cabe, acórtalo");
        fin -= h; panel(x, fin, h); escribir(x, t, M + 40, fin + 28, { s: 34, max: ANCHO - 80 }); fin -= 50;
      }
      filas(x, lineas(d.usos), 340, fin - 340, avisos, "Usos");
    },
    function cuidados(x, d, r, avisos) {
      logo(x, r.logo); titulo(x, "CÓMO *CUIDARLA*");
      filas(x, lineas(d.cuidados), 340, 1030, avisos, "Cuidados");
    },
    function dato(x, d, r, avisos) {
      x.fillStyle = VERDE; x.fillRect(0, 0, W, H);
      logo(x, r.logoCrema); titulo(x, "DATO *CURIOSO*", { color: CREMA, hi: OCRE });
      const o = { max: ANCHO, color: CREMA, hi: OCRE }, mide = s => escribir(x, d.dato, 0, 0, { ...o, s, fuente: nun(s, 600), medir: true });
      const s = tamano(mide, 560, 68, 42, avisos, "Dato curioso");
      escribir(x, d.dato, M, 330 + (560 - mide(s)) / 2, { ...o, s, fuente: nun(s, 600) });
      foto(x, r.foto, d.foto, 0, 940, W, H - 940, 0, .2);
    },
    function cierre(x, d, r, avisos) {
      logo(x, r.logo, 100, 420);
      escribir(x, "¿QUÉ PLANTAS\n*HAY DISPONIBLES?*", M - 30, 270, { s: 116, max: ANCHO + 60, fuente: osw(116), fuerte: osw(116), centro: true, lh: 146 });
      foto(x, r.foto, d.foto, M, 640, 360, 480, 20);
      const max = ANCHO - 404, mide = s => escribir(x, d.cierre, 0, 0, { s, max, medir: true }), s = tamano(mide, 480, 54, 36, avisos, "Cierre");
      escribir(x, d.cierre, M + 404, 640 + (480 - mide(s)) / 2, { s, max });
      panel(x, 1190, 170, VERDE);
      escribir(x, "PREGÚNTANOS", M, 1202, { s: 62, max: ANCHO, fuente: osw(62), color: "#fff", centro: true });
      escribir(x, `${d.instagram ? "@" + d.instagram + "  ·  " : ""}huertolisto.cl`, M, 1288, { s: 38, max: ANCHO, color: "#fff", centro: true });
    },
  ];
  async function dibujar(d) {
    const [img, l, lc] = await Promise.all([imagen(d.foto), imagen("img/logo-horizontal.svg"), imagen("img/logo-horizontal-crema.svg"), fuentes()]);
    const r = { foto: img, logo: l, logoCrema: lc }, avisos = [], archivos = [];
    const c = Object.assign(document.createElement("canvas"), { width: W, height: H }), x = c.getContext("2d");
    for (const [i, lamina] of LAMINAS.entries()) {
      x.fillStyle = CREMA; x.fillRect(0, 0, W, H);
      lamina(x, d, r, avisos);
      const b = await new Promise(ok => c.toBlob(ok, "image/jpeg", .93));
      archivos.push(new File([b], `${d.id}-${i + 1}.jpg`, { type: "image/jpeg" }));
    }
    return { archivos, avisos };
  }

  /* ---------- ZIP sin compresión (los JPG ya vienen comprimidos) ---------- */
  const CRC = Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n; });
  const crc32 = b => { let c = ~0; for (const v of b) c = CRC[(c ^ v) & 255] ^ (c >>> 8); return ~c >>> 0; };
  async function zip(archivos) {
    const partes = [], indice = []; let pos = 0, largo = 0;
    for (const f of archivos) {
      const nombre = new TextEncoder().encode(f.name), datos = new Uint8Array(await f.arrayBuffer());
      const comun = new DataView(new ArrayBuffer(26)); // campos que comparten la cabecera local y el índice
      comun.setUint16(0, 20, true); comun.setUint16(2, 0x0800, true); comun.setUint16(8, 0x21, true); // nombres UTF-8, fecha fija 1980-01-01
      comun.setUint32(10, crc32(datos), true); comun.setUint32(14, datos.length, true); comun.setUint32(18, datos.length, true); comun.setUint16(22, nombre.length, true);
      const cola = new DataView(new ArrayBuffer(14)); cola.setUint32(10, pos, true);
      partes.push(Uint8Array.of(0x50, 0x4b, 3, 4), comun, nombre, datos);
      indice.push(Uint8Array.of(0x50, 0x4b, 1, 2, 20, 0), comun, cola, nombre);
      pos += 30 + nombre.length + datos.length; largo += 46 + nombre.length;
    }
    const fin = new DataView(new ArrayBuffer(22));
    fin.setUint32(0, 0x06054b50, true); fin.setUint16(8, archivos.length, true); fin.setUint16(10, archivos.length, true); fin.setUint32(12, largo, true); fin.setUint32(16, pos, true);
    return new Blob([...partes, ...indice, fin], { type: "application/zip" });
  }

  /* ---------- Pestaña ---------- */
  function crear({ sb, $, esc, toast, fallo, productos, tienda }) {
    const caja = $("#posts");
    let filasBD = new Map(), plantas = [], abierta = null, d = null, archivos = [], problemas = [], turno = 0, reloj, urls = [];
    const cambiado = () => abierta ? Object.fromEntries([...CAMPOS.map(c => c[0]), "texto"].filter(k => d[k] !== abierta.base[k]).map(k => [k, d[k]])) : {};
    const sucio = () => !!abierta && [...CAMPOS.map(c => c[0]), "texto"].some(k => d[k] !== abierta.datos[k]);
    const enCelular = matchMedia("(pointer: coarse)").matches && !!navigator.canShare?.({ files: [new File(["a"], "a.jpg", { type: "image/jpeg" })] });

    async function cargar() {
      if (sucio()) return; // no pisar lo que se está escribiendo
      if (!plantas.length) caja.innerHTML = `<p class="nota">Cargando los posts…</p>`;
      const { data, error } = await sb.from("posts").select("*");
      if (error || !productos().length) {
        if (error) console.error(error);
        caja.innerHTML = `<p>${error ? "No se cargaron los posts. Revisa la conexión." : "No hay productos en el catálogo. Agrega uno para armar su post."}</p><button class="btn sec" data-reintentar>Reintentar</button>`;
        return;
      }
      filasBD = new Map(data.map(f => [f.id, f])); recalcular(); abrir(abierta?.id);
    }
    function recalcular() { plantas = armarPlantas(POSTS, productos(), filasBD); }
    function agenda() {
      const listas = ordenar(plantas.filter(p => !p.falta.length)), h = hoy();
      const f = fechas(listas.length, h, plantas.some(p => p.publicado === h));
      return listas.map((p, i) => ({ p, fecha: f[i] }));
    }
    function abrir(id) {
      const a = agenda();
      abierta = plantas.find(p => p.id === id) || a[0]?.p || plantas[0];
      if (!abierta) { caja.innerHTML = `<p class="nota">No hay plantas visibles en la tienda.</p>`; return; }
      d = { ...abierta.datos, foto: abierta.foto, instagram: tienda()?.instagram };
      pintar(a); redibujar();
    }
    function pintar(a) {
      const turnoDe = a.find(x => x.p === abierta), grupos = [...new Set(CAMPOS.map(c => c[3]))].map(g => [g, CAMPOS.filter(c => c[3] === g)]);
      const campo = ([k, t, n, , ayuda]) => `<div><label for="po-${k}">${t}</label>${n === 1 ? `<input id="po-${k}" data-post="${k}" value="${esc(d[k])}">` : `<textarea id="po-${k}" data-post="${k}" rows="${n}">${esc(d[k])}</textarea>`}${ayuda ? `<p class="nota">${ayuda}</p>` : ""}</div>`;
      caja.innerHTML = `
        <h2 id="po-titulo" tabindex="-1">${esc(abierta.datos.nombre)}</h2>
        <p class="nota">${abierta.falta.length ? "Sin fecha: le faltan textos" : turnoDe === a[0] ? `Es el próximo post: <strong>${fechaLarga(turnoDe.fecha)}</strong>` : `Le toca el ${fechaLarga(turnoDe.fecha)}`}${abierta.publicado ? ` · Publicado el ${fechaLarga(abierta.publicado)}` : ""}</p>
        <div class="laminas" id="po-laminas" tabindex="0" role="region" aria-label="Láminas del carrusel" aria-busy="true"></div>
        <p id="po-estado" class="msg" role="status"></p>
        <div class="botonera">
          <button class="btn" data-bajar disabled>${enCelular ? "Compartir láminas" : "Descargar láminas"}</button>
          <button class="btn sec" data-copiar>Copiar texto</button>
          <button class="btn sec" data-publicado>${abierta.publicado === hoy() ? "Desmarcar publicado" : "Marcar como publicado"}</button>
        </div>
        ${enCelular ? `<p class="nota">Guárdalas en tu galería y súbelas a Instagram como carrusel, en orden.</p>` : ""}
        <div class="form post-form">
          <div><label for="po-texto">Texto de la publicación</label><textarea id="po-texto" data-post="texto" rows="18">${esc(d.texto)}</textarea><p class="nota" id="po-largo"></p></div>
          <details class="mas-datos" ${abierta.falta.length ? "open" : ""}><summary>Editar los textos de las láminas</summary>
            <p class="nota">Lo que pongas entre asteriscos sale destacado: riega *al pie*. La foto se cambia en Productos.</p>
            <div class="form">${grupos.map(([g, c]) => `<fieldset><legend>${g}</legend>${c.map(campo).join("")}</fieldset>`).join("")}</div></details>
          <div class="botonera"><button class="btn" data-guardar disabled>Guardar cambios</button></div>
        </div>
        <h3>Calendario</h3>
        <ul class="agenda">${[...a, ...plantas.filter(p => p.falta.length).map(p => ({ p }))].map(({ p, fecha }) => `<li><button data-abrir="${esc(p.id)}" ${p === abierta ? `aria-current="true"` : ""}>
          <span>${fecha ? fechaLarga(fecha) : "Le faltan textos"}</span><strong>${esc(p.datos.nombre)}</strong><small>${p.publicado ? `Último: ${p.publicado.split("-").reverse().join("-")}` : ""}</small></button></li>`).join("")}</ul>`;
    }
    // Las láminas que se ven son los mismos archivos que se descargan
    async function redibujar() {
      const yo = ++turno, bajar = $("[data-bajar]", caja), lista = $("#po-laminas"), estado = $("#po-estado");
      archivos = []; bajar.disabled = true; $("[data-guardar]", caja).disabled = !sucio();
      const n = d.texto.length;
      $("#po-largo").textContent = `${n} de ${LARGO_TEXTO} caracteres`; $("#po-largo").classList.toggle("error", n > LARGO_TEXTO);
      const vacios = [...CAMPOS, ["texto", "Texto de la publicación"]].filter(([k]) => !OPCIONALES.includes(k) && !d[k].trim()).map(c => c[1]);
      if (!d.foto) vacios.push("Foto del producto");
      if (vacios.length) {
        problemas = [`Falta completar: ${vacios.join(", ")}`];
        lista.innerHTML = ""; lista.setAttribute("aria-busy", "false");
      } else {
        try {
          const r = await dibujar({ ...d, id: abierta.id });
          if (yo !== turno) return; // ya hay una versión más nueva
          problemas = r.avisos; archivos = r.archivos;
          urls.forEach(URL.revokeObjectURL); urls = archivos.map(f => URL.createObjectURL(f));
          const corrido = lista.scrollLeft;
          lista.innerHTML = urls.map((u, i) => `<img src="${u}" width="1080" height="1440" alt="Lámina ${i + 1} de ${urls.length}">`).join("");
          lista.scrollLeft = corrido; lista.setAttribute("aria-busy", "false");
        } catch (e) {
          if (yo !== turno) return;
          console.error(e); problemas = [`No se armaron las láminas: ${e.message}`];
        }
      }
      if (n > LARGO_TEXTO) problemas.push("El texto de la publicación es más largo de lo que permite Instagram");
      estado.textContent = problemas.join(". "); estado.classList.toggle("error", problemas.length > 0);
      bajar.disabled = problemas.length > 0;
    }
    // Crea o actualiza la fila, solo si nadie la cambió desde que se leyó
    async function guardar(cambios, accion) {
      const { id, version } = abierta;
      caja.inert = true; // lo que se escribiera mientras guarda se perdería
      const { data, error } = version
        ? await sb.from("posts").update(cambios).eq("id", id).eq("actualizado", version).select()
        : await sb.from("posts").insert({ id, ...cambios }).select();
      caja.inert = false;
      if (error && error.code !== "23505") { fallo(error, accion); return false; }
      if (error || !data.length) { toast("Otro administrador cambió este post. Copia lo que escribiste y recarga la página.", true); return false; }
      filasBD.set(id, data[0]); recalcular(); return true;
    }
    async function bajar() {
      if (enCelular) {
        try { await navigator.share({ files: archivos }); } catch (e) { if (e.name !== "AbortError") fallo(e, "No se pudo compartir"); }
        return;
      }
      const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(await zip(archivos)), download: `post-${abierta.id}.zip` });
      a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }
    caja.addEventListener("input", e => {
      const k = e.target.dataset.post; if (!k) return;
      d[k] = e.target.value; $("[data-bajar]", caja).disabled = true; $("[data-guardar]", caja).disabled = !sucio();
      clearTimeout(reloj); reloj = setTimeout(redibujar, 350);
    });
    caja.addEventListener("click", async e => {
      const b = e.target.closest("button"); if (!b) return;
      if ("reintentar" in b.dataset) return cargar();
      if ("bajar" in b.dataset) return bajar();
      if ("copiar" in b.dataset) return navigator.clipboard.writeText(d.texto).then(() => toast("Texto copiado"), err => fallo(err, "No se copió el texto"));
      if (b.dataset.abrir) {
        if (sucio() && !confirm("Tienes cambios sin guardar en este post. ¿Descartarlos?")) return;
        abrir(b.dataset.abrir); $("#po-titulo").focus({ preventScroll: true }); $("#po-titulo").scrollIntoView({ block: "center" });
      }
      if ("guardar" in b.dataset) {
        b.disabled = true; clearTimeout(reloj);
        if (await guardar({ contenido: cambiado() }, "No se guardó el post")) { toast("Post guardado"); abrir(abierta.id); } else b.disabled = false;
      }
      if ("publicado" in b.dataset) {
        if (sucio()) return toast("Guarda los cambios antes de marcarlo.", true);
        const quitar = abierta.publicado === hoy(); b.disabled = true;
        if (await guardar({ publicado: quitar ? null : hoy() }, "No se marcó el post")) { toast(quitar ? "Quedó sin publicar" : "Marcado como publicado"); abrir(abierta.id); } else b.disabled = false;
      }
    });
    return { cargar, sucio };
  }
  return { crear, fechas, ordenar, armarPlantas, lineas };
})();
