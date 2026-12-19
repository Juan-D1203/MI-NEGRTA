const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

let width;
let height;
let drops = [];
let particles = [];

function resize() {
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.round(width * pixelRatio);
  canvas.height = Math.round(height * pixelRatio);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

  drops = Array.from(
    { length: Math.floor(width / 12) },
    () => Math.random() * -height
  );

  createHeart();
}

function createHeart() {
  particles = [];

  for (let y = -15; y <= 15; y += 0.45) {
    for (let x = -17; x <= 17; x += 0.45) {
      const a = x * x + y * y - 1;

      if (a * a * a - x * x * y * y * y <= 0) {
        particles.push({
          x: x * 9,
          y: -y * 9,
          size: Math.random() * 2 + 1,
          alpha: Math.random()
        });
      }
    }
  }
}

function draw() {
  ctx.fillStyle = "rgba(8, 0, 11, 0.18)";
  ctx.fillRect(0, 0, width, height);

  ctx.font = "12px monospace";

  drops.forEach((y, i) => {
    const x = i * 12;
    const character = Math.random() > 0.5 ? "1" : "0";

    ctx.fillStyle = Math.random() > 0.5
      ? "#ff267e"
      : "#a91455";

    ctx.fillText(character, x, y);

    drops[i] += Math.random() * 4 + 2;

    if (drops[i] > height) {
      drops[i] = Math.random() * -100;
    }
  });

  const scale = Math.min(width / 420, height / 650, 1);

  const centerX = width / 2;
  const centerY = height / 2 - 35;

  particles.forEach(p => {
    const pulse = 1 + Math.sin(Date.now() / 250) * 0.025;

    const x = centerX + p.x * scale * pulse;
    const y = centerY + p.y * scale * pulse;

    ctx.fillStyle = `rgba(255, ${60 + p.alpha * 100}, 150, ${0.5 + p.alpha * 0.5})`;
    ctx.shadowBlur = 8;
    ctx.shadowColor = "#ff2388";

    ctx.fillRect(x, y, p.size * scale, p.size * scale);
  });

  ctx.shadowBlur = 0;

  requestAnimationFrame(draw);
}

resize();
draw();

window.addEventListener("resize", resize);

const floatingHearts = document.getElementById("floatingHearts");

function createFloatingHeart() {
  const heart = document.createElement("span");

  heart.textContent = Math.random() > 0.5 ? "♥" : "♡";
  heart.style.left = Math.random() * 100 + "%";
  heart.style.fontSize = Math.random() * 20 + 12 + "px";
  heart.style.animationDuration = Math.random() * 3 + 3 + "s";

  floatingHearts.appendChild(heart);

  setTimeout(() => heart.remove(), 6000);
}

setInterval(createFloatingHeart, 350);

const button = document.getElementById("surpriseButton");
const message = document.getElementById("surpriseMessage");
const closeSurprise = document.getElementById("closeSurprise");
const songPlayButton = document.getElementById("songPlayButton");
const songPlayerDialog = document.getElementById("songPlayerDialog");
const songPlayer = document.getElementById("songPlayer");
const closeSongPlayer = document.getElementById("closeSongPlayer");
const audioPlaybackStatus = document.getElementById("audioPlaybackStatus");
const loveMatrixCanvas = document.getElementById("loveMatrixHeart");
const loveMatrixCtx = loveMatrixCanvas.getContext("2d");

const loveInLanguages = [
  "Te amo", "I love you", "Je t’aime", "Ti amo", "Ich liebe dich",
  "Eu te amo", "Te iubesc", "S’agapo", "Ik hou van jou", "Jeg elsker dig",
  "Jag älskar dig", "Jeg elsker deg", "Ich liebe Dich", "Miluji tě",
  "Milujem ta", "Kocham cię", "Szeretlek", "Volim te", "Volim te",
  "Ma armastan sind", "Es tevi mīlu", "Aš tave myliu", "Mən səni sevirəm",
  "Seni seviyorum", "Amo-te", "Yo te amo", "T’estimo", "T’estimo",
  "Mi amas vin", "Mahal kita", "Iniibig kita", "Saya cintamu",
  "Aku mencintaimu", "Saya sayang kamu", "Kocham Cię", "Lubim te",
  "Watashi wa anata o aishiteimasu", "Aishiteru", "Saranghae", "Nǐ ài wǒ",
  "Wǒ ài nǐ", "Wo ai ni", "Tôi yêu bạn", "Khun rak chan",
  "Rak ter", "Chán tæ", "Ana behibek", "Ana uhibbuka", "Ninakupenda",
  "Ndagukunda", "Ke a go rata", "Ke a Lerato", "Mo nifẹ rẹ",
  "Ndinokuda", "Ek het jou lief", "Phom rak khun", "Kocham Ciebie",
  "Я тебя люблю", "Люблю тебе", "Обичам те", "Voliš me",
  "Volim te", "Ljubim te", "Ljubim te", "Ma armastan sind",
  "Ich liebe dich", "Amo-te", "Te amo", "Eu amo você",
  "Ngiyakuthanda", "Ke batla go rata", "Nakupenda", "Ninakupenda",
  "Ek is lief vir jou", "Mi amas vin", "Me gus ты", "އަޅުގަނޑު އިބޭ ކަލޭނު"
];

let loveMatrixColumns = [];
let loveMatrixFrame = 0;
let loveMatrixRunning = false;

function createHeartPath(context) {
  context.beginPath();
  context.moveTo(260, 470);
  context.bezierCurveTo(220, 430, 28, 300, 28, 155);
  context.bezierCurveTo(28, 28, 178, -10, 260, 105);
  context.bezierCurveTo(342, -10, 492, 28, 492, 155);
  context.bezierCurveTo(492, 300, 300, 430, 260, 470);
  context.closePath();
  return context;
}

function resizeLoveMatrix() {
  const rect = loveMatrixCanvas.getBoundingClientRect();
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

  loveMatrixCanvas.width = Math.round(rect.width * pixelRatio);
  loveMatrixCanvas.height = Math.round(rect.height * pixelRatio);
  loveMatrixCtx.setTransform(
    loveMatrixCanvas.width / 520,
    0,
    0,
    loveMatrixCanvas.height / 470,
    0,
    0
  );

  loveMatrixColumns = [];
  for (let x = 22; x < 500; x += 18) {
    loveMatrixColumns.push({
      x,
      y: Math.random() * 470,
      speed: 1.3 + Math.random() * 2.4,
      phraseIndex: Math.floor(Math.random() * loveInLanguages.length)
    });
  }
}

function drawLoveMatrix() {
  if (!loveMatrixRunning) return;

  loveMatrixCtx.clearRect(0, 0, 520, 470);
  loveMatrixCtx.save();
  createHeartPath(loveMatrixCtx);
  loveMatrixCtx.clip();

  loveMatrixCtx.fillStyle = "rgba(15, 2, 12, 0.88)";
  loveMatrixCtx.fillRect(0, 0, 520, 470);

  for (let row = 0, y = 24; y < 465; row++, y += 13) {
    const phrase = row % 3 === 0
      ? loveInLanguages[(row * 3) % loveInLanguages.length].toUpperCase()
      : "TE AMO  ♥  0101  ";

    loveMatrixCtx.font = "10px monospace";
    for (let column = 0, x = 31; x < 515; column++, x += 9) {
      const character = phrase[column % phrase.length];
      loveMatrixCtx.fillStyle = character === "♥"
        ? "rgba(255, 170, 211, 0.92)"
        : row % 2 === 0
          ? "rgba(255, 83, 157, 0.88)"
          : "rgba(255, 176, 211, 0.78)";
      loveMatrixCtx.fillText(character === " " ? (column % 3 === 0 ? "1" : " ") : character, x, y);
    }
  }

  loveMatrixColumns.forEach(column => {
    const phrase = loveInLanguages[column.phraseIndex];

    for (let row = 0; row < 10; row++) {
      const y = column.y - row * 13;
      if (y < 0 || y > 470) continue;

      const brightness = row === 0 ? 1 : Math.max(0.18, 1 - row * 0.08);
      loveMatrixCtx.fillStyle = row === 0
        ? `rgba(255, 245, 251, ${brightness})`
        : `rgba(255, ${55 + row * 8}, ${135 + row * 4}, ${brightness})`;
      loveMatrixCtx.font = row === 0 ? "bold 11px monospace" : "10px monospace";
      loveMatrixCtx.shadowBlur = row === 0 ? 14 : 6;
      loveMatrixCtx.shadowColor = "#ff2687";

      const character = row % 3 === 0
        ? phrase[(row + Math.floor(column.x / 18)) % phrase.length]
        : row % 2 === 0 ? "♥" : Math.random() > 0.5 ? "1" : "0";
      loveMatrixCtx.fillText(character, column.x, y);
    }

    loveMatrixCtx.shadowBlur = 0;
    column.y += column.speed;

    if (column.y > 495) {
      column.y = Math.random() * -30;
      column.speed = 1.3 + Math.random() * 2.4;
      column.phraseIndex = (column.phraseIndex + 1 + Math.floor(Math.random() * 5)) % loveInLanguages.length;
    }
  });

  loveMatrixCtx.restore();

  loveMatrixFrame = requestAnimationFrame(drawLoveMatrix);
}

function startLoveMatrix() {
  resizeLoveMatrix();
  loveMatrixRunning = true;
  cancelAnimationFrame(loveMatrixFrame);
  drawLoveMatrix();
}

function stopLoveMatrix() {
  loveMatrixRunning = false;
  cancelAnimationFrame(loveMatrixFrame);
}

window.addEventListener("resize", () => {
  if (!message.classList.contains("hidden")) {
    resizeLoveMatrix();
  }
});

button.addEventListener("click", () => {
  message.classList.remove("hidden");
  button.textContent = "Te Amo Mi negrita hermosa ❤️";
  button.setAttribute("aria-expanded", "true");
  closeSurprise.focus();
  startLoveMatrix();

  for (let i = 0; i < 30; i++) {
    setTimeout(createFloatingHeart, i * 70);
  }
});

closeSurprise.addEventListener("click", () => {
  message.classList.add("hidden");
  button.setAttribute("aria-expanded", "false");
  stopLoveMatrix();
  button.focus();
});

songPlayButton.addEventListener("click", () => {
  songPlayerDialog.classList.remove("hidden");
  closeSongPlayer.focus();

  const playback = songPlayer.play();
  if (playback !== undefined) {
    playback.then(() => {
      audioPlaybackStatus.textContent = "Nuestra canción, para escucharla juntitos. ♥";
    }).catch(error => {
      console.error("No se pudo iniciar LUIS123.mp3.", error);
      audioPlaybackStatus.textContent = "No se pudo iniciar. Toca reproducir en el control o revisa que assets/LUIS123.mp3 esté disponible.";
    });
  }
});

closeSongPlayer.addEventListener("click", () => {
  songPlayerDialog.classList.add("hidden");
  songPlayer.pause();
  if (songPlayer.readyState > 0) {
    songPlayer.currentTime = 0;
  }
  songPlayButton.focus();
});

songPlayer.addEventListener("error", () => {
  audioPlaybackStatus.textContent = "No se pudo cargar assets/LUIS123.mp3. Comprueba que el archivo esté junto a la página al publicarla.";
});

songPlayer.addEventListener("playing", () => {
  audioPlaybackStatus.textContent = "Nuestra canción, para escucharla juntitos. ♥";
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    if (!songPlayerDialog.classList.contains("hidden")) {
      closeSongPlayer.click();
    } else if (!message.classList.contains("hidden")) {
      closeSurprise.click();
    }
  }
});