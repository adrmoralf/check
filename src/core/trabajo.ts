// Jornada laboral: el horario de trabajo y los días sin trabajo (festivos laborales y vacaciones),
// que se escriben en la sección «Configuración» del archivo, como el horario de clases.
//
//   ### Horario laboral
//   - lun-vie 08:00-15:00
//   - mar 16:00-19:00 Oficina                      (turno de tarde, con una nota)
//   - 2027-07-01..2027-08-31 lun-vie 08:00-14:00   (jornada de verano: esos días manda esta)
//
//   ### Días sin trabajo
//   - 2026-12-08 La Inmaculada Concepción
//   - 2027-08-02..2027-08-13 Vacaciones

import { NoLectivo, noLectivoDe } from "./curso";
import { ISO, diaSemana, esISO, sumarDias } from "./fechas";

export interface Turno {
  /** Días de la semana: 0 domingo … 6 sábado */
  dias: number[];
  inicio: string;
  fin: string;
  nota: string;
  /** Periodo en el que vale (jornada de verano…); sin periodo, vale siempre */
  desde: ISO | null;
  hasta: ISO | null;
}

const DIA: Record<string, number> = {
  dom: 0, domingo: 0, lun: 1, lunes: 1, mar: 2, martes: 2, mie: 3, mié: 3, miercoles: 3, miércoles: 3,
  jue: 4, jueves: 4, vie: 5, viernes: 5, sab: 6, sáb: 6, sabado: 6, sábado: 6,
};
const ORDEN = [1, 2, 3, 4, 5, 6, 0];

/** «lun-vie», «lun,mié,vie», «sáb» → días de la semana; null si no se entiende. */
function leerDias(s: string): number[] | null {
  const res = new Set<number>();
  for (const parte of s.toLowerCase().normalize("NFC").split(",")) {
    const [a, b] = parte.split("-");
    const da = DIA[a];
    if (da === undefined) return null;
    if (b === undefined) {
      res.add(da);
      continue;
    }
    const db = DIA[b];
    if (db === undefined) return null;
    // Por orden de la semana empezando en lunes (lun-dom incluye el domingo)
    const i = ORDEN.indexOf(da);
    const j = ORDEN.indexOf(db);
    if (j < i) return null;
    for (let k = i; k <= j; k++) res.add(ORDEN[k]);
  }
  return [...res];
}

const hora = (h: string) => h.padStart(5, "0");

/** Lee las líneas de «Horario laboral». */
export function parsearHorarioLaboral(texto: string): { turnos: Turno[]; errores: string[] } {
  const turnos: Turno[] = [];
  const errores: string[] = [];
  texto.split(/\r?\n/).forEach((bruta, i) => {
    const l = bruta.replace(/#.*$/, "").trim();
    if (!l) return;
    const m = l.match(/^(?:(\d{4}-\d{2}-\d{2})\s*\.\.\s*(\d{4}-\d{2}-\d{2})\s+)?(\S+)\s+(\d{1,2}:\d{2})\s*-\s*(\d{1,2}:\d{2})(?:\s+(.+))?$/);
    const dias = m ? leerDias(m[3]) : null;
    const periodoMal = m && m[1] && (!esISO(m[1]) || !esISO(m[2]) || m[2] < m[1]);
    if (!m || !dias || periodoMal || hora(m[5]) <= hora(m[4])) {
      errores.push(`Horario laboral, línea ${i + 1}: «${l}». Formato: lun-vie 08:00-15:00 (y, si es solo un periodo, delante 2027-07-01..2027-08-31)`);
      return;
    }
    turnos.push({ dias, inicio: hora(m[4]), fin: hora(m[5]), nota: m[6]?.trim() ?? "", desde: m[1] ?? null, hasta: m[2] ?? null });
  });
  return { turnos, errores };
}

/**
 * Turnos de trabajo de un día, ordenados por hora. Un día sin trabajo (festivo o vacaciones) no
 * tiene ninguno. Si algún turno con periodo cubre ese día, mandan los de periodo (la jornada de
 * verano sustituye a la normal); si no, los que valen siempre.
 */
export function turnosDelDia(iso: ISO, turnos: Turno[], sinTrabajo: NoLectivo[]): Turno[] {
  if (noLectivoDe(iso, sinTrabajo)) return [];
  const dia = diaSemana(iso);
  const conPeriodo = turnos.filter((t) => t.desde && t.hasta && t.desde <= iso && iso <= t.hasta);
  const base = conPeriodo.length ? conPeriodo : turnos.filter((t) => !t.desde);
  return base.filter((t) => t.dias.includes(dia)).sort((a, b) => a.inicio.localeCompare(b.inicio));
}

/** ¿Ese día de la semana se trabajaría normalmente? (para decir «festivo: no trabajas») */
export function seTrabajaria(iso: ISO, turnos: Turno[]): boolean {
  return turnosDelDia(iso, turnos, []).length > 0;
}

/** Los turnos de `n` días desde `desde`, para el calendario de Google. */
export function turnosEntre(desde: ISO, n: number, turnos: Turno[], sinTrabajo: NoLectivo[]): { fecha: ISO; turno: Turno }[] {
  const res: { fecha: ISO; turno: Turno }[] = [];
  for (let i = 0; i < n; i++) {
    const fecha = sumarDias(desde, i);
    for (const turno of turnosDelDia(fecha, turnos, sinTrabajo)) res.push({ fecha, turno });
  }
  return res;
}
