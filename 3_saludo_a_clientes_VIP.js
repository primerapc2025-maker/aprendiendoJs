const clientes = [
 { nombre: 'Diana', totalCompras: 900000 },
 { nombre: 'Jorge', totalCompras: 1800000 },
 { nombre: 'Santiago', totalCompras: 2500000 }
];

const saludosVIP = clientes
  .filter(c => c.totalCompras > 1000000)
  .map(c => `Hola ${c.nombre}, gracias por ser cliente VIP`);

console.log(saludosVIP);