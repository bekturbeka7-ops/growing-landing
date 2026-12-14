console.log("Growing Landing: JavaScript подключён");
/*первое задание */
const isName = "Амантур";
const isProfession = "Будующий Веб-Разработчик";
let isAge = 18;
let isStudent = true;
const isCity = "Бишкек";
const nameProject = "Growing Landing";

console.log(isName);
console.log(isProfession);
console.log(isCity);
console.log(isAge);
console.log(isStudent);

document.querySelector("#profile-name").textContent = isName;
document.querySelector("#profile-profession").textContent = isProfession;
document.querySelector("#profile-city").textContent = isCity;
document.querySelector("#profile-age").textContent = isAge;
document.querySelector("#profile-student").textContent = isStudent;
/*первое задание*/

/*второе задание */
let project = 2;
let allProject = 6;
let mouthProject = 2;
let monthStud = 2;

let total = project + allProject; /*Всего проектов*/
let left = allProject - project; /*Осталось проектов*/
let year = mouthProject * 12; /*Проектов за год*/
let perMouth = project / mouthProject; /*Среднее в месяц*/
let rect = total % 3; /*Остаток от деление*/

console.log("Всего проектов:", total);
console.log("Осталось проектови:", left);
console.log("Проектов за год: ", year);
console.log("Среднее за месяц: ", perMouth);
console.log("Остаток от деления", total, "на 3:", rect);

let counter = 4; // = 4
console.log("Начало:", counter);

counter += 3; // += 7
console.log("После += 3:", counter);

counter -= 2; // -= 5
console.log("После -= 1:", counter);

counter++; // ++ 6
console.log("После ++:", counter);

counter--; // -- 5
console.log("После --:", counter);
/*задание 2 */

/*задание 3 */
let counter1 = "5";
let numCounter = Number(counter1);
let strCounter = String(numCounter);
let numPlus = numCounter + 2;

console.log("Number('5') + 2:", numPlus);
console.log(typeof strCounter);

document.querySelector("#stat-done").textContent = project;
document.querySelector("#stat-total").textContent = allProject;
document.querySelector("#stat-months").textContent = monthStud;
document.querySelector("#stat-average").textContent = perMouth;
document.querySelector("#stat-remainder").textContent = rect;
document.querySelector("#stat-converted").textContent = numPlus;

console.log("Длина имени: ", isName.length);
console.log("Название проекта: ", nameProject.toUpperCase());
console.log("Профессия: ", isProfession.toLowerCase());
/*задание 3 */

/*задание 4 */

const sentence1 = "Меня зовут Амантур " + isName + ".";

const sentence2 = `У меня есть ${project} проекта.`;

console.log("Конкатенация:", sentence1);
console.log("Шаблонная строка:", sentence2);
document.querySelector("#profile-project").textContent = sentence1;

const el = document.querySelector("#profile-project");
document.querySelector("#profile-project").textContent = sentence2;
console.log("Текст до изменения:", sentence1);

console.log("typeof Имени: ", typeof isName); // string
console.log("typeof Возраста: ", typeof isAge); // number
console.log("typeof Статума: ", typeof isStudent); // boolean

console.log("'5' + 2:", "5" + 2); // 52
console.log("Number('5') + 2:", Number("5") + 2); // 7
console.log("Number('Привет'):", Number("Привет")); // NaN
/*задание 4 */

/* Лаборотарная работа 7*/

//задание 1
let projectsCount = 2;
let age = 18;
let experience = 2;

let ex;

if (projectsCount < 0) {
  ex = "Ошибка";
} else if (projectsCount === 0) {
  ex = "Нет проектов";
} else if (projectsCount === 1 || projectsCount === 2) {
  ex = "Новичок";
} else if (projectsCount >= 3 && projectsCount <= 5) {
  ex = "Начинающий разработчик";
} else if (projectsCount >= 6 && projectsCount <= 10) {
  ex = "Продвинутый разработчик";
} else {
  ex = "Опытный разработчик";
}

console.log(ex);

let ageStatus;
if (ageStatus < 0) {
  ageStatus = "Ошибка";
} else if (age >= 18) {
  ageStatus = "Совершеннолетний";
} else {
  ageStatus = "Несовершеннолетний";
}

console.log(ageStatus);

let junior;
if (age >= 18 && experience >= 6 && projectsCount >= 3) {
  junior = "Может претендовать на Junior";
} else {
  junior = "Не может претендовать на Junior";
}

console.log(junior);

document.querySelector("#level-result").textContent = ex;
document.querySelector("#level-age-status").textContent = age;
document.querySelector("#level-junior").textContent = junior;
document.querySelector("#level-projects").textContent = projectsCount;

//Задание 2
let userRole = "student";
let isRegistered = true;
let basePrice = 1000;

let access;
if (
  (userRole === "student" && isRegistered === true) ||
  (userRole === "teacher" && isRegistered === true && age >= 18)
) {
  access = "Разрешен";
} else if (age < 18 || !isRegistered) {
  access = "Запрещён";
} else {
  access = "Запрещён";
}
console.log(access);

let sale;
if (userRole === "student") {
  sale = 30;
} else if (userRole === "teacher") {
  sale = 20;
} else {
  sale = 0;
}

let Amount;
let Price;

if (basePrice < 0) {
  console.log("Ошибка: цена не может быть отрицательной");
} else {
  Amount = (basePrice * sale) / 100;
  Price = basePrice - Amount;
  console.log("Исходная цена:", basePrice);
  console.log("Скидка:", sale + "%");
  console.log("Сумма скидки:", Amount);
  console.log("Итоговая стоимость:", Price);
}

document.querySelector("#access-status").textContent = access;
document.querySelector("#price-base").textContent = basePrice;
document.querySelector("#price-percent").textContent = sale;
document.querySelector("#price-discount").textContent = Amount;
document.querySelector("#price-final").textContent = Price;

//Задание 3
const projectType = document.querySelector("#projectType").value;
console.log(projectType);

let categories;
let description;
let example;

switch (projectType) {
  case "web":
    categories = "Веб-сайт";
    description =
      "Сайт или веб-приложение, которое открывается в браузере на компьютере и телефоне";
    example = "Интернет-магазин";
    break;
  case "mobile":
    categories = "Мобильное приложение";
    description =
      "Приложение для смартфона, которое устанавливается из магазина приложений";
    example = "Приложение доставки";
    break;
  case "game":
    categories = "Игра";
    description =
      "Интерактивный проект с правилами, уровнями и управлением игроком";
    example = "2D-платформер";
    break;
  case "design":
    categories = "дизайн";
    description =
      "Проектирование внешнего вида и удобства интерфейса до начала разработки";
    example = "Figma";
    break;
  case "other":
    categories = "Другое";
    description = "Проект, который не входит в основные категории";
    example = "Что-то своё";
    break;
  default:
    categories = "Категория не найдена";
    description = "...";
    example = "...";
}

document.querySelector("#category-name").textContent = categories;
document.querySelector("#category-description").textContent = description;
document.querySelector("#category-example").textContent = example;

//Задание 4

const projectStatus = projectsCount >= 3 ? "Опытный" : "Не опытный";

document.querySelector("#card-name").textContent = isName;
document.querySelector("#card-age").textContent = age;
document.querySelector("#card-age-status").textContent = ageStatus;

document.querySelector("#card-projects").textContent = projectsCount;
document.querySelector("#card-level").textContent = ex;
document.querySelector("#card-experience").textContent = experience;
document.querySelector("#card-junior").textContent = junior;

document.querySelector("#card-category").textContent = categories;
document.querySelector("#card-description").textContent = description;
document.querySelector("#card-example").textContent = example;
document.querySelector("#card-project-status").textContent = projectStatus;

document.querySelector("#card-access").textContent = access;
document.querySelector("#card-base-price").textContent = basePrice + " сом";
document.querySelector("#card-discount").textContent = sale + "%";
document.querySelector("#card-final-price").textContent = Price + " сом";
