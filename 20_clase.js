class Producto {
  constructor(nombre, precio, stock) {
    this.nombre = nombre;
    this.precio = precio;
    this.stock = stock;
  }
  hayStock() {
    return this.stock > 0;
  }


  vender(cantidad) {
    this.stock = Math.max(0, this.stock - cantidad);
    return this.stock;
  }
  precioFinal(porcentaje) {
    const p = Math.min(50, Math.max(0, porcentaje));
    return this.precio * (1 - p / 100);
  }
}

const p1 = new Producto("Laptop", 2500000, 5);

console.log(p1.hayStock());             
console.log(p1.vender(3));           
console.log(p1.vender(10));           
console.log(p1.precioFinal(20));        
console.log(p1.precioFinal(80));        
console.log(p1.precioFinal(-10));       