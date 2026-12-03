const nilaiPi = function(r) {
  if (r % 7 === 0) {
    return 22/7
  } else {
    return 3.14
  }
}

const hitungLuas = function(pi, r) {
  return pi * r * r
}

const hitungKeliling = function(pi, r) {
  return pi * r * 2
}

const tampilkanHasil = function(luas, keliling) {
  console.log(`Luas = ${luas}`)
  console.log(`Keliling = ${keliling}`)
}

const r = 10
const pi = nilaiPi(r)
const luas = hitungLuas(pi, r)
const keliling = hitungKeliling(pi, r)

tampilkanHasil(luas, keliling)
