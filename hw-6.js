// Игра Викторина

function startQuiz() {
    const quiz = [
        {
        question: 'Какого цвета небо?',
        options: ["1. Красного", "2. Синего", "3. Зеленого"],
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

// Игра «Угадай число»

function guessNumber() {
    const randomNumber = Math.floor(Math.random() * 100) + 1;
    let userGuess;

    while (true) {
        const input = prompt('Угадай число от 1 до 100:');

        if (input === null) {
            alert('Игра прервана.');
            break;
        }

        userGuess = Number(input);

        if (isNaN(userGuess) || input.trim() === '' || userGuess < 1 || userGuess > 100) {
            alert('Пожалуйста, введите корректное число от 1 до 100.');
            continue;
        }

        if (userGuess === randomNumber) {
            alert(`Поздравляю! вы угадали число ${randomNumber}!`);
            break;
        } else if (userGuess < randomNumber) {
            alert('Загаданное число больше! Попробуйте ещё раз!');
        } else {
            alert('Загаданное число меньше! Попробуйте ещё раз!');
        }   
    }
}

// Игра "Простая арифметика"

function simpleArithmetic() {
    const operators = ['+', '-', '*', '/'];
    const operator = operators[Math.floor(Math.random() * operators.length)];

    let num1 = Math.floor(Math.random() * 10) + 1;
    let num2 = Math.floor(Math.random() * 10) + 1;
    let correctAnswer;

    if (operator === '/') {
        num1 = num1 * num2;
    }

    switch (operator) {
        case '+':
            correctAnswer = num1 + num2;
            break;
        case '-':
            correctAnswer = num1 - num2;
            break;        
        case '*':
            correctAnswer = num1 * num2;
            break;        
        case '/':
            correctAnswer = num1 / num2;
            break;
    }

    const userInput = prompt(`Решите задачу: ${num1} ${operator} ${num2}`);

    if (userInput === null ) {
        alert('Игра прервана');
        return;
    }

    if (userInput.trim() === '' || isNaN(Number(userInput))) {
        alert('Ошибка: вы ввели не число!');
        return;
    }

    if (Number(userInput) === correctAnswer ) {
        alert('Верный ответ! Отличная работа');
    } else {
        alert(`Ошибка! Правильный ответ: ${correctAnswer}`);
    }
}

// Игра «Переверни текст»

function reverseText() {
    const userText = prompt('Введите текст, который нужно перевернуть:');

    if (userText === null) {
        alert('Игра прервана.');
        return;
    }

    if (userText.trim() === '') {
        alert('Вы не ввели текст. Попробуйте ещё раз!');
        return;
    }

    const reversed = userText.split('').reverse().join('');
    alert(`Перевёрнутый текст: ${reversed}`);
}

// Задание 1

const str = 'js';
console.log(str.toUpperCase());

// Задание 2

function filterStrings(arr, str) {
    const seachStr = str.toLowerCase();

    const result = arr.filter(function(item) {
        if (item.toLowerCase().startsWith(seachStr)) {
            return true;
        } else {
            return false;
        }
    });

    return result;
}

const furniture = ['Кресло', 'Стол', 'стул', 'комод'];
console.log(filterStrings(furniture, 'ст'));

// Задание 3

const num = 32.58884;

console.log('До меньшего целого:', Math.floor(num));
console.log('До большего целого:', Math.ceil(num));
console.log('До ближайшего целого:', Math.round(num));

// Задание 4

console.log('Минимальное значение', Math.min(52, 53, 49, 77, 21, 32));
console.log('Максимальное значение', Math.max(52, 53, 49, 77, 21, 32));

// Задание 5

function getRandomNumber() {
    const randomNum = Math.floor(Math.random() * 10) + 1;
    console.log(randomNum);
}
getRandomNumber();

// Задание 6

function getRandomArray(num) {
    const result = [];
    const length = Math.floor(num / 2);

    for (let i = 0; i < length; i++) {
        randomNum = Math.floor(Math.random() * (num + 1));
        result.push(randomNum);
    }
    return result;
}

console.log(getRandomArray(9));
console.log(getRandomArray(5));

// Задание 7

function getRandomInRange(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log(getRandomInRange(10, 20));

// Задание 8

{
    const currentDate = new Date();
    console.log(currentDate);
}

// Задание 9

{
    const currentDate = new Date();
    currentDate.setDate(currentDate.getDate() + 73);

    console.log(currentDate);
}

// Задание 10

function formatDate(date) {
    const months = [
        'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
        'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
    ];

    const daysOfWeek = [
        'воскресенье', 'понедельник', 'вторник', 'среда',
        'четверг', 'пятница', 'суббота' 
    ];

    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    const dayOfWeek = daysOfWeek[date.getDay()];
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');

    return `Дата: ${day} ${month} ${year} — это ${dayOfWeek}.\nВремя: ${hours}:${minutes}:${seconds}`;
}

console.log(formatDate(new Date()));