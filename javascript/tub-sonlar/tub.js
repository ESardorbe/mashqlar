// Tub sonlar va qoldiq: RSA shifrlashni o'rganish uchun kichik funksiyalar.

function isPrime(num) {
  if (!Number.isInteger(num) || num <= 1) return false;
  for (let i = 2; i * i <= num; i++) {
    if (num % i === 0) return false;
  }
  return true;
}

/** Ko'paytmasi `target` ga teng bo'lgan ikki xil tub son juftliklari. */
function findPrimePairs(target) {
  const pairs = [];
  for (let i = 2; i * i < target; i++) {
    if (target % i === 0 && isPrime(i) && isPrime(target / i)) {
      pairs.push([i, target / i]);
    }
  }
  return pairs;
}

/** a ni b ga bo'lgandagi qoldiq, faqat ayirish bilan. */
function findRemainder(a, b) {
  if (!(a >= 0 && b > 0)) throw new RangeError("a manfiy bo'lmasin, b noldan katta bo'lsin");
  while (a >= b) a -= b;
  return a;
}

/** (base ^ exponent) mod modulus. Math.pow katta sonda aniqlikni yo'qotadi, shuning uchun har qadamda qoldiq olinadi. */
function powMod(base, exponent, modulus) {
  let result = 1n;
  let b = BigInt(base) % BigInt(modulus);
  const m = BigInt(modulus);
  for (let e = BigInt(exponent); e > 0n; e >>= 1n) {
    if (e & 1n) result = (result * b) % m;
    b = (b * b) % m;
  }
  return Number(result % m);
}

module.exports = { isPrime, findPrimePairs, findRemainder, powMod };

if (require.main === module) {
  const target = Number(process.argv[2] ?? 163201);
  const pairs = findPrimePairs(target);
  if (pairs.length === 0) console.log(`${target}: bunday tub sonlar juftligi yo'q`);
  pairs.forEach(([p, q]) => console.log(`${target} = ${p} x ${q}`));
}
