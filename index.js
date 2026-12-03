const piValue = function(radius) {
  if (radius % 7 === 0) {
    return 22/7
  } else {
    return 3.14
  }
}

const areaCount = function(callback, radius) {
  return {
    label: "Area",
    value: callback(radius) * radius * radius
  }
}

const circumferenceCount = function(callback, radius) {
  return {
    label: "circumference",
    value: callback(radius) * radius * 2
  }
}

const displayResult = function(radius, pi, formula) {
  const data = formula(pi, radius)
  console.log(`The ${data.label} of a circle with radius ${radius} = ${data.value}`)
  console.log("--------------------------------------------------");
}

displayResult(10, piValue, circumferenceCount)

displayResult(21, piValue, circumferenceCount)

displayResult(20, piValue, areaCount)

displayResult(49, piValue, areaCount)
