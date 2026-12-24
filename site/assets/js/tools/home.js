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
        { id: 'clean', label: 'Remove old insulation and debris', type: 'checkbox', value: false }, { id: 'mold', label: 'Mold remediation', type: 'checkbox', value: false },
        { id: 'sump', label: 'Sump pump and drainage', type: 'checkbox', value: false }],
      compute(v) {
        if (!(v.l > 0) || !(v.w > 0)) return null;
        const L = ft(v, v.l), W = ft(v, v.w), H = ft(v, v.h || 0), floor = L * W, wall = 2 * (L + W) * H, cover = (floor + wall) * 1.1;
        const ln = LINER.find(x => x[0] === v.liner), wet = { dry: 1, damp: 1.1, wet: 1.25 }[v.cond];
        const items = [['Vapor barrier on floor and walls (installed)', cover * ln[2] * wet, cover * ln[3] * wet], ['Seal vents, rim joists and the access door', 300, 900]];
        if (v.dehu) items.push(['Crawl space dehumidifier (installed)', 1200, 3000]);
        if (v.ins) items.push(['Rigid foam wall insulation', wall * 1.5, wall * 3]);
        if (v.clean) items.push(['Remove old insulation and debris', floor * 1, floor * 2]);
        if (v.mold) items.push(['Mold remediation', 1500, 4000]);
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
          items.push([`${k} ${cf ? 'carbon fiber strap' : 'wall anchor'}${k > 1 ? 's' : ''} for ${fmt(v.wall, 0)} ft of wall`, k * (cf ? 350 : 400), k * (cf ? 1000 : 700)]);
        }
        if (v.slab > 0) items.push([`Lift ${fmt(v.slab, 0)} sq ft of slab`, Math.max(500, v.slab * 3), Math.max(1500, v.slab * 6)]);
        if (!items.length) return '<div class="notice">Enter at least one repair — cracks, piers, a bowing wall or a sunken slab.</div>';
        if (v.eng) items.push(['Structural engineer inspection and report', 300, 1000]);
        const o = costOut(items);
        return { results: [{ k: 'Estimated total cost', v: range(o.lo, o.hi), main: true, s: `typical: about ${money(o.mid)}` },
          { k: 'National average repair', v: 'about $5,100', s: 'most jobs fall between $2,200 and $8,100' }],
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

  // ---------- Basement waterproofing ----------
  // [id, label, low $, high $, unit] — unit 'wall' = per sq ft of wall treated, 'lf' = per linear ft of wall.
  const BW = [['seal', 'Interior sealant or waterproof coating (dampness only)', 3, 9, 'wall'], ['drain', 'Interior drainage system (drain tile + sump)', 40, 100, 'lf'], ['ext', 'Exterior excavation and membrane', 70, 150, 'lf']];
  Tools.define('basement-waterproofing-cost-calculator', root => {
    UI.calc(root, {
      fields: [unitField, { id: 'l', label: 'Basement length', type: 'number', value: 40 }, { id: 'w', label: 'Basement width', type: 'number', value: 30 },
        { id: 'h', label: 'Wall height', type: 'number', value: 8 },
        { id: 'share', label: 'Walls that leak or are damp', type: 'select', value: '50', options: [['25', 'One wall (about 25%)'], ['50', 'Two walls (about 50%)'], ['75', 'Three walls (about 75%)'], ['100', 'All walls']] },
        { id: 'm', label: 'Method', type: 'select', value: 'drain', full: true, options: BW.map(x => [x[0], x[1]]) },
        { id: 'cracks', label: 'Wall cracks to inject', type: 'number', value: 1, min: 0 },
        { id: 'sump', label: 'Add a sump pump (needed for an interior drain unless you have one)', type: 'checkbox', value: true, show: v => v.m === 'drain' },
        { id: 'dehu', label: 'Whole-basement dehumidifier', type: 'checkbox', value: false },
        { id: 'grade', label: 'Downspout extensions and regrading near the house', type: 'checkbox', value: false }],
      compute(v) {
        if (!(v.l > 0) || !(v.w > 0)) return null;
        const L = ft(v, v.l), W = ft(v, v.w), H = ft(v, v.h || 8), share = (+v.share || 100) / 100;
        const lf = 2 * (L + W) * share, wall = lf * H, m = BW.find(x => x[0] === v.m), qty = m[4] === 'wall' ? wall : lf;
        const len = v.sys === 'm' ? `${fmt(lf * FT, 0)} m` : `${fmt(lf, 0)} ft`;
        const items = [[`${m[1].replace(/ \(.*\)$/, '')} — ${m[4] === 'wall' ? area(wall, v.sys) + ' of wall' : len + ' of wall'}`, Math.max(500, qty * m[2]), Math.max(1200, qty * m[3])]];
        const c = Math.max(0, Math.round(v.cracks || 0));
        if (c) items.push([`Inject ${c} crack${c > 1 ? 's' : ''}`, 250 * c, 800 * c]);
        if (v.m === 'drain' && v.sump) items.push(['Sump pit and pump (installed)', 1000, 2500]);
        if (v.dehu) items.push(['Whole-basement dehumidifier (installed)', 1200, 2800]);
        if (v.grade) items.push(['Downspout extensions and regrading', 1000, 5000]);
        const o = costOut(items);
        return { results: [{ k: 'Estimated total cost', v: range(o.lo, o.hi), main: true, s: `typical: about ${money(o.mid)}` },
          { k: m[4] === 'wall' ? 'Price per sq ft of wall' : 'Price per linear foot', v: `$${m[2]} – $${m[3]}`, s: m[1] },
          { k: 'Wall treated', v: len, s: area(wall, v.sys) + ' of wall surface' }],
          html: o.html + (v.m === 'seal' ? '<div class="notice warn mt">Sealants and waterproof paint only stop dampness that wicks through the wall. If water runs in or pools on the floor after rain, it is coming in under pressure and needs a drainage system or exterior waterproofing.</div>' : ''),
          note: 'National average prices from 2024–2025 cost guides; your area may be 20–30% higher or lower. Interior drainage is the most common fix for water at the base of the walls; exterior excavation costs the most but stops water before it reaches the wall. Fix gutters and the slope of the ground first — they cause many wet basements and cost little.' };
      },
    });
  });

  // ---------- French drain ----------
  const FD = [['yard', 'Yard or lawn (exterior)', 10, 35], ['found', 'Along the foundation (exterior footing drain)', 30, 90], ['base', 'Inside the basement (interior drain)', 40, 100]];
  Tools.define('french-drain-cost-calculator', root => {
    UI.calc(root, {
      fields: [{ id: 'loc', label: 'Where is the drain going?', type: 'select', value: 'yard', full: true, options: FD.map(x => [x[0], x[1]]) },
        { id: 'len', label: 'Drain length (ft)', type: 'number', value: 50 },
        { id: 'd', label: 'Trench depth (in)', type: 'number', value: 18, hint: 'Most yard drains are 18–24 in deep' },
        { id: 'w', label: 'Trench width (in)', type: 'number', value: 12, hint: '6 in for a narrow drain, 12 in is typical' },
        { id: 'top', label: 'Leave room on top for soil or sod (in)', type: 'number', value: 4, min: 0 },
        { id: 'dry', label: 'Dry well or pop-up emitter at the outlet', type: 'checkbox', value: false },
        { id: 'hard', label: 'Cut through concrete, pavers or a driveway', type: 'checkbox', value: false }],
      compute(v) {
        if (!(v.len > 0) || !(v.d > 0) || !(v.w > 0)) return null;
        const L = v.len, D = v.d / 12, W = v.w / 12, top = Math.min(D, Math.max(0, (v.top || 0) / 12)), loc = FD.find(x => x[0] === v.loc);
        const pipe = Math.PI * (2 / 12) ** 2 * L, gravel = Math.max(0, L * W * (D - top) - pipe) / 27, tons = gravel * 1.4;
        const fabric = L * (2 * D + 2 * W), sections = Math.ceil(L / 10);
        const items = [[`${loc[1]} — ${fmt(L, 0)} ft installed`, Math.max(800, L * loc[2]), Math.max(1500, L * loc[3])]];
        if (v.dry) items.push(['Dry well or pop-up emitter', 300, 1500]);
        if (v.hard) items.push(['Cut and patch concrete or pavers', L * 8, L * 20]);
        const o = costOut(items);
        const mat = [['Washed drain rock (3/4–1½ in)', `${fmt(gravel, 2)} cu yd ≈ ${fmt(tons, 1)} tons`, range(tons * 35, tons * 75)],
          ['Perforated pipe, 4 in', `${fmt(L, 0)} ft (${sections} × 10 ft rigid or a 100 ft coil)`, range(L * 1, L * 3)],
          ['Filter fabric (wrap the trench)', `${fmt(fabric, 0)} sq ft`, range(fabric * 0.15, fabric * 0.4)]];
        const drop = L / 8;
        return { results: [{ k: 'Estimated cost, installed', v: range(o.lo, o.hi), main: true, s: `typical: about ${money(o.mid)}` },
          { k: 'Gravel needed', v: `${fmt(gravel, 2)} cu yd`, s: `about ${fmt(tons, 1)} tons` },
          { k: 'DIY materials', v: range(tons * 35 + L * 1 + fabric * 0.15, tons * 75 + L * 3 + fabric * 0.4), s: 'rock, pipe and fabric; no tool rental' },
          { k: 'Minimum fall over the run', v: `${fmt(drop, 1)} in`, s: '1% slope (1 in every 8 ft)' }],
          html: o.html + `<div class="table-wrap mt"><table class="table"><thead><tr><th>Material</th><th class="num">Amount</th><th class="num">Cost</th></tr></thead><tbody>${mat.map(r => `<tr><td>${r[0]}</td><td class="num">${r[1]}</td><td class="num">${r[2]}</td></tr>`).join('')}</tbody></table></div>`,
          note: 'Installed prices are national averages from 2024–2025 cost guides. The drain must slope at least 1% toward a free outlet — the street, a lower part of the yard, a dry well or a pop-up emitter. Call 811 before digging so buried lines are marked, and check whether your town needs a permit to discharge water.' };
      },
    });
  });

  // ---------- Sump pump installation ----------
  const PUMPS = [['ped', 'Pedestal pump', 60, 200], ['s13', 'Submersible, 1/3 hp', 120, 250], ['s12', 'Submersible, 1/2 hp', 150, 350], ['s34', 'Submersible, 3/4 hp', 250, 500]];
  Tools.define('sump-pump-installation-cost-calculator', root => {
    UI.calc(root, {
      fields: [{ id: 'job', label: 'Job', type: 'seg', value: 'new', full: true, options: [['new', 'New sump pit and pump'], ['rep', 'Replace an existing pump']] },
        { id: 'floor', label: 'Floor', type: 'select', value: 'conc', options: [['conc', 'Concrete basement floor'], ['dirt', 'Dirt or gravel crawl space']], show: v => v.job === 'new' },
        { id: 'pump', label: 'Pump', type: 'select', value: 's13', options: PUMPS.map(p => [p[0], p[1]]) },
        { id: 'lift', label: 'Lift height (ft)', type: 'number', value: 8, hint: 'From the bottom of the pit to where the pipe leaves the house' },
        { id: 'run', label: 'Discharge pipe length outside (ft)', type: 'number', value: 10, min: 0 },
        { id: 'batt', label: 'Battery backup pump', type: 'checkbox', value: false }, { id: 'water', label: 'Water-powered backup (needs city water)', type: 'checkbox', value: false },
        { id: 'elec', label: 'New dedicated GFCI outlet', type: 'checkbox', value: false }],
      compute(v) {
        const p = PUMPS.find(x => x[0] === v.pump), lift = Math.max(0, v.lift || 0);
        const items = [[p[1] + ' (unit)', p[2], p[3]]];
        if (v.job === 'new') items.push([v.floor === 'dirt' ? 'Dig pit, liner and gravel' : 'Cut concrete, dig pit, liner, gravel and patch', v.floor === 'dirt' ? 400 : 800, v.floor === 'dirt' ? 1000 : 2000]);
        items.push(['Labour to install and connect', v.job === 'new' ? 200 : 150, v.job === 'new' ? 500 : 450]);
        const extra = Math.max(0, (v.run || 0) - 10);
        items.push([`Check valve and discharge line${extra ? ` (+${fmt(extra, 0)} ft)` : ''}`, 100 + extra * 6, 300 + extra * 15]);
        if (v.batt) items.push(['Battery backup pump and alarm', 400, 1200]);
        if (v.water) items.push(['Water-powered backup pump', 350, 900]);
        if (v.elec) items.push(['Dedicated GFCI outlet (electrician)', 150, 400]);
        const o = costOut(items);
        const hp = lift <= 10 ? '1/3 hp' : lift <= 15 ? '1/2 hp' : lift <= 25 ? '3/4 hp' : '1 hp or a high-lift pump';
        const small = lift > 10 && v.pump === 's13' || lift > 15 && v.pump === 's12' || v.pump === 'ped' && lift > 10;
        return { results: [{ k: 'Estimated total cost', v: range(o.lo, o.hi), main: true, s: `typical: about ${money(o.mid)}` },
          { k: 'Pump size for this lift', v: hp, s: `${fmt(lift, 0)} ft of vertical lift` }],
          html: o.html + (small ? `<div class="notice warn mt">For a ${fmt(lift, 0)} ft lift, a ${hp} pump is the safer choice — a smaller pump moves much less water at that height.</div>` : ''),
          note: 'National average prices from 2024–2025 cost guides. Submersible pumps are quieter and last longer than pedestal pumps; most homes need 1/3 hp. A battery backup is worth it if your power goes out in storms — which is exactly when the pump is needed. Discharge water at least 10–20 ft from the house, never into the sewer where that is not allowed.' };
      },
    });
  });

  // ---------- Radon mitigation ----------
  Tools.define('radon-mitigation-cost-calculator', root => {
    UI.calc(root, {
      fields: [{ id: 'u', label: 'Radon test result units', type: 'seg', value: 'pci', options: [['pci', 'pCi/L (US)'], ['bq', 'Bq/m³']], full: true },
        { id: 'lvl', label: 'Radon level', type: 'number', value: 6 },
        { id: 'fdn', label: 'Foundation', type: 'select', value: 'base', full: true, options: [['base', 'Basement or slab on grade'], ['crawl', 'Crawl space with a dirt floor'], ['mix', 'Mixed (basement plus a crawl space or a second slab)']] },
        { id: 'size', label: 'Footprint of the house (sq ft)', type: 'number', value: 1500, hint: 'Ground-floor area; over about 2,000 sq ft often needs a second suction point' },
        { id: 'route', label: 'Pipe route', type: 'select', value: 'ext', full: true, options: [['ext', 'Outside wall or through the garage'], ['int', 'Up through the house to the attic (hidden)']] },
        { id: 'seal', label: 'Seal cracks, sump lid and floor joints', type: 'checkbox', value: true }, { id: 'test', label: 'Follow-up radon test', type: 'checkbox', value: true },
        { id: 'kwh', label: 'Electricity price ($ per kWh)', type: 'number', value: 0.17, step: 0.01 }],
      compute(v) {
        if (!(v.lvl >= 0) || !(v.size > 0)) return null;
        const pci = v.u === 'bq' ? v.lvl / 37 : v.lvl, items = [];
        if (v.fdn === 'crawl') items.push(['Sub-membrane depressurization (system)', 800, 1500], [`Sealed crawl space membrane — ${fmt(v.size, 0)} sq ft`, v.size * 1, v.size * 2.5]);
        else items.push(['Sub-slab depressurization system (fan, pipe, one suction point)', 900, 2000]);
        if (v.fdn === 'mix' || v.size > 2000) items.push(['Extra suction point', 300, 800]);
        if (v.fdn === 'mix') items.push(['Crawl space membrane for the mixed area', 500, 1500]);
        if (v.route === 'int') items.push(['Interior route through floors to the attic', 200, 700]);
        if (v.seal) items.push(['Seal cracks, sump lid and joints', 100, 500]);
        if (v.test) items.push(['Follow-up radon test', 15, 150]);
        const o = costOut(items), rate = v.kwh > 0 ? v.kwh : 0.17, run = [438 * rate, 876 * rate];
        const verdict = pci >= 4 ? ['Fix it', 'At or above the EPA action level of 4 pCi/L'] : pci >= 2 ? ['Consider fixing', 'Between 2 and 4 pCi/L the EPA suggests considering mitigation'] : ['Low', 'Below 2 pCi/L; retest every few years'];
        return { results: [{ k: 'Estimated mitigation cost', v: range(o.lo, o.hi), main: true, s: `typical: about ${money(o.mid)}` },
          { k: 'Your level', v: `${fmt(pci, 1)} pCi/L`, s: `${fmt(pci * 37, 0)} Bq/m³ — ${verdict[0]}: ${verdict[1]}` },
          { k: 'Fan running cost', v: `$${fmt(run[0], 0)} – $${fmt(run[1], 0)} a year`, s: '50–100 W fan running 24/7' }],
          html: o.html + (pci >= 4 ? '<div class="notice warn mt">Radon is the leading cause of lung cancer in non-smokers. At this level, the US EPA recommends fixing your home. A sub-slab system usually cuts radon by up to 99%.</div>' : ''),
          note: 'National average prices from 2024–2025 cost guides; most single-family homes pay $800–$2,500. Hire a certified radon mitigator (NRPP or NRSB in the US), and retest after the system has run for at least 24 hours, then every two years. The WHO reference level is lower than the EPA’s: 100 Bq/m³ (about 2.7 pCi/L).' };
      },
    });
  });

  // ---------- Gutters ----------
  // [id, label, gutter $/ft low, high, downspout $/ft low, high]
  const GUT = [['vinyl', 'Vinyl', 4, 8, 5, 9], ['alu', 'Aluminum, seamless', 8, 14, 7, 12], ['steel', 'Galvanized steel', 9, 18, 9, 15], ['zinc', 'Zinc', 20, 35, 16, 28], ['copper', 'Copper', 25, 40, 18, 30]];
  Tools.define('gutter-cost-calculator', root => {
    UI.calc(root, {
      fields: [unitField, { id: 'len', label: 'Total gutter length', type: 'number', value: 150, hint: 'Usually the length of every roof edge that drips — about the house perimeter for a hip roof' },
        { id: 'st', label: 'Stories', type: 'seg', value: '1', options: [['1', '1'], ['2', '2'], ['3', '3']] },
        { id: 'mat', label: 'Material', type: 'select', value: 'alu', options: GUT.map(g => [g[0], g[1]]) },
        { id: 'sz', label: 'Gutter size', type: 'seg', value: '5', options: [['5', '5 in'], ['6', '6 in (large or steep roofs)']], full: true },
        { id: 'guard', label: 'Gutter guards', type: 'select', value: 'none', options: [['none', 'None'], ['screen', 'Screen or foam guards'], ['mesh', 'Micro-mesh guards']] },
        { id: 'old', label: 'Remove and haul away old gutters', type: 'checkbox', value: true }],
      compute(v) {
        if (!(v.len > 0)) return null;
        const L = ft(v, v.len), st = +v.st || 1, g = GUT.find(x => x[0] === v.mat), mult = [1, 1, 1.15, 1.3][st] * (v.sz === '6' ? 1.15 : 1);
        const spouts = Math.max(2, Math.ceil(L / 35)), spoutFt = spouts * 10 * st;
        const items = [[`${g[1]} gutters, ${v.sz} in — ${v.sys === 'm' ? fmt(L * FT, 0) + ' m' : fmt(L, 0) + ' ft'}`, L * g[2] * mult, L * g[3] * mult],
          [`${spouts} downspouts (${fmt(spoutFt, 0)} ft)`, spoutFt * g[4], spoutFt * g[5]]];
        if (v.guard === 'screen') items.push(['Screen or foam gutter guards', L * 2, L * 5]);
        if (v.guard === 'mesh') items.push(['Micro-mesh gutter guards', L * 8, L * 20]);
        if (v.old) items.push(['Remove old gutters', L * 1, L * 2]);
        const o = costOut(items);
        return { results: [{ k: 'Estimated total cost', v: range(o.lo, o.hi), main: true, s: `typical: about ${money(o.mid)}` },
          { k: 'Per foot, installed', v: `$${fmt(o.lo / L, 0)} – $${fmt(o.hi / L, 0)}`, s: 'including downspouts and extras' },
          { k: 'Downspouts', v: `${spouts}`, s: 'about one per 35 ft of gutter, at least two' }],
          html: o.html, note: 'National average prices from 2024–2025 cost guides; your area may be 20–30% higher or lower. Seamless aluminum is the most common choice: fewer joints means fewer leaks. Six-inch gutters handle about 40% more water and suit large, steep or metal roofs. Gutters should slope about ¼ in per 10 ft toward each downspout.' };
      },
    });
  });

  // ---------- Roof replacement ----------
  // [id, label, $ per square installed low, high, life]
  const ROOF = [['3tab', '3-tab asphalt shingles', 350, 550, '15–20 years'], ['arch', 'Architectural asphalt shingles (most common)', 400, 650, '25–30 years'],
    ['ribbed', 'Ribbed or corrugated metal', 600, 1000, '30–45 years'], ['seam', 'Standing-seam metal', 900, 1600, '40–70 years'], ['shake', 'Cedar shakes', 650, 1100, '25–35 years'],
    ['conc', 'Concrete tile', 700, 1200, '40–50 years'], ['clay', 'Clay tile', 1000, 2000, '50–100 years'], ['slate', 'Natural slate', 1500, 3000, '75–150 years']];
  const PITCH = [['flat', 'Flat or very low (under 3/12)', 1.0, 1], ['4', 'Low, 3/12 – 5/12', 1.06, 1], ['6', 'Medium, 6/12 – 7/12 (most homes)', 1.15, 1], ['8', 'Steep, 8/12 – 9/12', 1.25, 1.15], ['10', 'Very steep, 10/12 – 12/12', 1.38, 1.3]];
  Tools.define('roof-replacement-cost-calculator', root => {
    UI.calc(root, {
      fields: [unitField, { id: 'fp', label: 'House footprint (ground floor area)', type: 'number', value: 1800, hint: 'Include an attached garage and covered porch if the same roof covers them' },
        { id: 'pitch', label: 'Roof pitch', type: 'select', value: '6', full: true, options: PITCH.map(p => [p[0], p[1]]) },
        { id: 'mat', label: 'New roofing material', type: 'select', value: 'arch', full: true, options: ROOF.map(r => [r[0], r[1]]) },
        { id: 'st', label: 'Stories', type: 'seg', value: '1', options: [['1', '1'], ['2', '2'], ['3', '3+']] },
        { id: 'layers', label: 'Old layers to tear off', type: 'seg', value: '1', options: [['0', 'None'], ['1', '1'], ['2', '2']] },
        { id: 'deck', label: 'Rotten decking to replace', type: 'seg', value: '10', full: true, options: [['0', 'None'], ['10', 'Some (10%)'], ['25', 'A lot (25%)'], ['50', 'Half or more']] },
        { id: 'chim', label: 'Chimney or skylight flashing', type: 'checkbox', value: false }],
      compute(v) {
        if (!(v.fp > 0)) return null;
        const fp = v.sys === 'm' ? v.fp * SQFT : v.fp, p = PITCH.find(x => x[0] === v.pitch), m = ROOF.find(x => x[0] === v.mat);
        const roofArea = fp * p[2] * 1.1, sq = roofArea / 100 * 1.1, lab = p[3] * [1, 1, 1.1, 1.2][+v.st];
        const items = [[`${m[1]} — ${fmt(sq, 1)} squares`, sq * m[2] * lab, sq * m[3] * lab]];
        if (+v.layers) items.push([`Tear off ${v.layers} old layer${v.layers === '2' ? 's' : ''} and disposal`, sq * 75 * +v.layers, sq * 150 * +v.layers]);
        if (+v.deck) { const s = roofArea * +v.deck / 100; items.push([`Replace decking (${area(s, v.sys)})`, s * 2.5, s * 4]); }
        if (v.chim) items.push(['Chimney or skylight flashing', 300, 1000]);
        items.push(['Permit', 150, 500]);
        const o = costOut(items);
        const res = [{ k: 'Estimated total cost', v: range(o.lo, o.hi), main: true, s: `typical: about ${money(o.mid)}` },
          { k: 'Roof size', v: area(roofArea, v.sys), s: `${fmt(sq, 1)} roofing squares with 10% waste (1 square = 100 sq ft)` },
          { k: 'Price per square', v: `$${fmt(o.lo / sq, 0)} – $${fmt(o.hi / sq, 0)}`, s: `expected life: ${m[4]}` }];
        if (/3tab|arch/.test(v.mat)) res.push({ k: 'Shingle bundles', v: `${Math.ceil(sq * 3)}`, s: 'three bundles per square' });
        return { results: res, html: o.html, note: 'National average prices from 2024–2025 cost guides; your area may be 20–30% higher or lower. The roof area is the footprint times a pitch factor, plus about 10% for eaves and overhangs. Ask for at least three written quotes, and check that the price includes underlayment, drip edge, ridge vents and a workmanship warranty.' };
      },
    });
  });

  // ---------- Deck stain ----------
  // [id, label, sq ft per gallon on smooth wood (first coat), $ per gallon low, high]
  const STAIN = [['clear', 'Clear or transparent', 250, 30, 45], ['semi', 'Semi-transparent (most popular)', 225, 35, 55], ['solid', 'Solid color', 200, 40, 60]];
  Tools.define('deck-stain-calculator', root => {
    UI.calc(root, {
      fields: [unitField, { id: 'l', label: 'Deck length', type: 'number', value: 16 }, { id: 'w', label: 'Deck width', type: 'number', value: 12 },
        { id: 'rail', label: 'Railing length', type: 'number', value: 30, hint: 'Leave 0 if there is no railing. Both sides of the balusters are counted.' },
        { id: 'steps', label: 'Number of steps', type: 'number', value: 4 },
        { id: 'type', label: 'Stain type', type: 'select', value: 'semi', full: true, options: STAIN.map(s => [s[0], s[1]]) },
        { id: 'wood', label: 'Wood condition', type: 'seg', value: 'ok', full: true, options: [['new', 'New or smooth'], ['ok', 'Weathered'], ['rough', 'Rough or very dry']] },
        { id: 'coats', label: 'Coats', type: 'seg', value: '2', options: [['1', '1'], ['2', '2']] }],
      compute(v) {
        if (!(v.l > 0 && v.w > 0)) return null;
        const floor = ft(v, v.l) * ft(v, v.w), rail = ft(v, v.rail || 0) * 6, steps = (v.steps || 0) * 7, total = floor + rail + steps;
        const s = STAIN.find(x => x[0] === v.type), cov = s[2] / { new: 1, ok: 1.25, rough: 1.5 }[v.wood];
        const gal = total / cov * (v.coats === '2' ? 1.75 : 1), buy = Math.ceil(gal), pails = buy >= 4 ? `or ${Math.ceil(gal / 5)} × 5-gallon pail${Math.ceil(gal / 5) > 1 ? 's' : ''}` : 'in 1-gallon cans';
        const prep = [Math.ceil(total / 250) * 15, Math.ceil(total / 250) * 30];
        const rows = [{ c: ['Deck floor', area(floor, v.sys)] }, { c: ['Railing', area(rail, v.sys)] }, { c: ['Steps', area(steps, v.sys)] }, { on: true, c: ['Total to stain', area(total, v.sys)] }];
        return { results: [{ k: 'Stain needed', v: v.sys === 'm' ? `${fmt(gal * 3.785, 1)} litres` : `${fmt(gal, 1)} gallons`, main: true, s: `buy ${buy} gallon${buy > 1 ? 's' : ''} ${pails}` },
          { k: 'DIY cost', v: range(buy * s[3] + prep[0] + 20, buy * s[4] + prep[1] + 40), s: 'stain, deck cleaner and brushes or a pad' },
          { k: 'Hiring a pro', v: range(Math.max(500, total * 2), Math.max(900, total * 5)), s: 'clean, prep and stain, about $2–$5 per sq ft' },
          { k: 'Coverage per gallon', v: v.sys === 'm' ? `${fmt(cov / SQFT / 3.785, 1)} m² per litre, first coat` : `${fmt(cov, 0)} sq ft first coat`, s: 'the second coat goes about 30% further' }],
          html: table(['Surface', 'Area'], rows), note: 'Coverage figures are typical label values for oil and water-based deck stains; rough or thirsty wood soaks up much more, so check your can. Clean the deck and let it dry for 48 hours before staining, and stain when it will stay dry and between 50 and 90 °F for a day. Solid stain is best for old, patched boards; clear stain needs redoing every year or two.' };
      },
    });
  });

  // ---------- Drywall ----------
  const SHEET = [['8', '4 × 8 ft', 32, 13, 18], ['10', '4 × 10 ft', 40, 17, 24], ['12', '4 × 12 ft', 48, 20, 29]];
  Tools.define('drywall-calculator', root => {
    UI.calc(root, {
      fields: [unitField, { id: 'l', label: 'Room length', type: 'number', value: 14 }, { id: 'w', label: 'Room width', type: 'number', value: 12 }, { id: 'h', label: 'Wall height', type: 'number', value: 8 },
        { id: 'ceil', label: 'Include the ceiling', type: 'checkbox', value: true },
        { id: 'doors', label: 'Doors', type: 'number', value: 1 }, { id: 'wins', label: 'Windows', type: 'number', value: 2 },
        { id: 'sheet', label: 'Sheet size', type: 'seg', value: '8', full: true, options: SHEET.map(s => [s[0], s[1]]) },
        { id: 'waste', label: 'Waste allowance', type: 'seg', value: '10', options: [['5', '5%'], ['10', '10%'], ['15', '15%']] }],
      compute(v) {
        if (!(v.l > 0 && v.w > 0 && v.h > 0)) return null;
        const L = ft(v, v.l), W = ft(v, v.w), H = ft(v, v.h), walls = Math.max(0, 2 * (L + W) * H - (v.doors || 0) * 21 - (v.wins || 0) * 15), ceil = v.ceil ? L * W : 0, a = walls + ceil;
        const sh = SHEET.find(x => x[0] === v.sheet), sheets = Math.ceil(a * (1 + +v.waste / 100) / sh[2]);
        const mud = Math.max(1, Math.ceil(a / 450)), tape = Math.max(1, Math.ceil(a * 0.38 / 250)), screws = Math.max(1, Math.ceil(a / 300));
        const rows = [{ c: [`Drywall sheets, ½ in, ${sh[1]}`, `${sheets}`, range(sheets * sh[3], sheets * sh[4])] }, { c: ['Joint compound, 4.5 gal bucket', `${mud}`, range(mud * 18, mud * 26)] },
          { c: ['Paper tape, 250 ft roll', `${tape}`, range(tape * 4, tape * 7)] }, { c: ['Drywall screws, 1¼ in, 1 lb box', `${screws}`, range(screws * 8, screws * 12)] }];
        const lo = sheets * sh[3] + mud * 18 + tape * 4 + screws * 8, hi = sheets * sh[4] + mud * 26 + tape * 7 + screws * 12;
        rows.push({ on: true, c: ['Materials total', '', range(lo, hi)] });
        return { results: [{ k: 'Drywall sheets', v: `${sheets}`, main: true, s: `${sh[1]} sheets, with ${v.waste}% waste` },
          { k: 'Area to cover', v: area(a, v.sys), s: `walls ${area(walls, v.sys)}${ceil ? ` + ceiling ${area(ceil, v.sys)}` : ''}` },
          { k: 'DIY materials', v: range(lo, hi) }, { k: 'Hung and finished by a pro', v: range(a * 1.5, a * 3.5), s: 'about $1.50–$3.50 per sq ft, ready for paint' }],
          html: `<div class="table-wrap mt"><table class="table"><thead><tr><th>Material</th><th class="num">Qty</th><th class="num">Cost</th></tr></thead><tbody>${rows.map(r => `<tr${r.on ? ' style="font-weight:700"' : ''}>${r.c.map((c, i) => `<td${i ? ' class="num"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`,
          note: 'Doors are counted as 21 sq ft and windows as 15 sq ft. Use ½ in drywall for walls, ⅝ in "Type X" fire-rated board where code requires it (garage walls next to living space), and moisture-resistant board in bathrooms. Prices are 2024–2025 US home-centre averages.' };
      },
    });
  });

  // ---------- Driveway sealcoating ----------
  Tools.define('sealcoating-calculator', root => {
    UI.calc(root, {
      fields: [unitField, { id: 'l', label: 'Driveway length', type: 'number', value: 50 }, { id: 'w', label: 'Driveway width', type: 'number', value: 12 },
        { id: 'cond', label: 'Surface', type: 'seg', value: 'ok', full: true, options: [['new', 'Smooth or sealed before'], ['ok', 'Average'], ['old', 'Old, porous or grey']] },
        { id: 'coats', label: 'Coats', type: 'seg', value: '2', options: [['1', '1'], ['2', '2']] },
        { id: 'cracks', label: 'Cracks to fill (total length)', type: 'number', value: 20, hint: 'Rough total of every crack wider than ⅛ in' }],
      compute(v) {
        if (!(v.l > 0 && v.w > 0)) return null;
        const a = ft(v, v.l) * ft(v, v.w), cov = { new: 80, ok: 65, old: 50 }[v.cond], coats = +v.coats;
        const gal = a / cov * coats, pails = Math.ceil(gal / 4.75), crack = ft(v, v.cracks || 0), filler = crack ? Math.ceil(crack / 60) : 0;
        const diyLo = pails * 25 + filler * 20 + 30, diyHi = pails * 45 + filler * 32 + 60;
        const proLo = Math.max(250, a * 0.15 * (coats === 2 ? 1.6 : 1) + crack * 1), proHi = Math.max(450, a * 0.25 * (coats === 2 ? 1.6 : 1) + crack * 3);
        return { results: [{ k: 'Sealer needed', v: v.sys === 'm' ? `${fmt(gal * 3.785, 0)} litres` : `${fmt(gal, 1)} gallons`, main: true, s: `${pails} pail${pails > 1 ? 's' : ''} of ready-to-use sealer (4.75–5 gal each)` },
          { k: 'Driveway area', v: area(a, v.sys), s: `about ${cov} sq ft per gallon per coat on this surface` },
          { k: 'DIY cost', v: range(diyLo, diyHi), s: `sealer${filler ? `, ${filler} gal of crack filler` : ''}, squeegee and brush` },
          { k: 'Hiring a pro', v: range(proLo, proHi), s: 'about $0.15–$0.25 per sq ft per coat, with crack filling' }],
          html: filler ? `<div class="notice mt">Fill cracks first and let the filler cure as the label says. Cracks wider than ½ in need backer rod or a hot-pour filler; potholes need cold patch.</div>` : '',
          note: 'Coverage is typical for asphalt emulsion sealers; check your pail, as some cover only 250 sq ft per 5 gallons. Seal a new driveway after 6–12 months, then every 2–3 years. Apply between 50 and 90 °F with no rain for 24 hours, and keep cars off for 24–48 hours.' };
      },
    });
  });
})();
