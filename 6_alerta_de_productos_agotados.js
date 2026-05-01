const inventario = [
 { nombre: 'Leche', stock: 20 },
 { nombre: 'Huevos', stock: 0 },
 { nombre: 'Queso', stock: 15 }
];

const hayAgotados = inventario
  .some(p => p.stock === 0);

console.log(hayAgotados);