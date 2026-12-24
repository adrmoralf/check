<p align="center">
  <img src="src-tauri/icons/128x128.png" width="96" alt="Icono de Check: una lista con casillas marcadas">
</p>

<h1 align="center">Check</h1>

<p align="center">
  <b>Tus tareas en un único archivo Markdown que es tuyo. Para la universidad o para lo que quieras.</b><br>
  App de escritorio ligera para Windows y Ubuntu. En español, sin cuentas ni servidores.
</p>

<p align="center">
  <a href="https://github.com/adrmoralf/check/releases/latest"><b>⬇ Descargar para Windows</b></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/adrmoralf/check/releases/latest"><b>⬇ Descargar para Ubuntu (.deb o .AppImage)</b></a>
</p>

![Pestaña Inicio: a la izquierda, exámenes, entregas, prácticas y avances agrupados por semanas, con sus subtareas; a la derecha, la tira de semanas hasta el fin de exámenes](docs/capturas/inicio.png)

> Las capturas usan un **curso inventado** (el mismo que trae el modo desarrollo). Ningún dato es real.

## Qué es

Check es una lista de tareas de escritorio en la que **todo vive en un archivo `.md`**: un Markdown normal, legible, que tú eliges dónde guardar. Si lo pones en Google Drive, OneDrive o Dropbox, tienes las mismas tareas en todos tus PC; y como es texto, puedes editarlo a mano, desde Obsidian o pedirle a una IA que te lo ordene.

Viene pensada para estudiantes (entiende asignaturas, cuatrimestres, exámenes y horario de clases), pero **el archivo lo montas tú como quieras**: las «asignaturas» son solo etiquetas, así que pueden ser `#TFG`, `#TRABAJO`, `#CASA` o `#GIMNASIO`. Una lista para la carrera, otra para un proyecto o una para el día a día: cada una es un `.md` y Check abre el que le digas.

- **Añadir escribiendo**: «entregar práctica 6 PROG viernes 23:59 alta» se convierte en la tarea con su asignatura, fecha, hora y prioridad. También entiende «cada lunes», «mañana», «8/2», `+examen`… Y hay un atajo global (`Ctrl+Alt+N`) para apuntar desde cualquier programa.
- **Inicio, lo que importa**: exámenes, entregas, prácticas y avances hasta el fin del cuatrimestre, agrupados por semanas y con los días que faltan, y al lado una **tira de semanas** que deja ver cuáles vienen cargadas. Los exámenes no hay que marcarlos: cuando pasa su fecha cuentan como hechos.
- **Hoy**: atrasadas, lo de hoy, lo de mañana y las próximas entregas en una línea de tiempo.
- **Subtareas y notas** con sangría, como en cualquier Markdown. Las notas pueden llevar enlaces.
- **Tareas que se repiten** (`↻semanal`, `↻lunes`, `↻2s`…): al marcarlas hechas aparece la siguiente.
- **Asignaturas, Calendario y Cuatrimestre**: el avance de cada asignatura con sus clases, el mes entero (arrastra una tarea a otro día para cambiarle la fecha) y el cuatrimestre de principio a fin.
- **Avisos del sistema** (resumen del día y aviso antes de las tareas con hora) y **bandeja** junto al reloj con el número de tareas de hoy.
- **Horario laboral** (opcional): si trabajas, tu jornada sale en el Calendario y en Hoy con su propio color, sin contar festivos ni vacaciones.
- **Google Calendar** (opcional): publica tus tareas con fecha, tu horario de clases y tu jornada laboral en un Gist de GitHub, como **dos calendarios** (tareas, y clases + trabajo) a los que te suscribes en Google, cada uno con el color que quieras.
- **Se actualiza sola**: avisa cuando hay versión nueva y se instala con un clic.
- **Con un poco de gracia**: al completar una tarea cae el sello, saltan papelitos y, si cierras el día o una asignatura, sello gigante. Se puede apagar en Ajustes.
- Tema claro y oscuro, color principal y tamaño de texto a tu gusto.

## Capturas

| | |
|---|---|
| ![Pestaña Hoy con atrasadas, hoy y la línea de próximas entregas](docs/capturas/hoy.png) | ![Ventana de añadir con la frase reconocida resaltada](docs/capturas/anadir.png) |
| **Hoy**: atrasadas, hoy, mañana y las próximas entregas. | **Añadir**: escribe la frase y Check resalta lo que ha entendido. |
| ![Calendario del mes con el panel del día](docs/capturas/calendario.png) | ![Asignaturas con su avance y sus clases](docs/capturas/asignaturas.png) |
| **Calendario**: la jornada laboral en marrón; arrastra una tarea a otro día para moverla. | **Asignaturas**: lo próximo, el avance y las clases de cada una. |
| ![Línea del cuatrimestre semana a semana](docs/capturas/cuatrimestre.png) | ![Inicio en tema claro](docs/capturas/inicio-claro.png) |
| **Cuatrimestre**: de hoy al fin de exámenes, semana a semana. | **Tema claro**. |

<p align="center"><img src="docs/capturas/estrecha.png" width="300" alt="Check en una ventana estrecha"></p>

## Tu archivo `.md`

La primera vez, Check te deja **abrir un archivo que ya tengas o crear uno nuevo**. El nuevo trae arriba una chuleta del formato (para ti y para una IA), un curso de ejemplo al final que cambias por el tuyo, y nada más. Una tarea por línea:

```markdown
### Programación

- [ ] Proyecto final #PROG @2027-01-15 23:59 !alta +entrega
	- [x] Diseñar las clases #PROG ✓2026-11-20
	- [ ] Interfaz de usuario #PROG @2026-12-12
- [ ] Repasar recursividad #PROG @2026-12-05 +avance
  https://enlace-a-los-apuntes      ← nota: sangría y sin casilla
- [ ] Ejercicios del tema 4 #PROG @2026-11-30 ↻lunes

## Otras tareas

- [ ] Renovar el carné de la biblioteca @2026-12-01
```

| Marca | Significado |
|---|---|
| `#PROG` | Asignatura o etiqueta (la de la tabla *Asignaturas*; una tarea puede no llevar) |
| `@AAAA-MM-DD` | Fecha límite; `HH:MM` detrás es opcional |
| `!max` `!alta` `!media` `!baja` | Prioridad (sin nada, normal) |
| `+examen` `+entrega` `+practica` `+avance` | Tipo. Sin nada, Inicio lo deduce del texto («Examen de…», «memoria», «práctica»…). Un avance es trabajo para ir avanzando, con menos peso que una entrega |
| `↻semanal` | Se repite: `diaria`, `laborables`, `semanal`, `quincenal`, `mensual`, `anual`, un día (`↻lunes`) o cada N días, semanas o meses (`↻3d`, `↻2s`, `↻1m`) |
| `- [x]` · `✓AAAA-MM-DD` | Hecha y el día en que se hizo (lo pone la app) |
| `- [-]` | Cancelada |
| Sangría | Subtarea (si es una casilla) o nota (si no lo es) |

Al final del archivo, la sección `## Configuración` guarda en tablas y listas lo que Check sabe de tu curso: las **asignaturas** (etiqueta, nombre, color y cuatrimestre), las fechas de los **cuatrimestres**, los **días no lectivos** y el **horario** de clases. Se edita en el propio archivo, así que viaja con él. Si no lo usas para estudiar, deja solo las etiquetas que quieras y olvídate del resto.

Si trabajas, añade dos secciones más (son opcionales y un archivo nuevo no las trae):

```markdown
### Horario laboral

- lun-vie 08:00-15:00
- mar 16:00-19:00 Oficina                      ← nota opcional: el nombre del evento en Google
- 2027-07-01..2027-08-31 lun-vie 08:00-14:00   ← jornada de verano: esas fechas manda esta

### Días sin trabajo

- 2027-03-01 Día de Andalucía                  ← los festivos laborales de tu localidad
- 2027-08-02..2027-08-13 Vacaciones
```

Los días se escriben sueltos (`lun`), en lista (`lun,mié,vie`) o en rango (`lun-vie`). La jornada sale en el Calendario y en la cabecera de Hoy con su propio color, y los días sin trabajo dicen «no trabajas». Si publicas en Google Calendar, la jornada va en su propio calendario (ver abajo).

Check vuelve a leer el archivo solo si cambia fuera (cada 2 s), comprueba que una línea no ha cambiado antes de tocarla, guarda una **copia local** de la versión anterior antes de cada cambio (las 30 últimas) y cada cambio se puede **deshacer**. Si Drive crea una copia en conflicto («Tareas (1).md»), Check avisa y la junta con el archivo. También entiende la sintaxis del plugin Tasks de Obsidian (📅 ⏫ ✅).

## Instalar

En la [última release](https://github.com/adrmoralf/check/releases/latest):

- **Windows 10 u 11**: `Check_X.Y.Z_x64-setup.exe`. Como el instalador no está firmado, Windows puede avisar con SmartScreen: «Más información» → «Ejecutar de todas formas».
- **Ubuntu** (u otra distribución): `Check_X.Y.Z_amd64.deb` (`sudo apt install ./Check_X.Y.Z_amd64.deb`) o el `.AppImage` (dale permiso de ejecución y ábrelo).

Al abrir Check, elige o crea tu archivo `.md`. Para tenerlo en varios PC, guárdalo en una carpeta sincronizada (en Ubuntu, Google Drive se monta con *Cuentas en línea* de GNOME o con rclone) y en cada PC elige ese mismo archivo.

**Actualizaciones**: al abrir y cada 6 horas Check mira si hay versión nueva; si la hay, te avisa y con «Actualizar y reiniciar» se descarga, se instala y vuelve a abrirse. Las versiones van firmadas y la app solo instala las firmadas. Se puede desactivar en *Ajustes → Actualizaciones*.

## Google Calendar

Check publica dos archivos `.ics` en un Gist de GitHub tuyo (*Ajustes → Calendario*: un token de GitHub con permiso solo para Gists y el id del Gist):

| Calendario | Archivo | Qué lleva |
|---|---|---|
| Tareas | el que elijas (p. ej. `tareas.ics`) | Las tareas pendientes con fecha (con hora si la tienen) |
| Horario | `horario.ics` | Cada clase (con la asignatura y el aula; sin días no lectivos) y cada turno de la jornada laboral (sin festivos ni vacaciones) |

Van separados porque Google da **un solo color a cada calendario suscrito**: así las tareas tienen un color y el horario otro. Los enlaces para suscribirte salen en *Ajustes → Calendario* después de publicar una vez; en Google: «Otros calendarios» → «+» → «Desde URL», uno por enlace. Google actualiza los calendarios suscritos cada varias horas, no al momento.

## Privacidad

- Tus tareas están **solo en tu archivo `.md`**, donde tú lo guardes. Check no tiene servidor, ni cuentas, ni estadísticas.
- Los ajustes de cada PC (la ruta del archivo, el tema, el token del calendario) se guardan en ese PC, no en el archivo.
- Check solo sale a internet para **buscar actualizaciones** en GitHub y, si lo configuras, para **publicar el calendario** en tu Gist (con un token de GitHub con permiso solo para Gists, que se queda en ese PC).

## Atajos

| Atajo | Acción |
|---|---|
| `Ctrl+Alt+N` (configurable) | Nueva tarea desde cualquier programa |
| `Ctrl+N` | Nueva tarea |
| `Enter` | Guardar en la ventana de añadir · abrir la tarea seleccionada |
| `Espacio` | Marcar o desmarcar la tarea seleccionada |
| Clic derecho | Fecha, prioridad, subtarea o eliminar |
| Arrastrar | Llevar una tarea a otro día del calendario |
| `Esc` | Cerrar la ventana |

## Compilar desde el código

Necesitas [Node.js](https://nodejs.org) 22 y [Rust](https://rustup.rs) (en Ubuntu, además, las dependencias de [Tauri](https://tauri.app/start/prerequisites/)).

```bash
npm install
npm test               # tests de la lógica y del formato
npm run dev            # la interfaz en el navegador, con el curso de ejemplo
npm run tauri dev      # la app de escritorio en modo desarrollo
npm run tauri build    # instaladores (Windows: NSIS; Ubuntu: .deb y .AppImage)
npx tsx scripts/demo.ts                      # regenerar el archivo de ejemplo
npx tsx scripts/migrar.ts viejo.md nuevo.md  # convertir una nota de Tasks al formato de Check
```

La interfaz es TypeScript sin framework (`src/`) y Rust solo lee y escribe archivos y maneja la bandeja (`src-tauri/`). La lógica pura (formato, fechas, consultas, inserción) está en `src/core` y tiene sus tests en `tests/`.

### Publicar una versión

Las releases se generan solas con GitHub Actions ([`.github/workflows/compilar.yml`](.github/workflows/compilar.yml)):

1. Sube la versión en `package.json`, `src-tauri/tauri.conf.json` y `src-tauri/Cargo.toml`.
2. Crea una etiqueta anotada con las novedades (es el texto que enseña la app al avisar) y súbela:

   ```bash
   git tag -a v1.3.0 -m "- Novedad uno
   - Novedad dos"
   git push origin v1.3.0
   ```

3. Actions compila Windows y Ubuntu, firma los instaladores, sube el `latest.json` del actualizador y publica la release cuando están las dos plataformas.

La clave pública de firma está en `tauri.conf.json`; la privada, en el secreto `TAURI_SIGNING_PRIVATE_KEY` del repositorio. Si se pierde, las versiones instaladas no podrán actualizarse solas.

## Diseño

El sistema visual («Tablón oficial»: la hoja de papel con tabla de filetes, sellos de caucho como estado y una sola familia tipográfica) está en [DESIGN.md](DESIGN.md). Tipografía [Public Sans](https://github.com/uswds/public-sans) (licencia OFL, incluida en la app) e iconos [Lucide](https://lucide.dev) (ISC).

## Licencia

[MIT](LICENSE).
