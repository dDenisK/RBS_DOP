function resizeImageMap() {
    const img = document.getElementById('imgImage');
    const map = document.getElementById('mapUKmap');
    
    if (!img || !map) return;

    // Отримуємо оригінальну ширину з дата-атрибута
    const originalWidth = parseInt(img.getAttribute('data-original-width'), 10);
    // Отримуємо поточну ширину картинки, як вона відображається в браузері
    const currentWidth = img.clientWidth;
    
    if (currentWidth === 0) return; // Якщо картинка ще не відрендерилась

    const scaleFactor = currentWidth / originalWidth;
    const areas = map.getElementsByTagName('area');

    for (let area of areas) {
        const originalCoordsStr = area.getAttribute('data-coords');
        if (!originalCoordsStr) continue;

        // Перераховуємо координати
        const originalCoords = originalCoordsStr.split(',').map(coord => parseFloat(coord.trim()));
        const newCoords = originalCoords.map(coord => Math.round(coord * scaleFactor));
        
        // Записуємо перераховані координати в робочий атрибут coords
        area.setAttribute('coords', newCoords.join(','));
    }
}

// Запускаємо при завантаженні та зміні розміру вікна
window.addEventListener('load', resizeImageMap);
window.addEventListener('resize', resizeImageMap);

// Додатковий виклик на випадок, якщо картинка завантажилась дуже швидко (з кешу)
if (document.getElementById('imgImage').complete) {
    resizeImageMap();
}