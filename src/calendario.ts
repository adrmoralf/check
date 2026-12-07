// Publica los calendarios .ics en el Gist al que se suscribe Google Calendar. Dos archivos,
// porque Google da un solo color a cada calendario suscrito:
//   - el de siempre (gistArchivo): las tareas con fecha
//   - horario.ics: las clases y la jornada laboral

import type TareasApp from "./main";
import { clasesEntre } from "./core/curso";
import { hoyISO, sumarDias } from "./core/fechas";
import { generarIcs, generarIcsHorario } from "./core/ics";
import { turnosEntre } from "./core/trabajo";

export const ARCHIVO_HORARIO = "horario.ics";

/** De dos semanas atrás a unos seis meses vista */
const DIAS_ATRAS = 14;
const DIAS = 200;

let ultimoPublicado = "";
/** Se publicó el horario la última vez, para vaciarlo si se quitan las clases y el trabajo */
let horarioPublicado = false;

/** Enlaces para suscribirse en Google Calendar (cuando ya se sabe de quién es el Gist). */
export function enlacesSuscripcion(a: TareasApp): { nombre: string; url: string }[] {
  const { gistUsuario, gistId, gistArchivo } = a.equipo;
  if (!gistUsuario || !gistId || !gistArchivo) return [];
  const url = (archivo: string) => `https://gist.githubusercontent.com/${gistUsuario}/${gistId}/raw/${encodeURIComponent(archivo)}`;
  return [
    { nombre: "Tareas", url: url(gistArchivo) },
    { nombre: "Horario (clases y trabajo)", url: url(ARCHIVO_HORARIO) },
  ];
}

export async function publicarCalendario(a: TareasApp, manual: boolean): Promise<{ ok: boolean; mensaje: string } | null> {
  const { gistToken, gistId, gistArchivo } = a.equipo;
  if (!gistToken || !gistId || !gistArchivo) {
    return manual ? { ok: false, mensaje: "Falta el token o el Gist del calendario (Ajustes → Calendario)." } : null;
  }
  const nombre = (tag: string) => a.asignatura(tag)?.nombre;
  const desde = sumarDias(hoyISO(), -DIAS_ATRAS);
  const ics = generarIcs(a.almacen.todas, nombre);
  const files: Record<string, { content: string }> = { [gistArchivo]: { content: ics } };

  // Clases y jornada laboral, juntas en su archivo. Si se quedan vacías, se publica vacío una
  // vez para que desaparezcan de Google.
  const turnos = turnosEntre(desde, DIAS, a.curso.turnos, a.curso.sinTrabajo);
  const clases = clasesEntre(desde, DIAS, a.curso.clases, a.ajustes.c1, a.ajustes.c2, a.curso.noLectivos);
  const hayHorario = turnos.length > 0 || clases.length > 0;
  let horario = "";
  if (hayHorario || horarioPublicado) {
    horario = generarIcsHorario(turnos, clases, nombre);
    files[ARCHIVO_HORARIO] = { content: horario };
  }

  // Sin cambios desde la última publicación: no se vuelve a subir (salvo a mano)
  const huella = (ics + horario).replace(/^DTSTAMP:.*$/gm, "");
  if (!manual && huella === ultimoPublicado) return null;
  try {
    const r = await fetch(`https://api.github.com/gists/${encodeURIComponent(gistId)}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${gistToken}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ files }),
    });
    if (!r.ok) {
      const motivo = r.status === 401 ? "token no válido o caducado" : r.status === 404 ? "Gist no encontrado o sin permiso" : `error ${r.status}`;
      return { ok: false, mensaje: `Calendario no publicado: ${motivo}` };
    }
    ultimoPublicado = huella;
    horarioPublicado = hayHorario;
    // El dueño del Gist, para poder dar los enlaces de suscripción en los ajustes
    const usuario = ((await r.json().catch(() => null)) as { owner?: { login?: string } } | null)?.owner?.login;
    if (usuario && usuario !== a.equipo.gistUsuario) await a.cambiarEquipo({ gistUsuario: usuario });
    const n = (ics.match(/BEGIN:VEVENT/g) ?? []).length;
    const partes = [`${n} tareas`];
    if (clases.length) partes.push(`${clases.length} clases`);
    if (turnos.length) partes.push(`${turnos.length} turnos de trabajo`);
    return { ok: true, mensaje: `Calendario publicado (${partes.join(", ")})` };
  } catch (e) {
    return { ok: false, mensaje: `Calendario no publicado: sin conexión (${e})` };
  }
}
