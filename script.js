// Add ?test to the end of the link to finish the countdown in 10 seconds
const target = location.search === "?test" ? new Date(Date.now() + 10000) : new Date(2027, 0, 1);
const $ = id => document.getElementById(id);
let celebrated = false;

function heart() {
  const el = document.createElement("span");
  const icons = ["💖", "💕", "✨", "🌸", "🎉"];
  el.className = "heart";
  el.textContent = icons[Math.floor(Math.random() * icons.length)];
  el.style.left = Math.random() * 95 + "vw";
  el.style.fontSize = 16 + Math.random() * 20 + "px";
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 6000);
}

const burst = n => { for (let i = 0; i < n; i++) setTimeout(heart, i * 80); };

function tick() {
  const left = Math.max(0, target - new Date());
  const secs = Math.floor(left / 1000);
  $("d").textContent = Math.floor(secs / 86400);
  $("h").textContent = Math.floor(secs / 3600) % 24;
  $("m").textContent = Math.floor(secs / 60) % 60;
  $("s").textContent = secs % 60;

  if (left === 0 && !celebrated) {
    celebrated = true;
    $("title").textContent = "Happy New Year 2027! 🎆";
    $("subtitle").textContent = "My first wish this year is still you";
    $("countdown").hidden = true;
    $("countdown").style.display = "none";
    burst(60);
    reveal();
  }
}

const song = $("song");
const label = () => $("music").textContent = song.paused ? "Play music 🎵" : "Pause music ⏸️";
song.addEventListener("play", label);
song.addEventListener("pause", label);
$("music").addEventListener("click", () => song.paused ? song.play() : song.pause());

// Runs when the countdown ends
function reveal() {
  document.querySelector("figure").hidden = false;
  $("letter").hidden = false;
  $("music").hidden = false;
  $("open").textContent = "Send me more love 💗";
  song.muted = false;
  song.play().catch(() => {
    label();
    $("open").textContent = "Tap to play our song 🎵";
  });
  burst(30);
}

$("open").addEventListener("click", () => {
  if (new Date() >= target) {
    if (celebrated && !song.paused) burst(30);
    else reveal();
    return;
  }
  // Phones only allow sound after a tap, so unlock the song silently now
  song.muted = true;
  song.play().then(() => {
    if (new Date() < target) {
      song.pause();
      song.currentTime = 0;
    }
    song.muted = false;
  }).catch(() => {});
  $("open").textContent = "Ready! Keep this page open ⏳";
  burst(10);
});

tick();
setInterval(tick, 1000);
setInterval(heart, 900);

// Add or remove file names here
const photos = ["photo1.jpeg", "photo2.jpeg", "photo3.jpeg", "photo4.jpeg",];
const loaded = [];
let current = 0;

function show(i) {
  current = i % loaded.length;
  $("photo").src = loaded[current];
  $("photo").hidden = false;
}

photos.forEach(name => {
  const test = new Image();
  test.onload = () => {
    loaded.push(name);
    loaded.sort((a, b) => photos.indexOf(a) - photos.indexOf(b));
    if (loaded.length === 1) show(0);
  };
  test.src = name;
});

const next = () => { if (loaded.length > 1) show(current + 1); };
$("photo").addEventListener("click", next);
setInterval(next, 3000);