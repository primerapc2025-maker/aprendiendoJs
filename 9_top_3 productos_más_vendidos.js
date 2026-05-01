const productos = [
 { nombre: 'P1', vendidos: 50 },
 { nombre: 'P2', vendidos: 300 },
 { nombre: 'P3', vendidos: 120 },
 { nombre: 'P4', vendidos: 220 },
 { nombre: 'P5', vendidos: 180 }
];

const top3 = productos
  .slice()
  .sort((a, b) => b.vendidos - a.vendidos)
  .slice(0, 3)
  .map(p => p.nombre);

console.log(JSON.stringify(top3, null, 2));
