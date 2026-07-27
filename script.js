// ===== Canvas 粒子背景 =====
(function() {
  const canvas = document.getElementById('particlesCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
  window.addEventListener('resize', resize);
  resize();

  const shapes = ['🌟', '☀️', '🌻', '💛', '✨', '🍀', '💫', '🌸'];

  class Particle {
    constructor() { this.reset(true); }
    reset(initial) {
      this.x = Math.random() * canvas.width;
      this.y = initial ? Math.random() * canvas.height : canvas.height + 30;
      this.size = Math.random() * 18 + 10;
      this.speedY = Math.random() * 0.6 + 0.2;
      this.speedX = Math.random() * 0.4 - 0.2;
      this.opacity = Math.random() * 0.4 + 0.15;
      this.rotation = Math.random() * 360;
      this.rotSpeed = Math.random() * 0.8 - 0.4;
      this.shape = shapes[Math.floor(Math.random() * shapes.length)];
      this.wobble = Math.random() * Math.PI * 2;
      this.wobbleSpeed = Math.random() * 0.015 + 0.004;
    }
    update() {
      this.y -= this.speedY;
      this.x += this.speedX + Math.sin(this.wobble) * 0.3;
      this.rotation += this.rotSpeed;
      this.wobble += this.wobbleSpeed;
      if (this.y < -40 || this.x < -40 || this.x > canvas.width + 40) this.reset(false);
    }
    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);
      ctx.globalAlpha = this.opacity;
      ctx.font = `${this.size}px serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(this.shape, 0, 0);
      ctx.restore();
    }
  }

  function init() {
    const count = Math.min(Math.floor((canvas.width * canvas.height) / 18000), 45);
    particles = [];
    for (let i = 0; i < count; i++) particles.push(new Particle());
  }
  init();
  window.addEventListener('resize', init);

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  }
  animate();
})();

// ===== 点击小狗 =====
const dog = document.getElementById('dog');
const bubble = document.getElementById('speechBubble');
const clickZone = document.getElementById('clickZone');
const happyStars = document.getElementById('happyStars');

// 对话池
const happyBubbles = [
  ['汪汪！好开心呀 🐶💕', '大宝摸我了！'],
  ['嘿嘿，痒痒的~ 🤗', '再摸一下嘛！'],
  ['汪汪汪！🥰', '大宝最好了！'],
  ['好舒服呀~ ✨', '开心得转圈圈！'],
  ['呜呜开心到飞起！🎉', '大宝今天真好看！'],
  ['最喜欢大宝了！💖', '汪汪汪汪！'],
  ['蹭蹭蹭~ 💫', '大宝的手好温暖'],
];

if (clickZone && dog) {
  clickZone.addEventListener('click', () => {
    // 随机对话
    const msg = happyBubbles[Math.floor(Math.random() * happyBubbles.length)];
    bubble.innerHTML = `<p>${msg[0]}</p><p>${msg[1]}</p>`;

    // 小狗被摸动画
    dog.classList.remove('happy');
    void dog.offsetWidth;
    dog.classList.add('petted');
    setTimeout(() => {
      dog.classList.remove('petted');
      dog.classList.add('happy');
    }, 900);

    // 星星爆发
    spawnStars();
  });
}

function spawnStars() {
  const stars = ['✨', '💕', '🌟', '💛', '🌸', '🎀', '💫'];
  for (let i = 0; i < 8; i++) {
    const span = document.createElement('span');
    span.className = 'happy-star';
    span.textContent = stars[Math.floor(Math.random() * stars.length)];
    const angle = Math.random() * Math.PI * 2;
    const dist = 40 + Math.random() * 60;
    span.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
    span.style.setProperty('--dy', Math.sin(angle) * dist + 'px');
    span.style.left = '50%';
    span.style.top = '40%';
    happyStars.appendChild(span);
    span.addEventListener('animationend', () => span.remove());
  }
}

// ===== 页面切换 =====
function goToScreen(screenId) {
  const screen = document.getElementById(screenId);
  screen.classList.remove('hidden');
  setTimeout(() => screen.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);

  if (screenId === 'screenSurprise') {
    setTimeout(() => {
      const draw = document.getElementById('luckyDraw');
      if (draw) draw.classList.remove('hidden');
    }, 2000);
  }
}

// ===== 互动游戏数据 =====
let tickleCount = 0;
let snackCount = 0;
let frisbeeCount = 0;
const HAPPY_MAX = 100;
const PER_ACTION = 8;

function getHappiness() {
  return Math.min((tickleCount + snackCount + frisbeeCount) * PER_ACTION, HAPPY_MAX);
}

function updateMeter() {
  const h = getHappiness();
  document.getElementById('meterFill').style.width = h + '%';
  document.getElementById('meterValue').textContent = h + '%';
  document.getElementById('tickleBar').style.width = Math.min(tickleCount * 20, 100) + '%';
  document.getElementById('snackBar').style.width = Math.min(snackCount * 20, 100) + '%';
  document.getElementById('frisbeeBar').style.width = Math.min(frisbeeCount * 20, 100) + '%';
  document.getElementById('tickleScore').textContent = tickleCount + ' 次';
  document.getElementById('snackScore').textContent = snackCount + ' 个';
  document.getElementById('frisbeeScore').textContent = frisbeeCount + ' 次';

  if (h >= HAPPY_MAX) {
    document.getElementById('btnSurprise').classList.remove('hidden');
  }
}

function playTickle() {
  tickleCount++;
  updateMeter();
  const dogEl = document.getElementById('dog');
  if (dogEl) {
    dogEl.classList.remove('happy');
    void dogEl.offsetWidth;
    dogEl.classList.add('petted');
    setTimeout(() => { dogEl.classList.remove('petted'); dogEl.classList.add('happy'); }, 900);
  }
  spawnStars();
  bubbleSay(['痒痒痒！🤗', '汪汪！好舒服~']);
}

function playSnack() {
  snackCount++;
  updateMeter();
  const dogEl = document.getElementById('dog');
  if (dogEl) {
    dogEl.classList.remove('happy');
    void dogEl.offsetWidth;
    dogEl.classList.add('fed');
    setTimeout(() => { dogEl.classList.remove('fed'); dogEl.classList.add('happy'); }, 1200);
  }
  bubbleSay(['好吃好吃！🍖', '汪汪！谢谢大宝！']);
}

function playFrisbee() {
  frisbeeCount++;
  updateMeter();
  const dogEl = document.getElementById('dog');
  if (dogEl) {
    dogEl.classList.remove('happy');
    void dogEl.offsetWidth;
    dogEl.classList.add('catch');
    setTimeout(() => { dogEl.classList.remove('catch'); dogEl.classList.add('happy'); }, 500);
  }
  bubbleSay(['接住啦！🥏', '汪汪！再来一次！']);
}

function bubbleSay(msgs) {
  const b = document.getElementById('speechBubble');
  if (b) b.innerHTML = `<p>${msgs[0]}</p><p>${msgs[1]}</p>`;
}

// ===== 好运签 =====
const luckyPool = [
  { icon: '🌟', text: '今天会有意想不到的好事发生！' },
  { icon: '🍀', text: '幸运女神今天站在你这边！' },
  { icon: '💖', text: '有人正在偷偷想念你~' },
  { icon: '☀️', text: '今天阳光正好，万物可爱！' },
  { icon: '🎁', text: '近期会收到一个惊喜礼物！' },
  { icon: '🌈', text: '风雨过后必有彩虹，一切都会好的！' },
  { icon: '🦋', text: '美好的改变即将发生~' },
  { icon: '💎', text: '你就是最珍贵的宝藏！' },
  { icon: '🎯', text: '今天做什么都会特别顺利！' },
  { icon: '🌻', text: '像向日葵一样，永远向阳而生！' },
  { icon: '✨', text: '你的笑容是世界上最美的风景！' },
  { icon: '🐶', text: '小狗说：大宝是全宇宙最棒的人！' },
];

function drawLucky() {
  const lucky = luckyPool[Math.floor(Math.random() * luckyPool.length)];
  const card = document.getElementById('luckyCard');
  card.style.transform = 'rotateY(360deg)';
  card.style.transition = 'transform 0.8s ease';
  setTimeout(() => {
    document.getElementById('luckyIcon').textContent = lucky.icon;
    document.getElementById('luckyText').textContent = lucky.text;
    card.style.transform = 'rotateY(0deg)';
  }, 400);
}

// ===== 最终按钮 =====
let moreCount = 0;
function moreFun() {
  moreCount++;
  const btn = document.getElementById('btnMore');
  const msgs = [
    '还有还有！再玩玩~ 🎮', '再来一个！🌟', '别走别走，还有惊喜！🎁',
    '小狗还想跟你玩！🐶', '好啦好啦，看最后一个！💝', '你是最好的大宝！💖'
  ];
  btn.textContent = msgs[(moreCount - 1) % msgs.length];
  // 跳回游戏页
  goToScreen('screenPlay');
  tickleCount = 0; snackCount = 0; frisbeeCount = 0;
  document.getElementById('btnSurprise').classList.add('hidden');
  updateMeter();
}

function imHappy() {
  const result = document.getElementById('happyResult');
  result.classList.remove('hidden');
  createHeartRain();
  const b = document.getElementById('speechBubble');
  if (b) b.innerHTML = '<p>汪汪汪！！大宝最开心啦！！！🎉💕</p>';
  setTimeout(() => result.scrollIntoView({ behavior: 'smooth', block: 'center' }), 200);
}

// ===== 爱心雨 =====
function createHeartRain() {
  const items = ['❤️', '💕', '💖', '💗', '💝', '💘', '✨', '🎉', '🌸', '🌟', '🎀', '🐶'];
  for (let i = 0; i < 40; i++) {
    setTimeout(() => {
      const span = document.createElement('span');
      span.textContent = items[Math.floor(Math.random() * items.length)];
      span.style.cssText = `
        position: fixed; left: ${Math.random() * 100}%; top: -40px;
        font-size: ${Math.random() * 30 + 16}px;
        animation: heartRain ${Math.random() * 2 + 2}s ease-in forwards;
        z-index: 100; pointer-events: none;
      `;
      document.body.appendChild(span);
      span.addEventListener('animationend', () => span.remove());
    }, i * 60);
  }
  if (!document.getElementById('rainStyle')) {
    const s = document.createElement('style');
    s.id = 'rainStyle';
    s.textContent = `@keyframes heartRain { 0% { transform: translateY(0) rotate(0) scale(0.5); opacity:1; } 100% { transform: translateY(${window.innerHeight+60}px) rotate(360deg) scale(1.2); opacity:0; } }`;
    document.head.appendChild(s);
  }
}
