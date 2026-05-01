{
  const pedidos = [
    { idPedido: 10, productos: [{ nombre: 'A' }, { nombre: 'B' }] },
    { idPedido: 11, productos: [{ nombre: 'C' }] }
  ];

  const todosLosProductos = pedidos.flatMap(p => p.productos);

  console.log(todosLosProductos);
}