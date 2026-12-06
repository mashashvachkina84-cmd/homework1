// Задание 1

const getMinNumber = (a, b) => (a < b ? a : b);

console.log(getMinNumber(9, 12));

// Задание 2

const checkEvenOrOdd = (n) => (n % 2 === 0 ? 'Число чётное' : 'Число нечётное');

console.log(checkEvenOrOdd(129));

// Задание 3

const showSquare = (num) => console.log(num ** 2);

const returnSquare = (num) => num ** 2;

showSquare(5);
const square = returnSquare(7);
console.log(square);

// Задание 4

const correctAge = (age) => {
    if (age === null || age.trim() === '' || isNaN(age) || age < 0) {
        return 'Вы ввели неправильное значение';
    }
    if (age <= 12) {
        return 'Привет, друг!';
    }
    return 'Добро пожаловать!'; 
}

alert(correctAge(prompt("Сколько вам лет?")));

// Задание 5

const multiplyNumbers = (a, b) => {
    if (isNaN(Number(a)) || isNaN(Number(b))) {
        return 'Одно или оба значения не являются числом';
    } else {
        return Number(a) * Number(b);
    }
}

console.log(multiplyNumbers(12, 7));
console.log(multiplyNumbers(12, 'привет'));


// Задание 6

const cubeNumber = () => {
    const userInput = prompt('Ведите число');
    if (userInput === null || userInput.trim() === '' || isNaN(Number(userInput))) {
        return 'Переданный параметр не является числом';
    }
    const  n = Number(userInput);
    return `${n} в кубе равняется ${n ** 3}`;
}

console.log(cubeNumber());

// Задание 7

const circle1 = {
    radius: 7,
    getArea() {
        return Math.PI * this.radius ** 2;
    },
    getPerimeter() {
        return 2 * Math.PI * this.radius;
    },
}

const circle2 = {
    radius: 9,
    getArea() {
        return Math.PI * this.radius ** 2;
    },
    getPerimeter() {
        return 2 * Math.PI * this.radius;
    },
}

console.log(circle1.getArea());
console.log(circle1.getPerimeter());
console.log(circle2.getArea());
console.log(circle2.getPerimeter());