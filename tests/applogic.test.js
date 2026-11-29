const {
  esCorreoValido,
  validarContrasena,
  calcularTotalConIva,
  aplicarDescuento,
  formatearMonedaMXN
} = require("../src/appLogic");

describe("Pruebas unitarias - Logica de aplicacion web", () => {
  test("1. Valida correctamente correos electronicos con formato correcto e incorrecto", () => {
    expect(esCorreoValido("alumno@utch.edu.mx")).toBe(true);
    expect(esCorreoValido("correo-invalido")).toBe(false);
    expect(esCorreoValido("sin@dominio")).toBe(false);
  });

  test("2. Valida contrasenas seguras con longitud, mayuscula y numero", () => {
    expect(validarContrasena("Seguro123")).toBe(true);
    expect(validarContrasena("corto1A")).toBe(false);
    expect(validarContrasena("sinmayuscula1")).toBe(false);
    expect(validarContrasena("SinNumero")).toBe(false);
  });

  test("3. Calcula el total aplicando IVA del 16% por defecto", () => {
    expect(calcularTotalConIva(100)).toBe(116);
    expect(calcularTotalConIva(250.5, 0.16)).toBe(290.58);
  });

  test("4. Lanza error si el subtotal es negativo o no es numero", () => {
    expect(() => calcularTotalConIva(-50)).toThrow(
      "El subtotal debe ser un numero mayor o igual a 0"
    );
  });

  test("5. Aplica descuentos porcentuales correctamente y valida rangos", () => {
    expect(aplicarDescuento(200, 15)).toBe(170);
    expect(aplicarDescuento(500, 0)).toBe(500);
    expect(() => aplicarDescuento(100, 150)).toThrow(
      "El porcentaje debe estar entre 0 y 100"
    );
  });

  test("6. Formatea cantidades en moneda MXN", () => {
    expect(formatearMonedaMXN(120)).toBe("$120.00 MXN");
    expect(formatearMonedaMXN(49.5)).toBe("$49.50 MXN");
  });
});
