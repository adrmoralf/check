import { describe, expect, it } from "vitest";
import { RecienMarcadas, completadas, pendiente, resumen } from "../src/core/consultas";
import { tareasDelDocumento } from "../src/core/documento";
import { alternarHecha } from "../src/core/tarea";
import { hitoDe } from "../src/ui/animaciones";

const doc = (...ls: string[]) => tareasDelDocumento("t.md", ["## Tareas", "", ...ls, ""].join("\n"));
const HOY = "2026-12-24";

describe("tareas recién marcadas", () => {
  const linea = "- [ ] Hoja 4 #MAT @2099-01-10 18:00";

  it("siguen a la vista aunque cambie su línea, hasta que se vacía", () => {
    const m = new RecienMarcadas();
    m.marcar(doc(linea)[0], HOY);
    const [otra, hecha] = doc("- [ ] Otra #MAT", alternarHecha(linea, HOY));
    expect(pendiente(hecha)).toBe(false);
    expect(m.tiene(hecha)).toBe(true);
    expect(m.tiene(otra)).toBe(false);
    expect(resumen([otra, hecha], "2099-01-10", (t) => pendiente(t) || m.tiene(t)).hoy).toEqual([hecha]);
    m.vaciar();
    expect(m.tiene(hecha)).toBe(false);
  });

  it("una repetición hecha otro día o la siguiente pendiente no se confunden con ella", () => {
    const m = new RecienMarcadas();
    m.marcar(doc(linea)[0], HOY);
    const [siguiente, vieja] = doc("- [ ] Hoja 4 #MAT @2099-01-17 18:00", alternarHecha(linea, "2026-12-01"));
    expect(m.tiene(siguiente)).toBe(false);
    expect(m.tiene(vieja)).toBe(false);
  });
});

it("completadas: las hechas y los exámenes pasados, la más reciente primero, sin anuladas", () => {
  const ts = doc(
    "- [x] Antigua #MAT ✓2026-11-01",
    "- [ ] Pendiente #MAT",
    "- [ ] Examen de Mates #MAT @2026-12-10",
    "- [x] Reciente #MAT ✓2026-12-20",
    "- [-] Anulada #MAT",
  );
  expect(completadas(ts, HOY).map((t) => t.descripcion)).toEqual(["Reciente", "Examen de Mates", "Antigua"]);
});

describe("hitos al completar", () => {
  const conocidas = ["MAT", "FIS"];
  it("cierra el día cuando no queda nada de hoy ni atrasado", () => {
    const ts = doc("- [x] A #MAT @2099-01-10 ✓2099-01-10", "- [ ] B #MAT @2099-01-20");
    expect(hitoDe(ts[0], ts, "2099-01-10", conocidas)?.sello).toBe("DÍA CERRADO");
    const conOtra = doc("- [x] A #MAT @2099-01-10 ✓2099-01-10", "- [ ] B #MAT @2099-01-09");
    expect(hitoDe(conOtra[0], conOtra, "2099-01-10", conocidas)).toBeNull();
  });
  it("asignatura al día solo si es una asignatura y no le queda ninguna", () => {
    const ts = doc("- [x] A #FIS ✓2099-01-10", "- [ ] B #MAT", "- [x] C #CASA ✓2099-01-10");
    expect(hitoDe(ts[0], ts, "2099-01-10", conocidas)?.sello).toBe("FIS AL DÍA");
    expect(hitoDe(ts[2], ts, "2099-01-10", conocidas)).toBeNull();
  });
});
