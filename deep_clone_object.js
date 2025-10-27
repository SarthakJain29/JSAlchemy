const original = { a: 1, b: { c: 2 } };

const clone = structuredClone(original);

clone.b.c = 10;

console.log(original.b.c); // 2 ✅ unchanged
