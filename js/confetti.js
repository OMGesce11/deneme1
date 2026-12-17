(function () {
  "use strict";

  const Nova = window.Nova;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");
  const COLORS = ["#ffde59", "#ff90e8", "#7df9c6", "#111111", "#ffffff"];
  let pieces = [];
  let running = false;

  function resize() {
    canvas.width = window.innerWidth * devicePixelRatio;
    canvas.height = window.innerHeight * devicePixelRatio;
    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";
  }

  function fire() {
    if (prefersReduced) return;
    resize();
    const W = canvas.width;
    const H = canvas.height;
    pieces = Array.from({ length: 160 }, () => ({
      x: W * (0.25 + Math.random() * 0.5),
      y: H * 0.16,
      vx: (Math.random() - 0.5) * 12 * devicePixelRatio,
      vy: (Math.random() * -10 - 3) * devicePixelRatio,
      size: (6 + Math.random() * 9) * devicePixelRatio,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      round: Math.random() < 0.3,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      life: 1
    }));
    if (!running) {
      running = true;
      requestAnimationFrame(tick);
    }
  }

  function tick() {
    const H = canvas.height;
    ctx.clearRect(0, 0, canvas.width, H);
    let alive = false;
    for (const p of pieces) {
      p.vy += 0.34 * devicePixelRatio;
      p.vx *= 0.99;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      if (p.y > H * 0.82) p.life -= 0.025;
      if (p.life > 0 && p.y < H) {
        alive = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.strokeStyle = "#111";
        ctx.lineWidth = devicePixelRatio;
        if (p.round) {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
          ctx.strokeRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        }
        ctx.restore();
      }
    }
    if (alive) {
      requestAnimationFrame(tick);
    } else {
      running = false;
      ctx.clearRect(0, 0, canvas.width, H);
    }
  }

  resize();
  window.addEventListener("resize", resize);
  window.Nova.confetti = fire;
})();
