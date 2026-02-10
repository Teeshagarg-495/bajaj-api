const isPrime = (n) => {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
};

const fibonacci = (n) => {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error("Invalid Fibonacci input");
  }

  const result = [];
  let a = 0, b = 1;

  for (let i = 0; i < n; i++) {
    result.push(a);
    [a, b] = [b, a + b];
  }

  return result;
};

const gcd = (a, b) => {
  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
};

const hcf = (arr) => {
  if (!Array.isArray(arr) || arr.length === 0) {
    throw new Error("Invalid HCF input");
  }

  let result = arr[0];
  for (let i = 1; i < arr.length; i++) {
    result = gcd(result, arr[i]);
  }

  return result;
};

const lcm = (arr) => {
  if (!Array.isArray(arr) || arr.length === 0) {
    throw new Error("Invalid LCM input");
  }

  let result = arr[0];
  for (let i = 1; i < arr.length; i++) {
    result = (result * arr[i]) / gcd(result, arr[i]);
  }

  return result;
};

module.exports = { isPrime, fibonacci, hcf, lcm };