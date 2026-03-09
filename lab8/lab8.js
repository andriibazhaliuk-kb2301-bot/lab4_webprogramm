// 1.
function calculateArea(width, height) {
  return width * height;
}

console.log(calculateArea(5, 10));
// 2.
function findMax(a, b) {
  if (a > b) {
    return a;
  } else {
    return b;
  }
}


console.log(findMax(7, 3)); 
console.log(findMax(10, 25)); 

// 3.
function getStringLength(text) {
  return text.length;
}


console.log(getStringLength("Привіт")); 
console.log(getStringLength("JS супер"));

// 4.
function celsiusToFahrenheit(celsius) {
  return celsius * 1.8 + 32;
}

console.log(celsiusToFahrenheit(20));

// 5.
function isGreaterThan100(number) {
  if (number > 100) {
    return true;
  } else {
    return false;
  }
}

console.log(isGreaterThan100(150)); 
console.log(isGreaterThan100(50));