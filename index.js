const r = 10
const y = r % 7

let pi = 0

if (y === 0) {
  pi = 22/7
} else {
  pi = 3.14
}

const luas = pi * r * r
const keliling = pi * r * 2

console.log(luas);
console.log(keliling);
