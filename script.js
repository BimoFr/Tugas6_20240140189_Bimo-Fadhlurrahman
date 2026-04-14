const video = document.getElementById('myVideo');
const audio = document.getElementById('myAudio');
const title = document.getElementById('main-title');

title.addEventListener('mouseenter', () => {
    title.style.filter = 'drop-shadow(0 0 25px rgba(212, 175, 55, 0.8))';
});

title.addEventListener('mouseleave', () => {
    title.style.filter = 'drop-shadow(0 0 10px rgba(212, 175, 55, 0.3))';
});

video.addEventListener('play', () => {
    if (!audio.paused) {
        audio.pause();
    }
});

audio.addEventListener('play', () => {
    if (!video.paused) {
        video.pause();
    }
});

document.getElementById('myImage').addEventListener('click', () => {
    alert("Visual Gallery: Experience the raw energy of Perunggu Live.");
});