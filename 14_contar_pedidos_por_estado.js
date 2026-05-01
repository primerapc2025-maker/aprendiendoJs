const pedidos = [
 { id: 1, estado: 'pagado' },
 { id: 2, estado: 'pendiente' },
 { id: 3, estado: 'pagado' },
 { id: 4, estado: 'cancelado' }
];

const conteoEstados = pedidos.reduce((acc, p) => ({
  ...acc,
  [p.estado]: (acc[p.estado] || 0) + 1
}), {});

console.log(conteoEstados);