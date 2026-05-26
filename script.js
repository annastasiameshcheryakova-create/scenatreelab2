// Функция для переключения категорий аксессуаров
function switchCategory(category) {
    const glassesItems = document.querySelectorAll('.glasses-item');
    const hatsItems = document.querySelectorAll('.hats-item');

    if (category === 'glasses') {
        glassesItems.forEach(el => el.style.display = 'inline-block');
        hatsItems.forEach(el => el.style.display = 'none');
    } else if (category === 'hats') {
        glassesItems.forEach(el => el.style.display = 'none');
        hatsItems.forEach(el => el.style.display = 'inline-block');
    }
}

// Функция для отображения выбранного 3D аксессуара на лице
function showAccessory(id) {
    // Сначала скрываем абсолютно все аксессуары на сцене
    const accessories = document.querySelectorAll('.accessory');
    accessories.forEach(el => {
        el.setAttribute('visible', false);
    });

    // Находим нужный по ID и делаем его видимым
    const selected = document.getElementById(id);
    if (selected) {
        selected.setAttribute('visible', true);
    }
}

// Реализация Web Share API (Шаг 3 задания)
document.getElementById('share-btn').addEventListener('click', async () => {
    if (navigator.share) {
        try {
            await navigator.share({
                title: 'Моя AR Примерка!',
                text: 'Зацени, как на мне сидят эти виртуальные аксессуары!',
                url: window.location.href // Автоматически подставит ссылку на ваш GitHub Pages
            });
            console.log('Успешно отправлено!');
        } catch (error) {
            console.log('Ошибка при попытке поделиться:', error);
        }
    } else {
        // Фолбек, если браузер на ПК или старый смартфон не поддерживает Web Share API
        alert('Web Share API не поддерживается в этом браузере. Скопируйте ссылку вручную: ' + window.location.href);
    }
});
