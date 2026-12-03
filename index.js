const circle = {
  radius: 10,
  piValue: function() {
    if (this.radius % 7 === 0) {
      return 22/7
    } else {
      return 3.14
    }
  }, 
  areaCount: function() {
    return this.piValue() * this.radius * this.radius
  },
  circumferenceCount: function() {
    return this.piValue() * this.radius * 2
  },
  displayResult: function() {
    console.log("-------------------------")
    console.log(`| Radius = ${this.radius}`)
    console.log(`| Area = ${this.areaCount()}`)
    console.log(`| Circumference = ${this.circumferenceCount()}`)
  }
}

// Default radius = 10
circle.displayResult()

// Change radius = 7
circle.radius = 7
circle.displayResult()

// Change radius = 21
circle.radius = 21
circle.displayResult()
