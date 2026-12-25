// Finds content that is wider than a phone screen. The body never scrolls sideways, so anything wider is simply cut off.
// On localhost load /__test/phone-width.js, then:
//   await phoneWidth()                       every page in the sitemap
//   await phoneWidth(['/blog/hex-to-rgb'])   only these pages
//   await phoneWidth(null, { part: 0, of: 2 })   half of them (run part 1 in a second tab at the same time)
(function () {
  // Entrance animations tilt and move cards; measure the resting layout only.
  const STILL = '*,*::before,*::after{transform:none!important;perspective:none!important;animation:none!important;transition:none!important}';
  const pause = ms => new Promise(r => setTimeout(r, ms));
  window.phoneWidth = async (urls, { width = 375, workers = 6, part = 0, of = 1 } = {}) => {
    if (!urls) urls = [...(await (await fetch('/sitemap.xml')).text()).matchAll(/<loc>https:\/\/[^/<]+([^<]*)<\/loc>/g)].map(m => m[1] || '/');
    urls = urls.filter((_, i) => i % of === part);
    const bad = []; let next = 0;
    const worker = async () => {
      const f = document.createElement('iframe'); f.style.cssText = `position:fixed;left:0;top:0;width:${width}px;height:740px;opacity:0;pointer-events:none`; document.body.appendChild(f);
      while (next < urls.length) {
        const u = urls[next++]; f.src = u + '?phone=' + Date.now();
        await Promise.race([new Promise(r => { f.onload = r; }), pause(8000)]);
        try {
          const d = f.contentDocument, W = f.contentWindow, st = d.createElement('style'); st.textContent = STILL; d.head.appendChild(st);
          for (let i = 0; i < 20 && d.querySelector('.tool-loading'); i++) await pause(50);
          await pause(150);
          const vw = d.documentElement.clientWidth, right = e => e.getBoundingClientRect().right;
          const out = [...d.querySelectorAll('main *')].filter(e => {
            if (!e.getBoundingClientRect().width || right(e) <= vw + 1 || /\bfx-/.test(e.getAttribute('class') || '')) return false;
            for (let p = e.parentElement; p && p !== d.body; p = p.parentElement) if (/auto|scroll|hidden|clip/.test(W.getComputedStyle(p).overflowX)) return false;
            return true;
          });
          if (out.length) {
            const worst = out.reduce((a, e) => right(e) > right(a) ? e : a), inner = out.filter(e => !out.some(x => x !== e && e.contains(x))).slice(0, 2);
            bad.push(`${u} +${Math.round(right(worst) - vw)}px  ${inner.map(e => `${e.tagName.toLowerCase()}.${(e.getAttribute('class') || '').split(' ').slice(0, 2).join('.')} "${(e.innerText || e.value || '').replace(/\s+/g, ' ').slice(0, 34)}"`).join('  /  ')}`);
          }
        } catch (e) { bad.push(u + ' could not be checked: ' + e.message); }
      }
      f.remove();
    };
    const t0 = performance.now(); await Promise.all(Array.from({ length: workers }, worker));
    return { pages: urls.length, seconds: Math.round((performance.now() - t0) / 1000), tooWide: bad.length, list: bad.sort() };
  };
  'phone width ready';
})();
