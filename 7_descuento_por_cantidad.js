const carritoDescuento= [
 { nombre: 'Botella', precio: 7000, cantidad: 1 },
 { nombre: 'Bolsa', precio: 1000, cantidad: 1 }
];

const totalConDescuento = carrito.reduce((acc, p) => {
  const descuento = (p.cantidad > 5) * 0.15;
  return acc + (p.precio * p.cantidad * (1 - descuento));
}, 0);

console.log(totalConDescuento);