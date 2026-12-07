import { describe, expect, it } from "vitest";
import { parsearNoLectivos } from "../src/core/curso";
import { escribirConfig, leerConfig } from "../src/core/documento";
import { generarIcsHorario } from "../src/core/ics";
import { parsearHorarioLaboral, seTrabajaria, turnosDelDia, turnosEntre } from "../src/core/trabajo";
import { CURSO_INICIAL } from "../src/ajustes";

const HORARIO = [
  "lun-vie 08:00-15:00",
  "mar 16:00-19:00 Oficina",
  "2027-07-01..2027-08-31 lun-vie 8:00-14:00",
].join("\n");
const SIN = parsearNoLectivos(["2026-12-08 La Inmaculada Concepción", "2027-08-02..2027-08-13 Vacaciones"].join("\n")).dias;

describe("horario laboral", () => {
  const { turnos, errores } = parsearHorarioLaboral(HORARIO);

  it("lee días sueltos, rangos de días, notas y periodos", () => {
    expect(errores).toEqual([]);
    expect(turnos[0]).toMatchObject({ dias: [1, 2, 3, 4, 5], inicio: "08:00", fin: "15:00", nota: "", desde: null });
    expect(turnos[1]).toMatchObject({ dias: [2], inicio: "16:00", fin: "19:00", nota: "Oficina" });
    expect(turnos[2]).toMatchObject({ inicio: "08:00", fin: "14:00", desde: "2027-07-01", hasta: "2027-08-31" });
    expect(parsearHorarioLaboral("lun,mié,vie 9:00-13:00").turnos[0].dias).toEqual([1, 3, 5]);
    expect(parsearHorarioLaboral("sáb-dom 10:00-14:00").turnos[0].dias).toEqual([6, 0]);
  });

  it("avisa de las líneas que no entiende", () => {
    const r = parsearHorarioLaboral("lunes por la mañana\nlun 15:00-08:00\nvie-lun 08:00-15:00");
    expect(r.turnos).toEqual([]);
    expect(r.errores).toHaveLength(3);
  });

  it("da los turnos de cada día, ordenados", () => {
    expect(turnosDelDia("2026-12-15", turnos, SIN).map((t) => t.inicio)).toEqual(["08:00", "16:00"]); // martes
    expect(turnosDelDia("2026-12-16", turnos, SIN).map((t) => t.fin)).toEqual(["15:00"]); // miércoles
    expect(turnosDelDia("2026-12-19", turnos, SIN)).toEqual([]); // sábado
  });

  it("los festivos y las vacaciones no se trabajan", () => {
    expect(turnosDelDia("2026-12-08", turnos, SIN)).toEqual([]);
    expect(seTrabajaria("2026-12-08", turnos)).toBe(true);
    expect(turnosDelDia("2027-08-05", turnos, SIN)).toEqual([]);
  });

  it("la jornada de verano sustituye a la normal en su periodo", () => {
    expect(turnosDelDia("2027-07-06", turnos, SIN).map((t) => `${t.inicio}-${t.fin}`)).toEqual(["08:00-14:00"]);
    expect(turnosDelDia("2027-09-07", turnos, SIN).map((t) => `${t.inicio}-${t.fin}`)).toEqual(["08:00-15:00", "16:00-19:00"]);
  });

  it("se publica en el calendario del horario, con la hora en UTC", () => {
    const ics = generarIcsHorario(turnosEntre("2026-12-14", 2, turnos, SIN), [], () => undefined, new Date(Date.UTC(2026, 11, 7)));
    expect(ics).toContain("X-WR-CALNAME:Horario");
    expect((ics.match(/BEGIN:VEVENT/g) ?? []).length).toBe(3); // lunes 1 turno, martes 2
    expect(ics).toContain("SUMMARY:Oficina"); // la nota es el nombre del evento
    expect(ics).toContain("SUMMARY:Trabajo"); // sin nota
    const inicio = new Date(2026, 11, 14, 8, 0).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    expect(ics).toContain(`DTSTART:${inicio}`);
  });
});

describe("secciones de la jornada en el archivo", () => {
  const base = { ...CURSO_INICIAL, horarioLaboral: "lun-vie 08:00-15:00", sinTrabajo: "2026-12-08 La Inmaculada Concepción", errores: [] as string[] };

  it("se escriben y se leen sin confundirse con el horario de clases ni con los días no lectivos", () => {
    const texto = escribirConfig(base);
    expect(texto).toContain("### Horario laboral\n\n- lun-vie 08:00-15:00");
    expect(texto).toContain("### Días sin trabajo\n\n- 2026-12-08 La Inmaculada Concepción");
    const cfg = leerConfig(texto, { ...CURSO_INICIAL, errores: [] });
    expect(cfg.horarioLaboral).toBe("lun-vie 08:00-15:00");
    expect(cfg.sinTrabajo).toBe("2026-12-08 La Inmaculada Concepción");
    expect(cfg.horario).toBe(CURSO_INICIAL.horario);
    expect(cfg.noLectivos).toBe(CURSO_INICIAL.noLectivos);
  });

  it("da igual el orden de las secciones", () => {
    const texto = ["## Configuración", "", "### Horario laboral", "", "- lun 09:00-14:00", "", "### Horario", "", "- C1 lun 09:00-11:00 MAT", ""].join("\n");
    const cfg = leerConfig(texto, { ...CURSO_INICIAL, errores: [] });
    expect(cfg.horarioLaboral).toBe("lun 09:00-14:00");
    expect(cfg.horario).toBe("C1 lun 09:00-11:00 MAT");
  });

  it("quien no trabaja no tiene esas secciones en un archivo nuevo", () => {
    expect(escribirConfig(CURSO_INICIAL)).not.toContain("Horario laboral");
  });
});

describe("clases y trabajo en Google Calendar", () => {
  it("cada clase es un evento con su asignatura y su aula, sin los días no lectivos", async () => {
    const { clasesEntre, parsearHorario } = await import("../src/core/curso");
    const { clases } = parsearHorario(["C1 lun 09:00-11:00 MAT A12", "C1 mar 11:30-13:30 FIS"].join("\n"));
    const c1 = { inicio: "2026-09-14", finClases: "2027-01-22", finExamenes: "2027-02-12" };
    const c2 = { inicio: "2027-02-15", finClases: "2027-06-04", finExamenes: "2027-06-25" };
    const noLectivos = parsearNoLectivos("2026-12-08 Inmaculada").dias;
    const lista = clasesEntre("2026-12-07", 2, clases, c1, c2, noLectivos); // lunes y martes festivo
    expect(lista.map((x) => `${x.fecha} ${x.clase.tag}`)).toEqual(["2026-12-07 MAT"]);
    const turnos = [{ fecha: "2026-12-07", turno: { dias: [1], inicio: "08:00", fin: "09:00", nota: "", desde: null, hasta: null } }];
    const ics = generarIcsHorario(turnos, lista, (tag) => (tag === "MAT" ? "Matemáticas" : undefined), new Date(Date.UTC(2026, 11, 7)));
    expect(ics).toContain("X-WR-CALNAME:Horario");
    // Clases y trabajo en el mismo calendario, por orden de hora
    expect(ics.indexOf("SUMMARY:Trabajo")).toBeLessThan(ics.indexOf("SUMMARY:Matemáticas"));
    expect(ics).toContain("SUMMARY:Matemáticas");
    expect(ics).toContain("LOCATION:A12");
    expect(ics).toContain("UID:clase-mat-20261207-0900@tareas-app");
  });
});
