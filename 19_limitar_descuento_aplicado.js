const aplicarDescuento = (precio, porcentaje) => {
  const p = Math.min(50, Math.max(0, porcentaje));
  return precio * (1 - p / 100);
};

// Pruebas
console.log(aplicarDescuento(80000, 30));
console.log(aplicarDescuento(80000, 120));
console.log(aplicarDescuento(80000, -10));