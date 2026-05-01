{
  const productos = [
    { nombre: 'Manzana', categoria: 'Frutas' },
    { nombre: 'Zanahoria', categoria: 'Verduras' },
    { nombre: 'Pera', categoria: 'Frutas' }
  ];

  const agrupados = productos.reduce((acc, p) => {
    // Si la categoría no existe, inicializa con array vacío usando ||
    acc[p.categoria] = acc[p.categoria] || [];
    acc[p.categoria].push(p);
    return acc;
  }, {});

  console.log(agrupados);
}