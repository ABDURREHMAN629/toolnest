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
        return { results: [{ k: 'Age in human years', v: fmt(h, 0), main: true, s: stage }, { k: 'Life stage', v: stage, s: 'AAHA / AAFP feline life stages' }, { k: 'The old “× 7” rule', v: fmt(age * 7, 0), s: 'Not accurate for cats' }],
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
        const rows = o.ms.map(([d, l]) => ({ on: false, c: [`${d <= day ? '✅ ' : ''}${l}`, `Day ${d}`, dayFmt(addDays(start, d))] }));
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
    conf: v => v.from === 'ovu' ? { days: 63, min: 61, max: 65 } : { days: 63, min: 58, max: 68 },
    ms: [[18, 'Embryos implant in the uterus'], [25, 'Ultrasound can confirm pregnancy'], [28, 'Vet can feel puppies (palpation), day 28–35'], [35, 'Belly and appetite start to grow'], [42, 'Start increasing food (about 10% a week)'], [45, 'X-ray can count the puppies (best after day 55)'], [55, 'Whelping box ready, start checking temperature'], [58, 'Earliest safe delivery'], [63, 'Due date']],
    note: 'Most dogs whelp 63 days after ovulation. Counted from mating the window is wider (58–68 days) because sperm can live for several days. A drop in rectal temperature below 99 °F (37.2 °C) usually means labour within 24 hours. Call your vet if your dog strains for 30–60 minutes without a puppy, or goes past day 68.',
  }));
  Tools.define('cat-pregnancy-calculator', root => pregnancy(root, {
    baby: 'kitten',
    fields: [{ id: 'date', label: 'Date of mating', type: 'date', value: iso(addDays(today(), -30)) }],
    conf: () => ({ days: 65, min: 61, max: 72 }),
    ms: [[16, 'Nipples turn pink and swell (“pinking up”)'], [20, 'Ultrasound can confirm pregnancy'], [21, 'Vet can feel kittens, day 17–25'], [35, 'Belly is visibly rounder, appetite rises'], [45, 'X-ray can count the kittens'], [50, 'Offer a quiet nesting box'], [61, 'Earliest normal delivery'], [65, 'Due date']],
    note: 'Cats are usually pregnant for 63–67 days, and anything from 61 to 72 days can be normal. Most cats give birth without help. Call your vet if your cat strains hard for 20–30 minutes without a kitten, passes green or bloody discharge without a kitten, or goes past day 72.',
  }));

  // ---------- Chocolate ----------
  // Methylxanthines (theobromine + caffeine) per gram, upper typical values from veterinary toxicology references.
  const CHOC = [['white', 'White chocolate', 0.01], ['milk', 'Milk chocolate', 2.4], ['semi', 'Semi-sweet chips / dark chocolate (under 60%)', 5.6], ['dark', 'Dark chocolate 60–85%', 9], ['baking', 'Unsweetened baking chocolate', 16], ['cocoa', 'Cocoa powder (dry)', 26]];
  Tools.define('dog-chocolate-toxicity-calculator', root => {
    UI.calc(root, {
      fields: [sysField, { id: 'w', label: 'Dog’s weight', type: 'number', value: 25 },
        { id: 'type', label: 'Type of chocolate', type: 'select', value: 'milk', options: CHOC.map(c => [c[0], c[1]]), full: true },
        { id: 'amt', label: 'Amount eaten', type: 'number', value: 1.5, hint: 'A standard milk chocolate bar is about 1.5 oz (43 g)' }],
      compute(v) {
        if (!(v.w > 0) || !(v.amt >= 0)) return null;
        const kg = kgOf(v, v.w), g = v.sys === 'us' ? v.amt * 28.3495 : v.amt, c = CHOC.find(x => x[0] === v.type), dose = g * c[2] / kg;
        const lv = dose < 20 ? ['Low risk', 'success', 'Serious poisoning is unlikely at this dose, but upset stomach, vomiting or diarrhoea can still happen.']
          : dose < 40 ? ['Moderate risk', 'warn', 'Expect vomiting, diarrhoea, thirst, restlessness and a fast heart rate. Call your vet now — they may want to make your dog vomit.']
          : dose < 60 ? ['High risk', 'error', 'Heart effects (racing or irregular heartbeat) are likely. This is an emergency — go to a vet now.']
          : ['Severe — life-threatening', 'error', 'Tremors, seizures and heart failure are possible. Go to an emergency vet immediately.'];
        const toxicAt = (kgDose) => { const amt = kgDose * kg / c[2]; return v.sys === 'us' ? `${fmt(amt / 28.3495, 1)} oz` : `${fmt(amt, 0)} g`; };
        return { results: [{ k: 'Toxic dose received', v: `${fmt(dose, 1)} mg/kg`, main: true, s: `theobromine and caffeine, about ${fmt(g * c[2], 0)} mg in total` }, { k: 'Risk level', v: lv[0] },
          { k: `Mild signs start at about`, v: v.type === 'white' ? 'very large amounts' : toxicAt(20), s: `of ${c[1].toLowerCase()} for this dog` }, { k: 'Severe signs at about', v: v.type === 'white' ? 'very large amounts' : toxicAt(40) }],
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
})();
