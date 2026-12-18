let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const curtainWrapper = document.getElementById('curtainWrapper');
const petalsContainer = document.getElementById('petals-container');
const bgMusic = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');

let petalInterval = null;
let isPlaying = false;

function updateMusicButton(label) {
  if (!musicBtn) return;
  musicBtn.classList.toggle('muted', !isPlaying);
  musicBtn.textContent = isPlaying ? '♪' : '🔇';
  if (label) {
    musicBtn.title = label;
  }
}

function playMusic() {
  if (!bgMusic) return;
  bgMusic.volume = 0.45;
  bgMusic.load();

  const playPromise = bgMusic.play();
  if (playPromise && typeof playPromise.then === 'function') {
    playPromise
      .then(() => {
        isPlaying = true;
        updateMusicButton('Musik aktif');
      })
      .catch((err) => {
        isPlaying = false;
        updateMusicButton('Gagal memutar audio');
        console.warn('Audio gagal diputar:', err);
      });
  }
}

function openCurtain() {
  if (curtainWrapper) {
    curtainWrapper.classList.add('opened');
  }
  playMusic();
}

function toggleMusic() {
  if (!bgMusic) return;

  if (isPlaying || !bgMusic.paused) {
    bgMusic.pause();
    isPlaying = false;
    updateMusicButton('Musik dijeda');
  } else {
    playMusic();
  }
}

if (bgMusic) {
  bgMusic.addEventListener('error', () => {
    isPlaying = false;
    updateMusicButton('File audio tidak didukung / tidak ditemukan');
    console.warn('Error memuat audio:', bgMusic.error);
  });
}

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });
  currentSlide = index;

  // Jalankan efek kelopak bunga jatuh saat masuk penutup (Babak 8)
  if (currentSlide === 8) {
    startPetals();
  } else {
    stopPetals();
  }
}

function nextSlide() {
  if (currentSlide < slides.length - 1) {
    showSlide(currentSlide + 1);
  }
}

function restartStory() {
  stopPetals();
  showSlide(0);
  if (curtainWrapper) {
    curtainWrapper.classList.remove('opened');
  }
}

function swayBouquet() {
  const bouquet = document.getElementById('bouquet');
  if (!bouquet) return;
  bouquet.classList.remove('swaying');
  void bouquet.offsetWidth; // trik supaya animasi bisa diulang
  bouquet.classList.add('swaying');
}

function createPetal() {
  if (!petalsContainer) return;
  const petal = document.createElement('div');
  petal.classList.add('petal');
  petal.style.left = Math.random() * 100 + '%';
  petal.style.animationDuration = Math.random() * 3 + 3 + 's';
  petal.style.opacity = String(Math.random() * 0.6 + 0.4);
  petal.style.transform = `scale(${Math.random() * 0.6 + 0.7})`;
  petalsContainer.appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, 6000);
}

function startPetals() {
  if (petalInterval) return;
  for (let i = 0; i < 12; i++) {
    setTimeout(createPetal, i * 150);
  }
  petalInterval = setInterval(createPetal, 350);
}

function stopPetals() {
  if (petalInterval) {
    clearInterval(petalInterval);
    petalInterval = null;
  }
  if (petalsContainer) {
    petalsContainer.innerHTML = '';
  }
}

updateMusicButton('Klik buka tirai untuk memutar musik');