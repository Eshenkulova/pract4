//ЗАДАНИЕ 1: Сравнение двух чисел

// var num1 = prompt("Введите первое число:");
// var num2 = prompt("Введите второе число:");

// num1 = Number(num1);
// num2 = Number(num2);

// if (num1 > num2) {
//     console.log(num1 + " больше, чем " + num2);
// } else if (num2 > num1) {
//     console.log(num2 + " больше, чем " + num1);
// } else {
//     console.log("Числа равны");
// }



//ЗАДАНИЕ 2:  Светофор
// var color = prompt("Введите цвет светофора");
// color = color.toLowerCase();

// switch (color) {
//     case "красный":
//         console.log("Стой!");
//         break;
//     case "желтый":
//         console.log("Жди!");
//         break;
//     case "зеленый":
//         console.log("Иди!");
//         break;
//     default:
//         console.log("Неверный цвет");
//         break;
// }



//ЗАДАНИЕ 3:
var number = prompt("Введите число от 1 до 9:");
number = Number(number);

switch (number) {
    case 1:
        console.log("I");
        break;
    case 2:
        console.log("II");
        break;
    case 3:
        console.log("III");
        break;
    case 4:
        console.log("IV");
        break;
    case 5:
        console.log("V");
        break;
    case 6:
        console.log("VI");
        break;
    case 7:
        console.log("VII");
        break;
    case 8:
        console.log("VIII");
        break;
    case 9:
        console.log("IX");
        break;
    default:
        console.log("Введите число от 1 до 9");
        break;
}
