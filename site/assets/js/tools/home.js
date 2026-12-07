(function () {
  const { fmt } = UI;
  // Cost ranges are US national averages (installed, labour + materials) gathered from 2024–2025 cost guides
  // (Angi / HomeAdvisor, This Old House, HomeGuide, Fixr). Local prices can be 20–30% higher or lower.
  const FT = 0.3048, SQFT = 10.7639;
  const unitField = { id: 'sys', label: 'Units', type: 'seg', value: 'ft', options: [['ft', 'Feet'], ['m', 'Metres']], full: true };
  const ft = (v, x) => v.sys === 'm' ? x / FT : x;
  const money = n => '$' + fmt(Math.round(n / 10) * 10, 0);
  const range = (lo, hi) => `${money(lo)} – ${money(hi)}`;
  const area = (sqft, sys) => sys === 'm' ? `${fmt(sqft / SQFT, 0)} m²` : `${fmt(sqft, 0)} sq ft`;
  const table = (head, rows) => `<div class="table-wrap mt"><table class="table"><thead><tr>${head.map((h, i) => `<th${i ? ' class="num"' : ''}>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr${r.on ? ' style="font-weight:700"' : ''}>${r.c.map((c, i) => `<td${i ? ' class="num"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  // Sum [label, lo, hi] items into results + a breakdown table.
  function costOut(items, extra = {}) {
    const lo = items.reduce((s, x) => s + x[1], 0), hi = items.reduce((s, x) => s + x[2], 0);
    const rows = items.map(x => ({ c: [x[0], range(x[1], x[2])] })).concat([{ on: true, c: ['Total', range(lo, hi)] }]);
    return { lo, hi, mid: (lo + hi) / 2, html: table(['Item', 'Estimated cost'], rows) + (extra.html || '') };
  }

  // ---------- Crawl space encapsulation ----------
  const LINER = [['6', '6–10 mil polyethylene (basic)', 1.5, 2.5, 0.1, 0.2], ['12', '12–15 mil reinforced liner (most common)', 2, 3.5, 0.25, 0.4], ['20', '20 mil heavy-duty liner (best for storage / foot traffic)', 2.75, 4.5, 0.5, 0.7]];
  Tools.define('crawl-space-encapsulation-cost-calculator', root => {
    UI.calc(root, {
      fields: [unitField, { id: 'l', label: 'Crawl space length', type: 'number', value: 50 }, { id: 'w', label: 'Crawl space width', type: 'number', value: 30 },
        { id: 'h', label: 'Wall height', type: 'number', value: 3, hint: 'From the ground to the top of the foundation wall' },
        { id: 'liner', label: 'Vapor barrier', type: 'select', value: '12', full: true, options: LINER.map(x => [x[0], x[1]]) },
        { id: 'cond', label: 'Current condition', type: 'select', value: 'damp', full: true, options: [['dry', 'Dry — just needs sealing'], ['damp', 'Damp — musty smell, some condensation'], ['wet', 'Wet — standing water or regular flooding']] },
        { id: 'dehu', label: 'Crawl space dehumidifier', type: 'checkbox', value: true }, { id: 'ins', label: 'Insulate the walls (rigid foam)', type: 'checkbox', value: false },
        { id: 'clean', label: 'Remove old insulation and debris', type: 'checkbox', value: false }, { id: 'mold', label: 'Mold treatment', type: 'checkbox', value: false },
        { id: 'sump', label: 'Sump pump and drainage', type: 'checkbox', value: false }],
      compute(v) {
        if (!(v.l > 0) || !(v.w > 0)) return null;
        const L = ft(v, v.l), W = ft(v, v.w), H = ft(v, v.h || 0), floor = L * W, wall = 2 * (L + W) * H, cover = (floor + wall) * 1.1;
        const ln = LINER.find(x => x[0] === v.liner), wet = { dry: 1, damp: 1.1, wet: 1.25 }[v.cond];
        const items = [['Vapor barrier on floor and walls (installed)', cover * ln[2] * wet, cover * ln[3] * wet], ['Seal vents, rim joists and the access door', 300, 900]];
        if (v.dehu) items.push(['Crawl space dehumidifier (installed)', 1200, 3000]);
        if (v.ins) items.push(['Rigid foam wall insulation', wall * 1.5, wall * 3]);
        if (v.clean) items.push(['Remove old insulation and debris', floor * 1, floor * 2]);
        if (v.mold) items.push(['Mold treatment', 500, 2000]);
        if (v.sump || v.cond === 'wet') items.push([`Sump pump and drainage${v.sump ? '' : ' (recommended for a wet crawl space)'}`, 1000, 3000]);
        const o = costOut(items);
        return { results: [{ k: 'Estimated total cost', v: range(o.lo, o.hi), main: true, s: `typical: about ${money(o.mid)}` },
          { k: 'Per square foot of floor', v: `$${fmt(o.lo / floor, 2)} – $${fmt(o.hi / floor, 2)}`, s: area(floor, v.sys === 'm' ? 'm' : 'ft') + ' of floor' },
          { k: 'Liner area incl. walls + 10% overlap', v: area(cover, v.sys === 'm' ? 'm' : 'ft') },
          { k: 'DIY liner materials only', v: range(cover * ln[4], cover * ln[5] + 100), s: 'barrier plus seam tape, no labour' }],
          html: o.html, note: 'National average prices from 2024–2025 cost guides; your area may be 20–30% higher or lower. Tight access, piers, plumbing and heavy debris push prices up. Get 2–3 written quotes that list the liner thickness, how far it runs up the walls and whether a dehumidifier is included.' };
      },
    });
  });

  // ---------- Mold remediation ----------
  const MOLD_LOC = [['bath', 'Bathroom', 1, 500], ['base', 'Basement', 1, 500], ['crawl', 'Crawl space', 1.05, 500], ['attic', 'Attic', 1.15, 1000], ['wall', 'Inside walls', 1.2, 600], ['kitchen', 'Kitchen or other room', 1, 500], ['whole', 'Several rooms / whole house', 1.1, 3000]];
  Tools.define('mold-remediation-cost-calculator', root => {
    UI.calc(root, {
      fields: [unitField, { id: 'a', label: 'Moldy area', type: 'number', value: 50, hint: 'Square feet (or m²) of visible mold, including the stained edges' },
        { id: 'loc', label: 'Where is the mold?', type: 'select', value: 'base', options: MOLD_LOC.map(x => [x[0], x[1]]) },
        { id: 'sev', label: 'How bad is it?', type: 'select', value: 'mid', full: true, options: [['low', 'Surface mold on hard surfaces (can be cleaned)'], ['mid', 'Some porous material must be removed (drywall, carpet)'], ['high', 'Heavy growth — wood, insulation and drywall removed']] },
        { id: 'test', label: 'Professional mold inspection and testing', type: 'checkbox', value: false }, { id: 'hvac', label: 'Clean the HVAC ducts', type: 'checkbox', value: false },
        { id: 'rebuild', label: 'Replace removed drywall and insulation', type: 'checkbox', value: true }],
      compute(v) {
        if (!(v.a > 0)) return null;
        const sq = v.sys === 'm' ? v.a * SQFT : v.a, loc = MOLD_LOC.find(x => x[0] === v.loc), sev = { low: 0.8, mid: 1, high: 1.3 }[v.sev];
        const lo = Math.max(loc[3], sq * 10 * loc[2] * sev), hi = Math.max(loc[3] * 2, sq * 25 * loc[2] * sev);
        const items = [[`Mold removal — ${loc[1].toLowerCase()}`, lo, hi]];
        if (v.test) items.push(['Mold inspection and air testing', 300, 900]);
        if (v.hvac) items.push(['HVAC duct cleaning and treatment', 600, 2000]);
        if (v.rebuild && v.sev !== 'low') items.push(['Replace drywall and insulation', sq * 2.5, sq * 6]);
        const o = costOut(items);
        const small = sq < 10 ? '<div class="notice success mt">Under about 10 sq ft, the US EPA says you can usually clean mold yourself — scrub hard surfaces with detergent and water, wear gloves, goggles and an N95 mask, and fix the moisture source. Throw away moldy porous items such as ceiling tiles or carpet.</div>' : '';
        return { results: [{ k: 'Estimated total cost', v: range(o.lo, o.hi), main: true, s: `typical: about ${money(o.mid)}` },
          { k: 'Removal cost per sq ft', v: `$${fmt(lo / sq, 0)} – $${fmt(hi / sq, 0)}`, s: 'pros usually charge $10–$25 per sq ft' }, { k: 'Area', v: area(sq, v.sys === 'm' ? 'm' : 'ft') }],
          html: o.html + small, note: 'Mold comes back unless the moisture source is fixed — a leak, poor ventilation or a damp crawl space — so budget for that too. Prices are national averages from 2024–2025 cost guides. Homeowners insurance may cover mold from a sudden leak but rarely from long-term damp.' };
      },
    });
  });

  // ---------- Foundation repair ----------
  Tools.define('foundation-repair-cost-calculator', root => {
    UI.calc(root, {
      fields: [{ id: 'cracks', label: 'Cracks to seal (epoxy or polyurethane)', type: 'number', value: 2, min: 0 },
        { id: 'piers', label: 'Piers to lift a sinking foundation', type: 'number', value: 0, min: 0, hint: 'Typically one every 6–8 ft along the sinking section' },
        { id: 'wall', label: 'Length of bowing basement wall (ft)', type: 'number', value: 0, min: 0 },
        { id: 'fix', label: 'Bowing wall fix', type: 'select', value: 'cf', full: true, options: [['cf', 'Carbon fiber straps (walls bowed under 2 in)'], ['anchor', 'Wall anchors (more serious bowing)']], show: v => v.wall > 0 },
        { id: 'slab', label: 'Sunken slab to lift (sq ft)', type: 'number', value: 0, min: 0, hint: 'Mudjacking or foam lifting of a garage, patio or interior slab' },
        { id: 'eng', label: 'Structural engineer report', type: 'checkbox', value: true }],
      compute(v) {
        const n = x => Math.max(0, Math.round(x || 0));
        const items = [];
        if (n(v.cracks)) items.push([`Seal ${n(v.cracks)} crack${n(v.cracks) > 1 ? 's' : ''}`, 250 * n(v.cracks), 800 * n(v.cracks)]);
        if (n(v.piers)) items.push([`${n(v.piers)} foundation pier${n(v.piers) > 1 ? 's' : ''}`, 1000 * n(v.piers), 3000 * n(v.piers)]);
        if (v.wall > 0) {
          const cf = v.fix !== 'anchor', k = Math.max(1, Math.ceil(v.wall / (cf ? 5 : 6)));
          items.push([`${k} ${cf ? 'carbon fiber strap' : 'wall anchor'}${k > 1 ? 's' : ''} for ${fmt(v.wall, 0)} ft of wall`, k * (cf ? 350 : 500), k * (cf ? 1000 : 1500)]);
        }
        if (v.slab > 0) items.push([`Lift ${fmt(v.slab, 0)} sq ft of slab`, Math.max(500, v.slab * 3), Math.max(1500, v.slab * 6)]);
        if (!items.length) return '<div class="notice">Enter at least one repair — cracks, piers, a bowing wall or a sunken slab.</div>';
        if (v.eng) items.push(['Structural engineer inspection and report', 300, 1000]);
        const o = costOut(items);
        return { results: [{ k: 'Estimated total cost', v: range(o.lo, o.hi), main: true, s: `typical: about ${money(o.mid)}` },
          { k: 'National average repair', v: 'about $5,000', s: 'most jobs fall between $2,200 and $8,100' }],
          html: o.html + (n(v.piers) > 10 || o.hi > 30000 ? '<div class="notice warn mt">This is a major repair. Get an independent structural engineer to confirm what is needed before signing a contractor’s plan — repair companies sometimes recommend more piers than an engineer would.</div>' : ''),
          note: 'National average prices from 2024–2025 cost guides. Soil, access, permits and foundation type change the price a lot. Hairline cracks under 1/8 in that are not growing are usually cosmetic; wide, stair-step, or growing cracks, sticking doors and sloping floors are the signs to call a pro.' };
      },
    });
  });

  // ---------- Vapor barrier ----------
  const ROLLS = [['10', '10 ft × 100 ft', 10, 100], ['12', '12 ft × 100 ft', 12, 100], ['20', '20 ft × 100 ft', 20, 100], ['12x50', '12 ft × 50 ft', 12, 50]];
  const MIL = [['6', '6 mil', 0.08, 0.15], ['10', '10 mil', 0.15, 0.3], ['12', '12 mil', 0.25, 0.4], ['15', '15 mil', 0.35, 0.55], ['20', '20 mil', 0.5, 0.7]];
  Tools.define('vapor-barrier-calculator', root => {
    UI.calc(root, {
      fields: [{ id: 'mode', label: 'Where', type: 'seg', value: 'crawl', options: [['crawl', 'Crawl space'], ['slab', 'Under a concrete slab']], full: true },
        unitField, { id: 'l', label: 'Length', type: 'number', value: 40 }, { id: 'w', label: 'Width', type: 'number', value: 28 },
        { id: 'h', label: 'Run up the walls', type: 'number', value: 2, hint: 'Full encapsulation covers the whole wall; a basic ground cover goes up 6–12 in (0.5–1 ft)', show: v => v.mode === 'crawl' },
        { id: 'lap', label: 'Seam overlap (inches)', type: 'number', value: 12, hint: 'At least 6 in under slabs; 12 in is standard in crawl spaces' },
        { id: 'waste', label: 'Extra for piers, cuts and waste (%)', type: 'number', value: 10, min: 0, max: 50 },
        { id: 'roll', label: 'Roll size', type: 'select', value: '12', options: ROLLS.map(r => [r[0], r[1]]) }, { id: 'mil', label: 'Thickness', type: 'select', value: '12', options: MIL.map(m => [m[0], m[1]]) }],
      compute(v) {
        if (!(v.l > 0) || !(v.w > 0)) return null;
        const L = ft(v, v.l), W = ft(v, v.w), H = v.mode === 'crawl' ? ft(v, v.h || 0) : 0, lap = Math.max(0, v.lap || 0) / 12;
        const r = ROLLS.find(x => x[0] === v.roll), m = MIL.find(x => x[0] === v.mil), per = 2 * (L + W);
        const run = Math.max(L, W), across = Math.min(L, W) + 2 * H, strips = Math.ceil(across / Math.max(1, r[2] - lap));
        const floor = L * W, wall = per * H, base = floor + wall, total = Math.max(base * (1 + (v.waste || 0) / 100), strips * (run + 2 * H));
        const rolls = Math.ceil(total / (r[2] * r[3])), seams = (strips - 1) * (run + 2 * H), tape = Math.ceil((seams + (H > 0 ? 0 : per)) * 1.1 / 180);
        const res = [{ k: 'Vapor barrier needed', v: area(total, v.sys), main: true, s: `${strips} strip${strips > 1 ? 's' : ''} of ${v.sys === 'm' ? fmt((run + 2 * H) * FT, 1) + ' m' : fmt(run + 2 * H, 0) + ' ft'} laid along the long side` },
          { k: 'Rolls to buy', v: `${rolls} × ${r[1]}`, s: `${fmt(r[2] * r[3], 0)} sq ft per roll` },
          { k: 'Seam tape', v: `${Math.max(1, tape)} roll${tape > 1 ? 's' : ''}`, s: `about ${fmt(seams, 0)} ft of seams (180 ft rolls)` },
          { k: `Material cost (${m[1]})`, v: range(total * m[2], total * m[3]), s: 'barrier only, US average prices' }];
        if (H > 0) res.push({ k: 'Wall attachment', v: v.sys === 'm' ? `${fmt(per * FT, 1)} m` : `${fmt(per, 0)} ft`, s: 'butyl tape and termination bar along the walls' });
        return { results: res, html: table(['Area', v.sys === 'm' ? 'm²' : 'sq ft'], [{ c: ['Floor', fmt(v.sys === 'm' ? floor / SQFT : floor, 0)] }, { c: ['Walls', fmt(v.sys === 'm' ? wall / SQFT : wall, 0)] }, { on: true, c: ['To buy (with overlaps and waste)', fmt(v.sys === 'm' ? total / SQFT : total, 0)] }]),
          note: v.mode === 'slab' ? 'Under slabs, building codes call for at least a 6 mil (10 mil is common, and ASTM E1745 Class A products are 15 mil) barrier with seams lapped at least 6 in and taped. Turn it up at the edges and seal around pipes.' : 'In a crawl space, lay strips along the longest side, lap seams 12 in and tape them, and run the liner up the walls (and around piers) before fastening it. Thicker liners (12–20 mil) survive foot traffic and storage much better than 6 mil plastic.' };
      },
    });
  });
})();
