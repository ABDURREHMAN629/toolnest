module.exports = {
  title: 'What Is a Healthy BMI? BMI Chart for Women and Men by Height',
  desc: 'The healthy BMI range, a chart of healthy weights for every height in pounds and kilograms, the lower limits used for some ethnic groups, and what BMI misses.',
  date: '2026-11-01',
  updated: '2026-12-25',
  tools: ['bmi-calculator', 'ideal-weight-calculator', 'body-fat-calculator'],
  faq: [
    ['What is a healthy BMI?', 'For adults, a BMI from 18.5 to 24.9 is classed as a healthy weight by the World Health Organization. Under 18.5 is underweight, 25 to 29.9 is overweight, and 30 or above is obese.'],
    ['Is the healthy BMI different for women and men?', 'No. Adult BMI categories are the same for women and men. Women tend to have more body fat than men at the same BMI, which is one reason BMI is a screening tool rather than a diagnosis.'],
    ['What is a healthy weight for 5\'4" female?', 'For a height of 5\'4" (163 cm), a BMI of 18.5–24.9 corresponds to roughly 108–145 lb (49–66 kg). The same range applies to men of that height.'],
    ['Why are BMI cut-offs lower for Asian people?', 'At the same BMI, people with a South Asian, Chinese or other Asian background have a higher risk of type 2 diabetes and heart disease. The NHS therefore uses 23 for overweight and 27.5 for obese. It uses the same lower limits for people with a Middle Eastern, Black African or African-Caribbean background.'],
    ['Does BMI work for children?', 'Not with adult cut-offs. Children and teens (2–19) are assessed with BMI-for-age percentiles, which compare them to other children of the same age and sex.'],
  ],
  html: `
<blockquote><p><strong>Quick answer:</strong> for adults, a <strong>healthy BMI is 18.5 to 24.9</strong>. Below 18.5 is underweight, 25–29.9 is overweight and 30 or more is obese. The ranges are the same for women and men. Enter your height and weight below to see your BMI and the healthy weight range for your height.</p></blockquote>

<p>BMI is your weight divided by your height squared. It can't tell muscle from fat and says nothing about where the fat sits. Doctors still start with it because it takes a few seconds and costs nothing. Below you'll find the chart, the lower limits that apply to several ethnic groups, and one check with a tape measure that covers what BMI misses.</p>
{{tool:bmi-calculator}}

<h2>BMI categories for adults</h2>
<div class="table-wrap"><table class="table">
<thead><tr><th>BMI</th><th>Category (WHO)</th><th>Asian cut-offs</th></tr></thead>
<tbody>
<tr><td>Below 18.5</td><td>Underweight</td><td>Below 18.5</td></tr>
<tr><td>18.5 – 24.9</td><td><strong>Healthy weight</strong></td><td>18.5 – 22.9</td></tr>
<tr><td>25 – 29.9</td><td>Overweight</td><td>23 – 27.4</td></tr>
<tr><td>30 – 34.9</td><td>Obese (class 1)</td><td rowspan="3">27.5 and above</td></tr>
<tr><td>35 – 39.9</td><td>Obese (class 2)</td></tr>
<tr><td>40 and above</td><td>Obese (class 3)</td></tr>
</tbody></table></div>

<h2>Healthy weight chart by height</h2>
<p>This chart shows the weight range that gives a BMI of 18.5–24.9 at each height. It applies to both women and men.</p>
<div class="table-wrap"><table class="table">
<thead><tr><th>Height</th><th class="num">Healthy weight (lb)</th><th class="num">Healthy weight (kg)</th></tr></thead>
<tbody>
<tr><td>4'10" (147 cm)</td><td class="num">89 – 119</td><td class="num">40 – 54</td></tr>
<tr><td>5'0" (152 cm)</td><td class="num">95 – 127</td><td class="num">43 – 58</td></tr>
<tr><td>5'2" (157 cm)</td><td class="num">101 – 136</td><td class="num">46 – 62</td></tr>
<tr><td>5'4" (163 cm)</td><td class="num">108 – 145</td><td class="num">49 – 66</td></tr>
<tr><td>5'6" (168 cm)</td><td class="num">115 – 154</td><td class="num">52 – 70</td></tr>
<tr><td>5'8" (173 cm)</td><td class="num">122 – 164</td><td class="num">55 – 74</td></tr>
<tr><td>5'10" (178 cm)</td><td class="num">129 – 174</td><td class="num">58 – 79</td></tr>
<tr><td>6'0" (183 cm)</td><td class="num">136 – 184</td><td class="num">62 – 83</td></tr>
<tr><td>6'2" (188 cm)</td><td class="num">144 – 194</td><td class="num">65 – 88</td></tr>
<tr><td>6'4" (193 cm)</td><td class="num">152 – 205</td><td class="num">69 – 93</td></tr>
</tbody></table></div>
<p>Your exact range for any height appears in the <a href="/bmi-calculator">BMI calculator</a> under "Healthy weight for your height".</p>

<h2>How BMI is calculated</h2>
<ul>
<li><strong>Metric:</strong> BMI = weight (kg) ÷ height (m)². For 68 kg and 1.70 m: 68 ÷ (1.70 × 1.70) = 68 ÷ 2.89 = <strong>23.5</strong>.</li>
<li><strong>Imperial:</strong> BMI = 703 × weight (lb) ÷ height (in)². For 150 lb and 5'5" (65 in): 703 × 150 ÷ 4,225 = <strong>25.0</strong>.</li>
</ul>

<h2>Is a healthy BMI different for women and men?</h2>
<p>The adult categories are identical for everyone 20 and over. What differs is body composition: at the same BMI, women typically carry more body fat than men, and very muscular people of either sex can have an "overweight" BMI while being lean. If you want a closer look at body composition, the <a href="/body-fat-calculator">body fat calculator</a> estimates body fat percentage from simple tape measurements.</p>

<h2>Asian BMI cut-offs, and who else they apply to</h2>
<p>For people with a South Asian, Chinese, other Asian, Middle Eastern, Black African or African-Caribbean background, the NHS counts a BMI of <strong>23 to 27.4 as overweight</strong> and <strong>27.5 or more as obese</strong>. Type 2 diabetes and heart disease show up at a lower BMI in these groups. The two numbers go back to a World Health Organization expert consultation published in The Lancet in 2004.</p>
<p>It can change your result. Take someone who is 165 cm tall and weighs 65 kg, a BMI of 23.9. Our calculator says "Healthy weight" with the standard limits. Tick <strong>Use Asian BMI cut-offs</strong> and the same person is "Overweight", with a healthy range that ends at 62.3 kg and not at 67.8 kg.</p>

<h2>BMI for children and teenagers</h2>
<p>Adult categories don't apply to anyone under 20, because children's body fat changes as they grow and differs between boys and girls. Instead, a child's BMI is compared with others of the same age and sex using growth charts:</p>
<ul>
<li>Below the 5th percentile: underweight</li>
<li>5th to below the 85th percentile: healthy weight</li>
<li>85th to below the 95th percentile: overweight</li>
<li>95th percentile and above: obese</li>
</ul>
<p>Your child's doctor or school nurse can plot this on the correct chart.</p>

<h2>What BMI misses, and the tape-measure check</h2>
<p>Fat around the waist carries more risk than fat elsewhere, and BMI can't see it. So measure your waist and divide it by your height, both in the same unit. NICE, which writes the UK's health guidelines, uses these bands for adults with a BMI under 35:</p>
<div class="table-wrap"><table class="table">
<thead><tr><th>Waist ÷ height</th><th>What it means</th></tr></thead>
<tbody>
<tr><td>0.4 to 0.49</td><td>No increased health risk</td></tr>
<tr><td>0.5 to 0.59</td><td>Increased risk</td></tr>
<tr><td>0.6 or more</td><td>Further increased risk</td></tr>
</tbody></table></div>
<p>NICE's own example is a 96.5 cm waist at 170 cm tall: 96.5 ÷ 170 = 0.57, in the middle band. The simple version is to keep your waist under half your height. The bands are the same for women and men, for every ethnic group, and for people with a lot of muscle, which is exactly where BMI goes wrong.</p>
<p>Two more limits of BMI: older adults lose muscle, so a "healthy" number can hide low muscle mass, and it isn't used to judge weight during pregnancy. If your result worries you, take it to a doctor. Blood pressure, blood sugar and family history say more than one number can.</p>

<h2>Next steps</h2>
<p>The <a href="/ideal-weight-calculator">ideal weight calculator</a> compares the classic ideal-weight formulas for your height. If you're planning to change your weight, see <a href="/blog/how-many-calories-should-i-eat-a-day">how many calories you need a day</a>.</p>
`,
};
