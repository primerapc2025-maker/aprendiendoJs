
const IVA = 0.19;

const catalogo = [ 
  { id: 1, nombre: 'Silla', precio: 150000 }, 
  { id: 2, nombre: 'Mesa', precio: 350000 } 
]; 

const catalogoConIva = catalogo
  .map(p => ({
    ...p,
    precioConIva: p.precio * IVA
  }));

console.log(catalogoConIva);