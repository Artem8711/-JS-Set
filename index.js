// 1. Робота з Set
const mySet = new Set([1, 2, 3]);

console.log('Чи є 3?', mySet.has(3)); // true
console.log('Чи є 4?', mySet.has(4)); // false

mySet.add(4);
mySet.add(5);

console.log('Всі елементи Set:');
for (const value of mySet) {
   console.log(value);
}

// Знаходимо суму
let sum = 0;
for (const value of mySet) {
   sum += value;
}
console.log('Сума елементів:', sum);

mySet.delete(2);
console.log('Після видалення 2:', Array.from(mySet));

mySet.clear();
console.log('Після очищення:', Array.from(mySet));

// 2. Унікальні значення з масиву
const arr1 = [1, 6, 9, 4, 9, 1, 5, 6];
const uniqueArr1 = Array.from(new Set(arr1));
console.log('Унікальні з першого масиву:', uniqueArr1);

const arr2 = [5, 10, 11];
const mergedUnique = Array.from(new Set([...arr1, ...arr2]));
console.log('Унікальні з двох масивів:', mergedUnique);

// 3. Робота з масивом об'єктів
const messages = [
   { id: 1, name: 'Ivo', message: 'hello', date: new Date() },
   { id: 2, name: 'Ivo', message: 'how are you', date: new Date() },
   { id: 3, name: 'Wally', message: 'hi)', date: new Date() },
   { id: 4, name: 'Wally', message: 'fine)', date: new Date() }
];

// 1) Масив унікальних імен
const uniqueNames = Array.from(new Set(messages.map((msg) => msg.name)));
console.log('Унікальні імена:', uniqueNames);

// 2) Map: ім'я => масив повідомлень
const userMessages = new Map();
for (const msg of messages) {
   if (!userMessages.has(msg.name)) {
      userMessages.set(msg.name, []);
   }
   userMessages.get(msg.name).push({ message: msg.message, date: msg.date });
}
console.log('Map з повідомленнями:');
for (const [name, msgs] of userMessages) {
   console.log(name, '=', msgs);
}
