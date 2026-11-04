// Porcentaje de comisión del profesional.
// Un 0% es válido (profesionales con monto fijo): solo se usa el 50% por defecto
// cuando el valor no está cargado. No usar `|| 50`, porque trata el 0 como vacío.
const PORCENTAJE_COMISION_DEFAULT = 50

const obtenerPorcentajeComision = (valor) => {
  if (valor === null || valor === undefined || valor === "") return PORCENTAJE_COMISION_DEFAULT
  const numero = parseFloat(valor)
  return Number.isNaN(numero) ? PORCENTAJE_COMISION_DEFAULT : numero
}

module.exports = { obtenerPorcentajeComision, PORCENTAJE_COMISION_DEFAULT }
