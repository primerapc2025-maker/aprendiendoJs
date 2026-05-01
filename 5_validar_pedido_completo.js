const pedidoA = [{ id: 1, cantidad: 0 }, { id: 2, cantidad: 4 }];
const pedidoB = [{ id: 1, cantidad: 2 }, { id: 2, cantidad: 0 }];

const pedidoValido = pedido =>
  pedido.every(p => p.cantidad > 0);

console.log(pedidoValido(pedidoA));
console.log(pedidoValido(pedidoB));