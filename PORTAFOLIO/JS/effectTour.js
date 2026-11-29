const cv = document.getElementById('jungle-mist');
const ctx = cv.getContext('2d');

cv.width = cv.offsetWidth;
cv.height = cv.offsetHeight;

const mists = Array.from({length: 12}, () => ({
  x: Math.random() * cv.width,
  y: Math.random() * cv.height,
  r: Math.random() * 80 + 40,
  vx: (Math.random() - 0.5) * 0.2,
  vy: (Math.random() - 0.5) * 0.15,
  alpha: Math.random() * 0.12 + 0.03,
  aDir: Math.random() * 0.003 + 0.001,
  color: Math.random() > 0.5 ? '20,180,120' : '0,120,180'
}));

function drawMist() {
  ctx.clearRect(0, 0, cv.width, cv.height);

  mists.forEach(m => {
    m.x += m.vx;
    m.y += m.vy;
    m.alpha += m.aDir;

    if (m.alpha > 0.15 || m.alpha < 0.02) m.aDir *= -1;
    if (m.x < -m.r) m.x = cv.width + m.r;
    if (m.x > cv.width + m.r) m.x = -m.r;
    if (m.y < -m.r) m.y = cv.height + m.r;
    if (m.y > cv.height + m.r) m.y = -m.r;

    const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r);
    g.addColorStop(0, `rgba(${m.color}, ${m.alpha})`);
    g.addColorStop(1, `rgba(${m.color}, 0)`);

    ctx.beginPath();
    ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.fill();
  });

  requestAnimationFrame(drawMist);
}

drawMist();

window.addEventListener('resize', () => {
  cv.width = cv.offsetWidth;
  cv.height = cv.offsetHeight;
});