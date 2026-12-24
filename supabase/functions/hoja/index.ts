// Edge Function "hoja": entrega a Google Sheets, como CSV, los datos de public.hoja_datos.
//   ?hoja=gastos|ingresos|productos|top|inventario&ano=2026&clave=<clave>   (top pide además &mes=1 a 12)
// Se despliega SIN verificar JWT: Google Sheets no manda sesión. Lo que protege los datos es la clave.
const COLUMNAS = { gastos: 11, ingresos: 10, productos: 9, top: 4, inventario: 5 };

// Un texto que parte con = + - @ se leería como fórmula en la hoja: va con un ' delante. Los números no.
function celda(v) {
  let s = String(v ?? "");
  if (typeof v === "string" && /^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
const responder = (status, cuerpo, tipo = "text/plain") =>
  new Response(cuerpo, { status, headers: { "Content-Type": `${tipo}; charset=utf-8`, "Cache-Control": "no-store" } });

Deno.serve(async (req) => {
  const q = new URL(req.url).searchParams;
  const hoja = q.get("hoja") || "", ano = q.get("ano") || "", mes = q.get("mes") || "", clave = q.get("clave") || "";
  if (!Object.hasOwn(COLUMNAS, hoja) || !/^20\d\d$/.test(ano) || !/^[0-9a-f]{64}$/.test(clave) ||
      (hoja === "top" && !/^(0?[1-9]|1[0-2])$/.test(mes))) {
    return responder(400, "Faltan datos o están mal: hoja, ano, clave y, en top, mes (1 a 12).");
  }
  try {
    const llave = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const r = await fetch(`${Deno.env.get("SUPABASE_URL")}/rest/v1/rpc/hoja_datos`, {
      method: "POST", signal: AbortSignal.timeout(15000),
      headers: { apikey: llave, Authorization: `Bearer ${llave}`, "Content-Type": "application/json" },
      body: JSON.stringify({ p_clave: clave, p_hoja: hoja, p_ano: Number(ano), p_mes: mes ? Number(mes) : null }),
    });
    if (!r.ok) {
      const e = await r.json().catch(() => ({}));
      if (e.message === "Clave incorrecta") return responder(403, "Clave incorrecta.");
      throw new Error(`hoja_datos ${r.status} ${e.code || ""}`);
    }
    const filas = await r.json();
    // IMPORTDATA falla con un texto vacío: sin filas va una con el aviso.
    if (!filas.length) filas.push([`Sin registros en ${ano}`, ...Array(COLUMNAS[hoja] - 1).fill("")]);
    return responder(200, filas.map((f) => f.map(celda).join(",")).join("\r\n") + "\r\n", "text/csv");
  } catch (e) {
    console.error("hoja:", hoja, ano, e.message);
    return responder(502, "No se pudieron leer los datos. Intenta de nuevo.");
  }
});
