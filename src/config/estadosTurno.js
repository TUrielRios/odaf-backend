/**
 * Fuente única de los estados de un turno para el backend.
 *
 * ESTADOS_TURNO tiene que quedar igual que `ESTADOS_TURNO` en
 * `frontend/src/config/estadosTurno.ts`. Si los dos se desincronizan, el
 * frontend ofrece un estado que el validador del `PUT /turnos/:id` rechaza
 * con 400 y el turno no se guarda.
 */

/** Estados que el frontend ofrece en los selectores de turno, en orden de flujo. */
const ESTADOS_TURNO = [
  "Pendiente",
  "Primera vez",
  "Creado",
  "Esperando confirmación",
  "Confirmado",
  "Confirmado por email",
  "Confirmado por SMS",
  "Confirmado por Whatsapp",
  "En sala de espera",
  "Atendiéndose",
  "Atendido",
  "Cancelado",
  "Ausente sin aviso",
]

/**
 * Estados que ya no se ofrecen pero siguen existiendo en turnos viejos de la base.
 * Se aceptan para que editar uno de esos turnos no falle; no los agregues al frontend.
 */
const ESTADOS_TURNO_LEGACY = ["Ausente", "Completado"]

/** Lista blanca completa del validador de actualización de turnos. */
const ESTADOS_TURNO_VALIDOS = [...ESTADOS_TURNO, ...ESTADOS_TURNO_LEGACY]

module.exports = {
  ESTADOS_TURNO,
  ESTADOS_TURNO_LEGACY,
  ESTADOS_TURNO_VALIDOS,
}
