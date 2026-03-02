let studentName = prompt("Введіть ПІБ студента:");
let grade1 = Number(prompt("Введіть першу оцінку:"));
let grade2 = Number(prompt("Введіть другу оцінку:"));
let grade3 = Number(prompt("Введіть третю оцінку:"));


let grades = [grade1, grade2, grade3];


let average = (grade1 + grade2 + grade3) / 3;


let level;

if (average >= 90 && average <= 100) {
    level = "Відмінно";
} else if (average >= 70 && average <= 89) {
    level = "Добре";
} else if (average >= 50 && average <= 69) {
    level = "Задовільно";
} else {
    level = "Незадовільно";
}


let minGrade = Math.min(grades[0], grades[1], grades[2]);
let maxGrade = Math.max(grades[0], grades[1], grades[2]);


console.log("--- Перевірка типів ---");
console.log("Тип studentName:", typeof studentName);
console.log("Тип grade1:", typeof grade1);
console.log("Тип grades:", typeof grades);


console.log("--- Результати ---");
console.log("Студент:", studentName);
console.log("Всі оцінки:", grades);
console.log("Середній бал:", average);
console.log("Найменша оцінка:", minGrade);
console.log("Найбільша оцінка:", maxGrade);
console.log("Оцінка словом:", level);
