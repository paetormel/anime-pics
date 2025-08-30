const btnEl = document.querySelector('.btn');
const animeContainerEl = document.querySelector('.anime-container');
const animeImgEl = document.querySelector('img');
const animeNameEl = document.querySelector('.anime-name');


btnEl.addEventListener('click', () => {
    animeContainerEl.classList.toggle('show');
});



