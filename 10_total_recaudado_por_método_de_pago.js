const pagos = [
 { metodo: 'daviplata', monto: 30000 },
 { metodo: 'efectivo', monto: 50000 },
 { metodo: 'daviplata', monto: 20000 },
 { metodo: 'pse', monto: 80000 },
 { metodo: 'efectivo', monto: 10000 }
];

const totalesPorMetodo = pagos.reduce((acc, pago) => {
  acc[pago.metodo] = (acc[pago.metodo] || 0) + pago.monto;
  return acc;
}, {});

console.log(totalesPorMetodo);