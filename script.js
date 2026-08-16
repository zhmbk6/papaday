const enterBtn = document.getElementById("enterBtn");
const intro = document.getElementById("intro");

const startJourneyBtn = document.getElementById("startJourneyBtn");
const letterSection = document.getElementById("letter");

const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");

const voiceAudio = document.getElementById("voiceAudio");
const voiceBtn = document.getElementById("voiceBtn");
const voicePlayIcon = document.getElementById("voicePlayIcon");
const voiceStatus = document.getElementById("voiceStatus");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");

let musicStarted = false;
let musicWanted = true;

const rotatingWords = ["Тірек", "Үлгі", "Мақтаныш", "Қамқор адам"];
const rotatingWordEl = document.getElementById("rotatingWord");
let rotatingIndex = 0;
// =======================
// Intro enter
// =======================

enterBtn.addEventListener("click", async () => {

    // Алдымен сайтты ашамыз
    intro.classList.add("hide");
    document.body.style.overflow = "";

    // Музыканы қосамыз
    try {

        bgMusic.volume = 0.28;

        await bgMusic.play();

        musicStarted = true;
        musicWanted = true;

        musicToggle.classList.add("playing");
        musicIcon.textContent = "♫";

    } catch (error) {

        console.log(
            "Музыка қосылмады:",
            error
        );

    }

});

// Prevent scroll behind intro at start
document.body.style.overflow = "hidden";

// =======================
// Scroll to content
// =======================
startJourneyBtn.addEventListener("click", () => {
  letterSection.scrollIntoView({ behavior: "smooth" });
});

// =======================
// Rotating word
// =======================
setInterval(() => {
  rotatingIndex = (rotatingIndex + 1) % rotatingWords.length;
  rotatingWordEl.style.opacity = "0";
  rotatingWordEl.style.transform = "translateY(8px)";

  setTimeout(() => {
    rotatingWordEl.textContent = rotatingWords[rotatingIndex];
    rotatingWordEl.style.opacity = "1";
    rotatingWordEl.style.transform = "translateY(0)";
  }, 240);
}, 2200);

rotatingWordEl.style.transition = "opacity .25s ease, transform .25s ease";

// =======================
// Music control
// =======================
musicToggle.addEventListener("click", async () => {
  if (bgMusic.paused) {
    try {
      bgMusic.volume = 0.28;
      await bgMusic.play();
      musicStarted = true;
      musicWanted = true;
      musicToggle.classList.add("playing");
      musicIcon.textContent = "♫";
    } catch (error) {
      console.log(error);
    }
  } else {
    bgMusic.pause();
    musicWanted = false;
    musicToggle.classList.remove("playing");
    musicIcon.textContent = "♪";
  }
});

// =======================
// Voice player
// =======================
voiceBtn.addEventListener("click", async () => {
  if (voiceAudio.paused) {
    try {
      if (!bgMusic.paused) {
        fadeVolume(bgMusic, bgMusic.volume, 0.06, 500);
      }

      await voiceAudio.play();
      voiceBtn.classList.add("playing");
      voicePlayIcon.textContent = "Ⅱ";
      voiceStatus.textContent = "Ойнатылып жатыр...";
    } catch (error) {
      voiceStatus.textContent = "audio/voice.mp3 файлын тексеріңіз";
      console.log(error);
    }
  } else {
    voiceAudio.pause();
    voiceBtn.classList.remove("playing");
    voicePlayIcon.textContent = "▶";
    voiceStatus.textContent = "Жалғастыру үшін басыңыз";

    if (musicWanted && musicStarted) {
      fadeVolume(bgMusic, bgMusic.volume, 0.28, 500);
    }
  }
});

voiceAudio.addEventListener("ended", () => {
  voiceBtn.classList.remove("playing");
  voicePlayIcon.textContent = "▶";
  voiceStatus.textContent = "Қайта тыңдау";

  if (musicWanted && musicStarted) {
    fadeVolume(bgMusic, bgMusic.volume, 0.28, 700);
  }
});

function fadeVolume(audio, from, to, duration) {
  const steps = 20;
  const stepTime = duration / steps;
  const diff = to - from;
  let current = 0;

  const fade = setInterval(() => {
    current++;
    const next = from + diff * (current / steps);
    audio.volume = Math.min(1, Math.max(0, next));

    if (current >= steps) {
      clearInterval(fade);
      audio.volume = to;
    }
  }, stepTime);
}

// =======================
// Reveal on scroll
// =======================
const revealEls = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: "0px 0px -40px 0px"
});

revealEls.forEach(el => observer.observe(el));

// =======================
// Lightbox
// =======================
document.querySelectorAll(".memory-photo").forEach(item => {
  item.addEventListener("click", () => {
    const image = item.getAttribute("data-image");
    lightboxImage.src = image;
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
  });
});

function closeLightbox() {
  lightbox.classList.remove("active");

  // if intro still closed, restore normal page scroll
  if (!intro.classList.contains("hide")) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "";
  }
}

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && lightbox.classList.contains("active")) {
    closeLightbox();
  }
});

// =======================
// Parallax backgrounds
// =======================
const heroBg = document.querySelector(".hero-bg");
const finaleBg = document.querySelector(".finale-bg");

window.addEventListener("scroll", () => {
  const y = window.scrollY;

  if (heroBg && y < window.innerHeight * 1.2) {
    heroBg.style.transform = `scale(1.08) translateY(${y * 0.055}px)`;
  }

  if (finaleBg) {
    const finale = document.getElementById("finale");
    const rect = finale.getBoundingClientRect();

    if (rect.top < window.innerHeight && rect.bottom > 0) {
      const offset = (window.innerHeight - rect.top) * 0.03;
      finaleBg.style.transform = `scale(1.08) translateY(${offset}px)`;
    }
  }
}, { passive: true });

// =======================
// Spark canvas ambience
// =======================
const canvas = document.getElementById("sparkCanvas");
const ctx = canvas.getContext("2d");
let sparks = [];
let w = 0;
let h = 0;

function resizeCanvas() {
  w = canvas.width = window.innerWidth * devicePixelRatio;
  h = canvas.height = window.innerHeight * devicePixelRatio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}
resizeCanvas();

function createSpark() {
  return {
    x: Math.random() * window.innerWidth,
    y: window.innerHeight + Math.random() * 120,
    r: Math.random() * 1.7 + 0.6,
    s: Math.random() * 0.45 + 0.18,
    drift: (Math.random() - 0.5) * 0.22,
    a: Math.random() * 0.45 + 0.12
  };
}

for (let i = 0; i < 50; i++) {
  sparks.push(createSpark());
}

function animateSparks() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  sparks.forEach((p, idx) => {
    p.y -= p.s;
    p.x += p.drift;

    ctx.beginPath();
    ctx.fillStyle = `rgba(145, 108, 62, ${Math.min(p.a, 0.28)})`;
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();

    if (p.y < -20 || p.x < -20 || p.x > window.innerWidth + 20) {
      sparks[idx] = createSpark();
    }
  });

  requestAnimationFrame(animateSparks);
}
animateSparks();

window.addEventListener("resize", resizeCanvas);
// =======================
// Emotional finale
// =======================

const finaleSection =
    document.querySelector(".finale");


const finaleObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    finaleSection.classList.add(
                        "show-final"
                    );

                    finaleObserver.unobserve(
                        finaleSection
                    );

                }

            });

        },
        {
            threshold: 0.35
        }
    );


if (finaleSection) {

    finaleObserver.observe(
        finaleSection
    );

}