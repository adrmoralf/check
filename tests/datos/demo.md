---
tipo: lista-de-tareas
formato: 1
---

# Tareas

> [!info] Formato (para editar a mano o con IA)
> Una tarea por línea: `- [ ] Texto #ASIG @AAAA-MM-DD HH:MM !alta`
> - `#ASIG` asignatura: la etiqueta de la tabla *Asignaturas* (al final). Una tarea puede no tener.
> - `@AAAA-MM-DD` fecha límite; la hora `HH:MM` detrás es opcional.
> - Prioridad: `!max`, `!alta`, `!media` o `!baja`; sin nada es normal.
> - Tipo: `+examen`, `+entrega`, `+practica` o `+avance` (opcional; los exámenes se dan por hechos al pasar su fecha).
> - `- [x]` hecha (la app añade `✓AAAA-MM-DD` con el día) · `- [-]` cancelada.
> - `↻semanal` se repite (también `↻diaria`, `↻laborables`, `↻mensual`, `↻lunes`, `↻2s` = cada 2 semanas): al marcarla hecha aparece la siguiente.
> - Subtareas: con sangría (tabulador) debajo de su tarea.
> - Notas: líneas con sangría debajo de la tarea que no son casillas (enlaces, apuntes).
> - Cada tarea va en la sección de su asignatura (`### Nombre`); las que no tienen, en *Otras tareas*.
> - La configuración (asignaturas, cuatrimestres, días no lectivos y horario) está al final, en *Configuración*.

## Tareas

### Matemáticas

- [ ] Examen parcial de Matemáticas #MAT @2026-11-26 +examen
- [ ] Hoja de ejercicios 4 #MAT @2026-12-03 +entrega
- [ ] Repasar integrales #MAT @2026-12-05 +avance
- [ ] Examen final de Matemáticas #MAT @2027-01-27 09:00 !alta

### Física

- [ ] Pasar a limpio los apuntes del tema 3 #FIS @2026-11-28
- [ ] Informe de la práctica 2 de laboratorio #FIS @2026-12-02 23:59 !alta +entrega
	- [x] Tomar las medidas #FIS ✓2026-11-24
	- [ ] Hacer las gráficas #FIS @2026-11-30
	- [ ] Escribir las conclusiones #FIS
- [ ] Examen final de Física #FIS @2027-02-03 !alta

### Programación

- [ ] Práctica 5: listas enlazadas #PROG @2026-12-10 +practica
- [ ] Proyecto final: gestor de biblioteca #PROG @2027-01-15 23:59 !alta +entrega
	- [x] Diseñar las clases #PROG ✓2026-11-20
	- [ ] Interfaz de usuario #PROG @2026-12-12
	- [ ] Pruebas #PROG
- [ ] Examen de Programación #PROG @2027-01-29 !alta

### Química

- [ ] Estudiar el tema 4 para el examen #QUI @2026-11-27 !alta
- [ ] Práctica de valoraciones ácido-base #QUI @2026-12-15 +practica
- [ ] Examen de Química #QUI @2027-02-08 !alta

### Inglés

- [ ] Writing: opinion essay #ING @2026-12-04 +entrega
- [ ] Escuchar un pódcast en inglés #ING @2026-11-30 ↻semanal +avance
- [ ] Examen oral de Inglés #ING @2027-01-20 10:00

### Trabajo Fin de Grado

- [ ] Elegir el tema del TFG #TFG @2026-12-18

## Otras tareas

- [ ] Renovar el carné de la biblioteca @2026-12-01
- [ ] Comprar el libro de Química

## Configuración

### Asignaturas

| Etiqueta | Nombre | Color | Cuatrimestre |
|---|---|---|---|
| MAT | Matemáticas | morado | 1 |
| FIS | Física | cian | 1 |
| PROG | Programación | naranja | 1 |
| QUI | Química | verde | 1 |
| ING | Inglés | azul | 1 |
| EST | Estadística | rosa | 2 |
| ELE | Electrónica | amarillo | 2 |
| ECO | Economía | rojo | 2 |
| TFG | Trabajo Fin de Grado | #14b8a6 | anual |

### Cuatrimestres

| Cuatrimestre | Inicio de clases | Último día de clase | Fin de exámenes |
|---|---|---|---|
| 1 | 2026-09-14 | 2027-01-22 | 2027-02-12 |
| 2 | 2027-02-15 | 2027-06-04 | 2027-06-25 |

### Días no lectivos

- 2026-12-08 Inmaculada Concepción
- 2026-12-23..2027-01-07 Navidad

### Horario

- C1 lun 09:00-11:00 MAT
- C1 lun 11:30-13:30 PROG
- C1 mar 09:00-11:00 FIS
- C1 mié 09:00-11:00 MAT
- C1 mié 11:30-13:30 QUI
- C1 jue 09:00-11:00 PROG
- C1 vie 10:00-12:00 ING
- C2 lun 09:00-11:00 EST
- C2 mar 11:30-13:30 ELE
- C2 jue 09:00-11:00 ECO

### Horario laboral

- lun-jue 16:00-20:00 Biblioteca
- vie 10:00-14:00 Biblioteca

### Días sin trabajo

- 2026-12-07 Día de la Constitución (traslado)
- 2026-12-08 La Inmaculada Concepción
- 2026-12-24..2027-01-06 Vacaciones
