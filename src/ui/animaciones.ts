// Animaciones con gracia, en el mundo del tablón oficial: el sello que cae con golpe, los papelitos
// de la perforadora, el sello gigante de los hitos, la tarea nueva que se clava y la eliminada que
// se arruga y cae. Nada bloquea: la capa no recibe clics y el cambio ya está guardado cuando
// empiezan. Se apagan en Ajustes; con «reducir movimiento» del sistema no hay papelitos ni sacudidas.

import type TareasApp from "../main";
import { TareaIdx, pendiente, resumen } from "../core/consultas";
import { ISO } from "../core/fechas";

const SALIDA = "cubic-bezier(0.16, 1, 0.3, 1)";
const CAIDA = "cubic-bezier(0.5, 0, 0.9, 0.6)";
const PAPELITOS_MAX = 120;

const reducido = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const activas = (a: TareasApp) => a.equipo.animaciones;
const conMovimiento = (a: TareasApp) => activas(a) && !reducido();

// ---------------------------------------------------------------- frases

const FRASES = [
  "Una menos.", "Sellada y a otra cosa.", "El tablón respira.", "Pum, sellada.", "Tu yo del futuro te lo agradece.",
  "Y sin pedir prórroga.", "Trámite resuelto.", "Que pase la siguiente.", "Ni la secretaría es tan rápida.", "Con sello y todo.",
];
let turno = Math.floor(Math.random() * FRASES.length);

/** Coletilla para el aviso de tarea hecha: van por turnos, para que no se repitan seguidas. */
export function fraseHecha(a: TareasApp): string {
  return activas(a) ? ` · ${FRASES[turno++ % FRASES.length]}` : "";
}

// ---------------------------------------------------------------- hitos

/** Hito que se acaba de cumplir al marcar `t` (`todas` ya la trae hecha): el día o una asignatura. */
export function hitoDe(t: TareaIdx, todas: TareaIdx[], hoy: ISO, conocidas: string[]): { sello: string; pie: string } | null {
  const r = resumen(todas, hoy);
  if (t.fecha && t.fecha <= hoy && !r.atrasadas.length && !r.hoy.length) return { sello: "DÍA CERRADO", pie: "No queda nada para hoy. Puedes irte." };
  const tag = t.tags.find((x) => conocidas.includes(x) && !todas.some((o) => pendiente(o) && o.tags.includes(x)));
  return tag ? { sello: `${tag} AL DÍA`, pie: "Ni una pendiente. Enmárcalo." } : null;
}

// ---------------------------------------------------------------- piezas

function capa(): HTMLElement {
  return document.querySelector<HTMLElement>(".capa-animacion") ?? document.body.createDiv({ cls: "capa-animacion" });
}

/** Fila visible de la tarea de esa línea del archivo (si la pestaña la enseña). */
function filaDe(linea: number): HTMLElement | null {
  return [...document.querySelectorAll<HTMLElement>(`.hoja [data-linea="${linea}"]`)].find((f) => f.getBoundingClientRect().width > 0) ?? null;
}

/** Papelitos de perforadora: saltan desde un punto, giran y caen. */
function papelitos(x: number, y: number, n: number, color: string, fuerza = 1) {
  const c = capa();
  const libres = PAPELITOS_MAX - c.querySelectorAll(".papelito").length;
  const colores = [color, color, "var(--sello-azul)", "var(--ambar)", "var(--blanco)"];
  for (let i = 0; i < Math.min(n, libres); i++) {
    const p = c.createSpan({ cls: `papelito${i % 3 === 0 ? " papelito-tira" : ""}`, attr: { "aria-hidden": "true" } });
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    p.style.background = colores[i % colores.length];
    const angulo = -Math.PI / 2 + (Math.random() - 0.5) * 2.4;
    const v = (45 + Math.random() * 75) * fuerza;
    const dx = Math.cos(angulo) * v;
    const dy = Math.sin(angulo) * v;
    const giro = (Math.random() - 0.5) * 900;
    const anim = p.animate(
      [
        { transform: "translate(-50%, -50%) rotate(0deg)", opacity: 1, easing: SALIDA },
        { transform: `translate(${dx}px, ${dy}px) rotate(${giro * 0.6}deg)`, opacity: 1, offset: 0.4, easing: CAIDA },
        { transform: `translate(${dx * 1.35}px, ${dy + 130 * fuerza}px) rotate(${giro}deg)`, opacity: 0 },
      ],
      { duration: 700 + Math.random() * 350, fill: "forwards" },
    );
    anim.onfinish = () => p.remove();
  }
}

/** Sello gigante que cae en el centro de la hoja, se queda un momento y se va. */
function selloGigante(a: TareasApp, h: { sello: string; pie: string }, color: string) {
  const c = capa();
  c.querySelector(".sello-gigante")?.remove();
  const hoja = document.querySelector<HTMLElement>(".hoja");
  const r = (hoja ?? document.body).getBoundingClientRect();
  const s = c.createDiv({ cls: "sello-gigante", attr: { role: "status" } });
  s.style.left = `${r.left + r.width / 2}px`;
  s.style.top = `${r.top + r.height / 2}px`;
  s.createDiv({ cls: "sello-gigante-texto", text: h.sello });
  s.createDiv({ cls: "sello-gigante-pie", text: h.pie });
  const mueve = conMovimiento(a);
  const quieto = "translate(-50%, -50%) rotate(-6deg)";
  if (mueve) {
    s.animate(
      [
        { transform: "translate(-50%, -50%) rotate(-16deg) scale(2.4)", opacity: 0, easing: CAIDA },
        { transform: `${quieto} scale(0.94)`, opacity: 1, offset: 0.55, easing: "ease-out" },
        { transform: `${quieto} scale(1.03)`, opacity: 1, offset: 0.78, easing: "ease-in-out" },
        { transform: quieto, opacity: 1 },
      ],
      { duration: 380 },
    );
    // El golpe: tiembla la hoja y saltan los papelitos cuando el sello toca el papel
    window.setTimeout(() => {
      hoja?.animate([{ transform: "none" }, { transform: "translate(3px, 4px)" }, { transform: "translate(-3px, -2px)" }, { transform: "translate(1px, 1px)" }, { transform: "none" }], { duration: 220 });
      for (const lado of [-0.3, 0, 0.3]) papelitos(r.left + r.width * (0.5 + lado * 0.8), r.top + r.height / 2, 22, color, 1.9);
    }, 210);
  } else s.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150 });
  window.setTimeout(() => {
    const fin = s.animate([{ opacity: 1, transform: quieto }, { opacity: 0, transform: mueve ? "translate(-50%, -62%) rotate(-3deg)" : quieto }], { duration: 220, easing: "ease-in", fill: "forwards" });
    fin.onfinish = () => s.remove();
  }, 1900);
}

// ---------------------------------------------------------------- lo que pasa con las tareas

/** Al marcarla: cae el sello, se tacha el texto y saltan papelitos (más cuanto más importa). */
export function animarHecha(a: TareasApp, t: TareaIdx, linea: number, hoy: ISO) {
  const f = filaDe(linea);
  // El golpe corto del sello es parte de marcar: va siempre
  f?.querySelector<HTMLElement>(".sello")?.addClass(conMovimiento(a) ? "sello-golpe-fuerte" : "sello-golpe");
  if (!activas(a)) return;
  const color = a.color(t.tags[0]);
  if (f && conMovimiento(a)) {
    f.addClass("recien-hecha");
    const casilla = f.querySelector<HTMLElement>(".casilla");
    casilla?.animate([{ transform: "scale(0.8)" }, { transform: "scale(1.25) rotate(-8deg)", offset: 0.45 }, { transform: "scale(1)" }], { duration: 300, easing: SALIDA });
    const r = (casilla ?? f).getBoundingClientRect();
    const n = t.tipo === "avance" || t.padre !== null ? 8 : t.tipo || t.prioridad >= 4 ? 26 : 14;
    papelitos(r.left + r.width / 2, r.top + r.height / 2, n, color);
  }
  const hito = hitoDe(t, a.almacen.todas, hoy, a.ajustes.asignaturas.map((x) => x.tag));
  if (hito) window.setTimeout(() => selloGigante(a, hito, color), conMovimiento(a) ? 350 : 0);
}

/** Al reabrirla: la fila dice que no con la cabeza. */
export function animarReabierta(a: TareasApp, linea: number) {
  if (!conMovimiento(a)) return;
  filaDe(linea)?.animate([0, -7, 6, -4, 2, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 300, easing: "ease-out" });
}

/** Tarea nueva: se clava en el tablón y se balancea un poco. */
export function animarNueva(a: TareasApp, linea: number) {
  if (!conMovimiento(a)) return;
  const f = filaDe(linea);
  if (!f) return;
  f.addClass("recien-clavada");
  f.animate(
    [
      { transform: "translateY(-14px) rotate(-1.6deg)", opacity: 0, easing: SALIDA },
      { transform: "rotate(1deg)", opacity: 1, offset: 0.4 },
      { transform: "rotate(-0.5deg)", offset: 0.7 },
      { transform: "none", opacity: 1 },
    ],
    { duration: 480, easing: "ease-in-out" },
  );
}

/** Tarea eliminada: se prepara antes de borrar (copia la fila); lo que devuelve la arruga y la tira. */
export function prepararEliminada(a: TareasApp, linea: number): () => void {
  const f = conMovimiento(a) ? filaDe(linea) : null;
  if (!f) return () => {};
  const r = f.getBoundingClientRect();
  const copia = f.cloneNode(true) as HTMLElement;
  const estilo = getComputedStyle(f);
  return () => {
    // Dentro de una hoja falsa, para que le valgan los estilos según el ancho
    const c = capa().createDiv({ cls: `panel-tareas papel-tirado${document.querySelector(".panel-tareas.pt-ancho") ? " pt-ancho" : ""}`, attr: { "aria-hidden": "true" } });
    Object.assign(c.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
    copia.style.gridTemplateColumns = estilo.gridTemplateColumns;
    copia.removeAttribute("data-linea");
    copia.removeAttribute("tabindex");
    c.appendChild(copia);
    const caida = c.animate(
      [
        { transform: "none", borderRadius: "2px", opacity: 1, easing: SALIDA },
        { transform: "translateY(-12px) rotate(-4deg) scale(0.4, 0.8)", borderRadius: "40px", opacity: 1, offset: 0.4, easing: CAIDA },
        { transform: "translate(40px, 240px) rotate(50deg) scale(0.12, 0.35)", borderRadius: "80px", opacity: 0 },
      ],
      { duration: 520, fill: "forwards" },
    );
    caida.onfinish = () => c.remove();
  };
}

// ---------------------------------------------------------------- marcadores de la interfaz

/** El número de pendientes da un saltito al cambiar. */
export function animarCuenta(a: TareasApp, el: HTMLElement) {
  if (conMovimiento(a)) el.animate([{ transform: "scale(1)" }, { transform: "scale(1.3) rotate(-6deg)", offset: 0.35 }, { transform: "scale(1)" }], { duration: 280, easing: "ease-out" });
}

/** La barra de avance crece (o encoge) desde donde estaba. */
export function animarAvance(a: TareasApp, relleno: HTMLElement | null, antes: number, ahora: number) {
  if (!relleno || antes === ahora || ahora <= 0 || !conMovimiento(a)) return;
  relleno.style.transformOrigin = "left";
  relleno.animate([{ transform: `scaleX(${antes / ahora})` }, { transform: "scaleX(1.06)", offset: 0.7 }, { transform: "scaleX(1)" }], { duration: 500, easing: "ease-out" });
}
