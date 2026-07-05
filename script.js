const slider = document.getElementById('slider');
const audio = document.getElementById('audio');
const playBtn = document.getElementById('play-pause');
let currentIndex = 0;

for (let i = 1; i <= 23; i++) {
    const img = document.createElement('img');
    img.src = `images/${i}.jpg`;
    slider.appendChild(img);
}

const images = document.querySelectorAll('#slider img');

function showNext() {
    images[currentIndex].classList.remove('active');
    currentIndex = (currentIndex + 1) % images.length;
    images[currentIndex].classList.add('active');
}

if(images.length > 0) {
    images[currentIndex].classList.add('active');
}

setInterval(showNext, 3000);

playBtn.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
        playBtn.textContent = 'Pause';
    } else {
        audio.pause();
        playBtn.textContent = 'Play';
    }
});