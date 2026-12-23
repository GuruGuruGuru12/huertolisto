// node pruebas/posts.test.js — revisa el calendario, la rotación y los textos base de los posts
const fs = require("fs"), assert = require("assert"), dir = __dirname + "/../js/";
const { Posts, POSTS, PRODUCTOS } = new Function(["productos.js", "posts-contenido.js", "posts.js"].map(f => fs.readFileSync(dir + f, "utf8")).join("\n") + "\nreturn { Posts, POSTS, PRODUCTOS };")();

assert.deepEqual(Posts.fechas(3, "2026-12-23", false), ["2026-12-29", "2027-01-01", "2027-01-05"]);
assert.deepEqual(Posts.fechas(2, "2027-01-05", false), ["2027-01-05", "2027-01-08"]);
assert.deepEqual(Posts.fechas(1, "2027-01-05", true), ["2027-01-08"]); // hoy ya se publicó

const ids = l => l.map(p => p.id).join();
assert.equal(ids(Posts.ordenar([{ id: "a", orden: 0, publicado: "2027-01-05" }, { id: "b", orden: 1, publicado: "2026-12-29" }, { id: "c", orden: 3 }, { id: "d", orden: 2 }])), "d,c,b,a");

const todas = Posts.armarPlantas(POSTS, PRODUCTOS, new Map());
assert.equal(todas.length, 12);
assert.deepEqual(todas.filter(p => p.falta.length), []);
assert.deepEqual(PRODUCTOS.filter(p => !POSTS.some(c => c.productos.includes(p.id))), []); // ningún producto sin post
assert.ok(POSTS.every(c => c.texto.length <= 2200 && c.texto.match(/#/g).length === 4 && c.fuente));
assert.ok(POSTS.every(c => Posts.conIcono(c.basicos).length === 3 && [...Posts.conIcono(c.basicos), ...Posts.conIcono(c.cuidados)].every(([k, t]) => Posts.ICONOS[k] && t)));

const nuevo = { ...PRODUCTOS[0], id: "menta" };
const r = Posts.armarPlantas(POSTS, [{ ...PRODUCTOS.find(p => p.id === "romero"), oculto: true }, nuevo], new Map([["menta", { contenido: { dato: "x" }, actualizado: "v" }]]));
assert.equal(ids(r), "menta"); // lo oculto no se publica y lo nuevo aparece
assert.ok(r[0].datos.dato === "x" && r[0].falta.includes("Nombre científico"));
console.log("ok");
