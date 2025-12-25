function esPrimo(numero) {
  if (numero <= 1) return false;
  if (numero === 2) return true;
  if (numero % 2 === 0) return false;
  
  for (let i = 3; i <= Math.sqrt(numero); i += 2) {
    if (numero % i === 0) return false;
  }
  return true;
}

function contarPrimos(limite) {
  let count = 0;
  for (let i = 2; i <= limite; i++) {
    if (esPrimo(i)) count++;
  }
  return count;
}

function listarPrimos(limite) {
  const primos = [];
  for (let i = 2; i <= limite; i++) {
    if (esPrimo(i)) primos.push(i);
  }
  return primos;
}

module.exports = { esPrimo, contarPrimos, listarPrimos };