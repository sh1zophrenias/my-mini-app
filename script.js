// Инициализируем Telegram Web App (это говорит TG: "Я готов!")
Telegram.WebApp.ready();

// Получаем данные пользователя из Telegram (имя, ID и т.д.)
const user = Telegram.WebApp.initDataUnsafe.user;

// Показываем ID пользователя на странице (если есть)
if (user) {
    document.getElementById('user-id').innerText = user.id;
} else {
    document.getElementById('user-id').innerText = 'Неизвестно (тестируй в TG)';
}

// Кнопка "Закрыть" — закрывает мини-app и возвращает в чат с ботом
document.getElementById('close-btn').addEventListener('click', function() {
    Telegram.WebApp.close();
});

// Пример: Если хочешь добавить главную кнопку внизу (как в TG-играх)
// Telegram.WebApp.MainButton.text = 'Отправить данные';
// Telegram.WebApp.MainButton.show();
// Telegram.WebApp.onEvent('mainButtonClicked', () => {
//     Telegram.WebApp.sendData('Привет от мини-app!');  // Отправит данные в бот
// });