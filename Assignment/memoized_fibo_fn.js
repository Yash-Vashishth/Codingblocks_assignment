function memoizedFibonacci() {
  const cache = {}; // Private cache within the closure

  function fib(n) {
    if (n < 0) {
      console.log("non-negative integer only");
    }
    if (n === 0) return 0;
    if (n === 1) return 1;

    if (cache[n] !== undefined) {
      return cache[n];
    }

    cache[n] = fib(n - 1) + fib(n - 2);
    return cache[n];
  }

  return fib;
}

const fib = memoizedFibonacci();
