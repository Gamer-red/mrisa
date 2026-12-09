export function calcularDiasCorresponden(fechaIngreso) {
  if (!fechaIngreso) return 0;

  const hoy = new Date();
  const ingreso = new Date(fechaIngreso);

  // Años cumplidos
  let años = hoy.getFullYear() - ingreso.getFullYear();
  const mes = hoy.getMonth() - ingreso.getMonth();
  if (mes < 0 || (mes === 0 && hoy.getDate() < ingreso.getDate())) {
    años--;
  }

  if (años < 1) return 0;
  if (años === 1) return 12;
  if (años === 2) return 14;
  if (años === 3) return 16;
  if (años === 4) return 18;
  if (años === 5) return 20;
  if (años <= 10) return 22;
  if (años <= 15) return 24;
  return 24 + Math.floor((años - 15) / 5) * 2;
}

export function calcularAntiguedad(fechaIngreso) {
  if (!fechaIngreso) return 0;

  const hoy = new Date();
  const ingreso = new Date(fechaIngreso);

  let años = hoy.getFullYear() - ingreso.getFullYear();
  const mes = hoy.getMonth() - ingreso.getMonth();
  if (mes < 0 || (mes === 0 && hoy.getDate() < ingreso.getDate())) {
    años--;
  }
  return Math.max(años, 0);
}