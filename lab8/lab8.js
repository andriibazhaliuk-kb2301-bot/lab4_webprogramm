//1.
function getSquareArea(side) {
  return side * side;
}

console.log(getSquareArea(4)); 

//2.
function getRectangleArea(width, height) {
  return width * height;
}


console.log(getRectangleArea(5, 10)); 

//3.
function getTriangleArea(base, height) {
  return 0.5 * base * height;
}


console.log(getTriangleArea(6, 4)); 

//4.
function getTrapezoidArea(base1, base2, height) {
  return ((base1 + base2) / 2) * height;
}


console.log(getTrapezoidArea(4, 6, 5)); 