// Игра Викторина

function startQuiz() {
    const quiz = [
        {
        question: 'Какого цвета небо?',
        options: ["1. Красный", "2. Синий", "3. Зеленый"],
        correctAnswer: 2
        },
        {
        question: 'Сколько дней в неделе?',
        options: ["1. Шесть", "2. Семь", "3. Восемь"],
        correctAnswer: 2  
        },
        {
        question: 'Сколько у человека пальцев на одной руке?',
        options: ["1. Четыре", "2. Пять", "3. Шесть"],
        correctAnswer: 2  
        },
    ];
    let correctCount = 0;

    for (let i = 0; i < quiz.length; i ++) {
        const currentQuestion = quiz[i];
        const questionText = `${currentQuestion.question}\n${currentQuestion.options.join('\n')}`;
        const userAnswer = prompt(questionText);

        if (userAnswer === null) {
            alert('Игра прервана.');
            return;
        }

        if (Number(userAnswer.trim()) === currentQuestion.correctAnswer) {
            correctCount ++;
        }
    }

    alert(`Викторина окончена! Количество правильных ответов ${correctCount} из ${quiz.length}.`);
}

// Задание 1

const numbers = [1, 5, 4, 10, 0, 3];

for (let i = 0; i < numbers.length; i ++) {
    console.log(numbers[i]);

    if (numbers[i] === 10) {
        break;
    }
}

// Задание 2

const array = [1, 5, 4, 10, 0, 3];

for (let i = 0; i < array.length; i ++) {
    if (array[i] === 4){
        console.log(i);
        break;
    }
}

// Задание 3

const arr = [1, 3, 5, 10, 20];

console.log(arr.join(' '));


// Задание 4

const result = [];

for (let i = 0; i < 3; i ++) {
    const innerArray = [];
    for (let j = 0; j < 3; j ++) {
        innerArray.push(1);
    }
    result.push(innerArray);
}
console.log(result);


// Задание 5

const arrayFive = [1, 1, 1];
arrayFive.push(2, 2, 2);

console.log(arrayFive);

// Задание 6

const unsortedArr = [9, 8, 7, 'a', 6, 5];
unsortedArr.sort();
unsortedArr.pop();
console.log(unsortedArr);

// Задание 7

const secretNumbers = [9, 8, 7, 6, 5]
const userInput = prompt ('Угадай число от 0 до 10');

 if (userInput != null && userInput.trim() !== ''  && secretNumbers.includes(Number(userInput))) {
    alert('Угадал');
 } else {
    alert('Не угадал');
 }

// Задание 8

 let line = 'abcdef';

 line = line.split('').reverse().join('');
 console.log(line);

// Задание 9

const nestedArr = [[1, 2, 3],[4, 5, 6]];
const flatArr = nestedArr.flat();

console.log(flatArr);

// Задание 10

const rundomNumbers = [9, 3, 1, 5, 2, 8, 6, 4];
for (let i = 0; i < rundomNumbers.length - 1; i ++) {
    const sum = rundomNumbers[i] + rundomNumbers[i + 1];
    console.log(sum);
}

// Задание 11

function getSquares(numbers) {
    return numbers.map(num => num ** 2);
}

const sourseNumbers = [1, 2, 3, 4, 5];
console.log(getSquares(sourseNumbers));

// Задание 12

function getStringLengths(words) {
    return words.map(word => word.length);
}

const wordArray = ['Привет', 'как', 'дела'];
console.log(getStringLengths(wordArray));

// Задание 13

function getNegativnumbers(numbers) {
    return numbers.filter(num => num < 0);
}

const mixedNumbers = [-10, 2, 0, 8, -5, 9];
console.log(getNegativnumbers(mixedNumbers));

// Задание 14

const randomArr = [];
for (let i = 0; i < 10; i ++) {
    const randomNum = Math.floor(Math.random() * 11);
    randomArr.push(randomNum);
}

const evenNumbers = randomArr.filter(num => num % 2 === 0);
console.log('Исходный массив:', randomArr);
console.log('Чётные числа:', evenNumbers);


// Задание 15

const newNumbers = [];
for (let i = 0; i < 6; i ++) {
    const randomValue = Math.floor(Math.random() * 10) + 1;
    newNumbers.push(randomValue);
}

const sum = newNumbers.reduce((acc, current) => acc + current, 0);
const average = sum / newNumbers.length;

console.log('Массив:', newNumbers);
console.log('Среднее арифметическое:', average);
