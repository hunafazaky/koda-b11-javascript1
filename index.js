const piValue = function(r) {
  if (r % 7 === 0) {
    return 22/7
  } else {
    return 3.14
  }
}

const areaCount = function(pi, r) {
  return pi * r * r
}

const circumferenceCount = function(pi, r) {
  return pi * r * 2
}

const displayResult = function(area, circumference) {
  console.log(`Area = ${area}`)
  console.log(`Circumference = ${circumference}`)
}

const r = 10
const pi = piValue(r)
const area = areaCount(pi, r)
const circumference = circumferenceCount(pi, r)

displayResult(area, circumference)
