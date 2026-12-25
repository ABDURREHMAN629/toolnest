module.exports = {
  title: 'How Many Calories Should I Eat a Day? Calculator and Chart',
  desc: 'How many calories you need a day to maintain, lose or gain weight: the Mifflin-St Jeor formula with examples, how accurate it is, and the safe minimums.',
  date: '2026-11-01',
  updated: '2026-12-25',
  tools: ['calorie-calculator', 'bmr-calculator', 'bmi-calculator', 'water-intake-calculator'],
  faq: [
    ['How many calories should a woman eat a day?', 'Most adult women need roughly 1,600 to 2,400 calories a day, depending on age, size and activity, according to the Dietary Guidelines for Americans, 2020–2025. The NHS uses 2,000 as its guide for an average woman. A calorie calculator gives a personal estimate.'],
    ['How many calories should a man eat a day?', 'Most adult men need roughly 2,000 to 3,000 calories a day, according to the Dietary Guidelines for Americans, 2020–2025. The NHS uses 2,500 as its guide for an average man. Younger, taller and more active men are at the top of the range.'],
    ['How many calories should I eat to lose weight?', 'A common approach is about 500 calories a day below your maintenance calories, which leads to roughly 0.5 kg (1 lb) of weight loss a week. Most guidance advises not going below about 1,200 calories a day for women or 1,500 for men without medical supervision.'],
    ['What is the difference between BMR and TDEE?', 'BMR (basal metabolic rate) is what your body burns at complete rest. TDEE (total daily energy expenditure) is BMR plus everything you do, such as walking, working and exercise. TDEE is the number to base your eating on.'],
    ['How accurate are calorie calculators?', 'A 2005 review found that the Mifflin-St Jeor formula lands within 10% of a laboratory measurement more often than the other common formulas, but it can be further off for any one person. Use the result as a starting point, follow your weight for two or three weeks, and adjust by 100 to 200 calories if needed.'],
  ],
  html: `
<blockquote><p><strong>Quick answer:</strong> most adult women need about <strong>1,600–2,400 calories a day</strong> and most men about <strong>2,000–3,000</strong>. Your exact number depends on your age, sex, height, weight and how active you are. To lose about 0.5 kg (1 lb) a week, eat around <strong>500 calories less</strong> than your maintenance level. Get your personal numbers below.</p></blockquote>

<p>The "2,000 calories a day" on food labels is a reference value, and it was never meant as your target. A small person with a desk job may hold their weight on 1,600. A tall, active one can need 3,000 or more. Three short steps get you to your own number.</p>
{{tool:calorie-calculator}}

<h2>Step 1: Your BMR (calories at rest)</h2>
<p>Your <strong>basal metabolic rate</strong> is the energy your body uses just to keep you alive if you rested all day: breathing, circulation, keeping warm. The most widely used formula is <strong>Mifflin-St Jeor</strong>:</p>
<ul>
<li><strong>Men:</strong> BMR = 10 × weight (kg) + 6.25 × height (cm) − 5 × age + 5</li>
<li><strong>Women:</strong> BMR = 10 × weight (kg) + 6.25 × height (cm) − 5 × age − 161</li>
</ul>
<p>Example: a 30-year-old woman, 165 cm and 68 kg → 680 + 1,031 − 150 − 161 = <strong>1,400 calories</strong>.</p>
<p>The <a href="/bmr-calculator">BMR calculator</a> also shows the Harris-Benedict result and, if you know your body fat percentage, the Katch-McArdle formula.</p>

<h2>Step 2: Multiply by your activity level (TDEE)</h2>
<p>Your <strong>total daily energy expenditure</strong> adds everything you do on top of resting. Multiply your BMR by the factor that best matches your typical week:</p>
<div class="table-wrap"><table class="table">
<thead><tr><th>Activity level</th><th class="num">Multiply BMR by</th><th class="num">Example woman (BMR 1,400)</th><th class="num">Example man (BMR 1,763)</th></tr></thead>
<tbody>
<tr><td>Sedentary: desk job, little exercise</td><td class="num">1.2</td><td class="num">1,680</td><td class="num">2,115</td></tr>
<tr><td>Light: exercise 1–3 days/week</td><td class="num">1.375</td><td class="num">1,925</td><td class="num">2,423</td></tr>
<tr><td>Moderate: exercise 3–5 days/week</td><td class="num">1.55</td><td class="num">2,170</td><td class="num">2,732</td></tr>
<tr><td>Active: exercise 6–7 days/week</td><td class="num">1.725</td><td class="num">2,415</td><td class="num">3,040</td></tr>
<tr><td>Very active: hard training or a physical job</td><td class="num">1.9</td><td class="num">2,660</td><td class="num">3,349</td></tr>
</tbody></table></div>
<p>The example man is 35 years old, 178 cm and 82 kg. Be honest about activity, because this choice moves the result a lot. An office job with two gym visits a week is "light", not "active". For our example woman the gap between those two rows is 490 calories a day.</p>

<h2>Step 3: Adjust for your goal</h2>
<div class="table-wrap"><table class="table">
<thead><tr><th>Goal</th><th>Daily calories</th><th>Expected change</th></tr></thead>
<tbody>
<tr><td>Lose weight</td><td>TDEE − 500</td><td>About 0.5 kg (1 lb) a week</td></tr>
<tr><td>Lose weight slowly</td><td>TDEE − 250</td><td>About 0.25 kg (½ lb) a week</td></tr>
<tr><td>Maintain</td><td>TDEE</td><td>Stable weight</td></tr>
<tr><td>Gain weight slowly</td><td>TDEE + 250</td><td>About 0.25 kg (½ lb) a week</td></tr>
<tr><td>Gain weight</td><td>TDEE + 500</td><td>About 0.5 kg (1 lb) a week</td></tr>
</tbody></table></div>
<p>For our moderately active example woman, that's about <strong>1,670 calories a day</strong> to lose 0.5 kg a week. The <a href="/calorie-calculator">calorie calculator</a> shows a full table like this for your own numbers.</p>

<h2>How low is too low?</h2>
<p>Very low-calorie diets make it hard to get enough protein, vitamins and minerals, and they often lead to muscle loss and rebound weight gain. General guidance is not to go below about <strong>1,200 calories a day for women</strong> or <strong>1,500 for men</strong> unless a doctor is supervising. The calculator marks any target below these levels with ⚠️.</p>
<p>That happens sooner than you'd expect. Our example woman with a desk job maintains her weight on 1,680. Take off the usual 500 and you get 1,180, already under the line. For someone her size, 250 calories less and a daily walk is the more sensible plan.</p>
<p>If you're pregnant, breastfeeding, under 18, have diabetes or another medical condition, or have a history of eating disorders, talk to a doctor or registered dietitian before changing how much you eat.</p>

<h2>How far can you trust the number?</h2>
<p>The Mifflin-St Jeor formula comes from a 1990 study that measured 498 healthy people aged 19 to 78. When researchers compared the common formulas in 2005, it landed within 10% of a laboratory measurement more often than the others. Ten percent of 1,400 calories is 140 either way, so don't read much into the last two digits of your result. The same review warned that older adults and US ethnic minorities were underrepresented in the studies.</p>
<p>Weight loss also slows down, even when you stick to the plan. A 2011 study in The Lancet, led by the US National Institutes of Health, found that the body needs about a year to complete half of the change that comes from eating less. The rule of 500 calories for 1 lb a week describes the start, not month ten. Our calculator uses that simple rule. The NIH's free Body Weight Planner models the slowdown, so use that one for a goal that is many months away.</p>
<p>What works in practice: eat at your estimated target for two or three weeks, weigh yourself at the same time a few days a week, and move the target by 100 to 200 calories if nothing changes. Recalculate after every 4 to 5 kg (10 lb), because a lighter body needs less.</p>

<h2>What to look at next</h2>
<p>Protein keeps you full and protects muscle while you lose weight, so don't cut it along with everything else. The <a href="/water-intake-calculator">water intake calculator</a> estimates how much you should drink. To see whether your weight is in the healthy range at all, check your <a href="/bmi-calculator">BMI</a> or read <a href="/blog/healthy-bmi-chart">what a healthy BMI is</a>.</p>
`,
};
