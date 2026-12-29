const test = require('node:test');
const assert = require('node:assert/strict');
const { isPrime, findPrimePairs, findRemainder, powMod } = require('./tub.js');

test('tub sonlar', () => {
  const primes = Array.from({ length: 30 }, (_, i) => i).filter(isPrime);
  assert.deepEqual(primes, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]);
  assert.equal(isPrime(2.5), false);
});

test('ikki tub son juftligi', () => {
  assert.deepEqual(findPrimePairs(15), [[3, 5]]);
  assert.deepEqual(findPrimePairs(49), []); // 7 x 7: ikkitasi bir xil
  assert.deepEqual(findPrimePairs(13), []);
  for (const [p, q] of findPrimePairs(163201)) assert.equal(p * q, 163201);
});

test('qoldiq', () => {
  assert.equal(findRemainder(17, 5), 2);
  assert.equal(findRemainder(4, 5), 4);
  assert.throws(() => findRemainder(5, 0), RangeError); // ilgari cheksiz aylanardi
});

test('katta daraja qoldig\'i aniq', () => {
  assert.equal(powMod(20, 23, 26), Number(20n ** 23n % 26n));
  assert.equal(powMod(7, 0, 5), 1);
});
