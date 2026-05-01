const ventas = [800000, 950000, 400000, 300000, 1000000, 720000, 610000];

const promedio = Math.round(
  ventas.reduce((acc, v) => acc + v, 0) / ventas.length
);

console.log(promedio);