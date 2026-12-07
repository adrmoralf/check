// Genera tests/datos/demo.md: el archivo de ejemplo del modo desarrollo (npm run dev) y de las
// capturas del README. Todo es inventado. Uso: npx tsx scripts/demo.ts
import { writeFileSync } from "node:fs";
import { cursoDeEjemplo } from "../src/ajustes";
import { insertarEnSeccion, insertarSubtarea } from "../src/core/insertar";
import { documentoNuevo } from "../src/core/plantilla";

const curso = {
  ...cursoDeEjemplo(new Date(2026, 10, 28)),
  // Un trabajo de tarde inventado, para ver la jornada laboral en Hoy y en el Calendario
  horarioLaboral: ["lun-jue 16:00-20:00 Biblioteca", "vie 10:00-14:00 Biblioteca"].join("\n"),
  sinTrabajo: ["2026-12-07 Día de la Constitución (traslado)", "2026-12-08 La Inmaculada Concepción", "2026-12-24..2027-01-06 Vacaciones"].join("\n"),
};
const nombre = (tag: string) => curso.asignaturas.find((a) => a.tag === tag)?.nombre ?? "Otras tareas";

const tareas: [string, string, string[]?][] = [
  ["MAT", "- [ ] Examen parcial de Matemáticas #MAT @2026-11-26 +examen"],
  ["MAT", "- [ ] Hoja de ejercicios 4 #MAT @2026-12-03 +entrega"],
  ["MAT", "- [ ] Repasar integrales #MAT @2026-12-05 +avance"],
  ["MAT", "- [ ] Examen final de Matemáticas #MAT @2027-01-27 09:00 !alta"],
  ["FIS", "- [ ] Pasar a limpio los apuntes del tema 3 #FIS @2026-11-28"],
  ["FIS", "- [ ] Informe de la práctica 2 de laboratorio #FIS @2026-12-02 23:59 !alta +entrega", [
    "- [x] Tomar las medidas #FIS ✓2026-11-24",
    "- [ ] Hacer las gráficas #FIS @2026-11-30",
    "- [ ] Escribir las conclusiones #FIS",
  ]],
  ["FIS", "- [ ] Examen final de Física #FIS @2027-02-03 !alta"],
  ["PROG", "- [ ] Práctica 5: listas enlazadas #PROG @2026-12-10 +practica"],
  ["PROG", "- [ ] Proyecto final: gestor de biblioteca #PROG @2027-01-15 23:59 !alta +entrega", [
    "- [x] Diseñar las clases #PROG ✓2026-11-20",
    "- [ ] Interfaz de usuario #PROG @2026-12-12",
    "- [ ] Pruebas #PROG",
  ]],
  ["PROG", "- [ ] Examen de Programación #PROG @2027-01-29 !alta"],
  ["QUI", "- [ ] Estudiar el tema 4 para el examen #QUI @2026-11-27 !alta"],
  ["QUI", "- [ ] Práctica de valoraciones ácido-base #QUI @2026-12-15 +practica"],
  ["QUI", "- [ ] Examen de Química #QUI @2027-02-08 !alta"],
  ["ING", "- [ ] Writing: opinion essay #ING @2026-12-04 +entrega"],
  ["ING", "- [ ] Escuchar un pódcast en inglés #ING @2026-11-30 ↻semanal +avance"],
  ["ING", "- [ ] Examen oral de Inglés #ING @2027-01-20 10:00"],
  ["TFG", "- [ ] Elegir el tema del TFG #TFG @2026-12-18"],
  ["", "- [ ] Renovar el carné de la biblioteca @2026-12-01"],
  ["", "- [ ] Comprar el libro de Química"],
];

// Una sección vacía por asignatura dentro de «## Tareas», en el orden de la configuración
const secciones = curso.asignaturas.map((a) => `### ${a.nombre}\n`).join("\n");
let doc = documentoNuevo(curso).replace("## Tareas\n", `## Tareas\n\n${secciones}`);
for (const [tag, linea, subs] of tareas) {
  const r = insertarEnSeccion(doc, linea, tag ? nombre(tag) : "Otras tareas");
  doc = r.contenido;
  for (const s of subs ?? []) doc = insertarSubtarea(doc, s, r.linea).contenido;
}
// Las asignaturas del segundo cuatrimestre se quedan sin tareas: fuera sus secciones vacías
doc = doc.replace(/### [^\n]+\n\n(?=###|## )/g, "");
writeFileSync("tests/datos/demo.md", doc.replace(/\r?\n/g, "\n"), "utf8");
console.log("tests/datos/demo.md generado");
