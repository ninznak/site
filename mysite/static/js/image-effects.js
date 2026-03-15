document.addEventListener('DOMContentLoaded', function() {
    console.log('Инициализация эффектов изображений...');
    
    // Инициализация эффектов для всех галерей
    initPixelGalleryEffects();
    initCadGalleryEffects();
    initModal();
    addSmoothAnimations();
    
    console.log('Все эффекты успешно инициализированы');
});

// Эффекты для пиксельной галереи
function initPixelGalleryEffects() {
    const galleries = document.querySelectorAll('.pixel-gallery');
    
    if (galleries.length === 0) {
        console.warn('Пиксельные галереи не найдены');
        return;
    }
    
    galleries.forEach((gallery, index) => {
        const images = gallery.querySelectorAll('.pixel-image');
        
        if (images.length === 0) {
            console.warn(`В галерее ${index} нет изображений`);
            return;
        }
        
        console.log(`Инициализация пиксельной галереи ${index + 1} с ${images.length} изображениями`);
        
        images.forEach((img, imgIndex) => {
            // Предзагрузка изображений для плавности
            preloadImage(img.src);
            
            // Эффект при наведении
            img.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.1)';
                this.style.boxShadow = 
                    '0 0 10px rgba(255, 201, 44, 0.8), ' +
                    '0 0 20px rgba(221, 28, 28, 0.5), ' +
                    '0 0 30px rgba(0, 0, 0, 0.4)';
                this.style.zIndex = '5';
            });
            
            // Возврат к исходному состоянию
            img.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
                this.style.boxShadow = 'none';
                this.style.zIndex = '1';
            });
            
            // Открытие в модальном окне при клике
            img.addEventListener('click', function() {
                openModal(this.src, this.alt);
            });
            
            // Добавляем обработчик для touch устройств
            img.addEventListener('touchstart', function(e) {
                if (e.touches.length === 1) {
                    this.dispatchEvent(new Event('mouseenter'));
                    e.preventDefault();
                }
            });
            
            img.addEventListener('touchend', function() {
                this.dispatchEvent(new Event('mouseleave'));
            });
        });
    });
}

// Эффекты для CAD галереи с плавными переходами
function initCadGalleryEffects() {
    const imagePairs = document.querySelectorAll('.image-pair');
    
    if (imagePairs.length === 0) {
        console.warn('CAD галереи не найдены');
        return;
    }
    
    console.log(`Инициализация CAD галереи с ${imagePairs.length} парами изображений`);
    
    imagePairs.forEach((pair, index) => {
        const mainImage = pair.querySelector('.main-image');
        const hoverImage = pair.querySelector('.hover-image');
        
        if (!mainImage || !hoverImage) {
            console.warn(`В паре изображений ${index} отсутствуют основные или hover изображения`);
            return;
        }
        
        // Предзагрузка hover изображений для плавности
        preloadImage(hoverImage.src);
        
        // Эффект при наведении
        pair.addEventListener('mouseenter', function() {
            mainImage.style.opacity = '0';
            mainImage.style.transform = 'scale(1.05)';
            
            hoverImage.style.opacity = '1';
            hoverImage.style.transform = 'scale(1.1)';
            hoverImage.style.boxShadow = 
                '0 0 10px rgba(255, 201, 44, 0.8), ' +
                '0 0 20px rgba(221, 28, 28, 0.5), ' +
                '0 0 30px rgba(0, 0, 0, 0.4)';
            hoverImage.style.zIndex = '5';
        });
        
        // Возврат к исходному состоянию
        pair.addEventListener('mouseleave', function() {
            mainImage.style.opacity = '1';
            mainImage.style.transform = 'scale(1)';
            
            hoverImage.style.opacity = '0';
            hoverImage.style.transform = 'scale(1.05)';
            hoverImage.style.boxShadow = 'none';
            hoverImage.style.zIndex = '1';
        });
        
        // Открытие в модальном окне при клике
        pair.addEventListener('click', function() {
            openModal(mainImage.src, mainImage.alt);
        });
        
        // Добавляем обработчик для touch устройств
        pair.addEventListener('touchstart', function(e) {
            if (e.touches.length === 1) {
                this.dispatchEvent(new Event('mouseenter'));
                e.preventDefault();
            }
        });
        
        pair.addEventListener('touchend', function() {
            this.dispatchEvent(new Event('mouseleave'));
        });
        
        pair.addEventListener('touchcancel', function() {
            this.dispatchEvent(new Event('mouseleave'));
        });
    });
}

// Модальное окно для просмотра изображений
function initModal() {
    // Создаем модальное окно если его нет
    if (!document.querySelector('.modal')) {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <span class="close">&times;</span>
            <img class="modal-content" id="modalImage">
        `;
        document.body.appendChild(modal);
    }
    
    const modal = document.querySelector('.modal');
    const modalImg = document.getElementById('modalImage');
    const closeBtn = document.querySelector('.close');
    
    // Закрытие модального окна
    closeBtn.addEventListener('click', closeModal);
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Закрытие по ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
    
    // Zoom эффект при клике на изображение в модальном окне
    modalImg.addEventListener('click', function(e) {
        e.stopPropagation();
        this.classList.toggle('zoomed');
    });
    
    console.log('Модальное окно инициализировано');
}

function openModal(src, alt) {
    const modal = document.querySelector('.modal');
    const modalImg = document.getElementById('modalImage');
    
    // Сохраняем позицию скролла
    scrollPosition = window.scrollY;
    
    // Сброс zoom состояния
    modalImg.classList.remove('zoomed');
    
    // Установка источника и альтернативного текста
    modalImg.src = src;
    modalImg.alt = alt;
    
    // Показ модального окна
    modal.style.display = 'flex';
    
    // Просто скрываем скролл без изменения позиции
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.querySelector('.modal');
    const modalImg = document.getElementById('modalImage');
    
    // Сброс zoom состояния
    modalImg.classList.remove('zoomed');
    
    // Скрытие модального окна
    modal.style.display = 'none';
    
    // Восстанавливаем прокрутку
    document.body.style.overflow = 'auto';
    
    // Возвращаемся к сохраненной позиции
    window.scrollTo(0, scrollPosition);
}

// Функция предзагрузки изображений
function preloadImage(src) {
    if (!src) return;
    
    const img = new Image();
    img.src = src;
    img.onload = function() {
        console.log('Изображение предзагружено:', src);
    };
    img.onerror = function() {
        console.warn('Ошибка загрузки изображения:', src);
    };
}

// Плавные анимации при скролле
function addSmoothAnimations() {
    // Проверяем поддержку Intersection Observer
    if (!('IntersectionObserver' in window)) {
        console.warn('Intersection Observer не поддерживается');
        return;
    }
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100 * Array.from(entry.target.parentNode.children).indexOf(entry.target));
            }
        });
    }, { 
        threshold: 0.1,
        rootMargin: '50px' 
    });
    
    // Наблюдаем за изображениями и карточками (новости, форум, маркет)
    const observedElements = document.querySelectorAll('.pixel-image, .image-pair, .article-card, .forum-category, .market-item');
    
    if (observedElements.length === 0) {
        console.warn('Элементы для анимации не найдены');
        return;
    }
    
    observedElements.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(item);
    });
    
    console.log(`Анимации при скролле применены к ${observedElements.length} элементам`);
}

// Обработка ошибок
window.addEventListener('error', function(e) {
    console.error('Произошла ошибка:', e.error);
});

// Экспортируем функции для глобального доступа (если нужно)
window.ImageEffects = {
    initPixelGalleryEffects,
    initCadGalleryEffects,
    initModal,
    openModal,
    closeModal,
    addSmoothAnimations
};

console.log('Модуль эффектов изображений загружен');