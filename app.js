// Audio element
const audio = document.querySelector("#audio");

// Song display
const coverImage = document.querySelector("#coverImage");
const songTitle = document.querySelector("#songTitle");
const songArtist = document.querySelector("#songArtist");

// Controls
const playPauseBtn = document.querySelector("#playPauseBtn");
const prevBtn = document.querySelector("#prevBtn");
const nextBtn = document.querySelector("#nextBtn");

// Progress bar
const progressBar = document.querySelector("#progressBar");
const currentTimeDisplay = document.querySelector("#currentTime");
const durationDisplay = document.querySelector("#duration");

// Volume control
const volumeControl = document.querySelector("#volumeControl");
const volIcon = document.querySelector(".volIcon i")

// Body
const body = document.body

class Song {
  constructor(title, artist, audioSrc, coverImage) {
    this.title = title;
    this.artist = artist;
    this.audioSrc = audioSrc;
    this.coverImage = coverImage;
  }
  getTitle() {
    return this.title;
  }
  getArtist() {
    return this.artist;
  }
  getAudioSrc() {
    return this.audioSrc;
  }
  getCoverImage() {
    return this.coverImage;
  }

  displayInfo() {
    console.log(`${this.title} by ${this.artist}`);
  }
}

class MusicPlayer {
  constructor() {
    this.songs = [];
    this.currentIndex = 0;
    this.isPlaying = false;
  }
  loadCurrentSong() {
    const currentSong = this.songs[this.currentIndex];
    audio.src = currentSong.audioSrc;
    coverImage.setAttribute("src", currentSong.coverImage);
    songTitle.textContent = currentSong.title;
    songArtist.textContent = currentSong.artist;
    audio.load(); 
  
    if (this.isPlaying) {
      audio.play();
      playPauseBtn.innerHTML = '<i class="ri-pause-circle-fill"></i>';
    } else {
      playPauseBtn.innerHTML = '<i class="ri-play-circle-fill"></i>';
    }
  }    
  loadNextSong() { // Move to the next song in the playlist
    this.currentIndex = (this.currentIndex + 1) % this.songs.length;
    this.loadCurrentSong(); // Now loads the updated song
  }
  loadPreviousSong() {
    this.currentIndex =(this.currentIndex - 1 + this.songs.length) % this.songs.length;
    this.loadCurrentSong();
  }
  play() {
    if (!this.isPlaying) {
      audio.play();
      this.isPlaying = true;
    }
  }
  pause() {
    if (this.isPlaying) {
      audio.pause();
      this.isPlaying = false;
    }
  }
  addSongs(...song) {
    this.songs.push(...song);
  }
  showPlaylist() {
    console.log(this.songs);
  }
}

let playlist = new MusicPlayer();
const song1 = new Song(
  "Hey Luv",
  "Sukha",
  "./songs/HEY LUV.mp3",
  "./coverImage/sukha.jpg"
);
const song2 = new Song(
  "Janu Janu",
  "Sukha",
  "./songs/JANU JANU.mp3",
  "./coverImage/by-any-means.jpg"
);
const song3 = new Song(
  "Courtside",
  "Karan Aujla",
  "./songs/COURTSIDE.mp3",
  "./coverImage/courtside.jpg"
);
playlist.addSongs(song1, song2, song3);
playlist.loadCurrentSong()

playPauseBtn.addEventListener("click", () => {
  if (playlist.isPlaying) {
    playlist.pause();
    playPauseBtn.innerHTML = '<i class="ri-play-circle-fill"></i>'; // Show play icon
  } else {
    playlist.play();
    playPauseBtn.innerHTML = '<i class="ri-pause-circle-fill"></i>'; // Show pause icon
  }
});

nextBtn.addEventListener("click", () => {
  playlist.loadNextSong();
  if (playlist.isPlaying) {
    audio.play(); // Autoplay next song if already playing
  }
});

prevBtn.addEventListener("click", () => {
  playlist.loadPreviousSong();
  if (playlist.isPlaying) {
    audio.play(); // Autoplay previous song if already playing
  }
});
audio.addEventListener("ended", () => {
  playlist.loadNextSong();
  playlist.play();
});
audio.addEventListener("loadedmetadata", () => {
  durationDisplay.textContent = formatTime(audio.duration);
});
audio.addEventListener("timeupdate", () => {
  currentTimeDisplay.textContent = formatTime(audio.currentTime);
  progressBar.value = (audio.currentTime / audio.duration) * 100;
});
function formatTime(timeInSeconds) {
  const minutes = Math.floor(timeInSeconds / 60);
  const seconds = Math.floor(timeInSeconds % 60);
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}
progressBar.addEventListener("input", () => {
  audio.currentTime = (progressBar.value / 100) * audio.duration;
});
volumeControl.addEventListener("input", () => {
  audio.volume = volumeControl.value; // 0 to 1
});
audio.addEventListener("error", () => {
  durationDisplay.textContent = "0:00";
});

volumeControl.addEventListener("input", () => {
  const volume = parseFloat(volumeControl.value);
  audio.volume = volume;

  console.log("Current volume:", volume);

  if (volume === 0) {
    volIcon.className = "ri-volume-mute-fill";
  } else if (volume > 0 && volume < 1) {
    volIcon.className = "ri-volume-down-fill";
  } else if (volume === 1) {
    volIcon.className = "ri-volume-up-fill";
  }
});