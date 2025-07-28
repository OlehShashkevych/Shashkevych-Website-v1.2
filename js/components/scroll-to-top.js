export function initScrollToTop() {
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');

    // Если кнопка не найдена на странице, ничего не делаем
    if (!scrollToTopBtn) {
        return;
    }

    // Функция для показа/скрытия кнопки
    const handleScroll = () => {
        // Показываем кнопку, если прокрутили больше 400px
        if (window.scrollY > 400) {
            scrollToTopBtn.classList.add('is-visible');
        } else {
            scrollToTopBtn.classList.remove('is-visible');
        }
    };

    // Функция для плавного скролла вверх
    const scrollToTop = (event) => {
        event.preventDefault(); // Отменяем стандартное поведение ссылки
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    // Добавляем обработчики событий
    window.addEventListener('scroll', handleScroll);
    scrollToTopBtn.addEventListener('click', scrollToTop);
}