const catalogo_ap = [
 { nombre: 'Impresora', precio: 700000 },
 { nombre: 'Router', precio: 250000 },
 { nombre: 'Disco duro', precio: 450000 }
];

const masCaro = catalogo_ap.sort((a, b) => b.precio - a.precio)[0];

console.log(masCaro);