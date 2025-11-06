const audio = document.getElementById('audio');
const playBtn = document.getElementById('playBtn');
const playIcon = document.getElementById('playIcon');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('current-time');
const totalTimeEl = document.getElementById('total-time');

function formatTime(seconds) {
	const minutes = Math.floor(seconds / 60);
	const secs = Math.floor(seconds % 60);
	return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
}

audio.addEventListener('loadedmetadata', () => {
	totalTimeEl.textContent = formatTime(audio.duration);
	progress.max = Math.floor(audio.duration);
});

audio.addEventListener('timeupdate', () => {
	progress.value = audio.currentTime;
	currentTimeEl.textContent = formatTime(audio.currentTime);
});

progress.addEventListener('input', () => {
	audio.currentTime = progress.value;
});

playBtn.addEventListener('click', () => {
	if (audio.paused) {
		audio.play();
		playIcon.classList.replace('ri-play-circle-fill', 'ri-pause-circle-fill');
	} else {
		audio.pause();
		playIcon.classList.replace('ri-pause-circle-fill', 'ri-play-circle-fill');
	}
});


