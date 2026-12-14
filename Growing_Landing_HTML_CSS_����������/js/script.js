//Лабороторная работа 8

//Часть первая

/*первое задание*/

// Будущие свойства объекта developer:
// 1. name — имя (строка)
// 2. position — профессия (строка)
// 3. age — возраст (число)
// 4. projectCount — количество проектов (число)
// 5. monthsLearning — месяцев обучения (число)
// 6. isAvailable — открыт к проектам (boolean)

/*Второе задание*/

const developer = {
  name: "Амантур",
  position: "Разработчик",
  age: 18,
  projectCount: 5,
  monthsLearning: 2,
  isAvailable: true,
  /*Четвертое Задание*/
  contacts: {
    email: "bekturbeka7@gmail.com",
    phone: "0552060508",
    city: "Бишкек",
  },
};

console.log(developer.name);
console.log(developer.position);

/*Третье задание*/

console.log(typeof developer.name); //name — строка, потому что значение записано в кавычках
console.log(typeof developer.age); //age — числа, потому что значения без кавычек.
console.log(typeof developer.projectCount); //projectCount — числа, потому что значения без кавычек.
console.log(typeof developer.isAvailable); //boolean, потому что значение true или false без кавычек.

/*Задание пятое*/

console.log(developer["name"]); //Амантур
console.log(developer["contacts"]["city"]); //Бишкек

//Вторая Часть

/*Задание шесть*/

developer["position"] = "JavaScript Developer";
developer["projectCount"]++;
developer["monthsLearning"] += 2;

console.log(developer.position);
console.log(developer.projectCount);
console.log(developer.monthsLearning);

/*Задание семь*/

developer.status = "Учусь и работаю";
developer.contacts["telegram"] = "@student_demo";

console.log(developer.status);
console.log(developer.contacts["telegram"]);

/*Задание восемь*/

console.log("name" in developer); //name и contacts — это ключи верхнего уровня, они есть в developer
console.log("portfolioUrl" in developer); //portfolioUrl вы никогда не создавали, поэтому его нет.
console.log("contacts" in developer); //email лежит внутри contacts, поэтому проверять его нужно в developer.contacts.
console.log("email" in developer.contacts); //Если спросить "email" in developer, ответ будет false: на верхнем уровне такого ключа нет

/*Задание девять*/

developer.middleName = undefined;
developer.contacts.telegram = null;

console.log("middleName" in developer); //Присвоение undefined не удаляет ключ: он остаётся в объекте, просто хранит значение «не определено»
console.log("telegram" in developer.contacts); //null — это значение, которое программист ставит намеренно, чтобы показать «здесь ничего нет»
//Поэтому in возвращает true в обоих случаях, ведь он проверяет наличие ключа, а не значение
console.log(developer.middleName === undefined);
console.log(developer.contacts.telegram === null);

/*Задание десять*/

developer.tempNote = "временная заметка";
delete developer.tempNote;

console.log("tempNote" in developer); //После delete ключа в объекте нет совсем, поэтому in возвращает false
//Чтение несуществующего свойства не вызывает ошибку, а даёт undefined
console.log(developer.tempNote); //В задании 9 null оставлял ключ в объекте: in возвращал true. А delete убирает ключ полностью. Так что delete и присвоение null — разные действия

//Третья часть

/*Задание одиннадцать*/

document.querySelector("#developer-name").textContent =
  "Привет! Я " + developer.name + " 👋";

/*Задание двенадцать*/

document.querySelector("#developer-position").textContent = developer.position;

/*Задание тринадцать*/

document.querySelector("#developer-city").textContent =
  "Город: " + developer.contacts.city;
document.querySelector("#developer-email").textContent =
  "Email: " + developer.contacts.email;

console.log(developer.contacts.city);
console.log(developer.contacts.email);

/*Задание четырнадцать*/

document.querySelector("#stat-projects").textContent = developer.projectCount;
document.querySelector("#stat-experience").textContent =
  developer.monthsLearning;

/*Задание пятьнадцать*/

if (developer.isAvailable === true) {
  document.querySelector("#developer-availability").textContent =
    "Открыт к новым проектам";
} else {
  document.querySelector("#developer-availability").textContent =
    "Сейчас не принимаю проекты";
}
console.log(developer.isAvailable);
/*
//Лабороторная работа 9

//Задание 2. Массив developer.skills

//                   0       1         2          3       4
developer.skills = ["HTML", "CSS", "JavaScript", "Git", "Figma", "torrent"];
console.log(developer.skills);

//3 задание индекс массива

console.log("-----------------------------------------");
console.log("-----------------3 задание------------------------");

console.log(developer.skills[0]);
console.log(developer.skills[2]);
//console.log(developer.skills[5-1]);
//или же
let last_Skills = developer.skills.length - 1;
console.log(developer.skills[last_Skills]);

//4 задание Изменяем элемент

console.log("-----------------------------------------");
console.log("-----------------4 задание------------------------");

const old_skills = developer.skills[2];
developer.skills[2] = "TypeScript";

console.log(developer.skills[2]);
console.log(old_skills);

//Задание 5. length и статистика

document.querySelector("#skills-count").textContent = developer.skills.length;
//Элементы начинаются с 1 а нумерация индексов с 0 епт

//Задание 6. Метод push()
console.log("-------------------------------------------------------");
console.log("-----------------6 задание------------------------");

developer.skills.push("React");
console.log(developer.skills.push());
//или же //console.log(developer.skills.push("React")

//Задание 7. Метод pop()
console.log("-------------------------------------------------------");
console.log("-----------------7 задание------------------------");

const removedSkill = developer.skills.pop(); //навыков было 6
document.querySelector("#skills-count").textContent = developer.skills.length;

//Задание 8. Цикл for

let i;
for (i = 0; i < developer.skills.length; i++) {
  console.log(i, developer.skills[i]);
  //i++ если убрать то ляжет гугл
}

//Задание 9. while и for...of
console.log("-------------------------------------------------------");
console.log("-----------------9 задание------------------------");

while (i < developer.skills.length) {
  console.log(developer.skills[i]);
}

//const skill; он не сработает потому что ,в цикле он каждый раз создается уникальным
//а при рождении конст мы должны сразу дать значение ,ну или let skill;
for (const skill of developer.skills) {
  console.log(skill);
}

//Задание 10. Вывод навыков в DOM

const skill_list = document.querySelector("#skills-list");

if (skill_list) {
  for (i = 0; i < developer.skills.length; i++) {
    const span = document.createElement("span");
    span.textContent = developer.skills[i];
    span.classList.add("skill");
    skill_list.appendChild(span);
  }
}

//Задание 11. Массив developer.services
console.log("-------------------------------------------------------");
console.log("-----------------11 задание------------------------");

developer.services = [
  {
    icon: "◈",
    title: "Лендинги",
    decription: "Современные одностраничные сайты с понятной структурой.",
  },
  {
    icon: "▦",
    title: "Адаптивная вёрстка",
    decription: "Аккуратные интерфейсы для телефона, планшета и компьютера.",
  },
  {
    icon: "⌘",
    title: "Интерактивность",
    decription: "Кнопки, формы и динамические элементы — скоро на JavaScript",
  },
];
//console.log(developer.services[2]['title']) или
console.log(developer.services[2].title);

//Задание 12: Подготовка контейнера сделаоно бла блая

//Задание 14. Четвёртая карточка через push()
developer.services.push({
  icon: "⚙",
  title: "Веб-приложения",
  description: "Разрабатываю интерактивные веб-приложения под ваши задачи.",
});
//Задание 13. Создание трёх карточек циклом

const servicesListContainer = document.querySelector("#services-list");

for (i = 0; i < developer.services.length; i++) {
  const service = developer.services[i];
  //элемент актикл
  const card = document.createElement("article");
  card.classList.add("service-card");
  //икона божья
  const iconSpan = document.createElement("span");
  iconSpan.classList.add("service-icon");
  iconSpan.textContent = service.icon;
  //номера
  const numberSpan = document.createElement("span");
  numberSpan.classList.add("card-number");
  numberSpan.textContent = String(i + 1).padStart(2, "0");
  //заголовок
  const titleEl = document.createElement("h3");
  titleEl.textContent = service.title;
  //опис
  const descEl = document.createElement("p");
  descEl.textContent = service.decription;
  //стрела
  const arrowSpan = document.createElement("span");
  arrowSpan.classList.add("card-arrow");
  arrowSpan.textContent = "↗";
  //
  card.appendChild(iconSpan);
  card.appendChild(numberSpan);
  card.appendChild(titleEl);
  card.appendChild(descEl);
  card.appendChild(arrowSpan);
  //
  servicesListContainer.appendChild(card);
}*/

//Лабораторная работа 10

const developer2 = {
  name: "Амантур",
  projectCount: 5,
  monthsLearning: 2,
  skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"],
  services: [
    {
      icon: "◈",
      title: "Лендинги",
      description: "Современные одностраничные сайты с понятной структурой.",
    },
    {
      icon: "▦",
      title: "Адаптивная вёрстка",
      description: "Аккуратные интерфейсы для телефона, планшета и компьютера.",
    },
    {
      icon: "⌘",
      title: "Интерактивность",
      description:
        "Кнопки, формы и динамические элементы — скоро на JavaScript",
    },
  ],
};

// 01. Function Declaration: sayHello()
function sayHello() {
  console.log("Привет, Growing Landing!");
}
sayHello();
sayHello();

// 02. Параметр и аргумент: greet(name)
function greet(name) {
  console.log(`Привет, ${name}!`);
}
greet("Айбек");
greet("Алина");

// 03. Несколько параметров: calculateTotal()
function calculateTotal(price, quantity) {
  return price * quantity;
}
const total = calculateTotal(500, 3);
console.log(total); // 1500

// 04. Возврат значения: calculateDiscount()
function calculateDiscount(price, percent) {
  const discount = price * (percent / 100);
  return price - discount;
}
const finalPrice = calculateDiscount(1000, 15);
console.log(finalPrice); // 850

// 05. console.log() против return
function printNumber() {
  console.log(10);
}

function returnNumber() {
  return 10;
}

const a = printNumber();
const b = returnNumber();
console.log(a); // undefined
console.log(b); // 10

// 06. Область видимости: getDeveloperInfo()
function getDeveloperInfo() {
  const info = `Разработчик: ${developer2.name}`;
  return info;
}
console.log(getDeveloperInfo());
// console.log(info); // ReferenceError: info is not defined

// 07. Function Expression: getProjectCount
const getProjectCount = function () {
  return developer2.projectCount;
};
console.log(getProjectCount());

// 08. Arrow Function: getExperience
const getExperience = () => developer2.monthsLearning;
console.log(getExperience());

// 09. Сравнение трёх способов

/*Function Declaration*/
function first() {
  return "JavaScript";
}

/*Expression*/
const second = function () {
  return "JavaScript";
};

/*Arrow Function*/
const third = () => "JavaScript";

console.log(first(), second(), third());
/* Function Declaration поднимается (hoisting) и доступна до строки объявления,
 а функции в const нельзя вызвать до инициализации (будет ReferenceError).*/

// 10. showSkills(skills): массив как аргумент
function showSkills(skills) {
  for (let i = 0; i < skills.length; i++) {
    console.log(skills[i]);
  }
}
showSkills(developer2.skills);

// 11. createSkillTag(skill): один HTML-элемент
function createSkillTag(skill) {
  const span = document.createElement("span");
  span.classList.add("skill");
  span.textContent = skill;
  return span;
}

// 12. renderSkills(skills): вывод навыков
function renderSkills(skills) {
  const skillsContainer = document.querySelector("#skills-list");
  if (!skillsContainer) return;

  skillsContainer.replaceChildren();

  for (let i = 0; i < skills.length; i++) {
    const span = createSkillTag(skills[i]);
    skillsContainer.appendChild(span);
  }
}

// 13. createServiceCard(service, index)
function createServiceCard(service, index) {
  const card = document.createElement("article");
  card.classList.add("service-card");

  const iconSpan = document.createElement("span");
  iconSpan.classList.add("service-icon");
  iconSpan.textContent = service.icon;

  const numberSpan = document.createElement("span");
  numberSpan.classList.add("card-number");
  numberSpan.textContent = String(index + 1).padStart(2, "0");

  const titleEl = document.createElement("h3");
  titleEl.textContent = service.title;

  const descEl = document.createElement("p");
  descEl.textContent = service.description;

  const arrowSpan = document.createElement("span");
  arrowSpan.classList.add("card-arrow");
  arrowSpan.textContent = "↗️";

  card.appendChild(iconSpan);
  card.appendChild(numberSpan);
  card.appendChild(titleEl);
  card.appendChild(descEl);
  card.appendChild(arrowSpan);

  return card;
}

// 14. renderServices(services): список карточек
function renderServices(services) {
  const servicesContainer = document.querySelector("#services-list");
  if (!servicesContainer) return;

  servicesContainer.replaceChildren();

  const serviceValues = ["landing", "shop", "app", "app"];
  for (let i = 0; i < services.length; i++) {
    const card = createServiceCard(services[i], i);
    const orderBtn = document.createElement("button");
    orderBtn.type = "button";
    orderBtn.classList.add("button", "button-outline", "order-btn");
    orderBtn.dataset.service = serviceValues[i] || "landing";
    orderBtn.textContent = "Заказать";
    card.appendChild(orderBtn);
    servicesContainer.appendChild(card);
  }
}

// 15. Добавляем услугу и проверяем проект
if (developer2.services.length === 3) {
  developer2.services.push({
    icon: "⚙️",
    title: "Веб-приложения",
    description: "Разрабатываю интерактивные веб-приложения под ваши задачи.",
  });
}

renderSkills(developer2.skills);
renderServices(developer2.services);

// Проверка повторного вызова без дублей
developer2.services[0].title = "Современные лендинги";
renderServices(developer2.services);

//Лабораторная работа 11

//01. Проверка исходной страницы

//все ок

//02. Находим кнопку темы

const theme = document.querySelector(".theme-toggle");
console.log(theme);

//03. Реакция на click

theme.addEventListener("click", (ev) => {
  console.log("Тип события :", ev.type);
  console.log("Элемент кнопки :", ev.target);
});

//04. Переключаем тему

theme.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");
});

//05. Иконка и aria-атрибуты
//classList.contains("...") задает вопрос и возвращает бугинговове значение.
//элемент.setAttribute('имяАтрибута', 'значение');

function UpdateTheme() {
  const isdark = document.body.classList.contains("dark-theme");
  theme.textContent = isdark ? "☀" : "☾";
  theme.setAttribute(
    "aria-label",
    isdark ? "переключить на светлый экран" : "переключить на темную тему",
  );
  theme.setAttribute("aria-pressed", String(isdark));
}

theme.addEventListener("click", () => {
  UpdateTheme();
});

//06. Исследуем FAQ --Задание 07. HTML FAQ и доступность

const questions = document.querySelectorAll(".faq-question");
console.log(questions);

for (const question of questions) {
  console.log(question.textContent.trim());
}

//08. Открываем и закрываем ответ Задание 09. Только один открытый вопрос Задание 10. Значки и aria-expanded

for (const question of questions) {
  //комм скрвается и показывается
  question.addEventListener("click", () => {
    const item = question.closest(".faq-item");
    if (!item) return;
    //запомнили,он отркыт или нэт
    const ISopen = item.classList.contains("active");

    // если открыт то меняем состояние для слепышар и +
    for (const otherFAQ of questions) {
      const otheritem = otherFAQ.closest(".faq-item");
      if (otheritem) {
        otheritem.classList.remove("active");
      }
      otherFAQ.setAttribute("aria-expanded", "false");
      const othericon = otherFAQ.querySelector(".pluss");
      if (othericon) {
        othericon.textContent = "+";
      }
    }

    //если же он закрыт то 1 активируем,2 меняем значения для слепых,
    //3 меняем + на - ,нужно сначала обратиться к ним а потом заменить значение на -
    if (!ISopen) {
      item.classList.add("active");
      question.setAttribute("aria-expanded", "true");
      const icon = question.querySelector(".pluss");
      if (icon) {
        icon.textContent = "−";
      }
    }
  });
}

//11. Массив отзывов
const reviews = [
  {
    text: "Страница ровно собирается на разных экранах, отступы и сетка не разваливаются. Видно, что автор аккуратно работает со структурой и стилями",
    author: "Даниил Волков",
    rating: 3,
  },
  {
    text: "«Нравится подход шаг за шагом: база уже собрана чисто, а блоки подготовлены так, чтобы дальше удобно навешивать интерактив на JavaScript»",
    author: "Алина Ким",
    rating: 4,
  },
  {
    text: "«Спокойная цветовая гамма, понятная типографика и читаемые карточки. Выглядит как живой черновик будущего портфолио, а не случайный набор блоков»",
    author: "Тимур Мамытов",
    rating: 5,
  },
];
let firstRating = 0;

//12. Функция renderSlide()

const review_text = document.querySelector("#review-text");
const review_author = document.querySelector("#review-author");
const review_stars = document.querySelector(".review-stars");
const review_counter = document.querySelector("#review-counter");

function renderSlide() {
  const review = reviews[firstRating];
  review_text.textContent = review.text;
  review_author.textContent = review.author;

  review_stars.textContent =
    "★".repeat(review.rating) + "☆".repeat(5 - review.rating);

  const currentNum = String(firstRating + 1).padStart(2, "0");
  const totalNum = String(reviews.length).padStart(2, "0");
  review_counter.textContent = `${currentNum} / ${totalNum}`;
}

renderSlide();

//13. Функция nextSlide()
function nextSlide() {
  firstRating = (firstRating + 1) % reviews.length;
  renderSlide();
}
const nextslides = document.querySelector("#next-review");
nextslides.addEventListener("click", () => {
  nextSlide();
});

//14. Функция prevSlide()

function prevSlide() {
  firstRating = (firstRating - 1 + reviews.length) % reviews.length;
  renderSlide();
}
const prevSlides = document.querySelector("#prev-review");
prevSlides.addEventListener("click", () => {
  prevSlide();
});

/*const nextBtn = document.querySelector("#newt-review");
const prevBtn = document.querySelector("#newt-review");
nextBtn.addEventListener("click", nextSlide);
nextBtn.addEventListener("click", prevSlide);
renderSlide();*/

/* Лабораторная 12 */

//01. Массив проектов

const projects = [
  {
    id: 1,
    title: "Coffee House",
    description:
      "Лендинг кофейни с меню, галереей и формой бронирования столика.",
    category: "landing",
    technologies: ["HTML", "CSS"],
    rating: 5,
    year: 2024,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjHQbfV0Oi2DXbQBdPhp_tgaVwPXuzlt3eaylwA2BrEA&s=10",
  },
  {
    id: 2,
    title: "Travel Kyrgyzstan",
    description:
      "Одностраничный сайт о путешествиях по Кыргызстану с маршрутами.",
    category: "landing",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 4,
    year: 2025,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMXXzLjwyjF6b409LhXcHvUEhCogJIj3fvppnoGrkWZw&s=10",
  },
  {
    id: 3,
    title: "Fitness Start",
    description: "Лендинг фитнес-клуба с тарифами и блоком отзывов.",
    category: "landing",
    technologies: ["HTML", "CSS"],
    rating: 3,
    year: 2023,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2gDCn64mR18ktYtmwbzO5s_pvilAlRa-uD-Rsznl9_Q&s=10",
  },
  {
    id: 4,
    title: "Growing Landing",
    description:
      "Учебный лендинг-портфолио, который развивается на каждой лекции.",
    category: "landing",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 5,
    year: 2026,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIvzxj2K8VJJE42FCaRJTgBa9POO_s-Pe8aHBBmmBY4Q&s=10",
  },

  // ---- Магазины (shop) ----
  {
    id: 5,
    title: "Sneaker Shop",
    description: "Интернет-магазин кроссовок с каталогом и страницей товара.",
    category: "shop",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 4,
    year: 2025,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRONorf7ZW2fhtWfqPEm1suY_8UxYBqCv9NF_kHRtQc9A&s=10",
  },
  {
    id: 6,
    title: "Book Corner",
    description: "Магазин книг с категориями и корзиной покупок.",
    category: "shop",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    rating: 5,
    year: 2026,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8yOEjSubnr4AAMrBY91qRJLvDYQ85b6oTAGxaDBuFAw&s=10",
  },
  {
    id: 7,
    title: "Handmade Market",
    description: "Витрина товаров ручной работы с фильтром по цене.",
    category: "shop",
    technologies: ["HTML", "CSS"],
    rating: 3,
    year: 2023,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcJIdKCeQaptzERlngnobOGIsfnKZZeUUJVGZ_Gm5S3Q&s=10",
  },
  {
    id: 8,
    title: "Tech Store",
    description:
      "Магазин гаджетов с карточками товаров и сравнением характеристик.",
    category: "shop",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 4,
    year: 2024,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYI0bp_q0QfD5gqwH9YbKa50Kt4xXxqyY4jEOFsAOEzA&s=10",
  },

  // ---- Приложения (app) ----
  {
    id: 9,
    title: "Task Manager",
    description: "Приложение для списка задач со статусами и приоритетами.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    rating: 5,
    year: 2026,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQX1luWZ4BqD3Ck2Xahqjsl8k1j2xRv7bQMM2nUM5hPZQ&s=10",
  },
  {
    id: 10,
    title: "Weather Now",
    description: "Приложение погоды с прогнозом на несколько дней.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 4,
    year: 2025,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT95LyfHDwRQV2pEpn60L6F3NBaKwRL_3C5hDRUTxf0WQ&s=10",
  },
  {
    id: 11,
    title: "Budget Tracker",
    description: "Учёт личных расходов и доходов с итоговой статистикой.",
    category: "app",
    technologies: ["HTML", "JavaScript", "React"],
    rating: 3,
    year: 2024,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFy51KTLuV7VxtvyeRffrwqKgKtTwiwe1_sysTdCp6JQ&s=10",
  },
  {
    id: 12,
    title: "Quiz Master",
    description: "Викторина с вопросами, таймером и подсчётом результата.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    rating: 2,
    year: 2023,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLl-lEk7mq0WoppAD3tDRZGHmbbDs8IBbJ3rHtbFAvNA&s=10",
  },
];

//04 / Практика: методы массивов

const projectTitles = projects.map((n) => n.title);

console.log(projectTitles);

//Задание 05. Проект по ID

const foundProject = projects.find((project) => project.id === 6);
console.log("Найденный проект:", foundProject);

const missingProject = projects.find((project) => project.id === 100);
console.log("Несуществующий проект:", missingProject); // выведет undefined

//Задание 06. Проверка технологии

// 1. Проверяем, есть ли хотя бы один проект с React
const hasReact = projects.some((project) =>
  project.technologies.includes("React"),
);
console.log("Есть проекты с React:", hasReact); // выведет: true

// 2. Проверяем технологию, которой нет ни в одном проекте (например, Python)
const hasPython = projects.some((project) =>
  project.technologies.includes("Python"),
);
console.log("Есть проекты с Python:", hasPython); // выведет: false

//07. Создание карточки

function createProjectCard(project) {
  // 1. Основная карточка <article>
  const card = document.createElement("article");
  card.classList.add("project-card");

  // 2. Изображение <img>
  const img = document.createElement("img");
  img.src = project.image;
  img.alt = project.title;
  img.classList.add("project-card__image");

  // 3. Тело карточки <div>
  const body = document.createElement("div");
  body.classList.add("project-card__body");

  // 4. Шапка карточки (заголовок + рейтинг)
  const header = document.createElement("div");
  header.classList.add("project-card__header");

  const title = document.createElement("h3");
  title.classList.add("project-card__title");
  title.textContent = project.title;

  const rating = document.createElement("span");
  rating.classList.add("project-card__rating");
  rating.textContent = "★ " + project.rating;

  header.appendChild(title);
  header.appendChild(rating);

  // 5. Описание <p>
  const desc = document.createElement("p");
  desc.classList.add("project-card__desc");
  desc.textContent = project.description;

  // 6. Теги технологий через forEach()
  const techs = document.createElement("div");
  techs.classList.add("project-card__techs");

  project.technologies.forEach((tech) => {
    const tag = document.createElement("span");
    tag.classList.add("tech-tag");
    tag.textContent = tech;
    techs.appendChild(tag);
  });

  // 7. Подвал карточки (год)
  const footer = document.createElement("div");
  footer.classList.add("project-card__footer");

  const year = document.createElement("span");
  year.textContent = "Год: " + project.year;
  footer.appendChild(year);

  // 8. Собираем всё вместе и возвращаем card
  body.appendChild(header);
  body.appendChild(desc);
  body.appendChild(techs);
  body.appendChild(footer);

  card.appendChild(img);
  card.appendChild(body);

  return card;
}
//уст renderProjects(projects);

//08. Динамический вывод
function renderProjects(projects, limit = 4) {
  const list = document.getElementById("projects-list");

  // 1. Очищаем контейнер перед выводом (без innerHTML)
  list.textContent = "";

  // 2. Берём первые limit элементов
  const visibleProjects = projects.slice(0, limit);

  // 3. Создаём и добавляем карточки
  visibleProjects.forEach((project) => {
    const card = createProjectCard(project);
    list.appendChild(card);
  });
}

// Вызываем функцию в самом конце и передаём правильный массив projects
//уст renderProjects(projects);

//09. Категории
function filterProjects(projects, category = "all") {
  if (category === "all") {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

/* const categoryButtons = document.querySelectorAll(".category");

categoryButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        // 1. Обновляем активную кнопку
        categoryButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        // 2. Читаем data-category и фильтруем
        const selectedCategory = btn.dataset.category;
        const filtered = filterProjects(projects, selectedCategory);

        // 3. Выводим карточки
        renderProjects(filtered);
    });
}); */

// 10. Технологии
function filterByTechnology(projects, technology = "all") {
  if (technology === "all") {
    return projects;
  }
  return projects.filter((project) =>
    project.technologies.includes(technology),
  );
}

/*const techSelect = document.getElementById("tech");

techSelect.addEventListener("change", () => {
    const selectedTech = techSelect.value;
    const filtered = filterByTechnology(projects, selectedTech);
    renderProjects(filtered);
});*/

// 11. Сортировка
function sortProjects(projects, sortBy = "default") {
  const result = [...projects];

  switch (sortBy) {
    case "name-asc":
      result.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "name-desc":
      result.sort((a, b) => b.title.localeCompare(a.title));
      break;
    case "rating-desc":
      result.sort((a, b) => b.rating - a.rating);
      break;
    case "year-desc":
      result.sort((a, b) => b.year - a.year);
      break;
    default:
      break;
  }

  return result;
}

/*const sortSelect = document.getElementById("sort");

sortSelect.addEventListener("change", () => {
    const sorted = sortProjects(projects, sortSelect.value);
    renderProjects(sorted);
});*/

// 12. Счётчик
function updateCounter(count) {
  const counter = document.getElementById("count");
  const visibleCount = Math.min(count, limit);
  counter.textContent = `Найдено: ${count} из ${projects.length} (показано: ${visibleCount})`;
}

// 13. Показать ещё
/*let limit = 4;

function showMore() {
    limit += 4;
    updateProjects();
}

const showMoreBtn = document.getElementById("show-more");
showMoreBtn.addEventListener("click", showMore);*/

// 14. Empty State
function updateEmptyState(projects) {
  const emptyState = document.getElementById("empty-state");
  const showMoreBtn = document.getElementById("show-more");

  const isEmpty = projects.length === 0;
  emptyState.classList.toggle("hidden", !isEmpty);
  showMoreBtn.classList.toggle("hidden", limit >= projects.length);
}

// 15. Единое обновление (состояние приложения)
//Задание 05. Единое обновление проектов
let query = "";
let category = "all";
let technology = "all";
let sortBy = "default";
let limit = 4; // если уже объявлено в Задании 13, вторую строку let limit не дублируйте

// Обработчики событий (заменяют старые из Заданий 09, 10, 11)
const categoryButtons = document.querySelectorAll(".category");
const techSelect = document.getElementById("tech");
const sortSelect = document.getElementById("sort");
const showMoreBtn = document.getElementById("show-more");

categoryButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    categoryButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    category = btn.dataset.category;
    limit = 4;
    updateProjects();
  });
});

techSelect.addEventListener("change", () => {
  technology = techSelect.value;
  limit = 4;
  updateProjects();
});

sortSelect.addEventListener("change", () => {
  sortBy = sortSelect.value;
  limit = 4;
  updateProjects();
});

showMoreBtn.addEventListener("click", () => {
  limit += 4;
  updateProjects();
});

// Начальный вызов при загрузке страницы
updateProjects();

/*Лабораторная работа 13*/

//Задание 02. Поле поиска
const searchInput = document.getElementById("project-search");
const searchClearBtn = document.getElementById("search-clear");

searchInput.addEventListener("input", () => {
  query = searchInput.value;
  limit = 4;
  updateProjects();
});

searchClearBtn.addEventListener("click", () => {
  searchInput.value = "";
  query = "";
  limit = 4;
  updateProjects();
});

//Задание 03. Поиск по названию //Задание 04. Поиск по нескольким полям
// Поиск по названию, описанию и технологиям
function searchProjects(projects, query = "") {
  const q = query.trim().toLowerCase();
  if (!q) {
    return projects;
  }
  return projects.filter(
    (project) =>
      project.title.toLowerCase().includes(q) ||
      project.description.toLowerCase().includes(q) ||
      project.technologies.some((tech) => tech.toLowerCase().includes(q)),
  );
}

//Задание 05. Единое обновление проектов

function updateProjects() {
  let result = searchProjects(projects, query);
  result = filterProjects(result, category);
  result = filterByTechnology(result, technology);
  result = sortProjects(result, sortBy);

  renderProjects(result, limit);
  updateCounter(result.length);
  updateEmptyState(result);
}

updateProjects();

// Вспомогательная функция отображения результата (из теории)
function showResult(input, error, message) {
  error.textContent = message;
  input.classList.toggle("invalid", message !== "");
  input.classList.toggle("valid", message === "");
  input.setAttribute("aria-invalid", String(message !== ""));
  return message === "";
}

// Ссылки на элементы формы
const contactForm = document.getElementById("contact-form");
const nameInput = document.getElementById("contact-name");
const nameError = document.getElementById("name-error");
const emailInput = document.getElementById("contact-email");
const emailError = document.getElementById("email-error");

// Регулярные выражения
const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Задание 08. Валидация имени
function validateName() {
  const value = nameInput.value.trim();
  if (value.length < 2 || value.length > 50) {
    return showResult(
      nameInput,
      nameError,
      "Имя должно быть от 2 до 50 символов",
    );
  }
  if (!nameRe.test(value)) {
    return showResult(
      nameInput,
      nameError,
      "Допустимы только буквы, пробел и дефис",
    );
  }
  return showResult(nameInput, nameError, "");
}

// Задание 09. Валидация email
function validateEmail() {
  const valid = emailRe.test(emailInput.value.trim());
  return showResult(
    emailInput,
    emailError,
    valid ? "" : "Введите корректный email",
  );
}

// Задание 07. Получение данных (в Задании 13 дополним этот обработчик)
/*contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(contactForm);
  console.log(Object.fromEntries(data));
}); */

// Задание 13. Общая валидация при отправке формы
const formFeedback = document.getElementById("form-feedback");

contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const a = validateName();
    const b = validateEmail();
    const c = validatePhone();
    const e = validateService();
    const f = validateMessage();
    const g = validateAgreement();

    if (!(a && b && c && e && f && g)) {
        formFeedback.textContent = "Исправьте ошибки в форме.";
        formFeedback.className = "form-feedback error";
        return;
    }

    const data = Object.fromEntries(new FormData(contactForm));
    console.log("Отправленные данные:", data);

    formFeedback.textContent = "Заявка успешно отправлена (локально)!";
    formFeedback.className = "form-feedback success";

    contactForm.reset();
    messageCount.textContent = "0";

    [nameInput, emailInput, phoneInput, serviceSelect, messageInput, agreeCheckbox].forEach(field => {
        field.classList.remove("valid", "invalid");
        field.removeAttribute("aria-invalid");
    });
});



// Ссылки на остальные поля формы
const phoneInput = document.getElementById("contact-phone");
const phoneError = document.getElementById("phone-error");
const serviceSelect = document.getElementById("contact-service");
const serviceError = document.getElementById("service-error");
const messageInput = document.getElementById("contact-message");
const messageError = document.getElementById("message-error");
const messageCount = document.getElementById("message-count");
const agreeCheckbox = document.getElementById("contact-agree");
const agreeError = document.getElementById("agree-error");

// Задание 10. Валидация телефона (+996 и 9 цифр)
function validatePhone() {
    const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");
    const valid = /^\+996\d{9}$/.test(phone);
    return showResult(phoneInput, phoneError, valid ? "" : "Введите номер в формате +996 (700) 123-456");
}

// Задание 11. Маска телефона (+996 (XXX) XXX-XXX)
phoneInput.addEventListener("input", () => {
    let digits = phoneInput.value.replace(/\D/g, "");
    if (digits.startsWith("996")) {
        digits = digits.slice(3);
    }
    digits = digits.slice(0, 9);

    let result = digits ? `+996 (${digits.slice(0, 3)}` : "";
    if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
    if (digits.length > 6) result += `-${digits.slice(6, 9)}`;

    phoneInput.value = result;
});

// Задание 12. Остальные поля (услуга, сообщение + счётчик, согласие)
messageInput.addEventListener("input", () => {
    messageCount.textContent = messageInput.value.length;
});

function validateService() {
    const valid = serviceSelect.value !== "";
    return showResult(serviceSelect, serviceError, valid ? "" : "Выберите услугу");
}

function validateMessage() {
    const len = messageInput.value.trim().length;
    const valid = len >= 10 && len <= 500;
    return showResult(messageInput, messageError, valid ? "" : "Сообщение должно быть от 10 до 500 символов");
}

function validateAgreement() {
    const valid = agreeCheckbox.checked;
    return showResult(agreeCheckbox, agreeError, valid ? "" : "Подтвердите согласие на обработку данных");
}

// Задание 14. Связь услуг с формой
const orderButtons = document.querySelectorAll(".order-btn");

orderButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        serviceSelect.value = btn.dataset.service;
        contactForm.scrollIntoView({ behavior: "smooth" });
        nameInput.focus({ preventScroll: true });
    });
});