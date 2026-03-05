let price = Number(prompt("Введіть ціну одного товару (грн):"));
let quantity = Number(prompt("Введіть кількість товару (шт):"));

let total = price * quantity;

let discountPercent = 0;


if (total >= 1000) {
    discountPercent = 15;
} else if (total >= 500) {
    discountPercent = 10;
} else {
    discountPercent = 0;
}


let discountAmount = (total * discountPercent) / 100;


let finalPrice = total - discountAmount;


console.log("--- Чек онлайн-магазину ---");
console.log("Ціна за одиницю:", price, "грн");
console.log("Кількість:", quantity, "шт");
console.log("---------------------------");
console.log("Сума без знижки:", total, "грн");
console.log("Ваша знижка:", discountPercent, "%");
console.log("Ви зекономили:", discountAmount, "грн");
console.log("---------------------------");
console.log("До сплати:", finalPrice, "грн");