// Ajustes. Lo del curso (asignaturas, cuatrimestres, festivos, horario) está en el archivo .md y
// se sincroniza; lo de cada equipo (ruta del archivo, token del calendario, tema…) se guarda en local.

import { Periodo } from "./core/curso";

export type Pestana = "inicio" | "hoy" | "asignaturas" | "calendario" | "cuatrimestre";
export type Modo = "auto" | "compacto" | "amplio";
export type Tema = "auto" | "claro" | "oscuro";
export type CuatriAsig = "1" | "2" | "anual";

export interface Asignatura {
  tag: string;
  nombre: string;
  /** Nombre de color del tema (purple, cyan…) o un color "#rrggbb" */
  color: string;
  cuatri: CuatriAsig;
}

/** Ajustes de este equipo (no se sincronizan). */
export interface AjustesEquipo {
  ruta: string;
  pestanaInicial: Pestana;
  /** Ya se pasó la pestaña inicial a Inicio cuando esta se hizo la principal */
  inicioPrincipal: boolean;
  modo: Modo;
  tema: Tema;
  prioridadImportante: number;
  mostrarClases: boolean;
  mostrarCuentaAtras: boolean;
  gistToken: string;
  gistId: string;
  gistArchivo: string;
  /** Dueño del Gist (lo devuelve GitHub al publicar), para dar los enlaces de suscripción */
  gistUsuario: string;
  publicarSolo: boolean;
  /** Avisos del sistema: resumen diario a `avisoHora` y aviso `avisoHorasAntes` antes de las tareas con hora */
  avisos: boolean;
  avisoHora: string;
  avisoHorasAntes: number;
  /** Cerrar la ventana la deja en la bandeja (la app sigue para los avisos) */
  bandeja: boolean;
  /** Atajo global para nueva tarea (formato de Tauri, p. ej. "CommandOrControl+Alt+N"); vacío = sin atajo */
  atajo: string;
  /** Archivar las hechas hace más de `archivarDias` días; con `archivarSolo`, al abrir la app */
  archivarDias: number;
  archivarSolo: boolean;
  /** Color principal ("" = el de siempre) y tamaño del texto en px */
  acento: string;
  tamTexto: number;
  /** Animaciones con gracia al completar, añadir y eliminar tareas (ver ui/animaciones) */
  animaciones: boolean;
  /** Buscar versiones nuevas de Check al abrir y cada 6 horas */
  buscarActualizaciones: boolean;
}

/** Lo que usa la interfaz: configuración del archivo + ajustes del equipo. */
export interface Ajustes extends AjustesEquipo {
  asignaturas: Asignatura[];
  c1: Periodo;
  c2: Periodo;
  noLectivos: string;
  horario: string;
  horarioLaboral: string;
  sinTrabajo: string;
  /** Nombre del archivo, para los textos de la interfaz */
  notaTareas: string;
}

export const COLORES_TEMA: Record<string, string> = {
  red: "Rojo", orange: "Naranja", yellow: "Amarillo", green: "Verde",
  cyan: "Cian", blue: "Azul", purple: "Morado", pink: "Rosa",
};

export function colorCss(color: string | undefined): string {
  if (!color) return "var(--interactive-accent)";
  return color in COLORES_TEMA ? `var(--color-${color})` : color;
}

export const PESTANAS: { id: Pestana; nombre: string; icono: string }[] = [
  { id: "inicio", nombre: "Inicio", icono: "house" },
  { id: "hoy", nombre: "Hoy", icono: "sun" },
  { id: "asignaturas", nombre: "Asignaturas", icono: "graduation-cap" },
  { id: "calendario", nombre: "Calendario", icono: "calendar" },
  { id: "cuatrimestre", nombre: "Cuatrimestre", icono: "milestone" },
];

export const EQUIPO_INICIAL: AjustesEquipo = {
  ruta: "",
  pestanaInicial: "inicio",
  inicioPrincipal: true,
  modo: "auto",
  tema: "auto",
  prioridadImportante: 4,
  mostrarClases: true,
  mostrarCuentaAtras: true,
  gistToken: "",
  gistId: "",
  gistArchivo: "obsidian.ics",
  gistUsuario: "",
  publicarSolo: true,
  avisos: true,
  avisoHora: "09:00",
  avisoHorasAntes: 2,
  bandeja: true,
  atajo: "CommandOrControl+Alt+N",
  archivarDias: 30,
  archivarSolo: false,
  acento: "",
  tamTexto: 15,
  animaciones: true,
  buscarActualizaciones: true,
};

/** Año en que empieza el curso que está en marcha (de septiembre a agosto). */
function anioDelCurso(ahora: Date): number {
  return ahora.getMonth() >= 8 ? ahora.getFullYear() : ahora.getFullYear() - 1;
}

/**
 * Configuración de un curso de ejemplo para los archivos nuevos: asignaturas inventadas, las
 * fechas del curso que está en marcha y un horario de muestra. Cada uno la cambia en su archivo
 * (sección «Configuración»); solo se usa si el archivo no la trae.
 */
export function cursoDeEjemplo(ahora = new Date()) {
  const a = anioDelCurso(ahora);
  const b = a + 1;
  return {
    asignaturas: [
      { tag: "MAT", nombre: "Matemáticas", color: "purple", cuatri: "1" },
      { tag: "FIS", nombre: "Física", color: "cyan", cuatri: "1" },
      { tag: "PROG", nombre: "Programación", color: "orange", cuatri: "1" },
      { tag: "QUI", nombre: "Química", color: "green", cuatri: "1" },
      { tag: "ING", nombre: "Inglés", color: "blue", cuatri: "1" },
      { tag: "EST", nombre: "Estadística", color: "pink", cuatri: "2" },
      { tag: "ELE", nombre: "Electrónica", color: "yellow", cuatri: "2" },
      { tag: "ECO", nombre: "Economía", color: "red", cuatri: "2" },
      { tag: "TFG", nombre: "Trabajo Fin de Grado", color: "#14b8a6", cuatri: "anual" },
    ] as Asignatura[],
    c1: { inicio: `${a}-09-14`, finClases: `${b}-01-22`, finExamenes: `${b}-02-12` },
    c2: { inicio: `${b}-02-15`, finClases: `${b}-06-04`, finExamenes: `${b}-06-25` },
    noLectivos: [`${a}-12-08 Inmaculada Concepción`, `${a}-12-23..${b}-01-07 Navidad`].join("\n"),
    horario: [
      "C1 lun 09:00-11:00 MAT",
      "C1 lun 11:30-13:30 PROG",
      "C1 mar 09:00-11:00 FIS",
      "C1 mié 09:00-11:00 MAT",
      "C1 mié 11:30-13:30 QUI",
      "C1 jue 09:00-11:00 PROG",
      "C1 vie 10:00-12:00 ING",
      "C2 lun 09:00-11:00 EST",
      "C2 mar 11:30-13:30 ELE",
      "C2 jue 09:00-11:00 ECO",
    ].join("\n"),
    // Jornada laboral: vacía (quien trabaje la añade en su archivo, ver core/trabajo)
    horarioLaboral: "",
    sinTrabajo: "",
  };
}

export const CURSO_INICIAL = cursoDeEjemplo();
