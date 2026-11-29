function esCorreoValido(correo) {
  if (typeof correo !== "string") return false;
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(correo.trim());
}

function validarContrasena(contrasena) {
  if (typeof contrasena !== "string") return false;
  const tieneLongitudMinima = contrasena.length >= 8;
  const tieneNumero = /\d/.test(contrasena);
  const tieneMayuscula = /[A-Z]/.test(contrasena);
  return tieneLongitudMinima && tieneNumero && tieneMayuscula;
}

function calcularTotalConIva(subtotal, tasaIva = 0.16) {
  if (typeof subtotal !== "number" || Number.isNaN(subtotal) || subtotal < 0) {
    throw new Error("El subtotal debe ser un numero mayor o igual a 0");
  }
  const total = subtotal * (1 + tasaIva);
  return Number(total.toFixed(2));
}

function aplicarDescuento(monto, porcentajeDescuento) {
  if (typeof monto !== "number" || monto < 0) {
    throw new Error("El monto debe ser un numero valido");
  }
  if (
    typeof porcentajeDescuento !== "number" ||
    porcentajeDescuento < 0 ||
    porcentajeDescuento > 100
  ) {
    throw new Error("El porcentaje debe estar entre 0 y 100");
  }
  const descuento = monto * (porcentajeDescuento / 100);
  return Number((monto - descuento).toFixed(2));
}

function formatearMonedaMXN(cantidad) {
  if (typeof cantidad !== "number" || Number.isNaN(cantidad)) {
    throw new Error("Cantidad invalida");
  }
  return `$${cantidad.toFixed(2)} MXN`;
}

module.exports = {
  esCorreoValido,
  validarContrasena,
  calcularTotalConIva,
  aplicarDescuento,
  formatearMonedaMXN
};
