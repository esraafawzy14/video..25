

let video = document.getElementById("video");
let progressBar = document.getElementById("progressBar");
let currentTimeDisplay = document.getElementById("currentTime");
let durationDisplay = document.getElementById("duration");

function togglePlayPause() {
  if (video.paused) {
    video.play();
    icon.classList.remove("fa-play");
    icon.classList.add("fa-pause");
  } else {
    video.pause();
    icon.classList.remove("fa-pause");
    icon.classList.add("fa-play");
  }
}

function VolumePlus() {
    if (video.volume < 1) video.volume += 0.1;
  }
  
  function VolumeMin() {
    if (video.volume > 0) video.volume -= 0.1;
  }
  
  function skipForward() {
    video.currentTime += 10;
  }
  
  function skipBackward() {
    video.currentTime -= 10;
  }

video.addEventListener('timeupdate', updateProgressBar);

function updateProgressBar() {
  let percentime = (video.currentTime / video.duration) * 100;
  progressBar.value = percentime;
  updateCurrentTime();
}

function skipVideo() {
  let newTime = (progressBar.value / 100) * video.duration;
  video.currentTime = newTime;
  updateCurrentTime();
}

function updateCurrentTime() {
  let currentMinutes = Math.floor(video.currentTime / 60);
  let currentSeconds = Math.floor(video.currentTime % 60);
  if (currentSeconds < 10) { currentSeconds = "0" + currentSeconds; }
  currentTimeDisplay.textContent = currentMinutes + ":" + currentSeconds;

  if ((video.duration)) {
    let totalMinutes = Math.floor(video.duration / 60);
    let totalSeconds = Math.floor(video.duration % 60);
    if (totalSeconds < 10) { totalSeconds = "0" + totalSeconds; }
    durationDisplay.textContent = totalMinutes + ":" + totalSeconds;
  }
}

video.addEventListener('loadedmetadata', updateCurrentTime);

function setSpeed(speed) {
  video.playbackRate = speed;
}