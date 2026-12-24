(function () {
  const { fmt } = UI;
  const LB = 0.45359237;
  const sysField = { id: 'sys', label: 'Units', type: 'seg', value: 'us', options: [['us', 'lb / oz'], ['metric', 'kg / g']], full: true };
  const kgOf = (v, w) => v.sys === 'us' ? w * LB : w;
  const wt = (kg, sys, d = 1) => sys === 'us' ? `${fmt(kg / LB, d)} lb` : `${fmt(kg, d)} kg`;
  const ml = (m, sys) => sys === 'us' ? `${fmt(m / 29.5735, 0)} fl oz` : m >= 1000 ? `${fmt(m / 1000, 2)} litres` : `${fmt(m, 0)} ml`;
  const cups = n => `${fmt(n, n < 1 ? 2 : 1)} cup${Math.abs(n - 1) < 0.05 ? '' : 's'}`;
  const rer = kg => 70 * Math.pow(kg, 0.75);
  const dayFmt = d => d.toLocaleDateString('en', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const iso = d => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  const lerp = (pts, x) => {
    if (x <= pts[0][0]) return pts[0][1];
    for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; return y0 + (y1 - y0) * (x - x0) / (x1 - x0); }
    return pts[pts.length - 1][1];
  };
  const table = (head, rows) => `<div class="table-wrap mt"><table class="table"><thead><tr>${head.map((h, i) => `<th${i ? ' class="num"' : ''}>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr${r.on ? ' style="font-weight:700"' : ''}>${r.c.map((c, i) => `<td${i ? ' class="num"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  // ---------- Food ----------
  const DOG_STAGES = [
    ['neutered', 'Adult, spayed or neutered', 1.6], ['intact', 'Adult, not spayed or neutered', 1.8], ['lazy', 'Adult, inactive or gains weight easily', 1.3],
    ['loss', 'Adult, needs to lose weight', 1.0], ['active', 'Active adult (long daily runs, hiking)', 2.0], ['working', 'Working dog (herding, sled, hunting)', 3.0],
    ['puppy1', 'Puppy under 4 months', 3.0], ['puppy2', 'Puppy 4 months to adult', 2.0], ['senior', 'Senior, less active', 1.4], ['preg', 'Pregnant (last 3 weeks)', 3.0],
  ];
  Tools.define('dog-food-calculator', root => {
    UI.calc(root, {
      fields: [sysField, { id: 'w', label: 'Dog’s weight', type: 'number', value: 30, hint: 'Use the ideal weight if your dog needs to lose weight' },
        { id: 'stage', label: 'Life stage and activity', type: 'select', value: 'neutered', options: DOG_STAGES.map(s => [s[0], s[1]]) },
        { id: 'per', label: 'Food label shows', type: 'seg', value: 'cup', options: [['cup', 'kcal per cup'], ['kg', 'kcal per kg']] },
        { id: 'kcal', label: 'Calories in the food', type: 'number', value: 380, hint: 'Printed on the bag as “calorie content (ME)”', show: v => v.per === 'cup' },
        { id: 'kcalkg', label: 'Calories in the food', type: 'number', value: 3600, unit: 'kcal/kg', show: v => v.per === 'kg' },
        { id: 'meals', label: 'Meals per day', type: 'number', value: 2, min: 1, max: 6 }],
      compute(v) {
        if (!(v.w > 0)) return null;
        const kg = kgOf(v, v.w), s = DOG_STAGES.find(x => x[0] === v.stage), base = rer(kg), need = base * s[2], meals = Math.max(1, Math.round(v.meals || 2));
        const res = [{ k: 'Calories per day', v: `${fmt(need, 0)} kcal`, main: true, s: `${s[1].toLowerCase()} · ×${s[2]} of resting energy` }];
        if (v.per === 'cup' && v.kcal > 0) { const c = need / v.kcal; res.push({ k: 'Food per day', v: cups(c), s: `${cups(c / meals)} per meal, ${meals} meals` }); }
        if (v.per === 'kg' && v.kcalkg > 0) { const g = need / v.kcalkg * 1000; res.push({ k: 'Food per day', v: v.sys === 'us' ? `${fmt(g / 28.3495, 1)} oz` : `${fmt(g, 0)} g`, s: `${v.sys === 'us' ? fmt(g / 28.3495 / meals, 1) + ' oz' : fmt(g / meals, 0) + ' g'} per meal, ${meals} meals` }); }
        res.push({ k: 'Treats, at most', v: `${fmt(need * 0.1, 0)} kcal`, s: '10% of the daily calories' }, { k: 'Resting energy (RER)', v: `${fmt(base, 0)} kcal`, s: '70 × weight in kg ^ 0.75' });
        return { results: res, note: 'A starting point, not a prescription: dogs of the same weight can need 20–30% more or less. Weigh your dog every 2–4 weeks and adjust the amount by about 10% if the weight moves the wrong way. Ask your vet for puppies, pregnant or nursing dogs and dogs with health problems.' };
      },
    });
  });

  const CAT_STAGES = [
    ['neutered', 'Adult, spayed or neutered', 1.2], ['intact', 'Adult, not spayed or neutered', 1.4], ['lazy', 'Indoor adult, inactive or gains weight easily', 1.0],
    ['loss', 'Adult, needs to lose weight', 0.8], ['kitten', 'Kitten (under 12 months)', 2.5], ['senior', 'Senior (11+ years)', 1.1], ['preg', 'Pregnant', 2.0],
  ];
  Tools.define('cat-food-calculator', root => {
    UI.calc(root, {
      fields: [sysField, { id: 'w', label: 'Cat’s weight', type: 'number', value: 10, hint: 'Use the ideal weight if your cat needs to lose weight' },
        { id: 'stage', label: 'Life stage and activity', type: 'select', value: 'neutered', options: CAT_STAGES.map(s => [s[0], s[1]]) },
        { id: 'wet', label: 'Share of calories from wet food', type: 'select', value: '50', options: [['0', 'Dry food only'], ['25', '25% wet'], ['50', '50% wet, 50% dry'], ['75', '75% wet'], ['100', 'Wet food only']] },
        { id: 'can', label: 'Calories per can or pouch', type: 'number', value: 90, unit: 'kcal', hint: 'A 3 oz (85 g) can is usually 70–100 kcal', show: v => v.wet !== '0' },
        { id: 'cup', label: 'Dry food calories per cup', type: 'number', value: 400, unit: 'kcal', show: v => v.wet !== '100' }],
      compute(v) {
        if (!(v.w > 0)) return null;
        const kg = kgOf(v, v.w), s = CAT_STAGES.find(x => x[0] === v.stage), need = rer(kg) * s[2], share = (+v.wet) / 100;
        const res = [{ k: 'Calories per day', v: `${fmt(need, 0)} kcal`, main: true, s: `${s[1].toLowerCase()} · ×${s[2]} of resting energy` }];
        if (share > 0 && v.can > 0) { const n = need * share / v.can; res.push({ k: 'Wet food per day', v: `${fmt(n, n < 1 ? 2 : 1)} can${n >= 0.95 && n < 1.05 ? '' : 's'}`, s: `${fmt(need * share, 0)} kcal` }); }
        if (share < 1 && v.cup > 0) { const c = need * (1 - share) / v.cup; res.push({ k: 'Dry food per day', v: cups(c), s: `${fmt(need * (1 - share), 0)} kcal · about ${fmt(c * 16, 0)} tablespoons` }); }
        res.push({ k: 'Treats, at most', v: `${fmt(need * 0.1, 0)} kcal`, s: '10% of the daily calories' });
        return { results: res, note: 'Split the food into 2–4 small meals. Indoor cats often need less than the label says. Weigh your cat monthly and adjust by about 10% if needed. A cat that stops eating for more than a day or two needs a vet — fasting is dangerous for cats.' };
      },
    });
  });

  // ---------- Age ----------
  const DOG_SIZES = [['small', 'Small (up to 20 lb / 9 kg)', 4, 10], ['medium', 'Medium (21–50 lb / 10–23 kg)', 5, 8], ['large', 'Large (51–90 lb / 23–41 kg)', 6, 7], ['giant', 'Giant (over 90 lb / 41 kg)', 7, 6]];
  const dogHuman = (age, rate) => age <= 1 ? 15 * age : age <= 2 ? 15 + 9 * (age - 1) : 24 + rate * (age - 2);
  Tools.define('dog-age-calculator', root => {
    UI.calc(root, {
      fields: [{ id: 'y', label: 'Dog’s age (years)', type: 'number', value: 5, min: 0 }, { id: 'm', label: 'Months', type: 'number', value: 0, min: 0, max: 11 },
        { id: 'size', label: 'Adult size', type: 'select', value: 'medium', options: DOG_SIZES.map(s => [s[0], s[1]]), full: true }],
      compute(v) {
        const age = (v.y || 0) + (v.m || 0) / 12;
        if (!(age > 0)) return null;
        if (age > 30) return '<div class="notice warn">That is older than any dog on record. Please check the age.</div>';
        const s = DOG_SIZES.find(x => x[0] === v.size), h = dogHuman(age, s[2]);
        const stage = age < 1 ? 'Puppy' : age < 3 ? 'Young adult' : age < s[3] ? 'Mature adult' : 'Senior';
        const res = [{ k: 'Age in human years', v: `${fmt(h, 0)}`, main: true, s: `${stage} · ${s[1].split(' (')[0].toLowerCase()} dog` }];
        if (age >= 1) res.push({ k: 'DNA-based estimate', v: fmt(16 * Math.log(age) + 31, 0), s: 'UC San Diego formula: 16 × ln(age) + 31' });
        res.push({ k: 'The old “× 7” rule', v: fmt(age * 7, 0), s: 'Too low for young dogs, too high for small old dogs' });
        const rows = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16].map(y => ({ on: Math.floor(age) === y, c: [`${y} year${y > 1 ? 's' : ''}`, ...DOG_SIZES.map(z => fmt(dogHuman(y, z[2]), 0))] }));
        return { results: res, html: table(['Dog’s age', 'Small', 'Medium', 'Large', 'Giant'], rows), note: `Larger dogs age faster after their second birthday. ${s[1].split(' (')[0]} dogs are usually treated as seniors from about ${s[3]} years — a good time to start twice-yearly vet checks.` };
      },
    });
  });

  const CAT_PTS = [[0, 0], [1 / 12, 1], [2 / 12, 2], [3 / 12, 4], [6 / 12, 10], [1, 15], [1.5, 21], [2, 24]];
  const catHuman = a => a <= 2 ? lerp(CAT_PTS, a) : 24 + 4 * (a - 2);
  Tools.define('cat-age-calculator', root => {
    UI.calc(root, {
      fields: [{ id: 'y', label: 'Cat’s age (years)', type: 'number', value: 6, min: 0 }, { id: 'm', label: 'Months', type: 'number', value: 0, min: 0, max: 11 }],
      compute(v) {
        const age = (v.y || 0) + (v.m || 0) / 12;
        if (!(age > 0)) return null;
        if (age > 38) return '<div class="notice warn">That is older than any cat on record. Please check the age.</div>';
        const h = catHuman(age), stage = age < 1 ? 'Kitten' : age < 7 ? 'Young adult' : age < 11 ? 'Mature adult' : age < 15 ? 'Senior' : 'Super senior';
        const rows = [[1 / 12, '1 month'], [3 / 12, '3 months'], [6 / 12, '6 months'], [1, '1 year'], [2, '2 years'], ...[3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 22, 25].map(y => [y, `${y} years`])]
          .map(([a, l]) => ({ on: age >= 1 ? Math.floor(age) === a : Math.abs(a - age) < 0.04, c: [l, fmt(catHuman(a), 0)] }));
        return { results: [{ k: 'Age in human years', v: fmt(h, 0), main: true, s: stage }, { k: 'Life stage', v: stage, s: 'AAHA/AAFP and International Cat Care life stages' }, { k: 'The old “× 7” rule', v: fmt(age * 7, 0), s: 'Not accurate for cats' }],
          html: table(['Cat’s age', 'Human years'], rows), note: 'Cats grow up very fast: a 1-year-old cat is like a 15-year-old person, and a 2-year-old like a 24-year-old. After that each cat year is about 4 human years.' };
      },
    });
  });

  // ---------- Pregnancy ----------
  function pregnancy(root, o) {
    UI.calc(root, {
      fields: o.fields,
      compute(v) {
        if (!v.date) return null;
        const start = new Date(v.date + 'T00:00'), conf = o.conf(v), due = addDays(start, conf.days), day = Math.floor((today() - start) / 864e5);
        if (day < 0) return '<div class="notice error">The date is in the future.</div>';
        if (day > conf.max + 14) return `<div class="notice warn">That date is more than ${conf.max + 14} days ago — the ${o.baby}s should have arrived. Please check the date.</div>`;
        const left = conf.days - day;
        const ms = [...o.ms.filter(([d]) => d < conf.min), [conf.min, 'Earliest normal delivery'], [conf.days, 'Due date'], [conf.max, 'End of the normal range — call your vet if nothing has happened']];
        const rows = ms.map(([d, l]) => ({ on: false, c: [`${d <= day ? '✅ ' : ''}${l}`, `Day ${d}`, dayFmt(addDays(start, d))] }));
        return { results: [{ k: 'Estimated due date', v: dayFmt(due), main: true, s: left > 0 ? `${left} days to go` : left === 0 ? 'Due today' : `${-left} days past the estimate` },
          { k: 'Normal range', v: `${dayFmt(addDays(start, conf.min)).replace(/^\w+, /, '')} – ${dayFmt(addDays(start, conf.max)).replace(/^\w+, /, '')}`, s: `day ${conf.min} to day ${conf.max}` },
          { k: 'Pregnant for', v: `${day} days`, s: `week ${Math.floor(day / 7) + 1} of about ${Math.round(conf.days / 7)}` }],
          html: `<div class="progress mt"><div style="width:${Math.min(100, day / conf.days * 100)}%"></div></div>` + table(['Milestone', 'Day', 'Date'], rows), note: o.note };
      },
    });
  }
  Tools.define('dog-pregnancy-calculator', root => pregnancy(root, {
    baby: 'pupp',
    fields: [{ id: 'from', label: 'I know the date of', type: 'seg', value: 'mate', options: [['mate', 'Mating'], ['ovu', 'Ovulation (progesterone test)']], full: true },
      { id: 'date', label: 'Date', type: 'date', value: iso(addDays(today(), -30)) }],
    conf: v => v.from === 'ovu' ? { days: 63, min: 61, max: 65 } : { days: 63, min: 58, max: 72 },
    ms: [[18, 'Embryos implant in the uterus'], [25, 'Ultrasound can confirm pregnancy'], [28, 'Vet can feel puppies (palpation), day 28–35'], [35, 'Belly and appetite start to grow'], [42, 'Start increasing food (about 10% a week)'], [45, 'X-ray can count the puppies (best after day 55)'], [55, 'Whelping box ready, start checking temperature']],
    note: 'Most dogs whelp about 63 days after ovulation. Counted from mating the window is much wider (58–72 days) because sperm can live for several days and eggs need time to mature. A drop in rectal temperature to about 98–100 °F (36.7–37.8 °C) usually means labour within 8–24 hours. Call your vet if your dog strains for 30–60 minutes without a puppy, or has had no puppies by the end of the normal range shown above.',
  }));
  Tools.define('cat-pregnancy-calculator', root => pregnancy(root, {
    baby: 'kitten',
    fields: [{ id: 'date', label: 'Date of mating', type: 'date', value: iso(addDays(today(), -30)) }],
    conf: () => ({ days: 65, min: 60, max: 72 }),
    ms: [[16, 'Nipples turn pink and swell (“pinking up”)'], [20, 'Ultrasound can confirm pregnancy'], [21, 'Vet can feel kittens, day 17–25'], [35, 'Belly is visibly rounder, appetite rises'], [45, 'X-ray can count the kittens'], [50, 'Offer a quiet nesting box']],
    note: 'Cats are pregnant for about 65 days on average, counted from mating, and most give birth between day 64 and day 66. Pregnancies from 52 to 74 days have been recorded, but kittens born before about day 60 are often too premature to survive. Most cats give birth without help. Call your vet if labour starts before day 60, your cat strains hard for 20–30 minutes without a kitten, passes green or bloody discharge without a kitten, or goes past day 72.',
  }));

  // ---------- Chocolate ----------
  // Total methylxanthines (theobromine + caffeine) in mg per gram, from the Merck Veterinary Manual (chocolate toxicosis).
  // Dark chocolate with a cocoa % on the label uses Merck's rule: unsweetened chocolate (15.5 mg/g) × the percentage.
  const CHOC = [['white', 'White chocolate', 0.04], ['milk', 'Milk chocolate', 2.3], ['semi', 'Semi-sweet chips / sweet dark chocolate', 5.6], ['dark', 'Dark chocolate with a cocoa % on the label', 15.5], ['baking', 'Unsweetened baking chocolate', 15.5], ['cocoa', 'Cocoa powder (dry)', 28.5]];
  Tools.define('dog-chocolate-toxicity-calculator', root => {
    UI.calc(root, {
      fields: [sysField, { id: 'w', label: 'Dog’s weight', type: 'number', value: 25 },
        { id: 'type', label: 'Type of chocolate', type: 'select', value: 'milk', options: CHOC.map(c => [c[0], c[1]]), full: true },
        { id: 'pct', label: 'Cocoa % on the label', type: 'number', value: 70, min: 1, max: 100, unit: '%', show: v => v.type === 'dark', hint: 'For example 70 for a bar labelled “70% cocoa”' },
        { id: 'amt', label: 'Amount eaten', type: 'number', value: 1.5, hint: 'A standard milk chocolate bar is about 1.5 oz (43 g)' }],
      compute(v) {
        if (!(v.w > 0) || !(v.amt >= 0)) return null;
        const kg = kgOf(v, v.w), g = v.sys === 'us' ? v.amt * 28.3495 : v.amt, c = CHOC.find(x => x[0] === v.type), pct = Math.min(100, Math.max(1, v.pct || 70)), per = c[0] === 'dark' ? c[2] * pct / 100 : c[2], dose = g * per / kg;
        const lv = dose < 20 ? ['Low risk', 'success', 'Serious poisoning is unlikely at this dose, but upset stomach, vomiting or diarrhoea can still happen.']
          : dose < 40 ? ['Moderate risk', 'warn', 'Expect vomiting, diarrhoea, thirst, restlessness and a fast heart rate. Call your vet now — they may want to make your dog vomit.']
          : dose < 60 ? ['High risk', 'error', 'Heart effects (racing or irregular heartbeat) are likely. This is an emergency — go to a vet now.']
          : ['Severe — life-threatening', 'error', 'Tremors, seizures and heart failure are possible. Go to an emergency vet immediately.'];
        const toxicAt = (kgDose) => { const amt = kgDose * kg / per; return v.sys === 'us' ? `${fmt(amt / 28.3495, 1)} oz` : `${fmt(amt, 0)} g`; };
        return { results: [{ k: 'Toxic dose received', v: `${fmt(dose, 1)} mg/kg`, main: true, s: `theobromine and caffeine, about ${fmt(g * per, 0)} mg in total (${fmt(per, per < 1 ? 2 : 1)} mg per gram)` }, { k: 'Risk level', v: lv[0] },
          { k: `Mild signs start at about`, v: v.type === 'white' ? 'very large amounts' : toxicAt(20), s: `of ${c[0] === 'dark' ? `${fmt(pct, 0)}% dark chocolate` : c[1].toLowerCase()} for this dog` }, { k: 'Severe signs at about', v: v.type === 'white' ? 'very large amounts' : toxicAt(40) }],
          html: `<div class="notice ${lv[1]} mt">${lv[2]}</div><p class="small mt">Signs usually start 6–12 hours after eating and can last up to 3 days. If you are worried, call your vet, an emergency vet, or in the US the ASPCA Animal Poison Control Center (888-426-4435) or Pet Poison Helpline (855-764-7661) — both may charge a fee.</p>`,
          note: 'An estimate only. Chocolate brands vary a lot, and some dogs react at lower doses, especially those with heart problems. When in doubt, call a vet — do not wait for symptoms. Do not make your dog vomit unless a vet tells you to.' };
      },
    });
  });

  // ---------- Puppy weight ----------
  const GROWTH = {
    small: [[1.5, .17], [2, .25], [3, .45], [4, .60], [5, .71], [6, .80], [7, .86], [8, .91], [9, .95], [10, .98], [12, 1]],
    medium: [[1.5, .15], [2, .22], [3, .38], [4, .52], [5, .63], [6, .72], [7, .79], [8, .85], [9, .90], [10, .94], [12, .98], [14, 1]],
    large: [[1.5, .13], [2, .19], [3, .34], [4, .47], [5, .59], [6, .69], [7, .76], [8, .81], [9, .86], [10, .91], [12, .97], [15, 1]],
    giant: [[1.5, .10], [2, .15], [3, .27], [4, .38], [5, .50], [6, .60], [7, .68], [8, .75], [9, .80], [10, .85], [12, .92], [15, .97], [18, 1]],
  };
  Tools.define('puppy-weight-calculator', root => {
    UI.calc(root, {
      fields: [sysField, { id: 'age', label: 'Puppy’s age', type: 'number', value: 12, min: 6, unit: 'weeks' }, { id: 'w', label: 'Current weight', type: 'number', value: 12 },
        { id: 'size', label: 'Breed size', type: 'select', value: 'medium', full: true, options: [['small', 'Toy or small (Chihuahua, Yorkie, Shih Tzu, Dachshund)'], ['medium', 'Medium (Beagle, Cocker Spaniel, Border Collie, Bulldog)'], ['large', 'Large (Labrador, Golden Retriever, German Shepherd, Boxer)'], ['giant', 'Giant (Great Dane, Mastiff, Saint Bernard, Newfoundland)']] }],
      compute(v) {
        if (!(v.w > 0) || !(v.age > 0)) return null;
        const pts = GROWTH[v.size], months = v.age / 4.345;
        if (months < 1.5) return '<div class="notice warn">Predictions are not reliable before 6 weeks. Try again when your puppy is a little older.</div>';
        const frac = lerp(pts, months), adultKg = kgOf(v, v.w) / frac, doneAt = pts[pts.length - 1][0];
        if (frac >= 1) return { results: [{ k: 'Your dog is fully grown', v: wt(kgOf(v, v.w), v.sys), main: true, s: `${v.size} breeds reach adult weight by about ${doneAt} months` }] };
        const rows = [3, 4, 5, 6, 8, 10, 12, 15, 18, 24].filter(m => m <= doneAt && m > months).map(m => ({ c: [`${m} months`, wt(adultKg * lerp(pts, m), v.sys)] }));
        return { results: [{ k: 'Estimated adult weight', v: wt(adultKg, v.sys, 0), main: true, s: `likely range ${wt(adultKg * 0.88, v.sys, 0)} – ${wt(adultKg * 1.12, v.sys, 0)}` }, { k: 'Grown so far', v: `${fmt(frac * 100, 0)}%`, s: `at ${fmt(months, 1)} months` }, { k: 'Fully grown at about', v: `${doneAt} months` }],
          html: rows.length ? table(['Age', 'Expected weight'], rows) : '', note: 'Based on typical growth curves for each size group, so mixed breeds and unusually small or large parents can land outside the range. Paw size is not a reliable guide. Weigh your puppy every 2 weeks: steady growth matters more than hitting a number.' };
      },
    });
  });

  // ---------- Ideal weight ----------
  const BCS = [[1, '1 – Emaciated: ribs, spine and hip bones stick out'], [2, '2 – Very thin: bones easy to see, no fat'], [3, '3 – Thin: ribs easy to feel and may be visible'], [4, '4 – Slightly lean: ribs easy to feel, clear waist'], [5, '5 – Ideal: ribs felt under a thin fat layer, waist seen from above'],
    [6, '6 – Slightly overweight: ribs harder to feel, waist faint'], [7, '7 – Overweight: ribs hard to feel, no waist'], [8, '8 – Obese: ribs not felt, belly sags'], [9, '9 – Severely obese: heavy fat on chest, spine and tail']];
  Tools.define('dog-ideal-weight-calculator', root => {
    UI.calc(root, {
      fields: [sysField, { id: 'w', label: 'Current weight', type: 'number', value: 60 }, { id: 'bcs', label: 'Body condition score (1–9)', type: 'select', value: '7', full: true, options: BCS.map(b => [String(b[0]), b[1]]) }],
      compute(v) {
        if (!(v.w > 0)) return null;
        const kg = kgOf(v, v.w), b = +v.bcs, ideal = kg / (1 + 0.1 * (b - 5)), diff = kg - ideal;
        if (b === 5) return { results: [{ k: 'Ideal weight', v: wt(kg, v.sys), main: true, s: 'Your dog is already at a healthy weight' }, { k: 'Daily calories to stay there', v: `about ${fmt(rer(kg) * 1.6, 0)} kcal`, s: 'for a typical neutered adult' }] };
        if (b < 5) return { results: [{ k: 'Ideal weight', v: wt(ideal, v.sys), main: true, s: `about ${wt(-diff, v.sys)} to gain` }, { k: 'Underweight by', v: `${fmt(-diff / ideal * 100, 0)}%` }],
          html: '<div class="notice warn mt">A thin dog should see a vet before you change its diet — worms, dental pain, thyroid problems or other illness are common causes.</div>' };
        const weeks = Math.ceil(Math.log(ideal / kg) / Math.log(0.985)), cals = rer(ideal);
        return { results: [{ k: 'Ideal weight', v: wt(ideal, v.sys), main: true, s: `${wt(diff, v.sys)} to lose` }, { k: 'Overweight by', v: `${fmt(diff / ideal * 100, 0)}%`, s: b >= 8 ? 'obese' : 'overweight' },
          { k: 'Safe time to get there', v: `about ${weeks} weeks`, s: 'losing 1–2% of body weight a week' }, { k: 'Daily calories while losing', v: `${fmt(cals, 0)} kcal`, s: 'resting energy at the ideal weight' },
          { k: 'Weekly loss target', v: `${wt(kg * 0.01, v.sys, 2)} – ${wt(kg * 0.02, v.sys, 2)}` }],
          note: 'Each body condition point above 5 means about 10% extra body weight. Weigh your dog every 2 weeks and adjust the food if the loss stops. Check with your vet before starting a diet, especially for dogs over score 7.' };
      },
    });
  });

  // ---------- Water ----------
  Tools.define('dog-water-intake-calculator', root => {
    UI.calc(root, {
      fields: [sysField, { id: 'w', label: 'Dog’s weight', type: 'number', value: 40 },
        { id: 'diet', label: 'Main food', type: 'seg', value: 'dry', options: [['dry', 'Dry kibble'], ['mix', 'Mixed'], ['wet', 'Wet or raw']] },
        { id: 'act', label: 'Very active today', type: 'checkbox', value: false }, { id: 'hot', label: 'Hot weather', type: 'checkbox', value: false },
        { id: 'drank', label: 'Measured drinking (optional)', type: 'number', value: '', hint: 'What your dog actually drank in 24 hours, same units as above (fl oz or ml)' }],
      compute(v) {
        if (!(v.w > 0)) return null;
        const kg = kgOf(v, v.w), boost = (v.act ? 1.25 : 1) * (v.hot ? 1.2 : 1), food = { dry: 1, mix: 0.8, wet: 0.55 }[v.diet];
        const lo = 50 * kg * boost * food, hi = 60 * kg * boost * food;
        const res = [{ k: 'Water from the bowl per day', v: `${ml(lo, v.sys)} – ${ml(hi, v.sys)}`, main: true, s: v.sys === 'us' ? 'about 1 fl oz per lb of body weight on dry food' : 'about 50–60 ml per kg on dry food' }, { k: 'Cups (8 fl oz)', v: `${fmt(lo / 236.6, 1)} – ${fmt(hi / 236.6, 1)}` }];
        let html = '';
        if (v.drank > 0) {
          const d = v.sys === 'us' ? v.drank * 29.5735 : v.drank, perKg = d / kg;
          res.push({ k: 'Your dog drank', v: `${fmt(perKg, 0)} ml per kg`, s: 'over 24 hours' });
          html = perKg > 100 ? '<div class="notice error mt">More than 100 ml per kg a day is excessive thirst (polydipsia). It can be a sign of diabetes, kidney disease, Cushing’s disease or infection — book a vet visit.</div>'
            : perKg < 20 && !v.hot ? '<div class="notice warn mt">This is lower than expected. Fine if your dog eats wet food, but if your dog is also lethargic, vomiting or has dry gums, call your vet.</div>' : '<div class="notice success mt">This is in the normal range.</div>';
        }
        return { results: res, html, note: 'Always leave fresh water out. Wet and raw food is about 70–80% water, so dogs that eat it drink less from the bowl. Puppies, nursing mothers and dogs on some medicines (such as steroids) drink more.' };
      },
    });
  });
  // ---------- Cat water ----------
  Tools.define('cat-water-intake-calculator', root => {
    UI.calc(root, {
      fields: [sysField, { id: 'w', label: 'Cat’s weight', type: 'number', value: 10 },
        { id: 'wet', label: 'Wet food eaten per day', type: 'number', value: 3, hint: 'Weight of canned or pouch food (oz or g). A small can is 3 oz / 85 g. Enter 0 if none.' },
        { id: 'dry', label: 'Dry food eaten per day', type: 'number', value: 1, hint: 'Weight of kibble (oz or g). ¼ cup of kibble is roughly 1 oz / 30 g. Enter 0 if none.' },
        { id: 'drank', label: 'Measured drinking (optional)', type: 'number', value: '', hint: 'What your cat drank from the bowl in 24 hours, in fl oz or ml' }],
      compute(v) {
        if (!(v.w > 0)) return null;
        const kg = kgOf(v, v.w), g = x => (x > 0 ? x : 0) * (v.sys === 'us' ? 28.3495 : 1);
        const lo = 45 * kg, hi = 65 * kg, food = g(v.wet) * 0.78 + g(v.dry) * 0.1;
        const bLo = Math.max(0, lo - food), bHi = Math.max(0, hi - food);
        const res = [{ k: 'Water from the bowl per day', v: bHi <= 0 ? 'Very little — food covers it' : `${ml(bLo, v.sys)} – ${ml(bHi, v.sys)}`, main: true, s: 'after the water already in the food' },
          { k: 'Total water needed', v: `${ml(lo, v.sys)} – ${ml(hi, v.sys)}`, s: 'about 45–65 ml per kg of body weight a day' },
          { k: 'Water already in the food', v: ml(food, v.sys), s: 'wet food ≈ 78% water, dry ≈ 10%' }];
        let html = '';
        if (v.drank > 0) {
          const d = v.sys === 'us' ? v.drank * 29.5735 : v.drank, perKg = (d + food) / kg;
          res.push({ k: 'Your cat’s total intake', v: `${fmt(perKg, 0)} ml per kg`, s: 'bowl plus food, over 24 hours' });
          html = perKg > 100 ? '<div class="notice error mt">More than 100 ml per kg a day, counting food, is more than twice what healthy cats take in — excessive thirst (polydipsia). In cats it is often a sign of kidney disease, an overactive thyroid or diabetes — book a vet visit.</div>'
            : d > Math.max(bHi, 45 * kg) ? '<div class="notice warn mt">This is more than the range above, and healthy cats rarely drink more than about 45 ml per kg a day from the bowl. Keep an eye on it and mention it to your vet, especially if your cat also pees more or loses weight.</div>'
            : perKg < 30 ? '<div class="notice warn mt">This is on the low side. Cats are prone to bladder and kidney problems when they drink too little — try a water fountain, more wet food or water added to meals.</div>' : '<div class="notice success mt">This is in the normal range.</div>';
        }
        return { results: res, html, note: 'Cats evolved to get most of their water from prey, so many drink very little from a bowl — especially on wet food. A sudden rise in drinking or peeing is worth a vet check, even if the cat seems well.' };
      },
    });
  });

  // ---------- Heat cycle ----------
  const HEAT_SIZES = [['small', 'Small breed (up to 20 lb / 9 kg)', 5], ['medium', 'Medium breed (21–50 lb)', 6], ['large', 'Large breed (51–90 lb)', 7], ['giant', 'Giant breed (over 90 lb)', 10]];
  Tools.define('dog-heat-cycle-calculator', root => {
    UI.calc(root, {
      fields: [{ id: 'date', label: 'First day of the last heat', type: 'date', value: iso(addDays(today(), -5)), hint: 'The first day you saw bleeding or a swollen vulva' },
        { id: 'size', label: 'Breed size', type: 'select', value: 'medium', options: HEAT_SIZES.map(s => [s[0], s[1]]), full: true },
        { id: 'gap', label: 'Months between heats (optional)', type: 'number', value: '', min: 3, max: 18, hint: 'If you know your dog’s own pattern, it beats the breed average' }],
      compute(v) {
        if (!v.date) return null;
        const start = new Date(v.date + 'T00:00'), day = Math.floor((today() - start) / 864e5) + 1;
        if (day < 1) return '<div class="notice error">The date is in the future.</div>';
        const s = HEAT_SIZES.find(x => x[0] === v.size), months = v.gap >= 3 ? +v.gap : s[2], gapDays = Math.round(months * 30.44);
        if (day > gapDays * 3) return '<div class="notice warn">That heat was a long time ago. Enter the most recent heat for a useful prediction.</div>';
        const phase = day <= 9 ? ['Proestrus', 'Bleeding and swelling; males are interested but she will not accept them yet.']
          : day <= 18 ? ['Estrus (in standing heat)', 'Discharge turns lighter; she may accept a male. This is the fertile stage.']
          : day <= 80 ? ['Diestrus', 'The heat is over; pregnancy or a false pregnancy can follow.'] : ['Anestrus (resting)', 'The quiet phase before the next heat.'];
        const n = Math.max(1, Math.ceil((day - 1) / gapDays)), next = k => addDays(start, gapDays * (n + k - 1));
        const short = d => dayFmt(d).replace(/^\w+, /, '');
        const rows = [['Proestrus starts', 0], ['Estrus and most fertile days begin', 9], ['Most fertile days end', 14], ['Heat usually over', 21]]
          .map(([l, d]) => ({ c: [`${day > d ? '✅ ' : ''}${l}`, `Day ${d + 1}`, dayFmt(addDays(start, d))] }));
        return { results: [{ k: 'Today', v: day <= 21 ? `Day ${day} of heat` : phase[0], main: true, s: phase[1] },
          { k: 'Most fertile window', v: `${short(addDays(start, 9))} – ${short(addDays(start, 14))}`, s: 'days 10–15 on average; varies a lot between dogs' },
          { k: 'Next heat expected', v: dayFmt(next(1)), s: `about every ${months} months` },
          { k: 'The one after', v: dayFmt(next(2)) }],
          html: table(['This heat', 'Day', 'Date'], rows), note: 'An average-based estimate. A heat lasts about 2–3 weeks, but the fertile days can come earlier or later than average — for breeding, ask your vet about progesterone tests. Keep an unspayed female away from intact males for the whole heat, and talk to your vet about spaying if you do not plan to breed.' };
      },
    });
  });

  // ---------- Raw food ----------
  const RAW_ADULT = [['loss', 'Needs to lose weight', 2], ['low', 'Low activity or senior', 2.25], ['normal', 'Normal activity', 2.5], ['active', 'Very active', 3], ['working', 'Working or sport dog', 3.5]];
  const RAW_PUP = [['p1', '2–3 months', 8, 10], ['p2', '4–6 months', 6, 8], ['p3', '7–12 months', 4, 6]];
  const RAW_MODELS = { pmr: [['Muscle meat', 80], ['Raw edible bone', 10], ['Liver', 5], ['Other organ (kidney, spleen)', 5]],
    barf: [['Muscle meat', 70], ['Raw edible bone', 10], ['Vegetables', 7], ['Liver', 5], ['Other organ (kidney, spleen)', 5], ['Seeds or nuts', 2], ['Fruit', 1]] };
  Tools.define('raw-dog-food-calculator', root => {
    UI.calc(root, {
      fields: [sysField, { id: 'w', label: 'Dog’s weight', type: 'number', value: 50, hint: 'For adults, use the ideal weight' },
        { id: 'age', label: 'Age', type: 'seg', value: 'adult', options: [['adult', 'Adult'], ['puppy', 'Puppy']] },
        { id: 'act', label: 'Activity', type: 'select', value: 'normal', options: RAW_ADULT.map(a => [a[0], `${a[1]} (${a[2]}%)`]), show: v => v.age === 'adult' },
        { id: 'pup', label: 'Puppy’s age', type: 'select', value: 'p2', options: RAW_PUP.map(p => [p[0], `${p[1]} (${p[2]}–${p[3]}% of current weight)`]), show: v => v.age === 'puppy' },
        { id: 'model', label: 'Raw diet model', type: 'seg', value: 'pmr', options: [['pmr', 'Prey model (80/10/5/5)'], ['barf', 'BARF (with veg)']], full: true },
        { id: 'meals', label: 'Meals per day', type: 'number', value: 2, min: 1, max: 5 }],
      compute(v) {
        if (!(v.w > 0)) return null;
        const kg = kgOf(v, v.w), meals = Math.max(1, Math.round(v.meals || 2));
        let pct, lo, hi, label;
        if (v.age === 'puppy') { const p = RAW_PUP.find(x => x[0] === v.pup); lo = p[2]; hi = p[3]; pct = (lo + hi) / 2; label = `puppy ${p[1]}: ${lo}–${hi}% of current weight`; }
        else { const a = RAW_ADULT.find(x => x[0] === v.act); pct = a[2]; lo = 2; hi = 3; label = `${a[1].toLowerCase()}: ${pct}% of body weight`; }
        const g = kg * 1000 * pct / 100;
        const amt = gr => v.sys === 'us' ? (gr >= 448 ? `${fmt(gr / 453.592, 2)} lb` : `${fmt(gr / 28.3495, 1)} oz`) : (gr >= 1000 ? `${fmt(gr / 1000, 2)} kg` : `${fmt(gr, 0)} g`);
        const rows = RAW_MODELS[v.model].map(([n, p]) => ({ c: [n, `${p}%`, amt(g * p / 100), amt(g * p / 100 * 7)] }));
        return { results: [{ k: 'Raw food per day', v: amt(g), main: true, s: label }, { k: 'Per meal', v: amt(g / meals), s: `${meals} meal${meals > 1 ? 's' : ''} a day` },
          { k: 'Per week', v: amt(g * 7), s: 'handy for batch prep' }, { k: v.age === 'puppy' ? 'Normal range' : 'Adult range', v: `${amt(kg * 10 * lo)} – ${amt(kg * 10 * hi)}`, s: `${lo}–${hi}% of body weight` }],
          html: table(['Ingredient', 'Share', 'Per day', 'Per week'], rows),
          note: 'The 2–3% of body weight figure is a raw-feeding rule of thumb, not a veterinary standard, and lean and fatty meats have very different calories. Weigh your dog every 2 weeks and adjust by about 10%. Raw diets must be balanced — especially calcium for puppies — so check the plan with your vet or a veterinary nutritionist, and handle raw meat with the same hygiene as your own food: FDA testing has found Salmonella and Listeria in raw pet foods.' };
      },
    });
  });

  // ---------- Kitten weight ----------
  // Typical domestic (non-pedigree) kitten weights in kg by age in weeks. Birth to 8 weeks follows the ASPCA kitten age and
  // weight chart (about 100 g a week); after that, the common rule of about 1 lb (450 g) a month from 2 to 6 months.
  const KIT = [[0, 0.1], [1, 0.2], [2, 0.3], [3, 0.4], [4, 0.5], [5, 0.6], [6, 0.7], [7, 0.8], [8, 0.9], [10, 1.1], [12, 1.35], [16, 1.8], [20, 2.25], [26, 2.7], [39, 3.4], [52, 3.9], [78, 4.0]];
  const KIT_LARGE = [[8, 0.16], [12, 0.24], [16, 0.33], [26, 0.55], [39, 0.68], [52, 0.78], [78, 0.9], [104, 0.96], [156, 1]];
  Tools.define('kitten-weight-calculator', root => {
    UI.calc(root, {
      fields: [sysField, { id: 'age', label: 'Kitten’s age', type: 'number', value: 12, min: 0, unit: 'weeks' }, { id: 'w', label: 'Current weight', type: 'number', value: 3, hint: 'In lb or kg — for very young kittens, use decimals (0.5 lb = 8 oz)' },
        { id: 'breed', label: 'Breed type', type: 'select', value: 'dom', full: true, options: [['dom', 'Domestic shorthair / longhair or most breeds'], ['large', 'Large breed (Maine Coon, Ragdoll, Norwegian Forest, Savannah)']] }],
      compute(v) {
        if (!(v.w > 0) || !(v.age >= 0)) return null;
        const kg = kgOf(v, v.w), wk = v.age;
        if (wk > 156) return '<div class="notice warn">That is an adult cat. Try the Cat Food Calculator to keep it at a healthy weight.</div>';
        const res = [];
        let html = '';
        if (v.breed === 'dom') {
          const typ = lerp(KIT, wk), frac = typ / 4.0, ratio = kg / typ;
          res.push({ k: 'Typical weight at this age', v: `${wt(typ * 0.85, v.sys, 1)} – ${wt(typ * 1.15, v.sys, 1)}`, main: true, s: `for a ${fmt(wk, 0)}-week-old domestic kitten` });
          if (wk >= 8 && frac < 0.97) res.push({ k: 'Estimated adult weight', v: wt(kg / frac, v.sys), s: `likely ${wt(kg / frac * 0.85, v.sys)} – ${wt(kg / frac * 1.15, v.sys)}` });
          res.push({ k: 'Your kitten vs typical', v: `${fmt(ratio * 100, 0)}%`, s: ratio < 0.75 ? 'below the usual range' : ratio > 1.3 ? 'above the usual range' : 'within the normal spread' });
          html = ratio < 0.75 ? '<div class="notice warn mt">Your kitten is well under the typical weight for its age. Small kittens can be healthy, but ask your vet — worms, fleas, poor appetite or illness are common causes.</div>' : '';
        } else {
          const frac = lerp(KIT_LARGE, Math.max(8, wk));
          if (wk < 8) return '<div class="notice warn">Large-breed predictions need a kitten of at least 8 weeks. Until then, check that it gains weight every day.</div>';
          res.push({ k: 'Estimated adult weight', v: wt(kg / frac, v.sys), main: true, s: `likely ${wt(kg / frac * 0.85, v.sys)} – ${wt(kg / frac * 1.15, v.sys)}` }, { k: 'Grown so far', v: `${fmt(frac * 100, 0)}%`, s: 'large breeds keep growing until 3–4 years' });
        }
        if (wk < 8) html += '<div class="notice warn mt">Young kittens should gain about 10–15 g (⅓–½ oz) every day. Weigh daily on a kitchen scale at the same time — a kitten that loses weight or stops gaining for a day needs a vet.</div>';
        const ages = [4, 8, 12, 16, 20, 26, 39, 52].filter(a => a > wk);
        const rows = ages.map(a => ({ c: [a < 26 ? `${a} weeks` : `${Math.round(a / 4.345)} months`, v.breed === 'dom' ? wt(lerp(KIT, a), v.sys) : wt(kg / lerp(KIT_LARGE, Math.max(8, wk)) * lerp(KIT_LARGE, Math.max(8, a)), v.sys)] }));
        return { results: res, html: html + (rows.length ? table(['Age', v.breed === 'dom' ? 'Typical weight' : 'Expected weight'], rows) : ''),
          note: 'A handy rule: healthy domestic kittens gain about 1 lb (450 g) a month from 2 to 6 months and reach most of their adult size by 12 months. Steady weekly gain matters more than matching a chart exactly.' };
      },
    });
  });
  // ---------- Rabbit food ----------
  // House Rabbit Society diet guide (adults 1–5 years): unlimited grass hay; 1/4 cup of pellets per 6 lb, kept within 1/8–1/4 cup
  // (≤6 lb), 1/4–1/2 cup (6–10 lb) and max 1/2 cup (>10 lb); at least 2 cups of chopped greens per 6 lb; fruit about 1 tsp per 2 lb.
  // Water about 120 ml per kg a day (Merck Veterinary Manual). About 120 g of timothy pellets per cup.
  const RAB_AGE = [['young', 'Under 7 months'], ['teen', '7 months to 1 year'], ['adult', 'Adult, 1–5 years'], ['senior', 'Senior, 6 years and over']];
  Tools.define('rabbit-food-calculator', root => {
    UI.calc(root, {
      fields: [sysField, { id: 'w', label: 'Rabbit’s weight', type: 'number', value: 5 },
        { id: 'age', label: 'Age', type: 'select', value: 'adult', options: RAB_AGE },
        { id: 'bcs', label: 'Body condition', type: 'seg', value: 'ok', full: true, options: [['thin', 'Underweight'], ['ok', 'Ideal'], ['fat', 'Overweight']] }],
      compute(v) {
        if (!(v.w > 0)) return null;
        const kg = kgOf(v, v.w), lb = kg / LB, us = v.sys === 'us';
        let lo, hi;
        if (lb <= 6) { lo = 1 / 8; hi = 1 / 4; } else if (lb <= 10) { lo = 1 / 4; hi = 1 / 2; } else { lo = 0.4; hi = 1 / 2; }
        if (v.age === 'teen') { lo = Math.max(lo, lb / 6 * 0.35); hi = Math.max(hi, lb / 6 * 0.5); }
        let pel = v.bcs === 'fat' ? lo : v.bcs === 'thin' ? hi : v.age === 'teen' ? (lo + hi) / 2 : Math.min(hi, Math.max(lo, lb / 6 * 0.25));
        const g = c => us ? `${fmt(c * 4.2, 1)} oz` : `${fmt(c * 120, 0)} g`;
        const greens = lb / 3, fruit = lb / 2, water = kg * 120;
        const res = v.age === 'young'
          ? [{ k: 'Hay', v: 'Unlimited alfalfa hay', s: 'plus timothy or other grass hay so it learns to eat it' },
            { k: 'Pellets', v: 'Unlimited alfalfa-based pellets', s: 'young rabbits are still growing fast' },
            { k: 'Leafy greens', v: 'Introduce slowly from 12 weeks', s: 'one new green at a time, about ½ oz (15 g) to start' }]
          : [{ k: 'Hay', v: 'Unlimited grass hay', s: 'timothy, orchard or meadow hay — a pile about the size of your rabbit every day' },
            { k: 'Pellets per day', v: cups(pel), main: true, s: `about ${g(pel)} — range ${cups(lo)} to ${cups(hi)}${v.age === 'teen' ? ', switching from alfalfa to timothy pellets' : ''}` },
            { k: 'Leafy greens per day', v: `at least ${cups(greens)}`, s: `chopped, roughly ${us ? fmt(greens * 1, 1) + ' oz' : fmt(greens * 30, 0) + ' g'} — 3 or more kinds` },
            { k: 'Fruit and treats per day', v: `up to ${fmt(fruit, 1)} tsp`, s: 'apple, berries, banana; no sugary or starchy human snacks' }];
        res.push({ k: 'Water per day', v: `about ${ml(water, v.sys)}`, s: 'about 120 ml per kg; keep it fresh and unlimited — rabbits drink more from a heavy bowl than a bottle' });
        const week = v.age === 'young' ? '' : table(['Per week', 'Amount'], [{ c: ['Pellets', `${cups(pel * 7)} (${g(pel * 7)})`] }, { c: ['Leafy greens', cups(greens * 7)] }, { c: ['Fruit and treats', `${fmt(fruit * 7, 0)} tsp max`] }]);
        return { results: res, html: week + (v.bcs === 'fat' ? '<div class="notice mt">For an overweight rabbit, cut pellets first (the low end or less), keep hay unlimited and swap treats for leafy herbs. Lose weight slowly — rabbits must never stop eating.</div>' : '') + (v.bcs === 'thin' ? '<div class="notice warn mt">Weight loss in a rabbit can be a sign of dental disease or illness. Ask a rabbit-savvy vet before simply feeding more.</div>' : ''),
          note: 'Based on House Rabbit Society feeding guidelines. Hay should make up about 80–85% of what a rabbit eats — it wears down the teeth and keeps the gut moving. A rabbit that stops eating or pooping for 12 hours needs a vet the same day.' };
      },
    });
  });

  // ---------- Cat ideal weight ----------
  // Typical healthy adult weight by breed, kg [low, high]
  const CAT_BREEDS = [['dsh', 'Domestic shorthair / mixed breed', 3.6, 5], ['siamese', 'Siamese or Oriental', 2.7, 4.5], ['persian', 'Persian or Exotic', 3.2, 5.4], ['british', 'British Shorthair', 4, 7.7],
    ['maine', 'Maine Coon', 4.5, 9], ['ragdoll', 'Ragdoll', 4.5, 9], ['bengal', 'Bengal', 3.6, 6.8], ['sphynx', 'Sphynx', 2.7, 5.4], ['fold', 'Scottish Fold', 2.7, 6], ['abyssinian', 'Abyssinian', 2.7, 4.5], ['nfc', 'Norwegian Forest or Siberian', 4, 8]];
  Tools.define('cat-ideal-weight-calculator', root => {
    UI.calc(root, {
      fields: [sysField, { id: 'w', label: 'Current weight', type: 'number', value: 13 },
        { id: 'bcs', label: 'Body condition score (1–9)', type: 'select', value: '7', full: true, options: BCS.map(b => [String(b[0]), b[1]]) },
        { id: 'breed', label: 'Breed', type: 'select', value: 'dsh', full: true, options: CAT_BREEDS.map(b => [b[0], b[1]]) }],
      compute(v) {
        if (!(v.w > 0)) return null;
        const kg = kgOf(v, v.w), b = +v.bcs, ideal = kg / (1 + 0.1 * (b - 5)), diff = kg - ideal, br = CAT_BREEDS.find(x => x[0] === v.breed);
        const breedRow = { k: `Typical ${br[1].split(' /')[0]} weight`, v: `${wt(br[2], v.sys)} – ${wt(br[3], v.sys)}`, s: 'healthy adult range; males are usually at the top' };
        const outside = ideal < br[2] * 0.85 || ideal > br[3] * 1.15 ? '<div class="notice mt">The ideal weight from body shape falls outside the usual range for this breed. That can be normal for a small or large-framed cat, but double-check the body score with your vet.</div>' : '';
        const food = c => `about ${fmt(c / 400, 2)} cups of dry food (400 kcal per cup) or ${fmt(c / 85, 1)} × 3 oz cans of wet food (85 kcal each)`;
        if (b === 5) { const c = rer(kg) * 1.2; return { results: [{ k: 'Ideal weight', v: wt(kg, v.sys), main: true, s: 'Your cat is already at a healthy weight' }, breedRow, { k: 'Daily calories to stay there', v: `about ${fmt(c, 0)} kcal`, s: food(c) }], html: outside }; }
        if (b < 5) return { results: [{ k: 'Ideal weight', v: wt(ideal, v.sys), main: true, s: `about ${wt(-diff, v.sys)} to gain` }, { k: 'Underweight by', v: `${fmt(-diff / ideal * 100, 0)}%` }, breedRow],
          html: '<div class="notice warn mt">Weight loss in a cat that eats normally is often a sign of hyperthyroidism, diabetes, kidney disease or dental pain. Book a vet check before changing the diet.</div>' + outside };
        const weeks = Math.ceil(Math.log(ideal / kg) / Math.log(0.99)), cals = rer(ideal) * 0.8;
        return { results: [{ k: 'Ideal weight', v: wt(ideal, v.sys), main: true, s: `${wt(diff, v.sys)} to lose` }, { k: 'Overweight by', v: `${fmt(diff / ideal * 100, 0)}%`, s: b >= 8 ? 'obese' : 'overweight' }, breedRow,
          { k: 'Safe time to get there', v: `about ${weeks} weeks`, s: 'losing about 1% of body weight a week' }, { k: 'Daily calories while losing', v: `${fmt(cals, 0)} kcal`, s: food(cals) },
          { k: 'Weekly loss target', v: `${wt(kg * 0.005, v.sys, 2)} – ${wt(kg * 0.01, v.sys, 2)}`, s: 'no more than 2% a week' }],
          html: '<div class="notice warn mt">Never put a cat on a crash diet or let it go without food for more than a day: fast weight loss can cause hepatic lipidosis (fatty liver), which is life-threatening.</div>' + outside,
          note: 'Each body condition point above 5 means about 10% extra body weight, based on the 9-point scale used by vets (WSAVA). Weigh your cat every 2–4 weeks and adjust the food if the loss stops. Check with your vet before starting a diet.' };
      },
    });
  });

  // ---------- Aquarium stocking ----------
  // [id, name, adult size in, bulk factor, min group, min tank gal, temp °F low, high]
  const FISH = [['', '— none —'], ['neon', 'Neon tetra', 1.5, 0.8, 6, 10, 70, 81], ['cardinal', 'Cardinal tetra', 2, 0.8, 6, 20, 75, 84], ['ember', 'Ember tetra', 0.8, 0.8, 8, 10, 73, 84],
    ['rasbora', 'Harlequin rasbora', 2, 0.9, 6, 10, 72, 81], ['danio', 'Zebra danio', 2, 0.8, 6, 10, 64, 79], ['wcm', 'White cloud minnow', 1.5, 0.8, 6, 10, 60, 72],
    ['guppy', 'Guppy', 2, 0.9, 3, 10, 72, 82], ['platy', 'Platy', 2.5, 1.1, 3, 10, 70, 80], ['molly', 'Molly', 4, 1.2, 3, 20, 72, 82], ['sword', 'Swordtail', 5, 1, 3, 29, 72, 80],
    ['cherrybarb', 'Cherry barb', 2, 1, 6, 20, 73, 81], ['tigerbarb', 'Tiger barb', 3, 1.2, 6, 29, 72, 82], ['cory', 'Corydoras catfish', 2.5, 1.2, 6, 20, 72, 79],
    ['oto', 'Otocinclus', 1.8, 0.8, 6, 20, 72, 79], ['kuhli', 'Kuhli loach', 4, 0.5, 6, 20, 75, 86], ['betta', 'Betta (male)', 2.5, 1, 1, 5, 76, 82],
    ['honey', 'Honey gourami', 2, 1, 1, 10, 72, 82], ['dwarfg', 'Dwarf gourami', 3.5, 1.2, 1, 10, 72, 82], ['pearlg', 'Pearl gourami', 4.5, 1.3, 1, 30, 77, 82],
    ['ram', 'German blue ram', 2.5, 1.3, 1, 20, 78, 85], ['angel', 'Angelfish', 6, 1.6, 1, 30, 76, 84], ['bn', 'Bristlenose pleco', 5, 1.5, 1, 30, 73, 81],
    ['gold', 'Fancy goldfish', 6, 3, 1, 30, 65, 72], ['clown', 'Clown loach', 12, 1.3, 5, 75, 75, 86], ['shrimp', 'Cherry shrimp', 1, 0.15, 6, 5, 65, 80], ['snail', 'Mystery or nerite snail', 1.5, 0.5, 1, 5, 68, 82]];
  const fishSel = (n, val) => ({ id: 'f' + n, label: `Fish ${n}`, type: 'select', value: val, options: FISH.map(f => [f[0], f[1]]) });
  const fishNum = (n, val) => ({ id: 'n' + n, label: 'How many', type: 'number', value: val, show: v => !!v['f' + n] });
  Tools.define('aquarium-stocking-calculator', root => {
    UI.calc(root, {
      fields: [{ id: 'sys', label: 'Units', type: 'seg', value: 'gal', options: [['gal', 'US gallons'], ['l', 'Litres']], full: true },
        { id: 'vol', label: 'Tank size', type: 'number', value: 29 },
        { id: 'filt', label: 'Filtration', type: 'seg', value: 'std', full: true, options: [['std', 'Standard'], ['strong', 'Rated for 2× the tank'], ['planted', 'Heavily planted']] },
        fishSel(1, 'neon'), fishNum(1, 10), fishSel(2, 'cory'), fishNum(2, 6), fishSel(3, 'honey'), fishNum(3, 1), fishSel(4, ''), fishNum(4, 1), fishSel(5, ''), fishNum(5, 1)],
      compute(v) {
        if (!(v.vol > 0)) return null;
        const gal = v.sys === 'l' ? v.vol / 3.785 : v.vol, cap = gal * { std: 1.4, strong: 1.75, planted: 1.6 }[v.filt];
        const picked = [1, 2, 3, 4, 5].filter(n => v['f' + n] && v['n' + n] > 0).map(n => ({ f: FISH.find(x => x[0] === v['f' + n]), n: Math.round(v['n' + n]) }));
        if (!picked.length) return { results: [{ k: 'Stocking level', v: '0%', main: true, s: 'Pick some fish to see how full the tank would be' }] };
        const load = picked.reduce((s, p) => s + p.f[2] * p.f[3] * p.n, 0), pct = load / cap * 100;
        const band = pct < 70 ? ['Lightly stocked', 'success', 'Room for more fish.'] : pct <= 100 ? ['Well stocked', 'success', 'A good, balanced level for most tanks.'] : pct <= 130 ? ['Heavily stocked', 'warn', 'Only with strong filtration, a light hand with food and 30–50% water changes every week.'] : ['Overstocked', 'error', 'Too many fish for this tank: expect ammonia spikes, stress and disease. Remove some fish or choose a bigger tank.'];
        const warn = [];
        for (const p of picked) {
          if (p.n < p.f[4]) warn.push(`${p.f[1]}: keep at least ${p.f[4]} together — they are a schooling or group species.`);
          if (gal < p.f[5]) warn.push(`${p.f[1]}: needs a tank of at least ${v.sys === 'l' ? fmt(p.f[5] * 3.785, 0) + ' litres' : p.f[5] + ' gallons'}.`);
        }
        const betta = picked.find(p => p.f[0] === 'betta'); if (betta && betta.n > 1) warn.push('Male bettas fight: keep only one per tank.');
        if (betta && picked.some(p => /tigerbarb|gold/.test(p.f[0]))) warn.push('Tiger barbs and goldfish nip at a betta’s long fins.');
        if (picked.some(p => p.f[0] === 'gold') && picked.some(p => p.f[0] !== 'gold' && p.f[0] !== 'snail')) warn.push('Goldfish are cold-water fish with a heavy bioload. Keep them in their own tank, without tropical fish.');
        if (picked.some(p => p.f[0] === 'shrimp') && picked.some(p => /angel|gold|clown|dwarfg|pearlg|tigerbarb/.test(p.f[0]))) warn.push('Larger fish will eat cherry shrimp.');
        const tlo = Math.max(...picked.map(p => p.f[6])), thi = Math.min(...picked.map(p => p.f[7]));
        if (tlo > thi) warn.push(`These fish need different temperatures: no single setting suits them all (${picked.map(p => `${p.f[1]} ${p.f[6]}–${p.f[7]} °F`).join(', ')}).`);
        const tempTxt = tlo <= thi ? `${tlo}–${thi} °F (${fmt((tlo - 32) / 1.8, 0)}–${fmt((thi - 32) / 1.8, 0)} °C)` : 'no overlap';
        const rows = picked.map(p => ({ c: [`${p.n} × ${p.f[1]}`, `${p.f[2]} in`, `${fmt(p.f[2] * p.f[3] * p.n / cap * 100, 0)}%`] }));
        rows.push({ on: true, c: ['Total', '', `${fmt(pct, 0)}%`] });
        const html = `<div class="notice ${band[1]} mt"><strong>${band[0]}.</strong> ${band[2]}</div>` + warn.map(w => `<div class="notice warn mt">${w}</div>`).join('') +
          `<div class="table-wrap mt"><table class="table"><thead><tr><th>Fish</th><th class="num">Adult size</th><th class="num">Share of tank</th></tr></thead><tbody>${rows.map(r => `<tr${r.on ? ' style="font-weight:700"' : ''}>${r.c.map((c, i) => `<td${i ? ' class="num"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
        return { results: [{ k: 'Stocking level', v: `${fmt(pct, 0)}%`, main: true, s: band[0] },
          { k: 'Shared temperature', v: tempTxt, s: tlo <= thi ? 'set the heater inside this range' : 'see the warning below' },
          { k: 'Weekly water change', v: pct <= 100 ? '20–30%' : '30–50%' }, { k: 'Problems found', v: `${warn.length}`, s: warn.length ? 'see the notes below' : 'no conflicts found' }],
          html, note: 'Stocking is worked out from each fish’s adult size, weighted for body bulk (a goldfish makes far more waste than a tetra of the same length), against the tank size, with more room allowed for strong filters and live plants. It is a guide, not a guarantee: add fish a few at a time, and test for ammonia and nitrite while the filter catches up.' };
      },
    });
  });
})();
