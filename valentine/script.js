const correctPassword = "041225"; // ЗАМЕНИ НА ВАШУ ДАТУ
let escapeCount = 0;

function checkPassword() {
  const input = document.getElementById("passwordInput").value;
  if (input === correctPassword) {
    document.getElementById("lockScreen").style.display = "none";
    document.querySelector(".content").classList.remove("hidden");
    startExperience();
  } else {
    alert("Неправильно ❤️");
  }
}

function startExperience() {
  startStars();
  fadeInMusic();
  typeWriter();
}

function fadeInMusic() {
  const music = document.getElementById("bg-music");
  music.volume = 0;
  music.play();
  let vol = 0;
  const fade = setInterval(() => {
    if (vol < 1) {
      vol += 0.05;
      music.volume = vol;
    } else clearInterval(fade);
  }, 200);
}

function typeWriter() {
  const el = document.querySelector(".typewriter");
  const text = el.getAttribute("data-text");
  let i = 0;
  function typing() {
    if (i < text.length) {
      el.innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, 70);
    }
  }
  typing();
}

function startStars() {
  const canvas = document.getElementById("stars");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const stars = Array.from({length: 150}, () => ({
    x: Math.random()*canvas.width,
    y: Math.random()*canvas.height,
    r: Math.random()*1.5,
    s: Math.random()*0.6
  }));

  function animate(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle="white";
    stars.forEach(star=>{
      star.y+=star.s;
      if(star.y>canvas.height) star.y=0;
      ctx.beginPath();
      ctx.arc(star.x,star.y,star.r,0,Math.PI*2);
      ctx.fill();
    });
    requestAnimationFrame(animate);
  }
  animate();
}

/* показать финал */

document.querySelector(".content").addEventListener("scroll", function() {
  if (this.scrollTop + this.clientHeight >= this.scrollHeight - 5) {
    document.getElementById("finalText").classList.remove("hidden");
    const btn = document.getElementById("yesBtn");
    btn.classList.remove("hidden");
    enableEscaping(btn);
    if (navigator.vibrate) navigator.vibrate([200,100,200]);
  }
});

/* КНОПКА УБЕГАЕТ */

function enableEscaping(button) {

  button.addEventListener("touchstart", moveButton);
  button.addEventListener("mouseenter", moveButton);

  button.addEventListener("click", function() {
    if (escapeCount >= 5) {
      alert("Теперь точно да ❤️");
    }
  });
}

function moveButton(e) {
  if (escapeCount < 5) {
    e.preventDefault();
    escapeCount++;

    const x = (Math.random() - 0.5) * 200;
    const y = (Math.random() - 0.5) * 200;

    this.style.transform = "translate(" + x + "px, " + y + "px)";
  }
}
