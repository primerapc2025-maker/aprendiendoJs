const compras = [100000, 300000, 50000, 220000];

const puntos = compras.map(monto => {
  const factor = 1 + (monto > 200000);
  return Math.floor(monto / 1000) * factor;
});

console.log(puntos);