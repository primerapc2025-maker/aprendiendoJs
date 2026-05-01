const vendedores = [
  { nombre: 'Laura', totalVendido: 3200000 },
  { nombre: 'Pedro', totalVendido: 5100000 },
  { nombre: 'Diana', totalVendido: 2750000 }
];

// 1. Agregar comisión a cada vendedor
const conComision = vendedores.map(v => ({
  ...v,
  comision: v.totalVendido * 0.08
}));

// 2. Sumar todas las comisiones
const totalComisiones = conComision.reduce(
  (acc, v) => acc + v.comision,
  0
);

console.log(conComision);
console.log(totalComisiones);