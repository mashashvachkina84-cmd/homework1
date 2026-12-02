let i = 0;
while (i < 2) {
    console.log('Привет');
    i ++;
}

for (i = 1; i <= 5; i ++) {
    console.log(i);
}

for (i = 7; i <= 22; i ++) {
    console.log(i);
}

const obj = {
    "Коля" : '200',
    "Вася" : '300',
    "Петя" : '400'
};
for (let key in obj) {
    console.log(`${key} - зарплата ${obj[key]} долларов`);
}

let n = 1000;
let num = 0;
while (n >= 50) {
    n /= 2;
    num ++;
}
console.log(n);
console.log(num);

let firstFriday = 3;
for (let day = 1; day <= 31; day ++) {
    if ((day - firstFriday) % 7 === 0 && day >= firstFriday) {
        console.log(`Сегодня пятница, ${day}-е число. Необходимо подготовить отчет.`);
    }
}

let k = 100;
let iterations = 0;
while (k >= 0) {
    k -= 7;
    iterations ++;
}
console.log(k);
console.log(iterations);

const months = [
    'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
];
for (let i = 0; i < months.length; i ++) {
    console.log(`${i + 1}: ${months[i]}`);
}

const book = {
    "название": "Война и мир",
    "автор": "Лев Толстой",
    "год издания": 1869,
    "жанр": "Роман-эпопея"
};
for (let key in book) {
    console.log(`${key}: ${book[key]}`);
}

const numbers = [];
for (let i = 0; i < 10; i ++) {
    numbers.push(Math.floor(Math.random() * 1000000) + 1);
}
console.log('Массив:' , numbers);
let min = numbers[0];
for (let i = 1; i < numbers.length; i ++) {
    if (numbers[i] < min) {
        min = numbers[i];
    }
}
console.log('Минимальное число:' , min);
