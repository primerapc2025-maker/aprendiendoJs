{
  const filtrarPorRango = (catalogo, min, max) => {
    return catalogo
      .filter(p => p.precio >= min && p.precio <= max)
      .sort((a, b) => a.precio - b.precio);
  };

  const productos = [
    { nombre: 'A', precio: 10000 },
    { nombre: 'B', precio: 50000 },
    { nombre: 'C', precio: 30000 }
  ];
  console.log(filtrarPorRango(productos, 15000, 60000));
}