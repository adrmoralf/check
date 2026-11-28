import { describe, expect, it } from "vitest";
import { insertarEnSeccion, insertarSubtarea, moverBloque } from "../src/core/insertar";

const nota = [
  "# Tareas",
  "",
  "## Tareas por asignatura",
  "",
  "### Física",
  "",
  "- [ ] Ejercicios del tema 3 #FIS 📅 2026-11-18",
  "- [ ] Examen parcial #FIS 📅 2026-12-02 ⏫",
  "",
  "### Estadística",
  "",
  "- [ ] Mirar la asignatura #EST",
  "",
  "### Todas las asignaturas",
  "",
].join("\n");

describe("insertarEnSeccion", () => {
  it("añade al final de la lista de la sección", () => {
    const r = insertarEnSeccion(nota, "- [ ] Nueva #FIS", "Física");
    const l = r.contenido.split("\n");
    expect(r.linea).toBe(8);
    expect(l[8]).toBe("- [ ] Nueva #FIS");
    expect(l[9]).toBe("");
    expect(l[10]).toBe("### Estadística");
  });

  it("ignora tildes y mayúsculas en el nombre", () => {
    const r = insertarEnSeccion(nota, "- [ ] X #FIS", "FISICA");
    expect(r.contenido.split("\n")[r.linea]).toBe("- [ ] X #FIS");
    expect(r.linea).toBe(8);
  });

  it("crea la sección tras la última que tiene tareas", () => {
    const r = insertarEnSeccion(nota, "- [ ] Primera #ECO", "Economía");
    const l = r.contenido.split("\n");
    expect(l[r.linea]).toBe("- [ ] Primera #ECO");
    expect(l[r.linea - 2]).toBe("### Economía");
    expect(l.indexOf("### Economía")).toBeLessThan(l.indexOf("### Todas las asignaturas"));
    expect(l.indexOf("### Economía")).toBeGreaterThan(l.indexOf("- [ ] Mirar la asignatura #EST"));
  });

  it("conserva los saltos de línea CRLF", () => {
    const r = insertarEnSeccion(nota.replace(/\n/g, "\r\n"), "- [ ] Y #FIS", "Física");
    expect(r.contenido.includes("\r\n- [ ] Y #FIS\r\n")).toBe(true);
    expect(/[^\r]\n/.test(r.contenido)).toBe(false);
  });

  it("sección existente pero vacía", () => {
    const r = insertarEnSeccion("### Vacía\n### Otra\n", "- [ ] Z", "Vacía");
    expect(r.contenido).toBe("### Vacía\n\n- [ ] Z\n\n### Otra\n");
  });
});

describe("insertarSubtarea", () => {
  it("añade con tabulador debajo de la tarea", () => {
    const r = insertarSubtarea(nota, "- [ ] Repasar esquemas #FIS", 7);
    const l = r.contenido.split("\n");
    expect(r.linea).toBe(8);
    expect(l[8]).toBe("\t- [ ] Repasar esquemas #FIS");
  });

  it("va después de las subtareas existentes y copia su sangría", () => {
    const base = "- [ ] Examen\n    - [ ] T1\n    - [ ] T2\n- [ ] Otra";
    const r = insertarSubtarea(base, "- [ ] T3", 0);
    expect(r.contenido).toBe("- [ ] Examen\n    - [ ] T1\n    - [ ] T2\n    - [ ] T3\n- [ ] Otra");
    expect(r.linea).toBe(3);
  });
});

describe("mover una tarea", () => {
  const doc = [
    "### PROG",
    "",
    "- [ ] Memoria #PROG",
    "\t- [ ] Introducción",
    "- [ ] Leer el artículo #PROG",
    "  nota del artículo",
    "\t- [ ] Resumen",
    "",
    "### MAT",
    "",
    "- [ ] Repasar #MAT",
  ].join("\n");

  it("la hace subtarea de otra, con sus subtareas y notas", () => {
    const r = moverBloque(doc, 4, { padre: 2 });
    expect(r.contenido.split("\n").slice(0, 8)).toEqual([
      "### PROG",
      "",
      "- [ ] Memoria #PROG",
      "\t- [ ] Introducción",
      "\t- [ ] Leer el artículo #PROG",
      "\t  nota del artículo",
      "\t\t- [ ] Resumen",
      "",
    ]);
    expect(r.linea).toBe(4);
  });

  it("la saca a otra sección como tarea suelta", () => {
    const r = moverBloque(doc, 3, { seccion: "MAT" });
    const ls = r.contenido.split("\n");
    expect(ls[r.linea]).toBe("- [ ] Introducción");
    expect(ls.slice(-2)).toEqual(["- [ ] Repasar #MAT", "- [ ] Introducción"]);
    expect(ls).not.toContain("\t- [ ] Introducción");
  });

  it("no deja hacerla subtarea de sí misma", () => {
    expect(() => moverBloque(doc, 4, { padre: 6 })).toThrow();
  });
});
