const audio = document.querySelector('audio');
const controls = document.querySelector('.controls');
const play = controls.querySelector('button');
const seek = controls.querySelector('input');
const time = controls.querySelector('output');

function clock(seconds) {
  if (!Number.isFinite(seconds)) return '–:––';
  const elapsed = Math.floor(seconds);
  return Math.floor(elapsed / 60) + ':' + String(elapsed % 60).padStart(2, '0');
}

function refresh() {
  const available = Number.isFinite(audio.duration) && audio.duration > 0;
  seek.disabled = !available;
  if (available) {
    seek.max = audio.duration;
    seek.value = audio.currentTime;
  }
  seek.setAttribute('aria-valuetext', clock(audio.currentTime));
  time.value = clock(audio.currentTime) + ' / ' + clock(audio.duration);
  play.setAttribute('aria-label', audio.paused ? '再生' : '一時停止');
  play.dataset.playing = String(!audio.paused);
}
play.addEventListener('click', async () => {
  if (audio.paused) {
    try {
      await audio.play();
    } catch {
      time.value = '再生できません';
    }
  } else {
    audio.pause();
  }
});
seek.addEventListener('input', () => { if (!seek.disabled) audio.currentTime = Number(seek.value); });
for (const event of ['loadedmetadata','durationchange','timeupdate','play','pause','ended','seeked']) {
  audio.addEventListener(event, refresh);
}
audio.addEventListener('error', () => { time.value = '再生できません'; });
audio.hidden = true;
controls.hidden = false;
refresh();

