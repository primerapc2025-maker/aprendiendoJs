const carrito = [ { nombre: 'Arroz', precio: 4500, cantidad: 2 }, 
  { nombre: 'Aceite', precio: 12000, cantidad: 1 }, 
  { nombre: 'Leche', precio: 3800, cantidad: 3 } 
]; 

const totalCarrito = carrito
  .reduce((acc, p) => acc + p.precio * p.cantidad, 0);

console.log(totalCarrito);