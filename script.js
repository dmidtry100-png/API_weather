const log = console.log;

// 1. Находим элементы на странице
const input = document.querySelector("#cityInput");
const button = document.querySelector("#searchBtn");
const infoBlock = document.querySelector("#weatherInfo");

const API_KEY = "0d0d85899cb90c9bb8412a9db192b7d6";

// 2. Добавляем обработчик клика на кнопку
button.addEventListener("click", function () {
  // (подсказка: событие - "click")

  // 3. Берём текст, который ввёл пользователь
  const city = input.value; // (подсказка: свойство, которое содержит текст внутри поля ввода)

  // 4. Проверяем, не пустой ли город
  if (city.trim() === "") {
    // (подсказка: метод, убирающий пробелы по краям строки)
    // 5. Если пусто — показываем ошибку
    infoBlock.textContent = "Пожалуйста, введите город";
    return; // (подсказка: свойство для изменения текста внутри элемента)
  }

  // 5. Собираем адрес
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=ru`;

  // 6. Показываем пользователю, что идет загрузка
  infoBlock.textContent = "Загрузка...";

  // 7. Отправляем запрос
  fetch(url)
    .then(function (response) {
      if (!response.ok) {
        throw new Error("Город не найден");
      }

      return response.json();
    })
    .then(function (data) {
      // 8. Извлекаем нужные поля из data
      const cityName = data.name;
      const temp = data.main.temp;
      const description = data.weather[0].description;
      const iconCode = data.weather[0].icon;

      // 9. Формируем HTML с иконкой и текстом
      const html = `
      <h3>${cityName}</h3>
      <div class="temp">${temp}°C</div>
      <div class="description">${description}</div>
      <img src="https://openweathermap.org/img/wn/${iconCode}@2x.png" alt="${description}">
    `;

      // 10. Вставляем результат на страницу
      infoBlock.innerHTML = html;
    })

    .catch(function (error) {
      // 11. Показываем ошибку пользователю
      infoBlock.textContent = "Ошибка: " + error.message;
    });
});
