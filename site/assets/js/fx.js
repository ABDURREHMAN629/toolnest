// WebToolNest FX: 3D tilt, scroll reveal, hero scene, cursor light. Decorative only — the site works without it.
(function () {
  const d = document, body = d.body;
  if (!body || body.classList.contains('embed')) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  // Low-power phones and data-saver: keep the 3D, drop the costly blur and background motion.
  const nc = navigator.connection, lite = !!(nc && nc.saveData) || (!fine && ((navigator.deviceMemory || 8) <= 4 || (navigator.hardwareConcurrency || 8) <= 4));
  if (lite) d.documentElement.classList.add('fx-lite');
  const el = (h) => { const t = d.createElement('template'); t.innerHTML = h.trim(); return t.content.firstChild; };

  // Living background, cursor light, scroll progress
  body.prepend(el('<div class="fx-bg" aria-hidden="true"><i></i><i></i><i></i></div>'));
  const bar = el('<div class="fx-progress" aria-hidden="true"></div>');
  body.append(bar);
  let spot = null;
  if (fine && !reduce) { spot = el('<div class="fx-spot" aria-hidden="true"></div>'); body.prepend(spot); }

  // Hero 3D scenes: general tools on the home page, pets in the pet section
  const face = list => list.map(i => `<span>${i}</span>`).join('');
  const pawTrail = (n, icon) => `<div class="fx-paws" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<span style="left:${8 + i * (84 / (n - 1))}%;bottom:${22 + (i % 2) * 22}px;--r:${icon === '🐾' ? (i % 2 ? 72 : 108) : (i % 2 ? -10 : 10)}deg;animation-delay:${(i * 0.45).toFixed(2)}s">${icon}</span>`).join('')}</div>`;
  const POS = [['4%', '56%', '0s'], ['11%', '80%', '-2s'], ['90%', '70%', '-4s'], ['13%', '30%', '-1s'], ['95%', '86%', '-6s'], ['86%', '52%', '-3s']];
  function scene(host, o) {
    const stage = el(`<div class="fx-stage" aria-hidden="true">
      ${o.ring ? '<div class="fx-ring"></div>' : ''}
      <div class="fx-cube-wrap"><div class="fx-cube">${face(o.cube)}</div></div>
      ${o.cube2 ? `<div class="fx-cube-wrap left"><div class="fx-cube">${face(o.cube2)}</div></div>` : ''}
      ${(o.floats || []).map((e, i) => `<span class="fx-float" style="left:${POS[i][0]};top:${POS[i][1]};animation-delay:${POS[i][2]}">${e}</span>`).join('')}
    </div>`);
    if (o.paws) host.prepend(el(pawTrail(o.paws, o.trail || '🐾')));
    host.prepend(el('<div class="fx-floor" aria-hidden="true"></div>'));
    host.prepend(stage);
    return stage;
  }
  const stages = [];
  const hero = d.querySelector('.hero');
  if (hero) stages.push(scene(hero, { ring: true, cube: ['📄', '🖼️', '🧮', '🎓', '💰', '⏰'], cube2: ['💻', '✍️', '🌐', '🧰', '❤️', '🐾'], floats: ['💡', '📄', '🎓', '⚡', '🧮', '🐾'] }));
  // Each category zone has its own 3D icons: [cube, second cube, floats, trail icon]
  const ZONES = {
    pdf: [['📄', '📑', '🖨️', '✂️', '🔒', '📎'], ['📚', '🖊️', '📋', '🗂️', '📝', '🔖'], ['📄', '📎', '✂️', '📑', '🖊️', '🔒'], '📄'],
    image: [['🖼️', '📷', '🎨', '✂️', '🌈', '🔍'], ['📸', '🖌️', '🌄', '🎞️', '✨', '🌟'], ['🎨', '📷', '🌈', '✨', '🖌️', '🖼️'], '✨'],
    media: [['🎬', '🎵', '🎧', '📹', '🎤', '🔊'], ['🎞️', '🎼', '📻', '🎹', '🎸', '📽️'], ['🎵', '🎧', '🎬', '🎶', '🎤', '🔊'], '🎵'],
    student: [['🎓', '📚', '✏️', '📝', '🏫', '🧠'], ['📖', '🖍️', '📐', '🔬', '🗒️', '💼'], ['✏️', '📚', '🎓', '💡', '📝', '🧠'], '✏️'],
    finance: [['💰', '💳', '📈', '🏦', '💵', '🧾'], ['💵', '📊', '🏠', '💹', '🧮', '💎'], ['💵', '💵', '📈', '💳', '💵', '💰'], '💵'],
    health: [['❤️', '🏃', '💧', '🍎', '😴', '⚖️'], ['🥗', '🧘', '🚴', '🥛', '💓', '💪'], ['💧', '🍎', '❤️', '💪', '🥗', '🏃'], '❤️'],
    pet: [['🐶', '🐱', '🐾', '🦴', '🐰', '🐟'], ['🐕', '🐈', '🧶', '🐹', '🦜', '🐢'], ['🦴', '🐟', '🧶', '🐾', '🎾', '🦴'], '🐾'],
    home: [['🏠', '🔨', '🧱', '🔧', '💧', '📏'], ['🏡', '🛠️', '🧰', '🔩', '🚪', '💡'], ['🔨', '🧱', '🏠', '🔧', '📏', '🛠️'], '🔨'],
    math: [['🧮', '➕', '📐', '🔢', '➗', '📏'], ['✖️', '➖', '📊', '🔣', '♾️', '🎲'], ['➕', '➗', '📐', '🔢', '✖️', '🧮'], '➕'],
    time: [['⏰', '📅', '⏳', '🕰️', '⏱️', '🌍'], ['🗓️', '⌛', '🌙', '☀️', '🕐', '🔔'], ['⏳', '⏰', '📅', '🌙', '⏱️', '☀️'], '⏱️'],
    text: [['✍️', '🔤', '📝', '💬', '📖', '🖋️'], ['🔠', '📜', '🗨️', '✒️', '📃', '🅰️'], ['💬', '🔤', '✍️', '📝', '🖋️', '📖'], '✍️'],
    dev: [['💻', '⌨️', '🧩', '🔧', '🐞', '🔐'], ['🖥️', '⚙️', '🧪', '🗄️', '🔗', '🎨'], ['⚙️', '🐞', '🧩', '🔧', '💻', '🔐'], '⚙️'],
    web: [['🌐', '📶', '🖥️', '🔍', '📱', '⌨️'], ['🛰️', '🖱️', '🎮', '📡', '🔌', '💡'], ['📶', '🌐', '📱', '🔍', '🖱️', '📡'], '📶'],
    utility: [['🧰', '🔑', '🎲', '📦', '✅', '🎡'], ['🔧', '💵', '📇', '🗺️', '🧭', '🔦'], ['🎲', '🔑', '✅', '🧰', '🎡', '📦'], '✅'],
  };
  const zoneHero = d.querySelector('.zone-hero');
  if (zoneHero) {
    const z = ZONES[zoneHero.dataset.zone] || ZONES.utility;
    stages.push(zoneHero.classList.contains('mini')
      ? scene(zoneHero, { cube: z[0], paws: 7, trail: z[3] })
      : scene(zoneHero, { ring: true, cube: z[0], cube2: z[1], floats: z[2], paws: 9, trail: z[3] }));
  }

  // Pet menu: bring the current page's tab into view
  const petOn = d.querySelector('.zone-nav-links .on');
  if (petOn) petOn.parentElement.scrollLeft = petOn.offsetLeft - petOn.parentElement.clientWidth / 2 + petOn.offsetWidth / 2;

  if (reduce) return;
  d.documentElement.classList.add('fx-on');

  // Pause hero scenes while they are scrolled out of view.
  const pio = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('fx-paused', !e.isIntersecting)));
  d.querySelectorAll('.hero, .zone-hero').forEach(h => pio.observe(h));

  // Scroll reveal with a little stagger inside each grid
  const targets = d.querySelectorAll('.tool-card-link, .post-card, .section-head, .prose > h2, .prose > ul, .prose > .table-wrap, .faq details, .steps > li, .why > *, .side-list, .cat-strip, .related-guides');
  const seen = new WeakMap();
  targets.forEach(t => {
    const parent = t.parentElement, i = (seen.get(parent) || 0); seen.set(parent, i + 1);
    t.setAttribute('data-fx', '');
    t.style.setProperty('--d', `${Math.min(i % 8, 7) * 0.06}s`);
  });
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    const t = e.target; t.classList.add('fx-in'); io.unobserve(t);
    setTimeout(() => t.classList.add('fx-done'), 1100);
  }), { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
  targets.forEach(t => io.observe(t));

  // 3D tilt + glare on cards (mouse only)
  if (fine) {
    d.addEventListener('pointermove', e => {
      const c = e.target.closest && e.target.closest('.tool-card-link');
      if (!c) return;
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--ry', `${(x - 0.5) * 16}deg`);
      c.style.setProperty('--rx', `${(0.5 - y) * 14}deg`);
      c.style.setProperty('--gx', `${x * 100}%`);
      c.style.setProperty('--gy', `${y * 100}%`);
    }, { passive: true });
    d.addEventListener('pointerout', e => {
      const c = e.target.closest && e.target.closest('.tool-card-link');
      if (c && !c.contains(e.relatedTarget)) { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); }
    }, { passive: true });
  }

  // Cursor light + hero parallax + progress, batched per frame
  let mx = -999, my = -999, queued = false;
  const frame = () => {
    queued = false;
    if (spot) spot.style.cssText = `--mx:${mx}px;--my:${my}px`;
    if (stages.length && fine) {
      const px = (mx / innerWidth - 0.5), py = (my / innerHeight - 0.5);
      const tf = `translate3d(${px * -30}px, ${py * -20}px, 0) rotateY(${px * 8}deg) rotateX(${py * -6}deg)`;
      stages.forEach(s => { s.style.transform = tf; });
    }
    const h = d.documentElement.scrollHeight - innerHeight;
    bar.style.setProperty('--p', h > 0 ? (scrollY / h).toFixed(4) : 0);
  };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };
  if (fine) addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; ask(); }, { passive: true });
  addEventListener('scroll', ask, { passive: true });
  ask();

  // Main result pops in 3D when its value changes
  let last = '', lastT = 0;
  new MutationObserver(() => {
    const m = d.querySelector('.tool-app .result.main');
    if (!m) return;
    const v = m.textContent, now = Date.now();
    if (v === last) return;
    last = v;
    if (now - lastT < 350) return;
    lastT = now;
    m.classList.remove('fx-pop'); void m.offsetWidth; m.classList.add('fx-pop');
  }).observe(d.querySelector('.tool-app') || body, { childList: true, subtree: true, characterData: true });
})();
