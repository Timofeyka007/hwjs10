const countItems = (array, condition) => {
  let count = 0;
  for (const item of array) {
    if (condition(item)) {
      count += 1;
    }
  }
  return count;
};

const numbers = [1, 5, 8, 12, 3, 15, 7, 20];
const words = ['кіт', 'собака', 'миша', 'папуга', 'хомяк'];

const isEven = num => num % 2 === 0;
const isLarge = num => num > 10;
const isShort = word => word.length <= 3;

console.log('Парних чисел:', countItems(numbers, isEven)); // 3 (8, 12, 20)
console.log('Чисел більше 10:', countItems(numbers, isLarge)); // 3 (12, 15, 20)
console.log('Коротких слів:', countItems(words, isShort)); // 2 ('кіт', 'хомяк' має 5, 'миша' 4 -> тільки 'кіт', або якщо <= 4)





const calculate = (a, b, operation) => operation(a, b);

const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => {
  if (b === 0) {
    return 'Помилка: ділення на нуль неможливе!';
  }
  return a / b;
};

console.log(calculate(10, 5, add));      
console.log(calculate(10, 5, subtract));
console.log(calculate(10, 5, multiply)); 
console.log(calculate(10, 5, divide));   
console.log(calculate(10, 0, divide));   





const repeatMessage = (times, messageCreator) => {
  for (let i = 0; i < times; i++) {
    messageCreator(i);
  }
};

const printGreeting = index => console.log(`Привіт! Повідомлення №${index + 1}`);
const printNotification = index => console.log(`Нагадування [${index}]: Не забудь зробити перерву!`);
const printProgress = index => console.log(`Прогрес виконання: ${(index + 1) * 20}%`);

console.log("Тест 1 (Привітання):");
repeatMessage(3, printGreeting);

console.log("Тест 2 (Нагадування):");
repeatMessage(2, printNotification);

console.log("Тест 3 (Прогрес):");
repeatMessage(5, printProgress);





const movies = [
  { title: 'Інтерстеллар', rating: 8.7, genre: 'Фантастика' },
  { title: 'Початок', rating: 8.8, genre: 'Трилер' },
  { title: 'Матриця', rating: 8.7, genre: 'Кіберпанк' },
  { title: 'Володар перснів', rating: 9.0, genre: 'Фентезі' },
];

const processMovies = (movies, action) => {
  for (let i = 0; i < movies.length; i++) {
    action(movies[i], i);
  }
};

const displayMovieInfo = (movie, index) => {
  console.log(`${index + 1}. Фільм: "${movie.title}" | Жанр: ${movie.genre} | Рейтинг: ${movie.rating}`);
};

const highlightTopRated = (movie, index) => {
  if (movie.rating >= 8.8) {
    console.log(` ТОП-РЕЙТИНГ (#${index + 1}): "${movie.title}" має оцінку ${movie.rating}!`);
  }
};

const printMovieTicket = (movie, index) => {
  console.log(` [Квиток №${index + 101}] Запрошуємо на перегляд фільму «${movie.title.toUpperCase()}»`);
};

console.log("Список фільмів:");
processMovies(movies, displayMovieInfo);

console.log("Фільми з найвищим рейтингом:");
processMovies(movies, highlightTopRated);

console.log("Друк квитків:");
processMovies(movies, printMovieTicket);
