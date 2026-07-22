const typing = document.querySelector("#typing");
const words = ["Frontend Developer.", "UI / UX Enthusiast.", "Problem Solver."];

let word = 0;
let letter = 0;
let removing = false;

function type() {
  const text = words[word];
  typing.textContent = text.slice(0, letter);

  if (!removing && letter < text.length) {
    letter++;
    setTimeout(type, 75);
  } else if (removing && letter > 0) {
    letter--;
    setTimeout(type, 42);
  } else {
    removing = !removing;

    if (!removing) word = (word + 1) % words.length;

    setTimeout(type, removing ? 1300 : 300);
  }
}

type();

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    entry.target.classList.add("visible");

    entry.target.querySelectorAll("[data-progress]").forEach(bar => {
      bar.style.width = bar.dataset.progress + "%";
    });
  });
}, { threshold: 0.18 });

document.querySelectorAll(".reveal").forEach(section => observer.observe(section));

const toggle = document.querySelector(".theme-toggle");

toggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  toggle.textContent = document.body.classList.contains("light") ? "☾" : "☼";
});

document.querySelector(".menu").addEventListener("click", () => {
  document.querySelector(".nav-links").classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelector(".nav-links").classList.remove("open");
  });
});

document.querySelector("#contact-form").addEventListener("submit", event => {
  event.preventDefault();
  event.currentTarget.reset();
  document.querySelector("#form-message").textContent =
    "Thanks — your message has been received!";
});

const dot = document.querySelector(".cursor-dot");
const ring = document.querySelector(".cursor-ring");

window.addEventListener("mousemove", event => {
  dot.style.left = ring.style.left = event.clientX + "px";
  dot.style.top = ring.style.top = event.clientY + "px";
});

const canvas = document.querySelector("#particles");
const ctx = canvas.getContext("2d");
let points = [];

function resizeCanvas() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;

  points = Array.from(
    { length: Math.min(70, Math.floor(innerWidth / 18)) },
    () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28
    })
  );
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(138, 220, 255, .55)";

  points.forEach((point, index) => {
    point.x += point.vx;
    point.y += point.vy;

    if (point.x < 0 || point.x > canvas.width) point.vx *= -1;
    if (point.y < 0 || point.y > canvas.height) point.vy *= -1;

    ctx.beginPath();
    ctx.arc(point.x, point.y, 1.2, 0, Math.PI * 2);
    ctx.fill();

    points.slice(index + 1).forEach(other => {
      const distance = Math.hypot(point.x - other.x, point.y - other.y);

      if (distance < 110) {
        ctx.strokeStyle = `rgba(91,190,255,${0.14 * (1 - distance / 110)})`;
        ctx.beginPath();
        ctx.moveTo(point.x, point.y);
        ctx.lineTo(other.x, other.y);
        ctx.stroke();
      }
    });
  });

  requestAnimationFrame(drawParticles);
}

resizeCanvas();
drawParticles();
window.addEventListener("resize", resizeCanvas);