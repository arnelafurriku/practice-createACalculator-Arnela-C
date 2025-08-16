// Calculator object with all required functions
const calculator = {
  // Absolute Value Calculation
  absoluteValue(num) {
    return Math.abs(num);
  },

  // Power Calculation: base^exponent
  power(base, exponent) {
    return Math.pow(base, exponent);
  },

  // Square Root Finder
  squareRoot(num) {
    return Math.sqrt(num);
  },

  // Maximum value from array
  maxValue(numbers) {
    return Math.max(...numbers);
  },

  // Minimum value from array
  minValue(numbers) {
    return Math.min(...numbers);
  },

  // Random integer generator between min and max (inclusive)
  randomIntInRange(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },

  // Custom rounding to decimal places
  roundToDecimalPlaces(num, decimalPlaces) {
    const factor = Math.pow(10, decimalPlaces);
    return Math.round(num * factor) / factor;
  }
};

// Test cases as per instructions
console.log("Absolute value of -45.67:", calculator.absoluteValue(-45.67)); 
console.log("5 raised to the power of 3:", calculator.power(5, 3)); 
console.log("Square root of 144:", calculator.squareRoot(144)); 
const numbers = [3, 78, -12, 0.5, 27];
console.log("Maximum value:", calculator.maxValue(numbers)); 
console.log("Minimum value:", calculator.minValue(numbers)); 
console.log("Random number between 1 and 50:", calculator.randomIntInRange(1, 50)); 
console.log("23.67891 rounded to 2 decimal places:", calculator.roundToDecimalPlaces(23.67891, 2)); 
