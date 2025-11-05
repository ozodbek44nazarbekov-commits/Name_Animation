// 🎵 Tugmachani bosganda ovoz chiqishi
function playClickSound() {
  const audio = new Audio('https://cdn.pixabay.com/download/audio/2022/03/15/audio_59a5a6f3a4.mp3?filename=click-124467.mp3');
  audio.volume = 0.4;
  audio.play();
}

// 🎨 Tasodifiy neon rang
function getRandomNeonColor() {
  const colors = ['#00eaff', '#ff00ff', '#00ff9d', '#ffae00', '#ff0055', '#aaff00', '#00bfff'];
  return colors[Math.floor(Math.random() * colors.length)];
}

// ⚡ Harfni chaqnash effekti
function flashLetter(letter) {
  const randomColor = getRandomNeonColor();
  playClickSound();

  // Harf chaqnaydi
  letter.style.transition = 'all 0.2s ease';
  letter.style.color = '#fff';
  letter.style.textShadow = `
    0 0 10px #fff,
    0 0 30px ${randomColor},
    0 0 60px ${randomColor},
    0 0 100px ${randomColor}
  `;

  // 0.4s dan so‘ng yangi neon rangda qoladi
  setTimeout(() => {
    letter.style.color = randomColor;
    letter.style.textShadow = `
      0 0 10px ${randomColor},
      0 0 20px ${randomColor},
      0 0 40px ${randomColor},
      0 0 80px ${randomColor}
    `;
  }, 400);

  // Fon rangini ham o‘zgartirish
  animateBackground(randomColor);
}

// 🌈 Fonni “nafas olayotgandek” o‘zgartirish
const background = document.querySelector('.background');

function animateBackground(color) {
  if (!background) return;
  background.style.transition = 'background 1s ease';
  background.style.background = `
    radial-gradient(circle at 20% 20%, ${color}33, transparent 70%),
    radial-gradient(circle at 80% 80%, #ff00ff33, transparent 70%),
    radial-gradient(circle at 50% 50%, #00ff9d33, transparent 70%)
  `;
  // 2s dan so‘ng sekin avvalgi holatiga qaytadi
  setTimeout(() => {
    background.style.background = `
      radial-gradient(circle at 20% 20%, #00eaff33, transparent 70%),
      radial-gradient(circle at 80% 80%, #ff00ff33, transparent 70%),
      radial-gradient(circle at 50% 50%, #00ff9d33, transparent 70%)
    `;
  }, 2000);
}

// 🖱️ Harflarni bosganda
document.querySelectorAll('.logo span').forEach(letter => {
  letter.addEventListener('click', () => flashLetter(letter));
});

// ⌨️ Klaviatura bosilganda
document.addEventListener('keydown', e => {
  const pressedKey = e.key.toUpperCase();
  const letters = document.querySelectorAll('.logo span');
  letters.forEach(letter => {
    if (letter.textContent.toUpperCase() === pressedKey) {
      flashLetter(letter);
    }
  });
});
