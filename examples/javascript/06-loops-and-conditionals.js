
// 1) Булеві значення, порівняння і прості перевірки
console.log('\n=== 1) Булеві значення та порівняння ===');
const isRaining = true; // булеве значення: true або false
console.log('Йде дощ?', isRaining);

// Порівняння повертають true/false
console.log('5 > 3 =>', 5 > 3);
console.log('5 === "5" =>', 5 === '5'); // суворе порівняння (типи теж мають збігатись)
console.log('5 == "5" =>', 5 == '5');   // не суворе (на початку краще уникати)

// 2) if / else if / else — вибір за умовою
console.log('\n=== 2) if / else if / else ===');
function adviceByTemp(t) {
  if (t < 0) {
    return 'На вулиці мороз. Одягни шапку.';
  } else if (t < 15) {
    return 'Прохолодно. Візьми куртку.';
  } else {
    return 'Тепло. Можна у футболці.';
  }
}
console.log('Порада для t=10:', adviceByTemp(10));
console.log('Порада для t=20:', adviceByTemp(20));

// 3) Тернарний оператор — коротка форма if/else
console.log('\n=== 3) Тернарний оператор ===');
const age = 16;
const canDrive = age >= 18 ? 'Можна кермувати' : 'Ще рано кермувати';
console.log('Вік:', age, '=>', canDrive);

// 4) switch — вибір з кількох варіантів
console.log('\n=== 4) switch ===');
function getDayName(n) {
  switch (n) {
    case 1: return 'Понеділок';
    case 2: return 'Вівторок';
    case 3: return 'Середа';
    case 4: return 'Четвер';
    case 5: return 'Пʼятниця';
    case 6: return 'Субота';
    case 7: return 'Неділя';
    default: return 'Невірний номер дня';
  }
}
console.log('День 3 =>', getDayName(3));

// 5) for — класичний цикл
console.log('\n=== 5) Цикл for (класичний) ===');
const numbers = [10, 20, 30, 40];
let sum = 0;
for (let i = 0; i < numbers.length; i++) {
  sum = sum + numbers[i];
}
console.log('Сума елементів:', sum);

// 6) while та do...while — поки умова істинна
console.log('\n=== 6) while / do...while ===');
let countDown = 3;
while (countDown > 0) {
  console.log('Лічильник:', countDown);
  countDown = countDown - 1;
}

let x = 0;
do {
  console.log('do...while крок:', x);
  x = x + 1;
} while (x < 2);

// 7) for...of — простий перебір значень масиву або рядка
console.log('\n=== 7) for...of (масив, рядок) ===');
for (const n of numbers) {
  console.log('елемент масиву:', n);
}

const word = 'Привіт';
let reversed = '';
for (const ch of word) {
  reversed = ch + reversed; // додаємо символ спереду
}
console.log('Реверс рядка:', reversed);

// 8) break та continue — керування циклом
console.log('\n=== 8) break та continue ===');
console.log('Перші 10 чисел, але пропускаємо парні:');
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue; // пропустити парні
  if (i > 9) break;           // приклад break (тут фактично не спрацює)
  console.log(i);
}

// 9) Невеликі практичні задачі (прості рішення)
console.log('\n=== 9) Практичні задачі для тренування ===');

// Задача 1. FizzBuzz (1..20)
(function fizzBuzz(n = 20) {
  let line = '';
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) line += 'FizzBuzz';
    else if (i % 3 === 0) line += 'Fizz';
    else if (i % 5 === 0) line += 'Buzz';
    else line += i;
    if (i < n) line += ', ';
  }
  console.log('FizzBuzz:', line);
})();

// Задача 2. Сума чисел 1..N (while)
function sumToN(N) {
  let s = 0;
  let i = 1;
  while (i <= N) {
    s = s + i;
    i = i + 1;
  }
  return s;
}
console.log('Сума 1..10 =', sumToN(10));

// Задача 3. Кількість додатних у масиві
function countPositives(arr) {
  let cnt = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > 0) cnt = cnt + 1;
  }
  return cnt;
}
console.log('Кількість додатних:', countPositives([-2, 0, 5, 7, -1, 3]));

// Задача 4. Максимум у масиві (for)
function maxInArray(arr) {
  if (arr.length === 0) return undefined;
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}
console.log('Максимум:', maxInArray([3, 10, 2, 8]));

// Задача 5. Реверс рядка (for...of)
function reverseString(s) {
  let out = '';
  for (const ch of s) {
    out = ch + out;
  }
  return out;
}
console.log('Реверс слова "JS":', reverseString('JS'));

// Задача 6. Знайти індекс елемента вручну (аналог indexOf)
function indexOfManual(arr, value) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === value) return i;
  }
  return -1;
}
console.log('indexOfManual([1,4,7], 4) =>', indexOfManual([1,4,7], 4));

