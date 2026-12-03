const nilaiPi = function(r) {
  if (r % 7 === 0) {
    return 22/7
  } else {
    return 3.14
  }
}

const hitungLuas = function(r) {
  return nilaiPi(r) * r * r
}
const hitungKeliling = function(r) {
  return nilaiPi(r) * r * 2
}

console.log(hitungLuas(7));
console.log(hitungKeliling(7));
