// 1. Створення масивів
console.log('\n=== 1) Створення масивів ===');
const a1 = [1, 2, 3];
const fruits = ['apple', 'banana', 'cherry'];
const a2 = new Array(3); // масив з довжиною 3 (порожні елементи)
const a3 = Array.of(1, 2, 3); // краще за new Array для чисел
const a4 = Array.from('hello'); // ['h','e','l','l','o']

console.log('a1:', a1);
console.log('a2 (length):', a2.length, '=>', a2);
console.log('a3 (Array.of):', a3);
console.log('a4 (Array.from):', a4);
console.log('fruits:', fruits);
console.log(fruits[10]);// undefined — поза межами індексів
fruits[1] = 'blueberry'; // змінюємо елемент
console.log('fruits after change:', fruits);
console.log(fruits.length); // довжина лишається 3
//
// 2. Додавання/видалення елементів: push, pop, unshift, shift
console.log('\n=== 2) Додавання/видалення: push, pop, unshift, shift ===');
const nums = [1, 2];
nums.push(3); // [1,2,3]
const popped = nums.pop(); // видаляє останній -> 3, залишає [1,2]
nums.unshift(0); // додає спочатку -> [0,1,2]
const shifted = nums.shift(); // видаляє перший -> 0, залишає [1,2]
console.log('nums:', nums, 'popped:', popped, 'shifted:', shifted);

// // 3. Копіювання/вирізання: slice (не мутує), splice (мутує)
console.log('\n=== 3) slice vs splice ===');
const letters = ['a','b','c','d','e'];
const copy = letters.slice(1, 4); // ['b','c','d']
console.log('slice(1,4):', copy, 'original:', letters);
const removed = letters.splice(1, 2, 'X', 'Y'); // з індексу 1 видалити 2, вставити X,Y
console.log('splice -> removed:', removed, 'now letters:', letters);

// 4. Пошук: indexOf, lastIndexOf, includes, find, findIndex
console.log('\n=== 4) Пошук в масивах ===');
const arrSearch = [10, 20, 30, 20, 10];
console.log('indexOf(20):', arrSearch.indexOf(20));
console.log('lastIndexOf(20):', arrSearch.lastIndexOf(20));
console.log('includes(30):', arrSearch.includes(30));
//
const users = [
  { id: 1, name: 'Olena' },
  { id: 2, name: 'Ivan' },
  { id: 3, name: 'Oleh' },
];
const foundUser = users.find(u => u.id === 2); // повертає обʼєкт або undefined
const foundIndex = users.findIndex(u => u.name.startsWith('O'));
console.log('find id=2:', foundUser);
console.log('findIndex name startsWith O:', foundIndex);

// 5. Перетворення елементів: map, flatMap
console.log('\n=== 5) map, flatMap ===');
const base = [1, 2, 3];
const squared = base.map(x => x * x); // [1,4,9]
const withNeighbors = base.flatMap(x => [x - 1, x, x + 1]); // «розплющення» на рівень
console.log('map -> квадрат:', squared);
console.log('flatMap -> з сусідами:', withNeighbors);

// 6. Фільтрація та перевірки: filter, some, every
console.log('\n=== 6) filter, some, every ===');
const mixed = [5, -2, 0, 13, -7, 9];
const positive = mixed.filter(x => x > 0);
const hasNegative = mixed.some(x => x < 0);
const allNumbers = mixed.every(x => typeof x === 'number');
console.log('filter > 0:', positive);
console.log('some < 0:', hasNegative);
console.log('every is number:', allNumbers);

// 7. Агрегація: reduce
console.log('\n=== 7) reduce (сума, максимум, групування) ===');
const values = [5, 7, 3, 7, 9, 3];
const sum = values.reduce((acc, n) => acc + n, 0);
const max = values.reduce((m, n) => (n > m ? n : m), -Infinity);
const freq = values.reduce((map, n) => {
  map[n] = (map[n] || 0) + 1;
  return map;
}, {});
console.log('sum:', sum, 'max:', max, 'freq:', freq);

// 8. Сортування: sort (мутує), toSorted (немутуюча альтернатива)
console.log('\n=== 8) sort, toSorted ===');
const toSort = [10, 2, 30, 4];
const mutSorted = [...toSort].sort((a, b) => a - b); // числове зростання
console.log('sort (копія):', mutSorted, 'оригінал:', toSort);
const nonMutSorted = toSort.toSorted((a, b) => b - a); // немутує
console.log('toSorted desc:', nonMutSorted, 'оригінал:', toSort);

// 9. Реверс: reverse (мутує), toReversed
console.log('\n=== 9) reverse, toReversed ===');
const revBase = [1, 2, 3];
const reversedMut = [...revBase].reverse();
const reversedNonMut = revBase.toReversed();
console.log('reverse (копія):', reversedMut, 'toReversed:', reversedNonMut, 'оригінал:', revBase);

// 10. Обʼєднання та розгортання: concat, spread, flat
console.log('\n=== 10) concat, spread, flat ===');
const x = [1, 2];
const y = [3, 4];
const z1 = x.concat(y, [5]);
const z2 = [...x, ...y, 5];
const nested = [1, [2, [3, 4]], 5];
console.log('concat:', z1);
console.log('spread:', z2);
console.log('flat(1):', nested.flat(1));
console.log('flat(2):', nested.flat(2));

// 11. Інші корисні: join, at, fill, slice копія, structuredClone
console.log('\n=== 11) join, at, fill, slice(), structuredClone ===');
const words = ['Привіт', 'світ'];
console.log('join(" "):', words.join(' '));
console.log('at(-1):', words.at(-1)); // останній елемент
const filled = new Array(5).fill(0); // [0,0,0,0,0]
console.log('fill 0:', filled);
const copyViaSlice = words.slice(); // неглибока копія
console.log('slice() -> копія:', copyViaSlice);
// Примітка: для глибокої копії вкладених структур — structuredClone (в середовищах де підтримується)
// const deepCopy = structuredClone({ a: [1, { b: 2 }] });

// 12. Ітерація: for...of, forEach, entries/keys/values
console.log('\n=== 12) Ітерація масиву ===');
const it = ['a','b','c'];
for (const ch of it) {
  // for...of — зручний для значень
}
const entries = [...it.entries()];
const keys = [...it.keys()];
const valuesOnly = [];
it.forEach(v => valuesOnly.push(v));
console.log('entries:', entries, 'keys:', keys, 'values(forEach):', valuesOnly);

// 13. Перетворення масив <-> обʼєкт: Object.entries/Object.fromEntries
console.log('\n=== 13) Масиви пар та fromEntries ===');
const pairs = [['name','Ivanna'], ['age', 28]];
const objFromPairs = Object.fromEntries(pairs);
console.log('fromEntries ->', objFromPairs);
const backToPairs = Object.entries(objFromPairs);
console.log('entries ->', backToPairs);

// 14. Патерни. Уникнення мутацій (іммутабельні оновлення)
console.log('\n=== 14) Іммутабельні оновлення ===');
const state = { todos: ['buy milk', 'read book'] };
// Додати елемент без мутації state.todos
const newState = { ...state, todos: [...state.todos, 'exercise'] };
console.log('old state:', state);
console.log('new state:', newState);

// 15. Поширені помилки
console.log('\n=== 15) Поширені помилки ===');
console.log('Порівняння масивів посиланнями:', [1,2] === [1,2]); // false — різні посилання
console.log('Копія через = призведе до спільного посилання:');
const a = [1];
const b = a; // не копія, а посилання
b.push(2);
console.log('a:', a, 'b:', b); // обидва змінені

// ============================
// Практичні задачі (з рішеннями)
// ============================
console.log('\n=== Практичні задачі ===');

// Задача 1. Унікальні значення масиву (видалити дублікати)
function unique(arr) {
  return [...new Set(arr)];
}
console.log('Задача 1 (unique):', unique([1,2,2,3,3,3,4])); // [1,2,3,4]

// Задача 2. Плоский масив з довільної глибини
function flattenDeep(arr) {
  return arr.flat(Infinity);
}
console.log('Задача 2 (flattenDeep):', flattenDeep([1,[2,[3,[4]]]])); // [1,2,3,4]

// Задача 3. Групування по ключу
function groupBy(arr, keySelector) {
  return arr.reduce((acc, item) => {
    const key = keySelector(item);
    (acc[key] ||= []).push(item);
    return acc;
  }, {});
}
const people = [
  { name: 'Ira', city: 'Kyiv' },
  { name: 'Ostap', city: 'Lviv' },
  { name: 'Olha', city: 'Kyiv' },
];
console.log('Задача 3 (groupBy city):', groupBy(people, p => p.city));

// Задача 4. Підрахунок частоти слів у реченні
function wordFrequency(text) {
  return text
    .toLowerCase()
    .split(/[^a-zа-яёіїєґ0-9']+/i)
    .filter(Boolean)
    .reduce((map, w) => {
      map[w] = (map[w] || 0) + 1;
      return map;
    }, {});
}
console.log('Задача 4 (wordFrequency):', wordFrequency('Привіт, привіт світ! Світ прекрасний.'));

// Задача 5. Видалити перший збіг
function removeFirst(arr, predicate) {
  const i = arr.findIndex(predicate);
  if (i === -1) return arr.slice();
  return [...arr.slice(0, i), ...arr.slice(i + 1)];
}
console.log('Задача 5 (removeFirst > 5):', removeFirst([1,6,2,7,3], x => x > 5));

// Задача 6. Перетин двох масивів
function intersection(a, b) {
  const setB = new Set(b);
  return a.filter(x => setB.has(x));
}
console.log('Задача 6 (intersection):', intersection([1,2,3,4],[3,4,5]));

// Задача 7. Різниця (elements in a not in b)
function difference(a, b) {
  const setB = new Set(b);
  return a.filter(x => !setB.has(x));
}
console.log('Задача 7 (difference):', difference([1,2,3,4],[3,4,5]));

// Задача 8. Чанкiнг (розбиття на підмасиви фіксованого розміру)
function chunk(arr, size) {
  if (size <= 0) throw new Error('size must be > 0');
  const res = [];
  for (let i = 0; i < arr.length; i += size) {
    res.push(arr.slice(i, i + size));
  }
  return res;
}
console.log('Задача 8 (chunk size=3):', chunk([1,2,3,4,5,6,7], 3));

// Задача 9. Стабільне сортування по полю (не мутує)
function sortBy(arr, selector, compare = (a,b) => (a > b) - (a < b)) {
  return arr
    .map((v, idx) => ({ v, idx }))
    .toSorted((a, b) => {
      const ca = selector(a.v);
      const cb = selector(b.v);
      const base = compare(ca, cb);
      return base !== 0 ? base : a.idx - b.idx; // стабільність
    })
    .map(x => x.v);
}
const products = [
  { id: 1, price: 20 },
  { id: 2, price: 10 },
  { id: 3, price: 20 },
];
console.log('Задача 9 (sortBy price):', sortBy(products, p => p.price));

// Задача 10. Обʼєднати масив обʼєктів по ключу (merge by id)
function mergeById(a, b, key = 'id') {
  const map = new Map(a.map(item => [item[key], { ...item }]));
  for (const item of b) {
    const k = item[key];
    map.set(k, { ...(map.get(k) || {}), ...item });
  }
  return [...map.values()];
}
console.log('Задача 10 (mergeById):', mergeById(
  [{ id: 1, name: 'A' }, { id: 2, name: 'B' }],
  [{ id: 2, price: 100 }, { id: 3, name: 'C' }]
));

// console.log('\n=== Кінець демонстрації масивів ===');
