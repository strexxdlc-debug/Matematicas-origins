// stars.js - Animated star field for hero sections
function initStars(canvasId = 'starsCanvas') {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, stars = [];

  function resize() {
    // Use the parent element's full size, or fallback to window
    const parent = canvas.parentElement;
    W = canvas.width  = parent ? parent.offsetWidth  : window.innerWidth;
    H = canvas.height = parent ? parent.offsetHeight : window.innerHeight;

    stars = Array.from({ length: 220 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.6 + 0.3,
      speed: Math.random() * 0.18 + 0.04,
      alpha: Math.random() * 0.8 + 0.2,
      twinkle: Math.random() * Math.PI * 2,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Nebula glow — left blue
    const g1 = ctx.createRadialGradient(W * 0.25, H * 0.35, 0, W * 0.25, H * 0.35, W * 0.5);
    g1.addColorStop(0, 'rgba(0,102,255,0.09)');
    g1.addColorStop(1, 'transparent');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, W, H);

    // Nebula glow — right teal
    const g2 = ctx.createRadialGradient(W * 0.78, H * 0.65, 0, W * 0.78, H * 0.65, W * 0.42);
    g2.addColorStop(0, 'rgba(0,255,170,0.06)');
    g2.addColorStop(1, 'transparent');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);

    // Stars
    stars.forEach(s => {
      s.twinkle += 0.014;
      s.y -= s.speed;
      if (s.y < -5) { s.y = H + 5; s.x = Math.random() * W; }

      const alpha = s.alpha * (0.65 + 0.35 * Math.sin(s.twinkle));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(210,235,255,${alpha})`;
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  // Resize on window resize AND on orientation change
  window.addEventListener('resize', () => { resize(); });
  window.addEventListener('orientationchange', () => { setTimeout(resize, 200); });

  resize();
  draw();
}
