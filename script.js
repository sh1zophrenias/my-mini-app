// Инициализация Telegram Web App
Telegram.WebApp.ready();

// Адаптация стилей под тему Telegram (цвета, фон и т.д.)
const theme = Telegram.WebApp.themeParams;
document.documentElement.style.setProperty('--bg-color', theme.bg_color || '#ffffff');
document.documentElement.style.setProperty('--secondary-bg-color', theme.secondary_bg_color || '#f0f0f0');
document.documentElement.style.setProperty('--text-color', theme.text_color || '#000000');
document.documentElement.style.setProperty('--hint-color', theme.hint_color || '#707579');
document.documentElement.style.setProperty('--button-color', theme.button_color || '#0088cc');
document.documentElement.style.setProperty('--button-text-color', theme.button_text_color || '#ffffff');
document.documentElement.style.setProperty('--link-color', theme.link_color || '#004488');

// Фейковые данные карточек (замени на реальные из бота или API)
const collection = [
    { id: 1, name: 'Tesla Model S', desc: 'Электрокар с автопилотом', rarity: 'Rare', image: 'https://via.placeholder.com/150?text=Tesla' },
    { id: 2, name: 'Ferrari 488', desc: 'Суперкар для скорости', rarity: 'Epic', image: 'https://via.placeholder.com/150?text=Ferrari' },
    { id: 3, name: 'BMW M3', desc: 'Классика немецкого автопрома', rarity: 'Common', image: 'https://via.placeholder.com/150?text=BMW' },
    // Добавь больше...
];

// Отображаем коллекцию
const collectionGrid = document.getElementById('collection');
collection.forEach(card => {
    const cardElement = document.createElement('div');
    cardElement.className = 'card';
    cardElement.innerHTML =
        <img src="${card.image}" alt="${card.name}">
        <div class="card-title">${card.name}</div>
        <div class="rarity">${card.rarity}</div>
        <div class="card-desc">${card.desc}</div>
    ;
    // Клик по карточке — показываем детали (попап как в TG)
    cardElement.addEventListener('click', () => {
        Telegram.WebApp.showAlert(Детали: ${card.name}\n${card.desc}\nРедкость: ${card.rarity});
    });
    collectionGrid.appendChild(cardElement);
});

// Кнопка "Получить новую карточку" — отправляет данные боту
document.getElementById('get-new-card').addEventListener('click', () => {
    Telegram.WebApp.sendData(JSON.stringify({ action: 'get_new_card' })); // Бот получит это и может выдать карту
    Telegram.WebApp.showAlert('Запрос на новую карточку отправлен боту!');
});

// Кнопка "Закрыть"
document.getElementById('close-btn').addEventListener('click', () => {
    Telegram.WebApp.close();
});