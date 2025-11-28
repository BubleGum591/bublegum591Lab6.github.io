let previousDataLength = 0;

document.addEventListener('DOMContentLoaded', function() {
    // Перше завантаження
    loadMasonry();
    
    // Періодичне оновлення кожні 5 секунд
    setInterval(loadMasonry, 5000);
});

function loadMasonry() {
    fetch('Source/phpscript/get_data.php')
    .then(response => response.json())
    .then(data => {
        // Якщо даних не додалось, нічого не перемальовуємо
        if (data.length === previousDataLength) return;
        previousDataLength = data.length;

        renderMasonry(data);
    })
    .catch(error => console.error('Error loading data:', error));
}

function renderMasonry(items) {
    const container = document.getElementById('masonry-container');
    if (!container) return;
    
    container.innerHTML = '';

    // Створюємо 2 колонки
    const col1 = document.createElement('div');
    col1.className = 'masonry-column';
    const col2 = document.createElement('div');
    col2.className = 'masonry-column';

    container.appendChild(col1);
    container.appendChild(col2);

    let height1 = 0;
    let height2 = 0;

    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'masonry-item';
        // Стилі безпосередньо для елемента з БД
        card.style.minHeight = item.height + 'px';
        card.style.backgroundColor = item.color || '#fff';
        
        // Заповнення контентом
        const h4 = document.createElement('h4');
        h4.textContent = item.title;
        
        const p = document.createElement('p');
        p.textContent = item.text;

        card.appendChild(h4);
        card.appendChild(p);

        // Алгоритм Masonry: додаємо туди, де менше висота
        if (height1 <= height2) {
            col1.appendChild(card);
            height1 += parseInt(item.height) + 20; // + відступи
        } else {
            col2.appendChild(card);
            height2 += parseInt(item.height) + 20;
        }
    });
}