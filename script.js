// ================================
// MOBILE MENU
// ================================

const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');

    burger.classList.toggle('active', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
});

nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('open');
        burger.classList.remove('active');
        burger.setAttribute('aria-expanded', 'false');
    });
});


// ================================
// MENU FILTER
// ================================

const filterButtons = document.querySelectorAll('.filter-btn');
const menuCards = document.querySelectorAll('.menu-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {

        // Убираем активный класс у всех кнопок
        filterButtons.forEach(btn => {
            btn.classList.remove('active');
        });

        // Активируем выбранную кнопку
        button.classList.add('active');

        const filter = button.dataset.filter;

        // Фильтруем карточки
        menuCards.forEach(card => {

            const category = card.dataset.category;

            if (filter === 'all' || category === filter) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }

        });

    });
});


// ================================
// REVIEWS SLIDER
// ================================

const reviews = [
    {
        name: 'Александр',
        avatar: 'А',
        rating: '★★★★★',
        text: '«Лучшая кофейня в городе! Вкусный кофе, уютная атмосфера и приветливый персонал.»'
    },
    {
        name: 'Анастасия',
        avatar: 'А',
        rating: '★★★★★',
        text: '«Очень красивое место! Приятная музыка, вкусные напитки и отличное обслуживание.»'
    },
    {
        name: 'Дмитрий',
        avatar: 'Д',
        rating: '★★★★★',
        text: '«Часто захожу сюда после работы. Кофе всегда отличный, а атмосфера располагает к отдыху.»'
    }
];

let currentReview = 0;

const reviewName = document.querySelector('.review-content h3');
const reviewAvatar = document.querySelector('.review-avatar');
const reviewRating = document.querySelector('.stars');
const reviewText = document.querySelector('.review-content p');

function showReview(index) {

    const review = reviews[index];

    reviewName.textContent = review.name;
    reviewAvatar.textContent = review.avatar;
    reviewRating.textContent = review.rating;
    reviewText.textContent = review.text;

}

document.getElementById('nextReview').addEventListener('click', () => {

    currentReview++;

    if (currentReview >= reviews.length) {
        currentReview = 0;
    }

    showReview(currentReview);

});

document.getElementById('prevReview').addEventListener('click', () => {

    currentReview--;

    if (currentReview < 0) {
        currentReview = reviews.length - 1;
    }

    showReview(currentReview);

});


// ================================
// HEADER SCROLL EFFECT
// ================================

const header = document.getElementById('header');

window.addEventListener('scroll', () => {

    if (window.scrollY > 50) {
        header.style.background = 'rgba(16, 14, 11, 0.95)';
        header.style.backdropFilter = 'blur(12px)';
    } else {
        header.style.background = 'transparent';
        header.style.backdropFilter = 'none';
    }

});


// ================================
// INITIALIZATION
// ================================

showReview(currentReview);