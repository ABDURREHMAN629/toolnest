module.exports = {
  title: 'How to Calculate Your GPA (Step by Step) and Convert It to a Percentage',
  desc: 'Calculate your GPA with a worked example, see how CGPA really works across semesters, and avoid the mistakes in converting a GPA to a percentage.',
  date: '2026-10-26',
  updated: '2026-12-25',
  tools: ['gpa-calculator', 'cgpa-calculator', 'cgpa-to-percentage'],
  faq: [
    ['What is a good GPA?', 'On a 4.0 scale, 3.0 is a B average. For comparison, US high-school graduates averaged 3.11 in 2019, so 3.5 or above stands out. What counts as good depends on your school and what you are applying for.'],
    ['What is the difference between GPA and CGPA?', 'GPA usually means your grade point average for one semester or term. CGPA (cumulative GPA) is the average across all your semesters, weighted by credit hours.'],
    ['How do I convert a 3.5 GPA to a percentage?', 'The simple method gives 3.5 ÷ 4 × 100 = 87.5%, but many universities use their own table. Look at your transcript or student handbook first, and use the simple method only if nothing else is given.'],
    ['How do I convert CGPA to percentage for CBSE?', 'CBSE used CGPA × 9.5 for its class 9 and 10 results. For example, a CGPA of 8.2 is 8.2 × 9.5 = 77.9%. Universities have their own formulas, so do not use this one for a degree unless yours says so.'],
    ['Do all courses count equally in my GPA?', 'No. Courses are weighted by their credit hours, so a 4-credit course affects your GPA more than a 1-credit course.'],
    ['Can I average my semester GPAs to get my CGPA?', 'Only if every semester had the same number of credits. A 2.0 over 6 credits and a 4.0 over 18 credits look like an average of 3.0, but the real CGPA is (2 × 6 + 4 × 18) ÷ 24 = 3.5.'],
  ],
  html: `
<blockquote><p><strong>Quick answer:</strong> multiply each course's grade points by its credit hours, add those numbers up, and divide by your total credit hours. <strong>GPA = Σ (grade points × credits) ÷ Σ credits.</strong> A free <a href="/gpa-calculator">GPA calculator</a> does it for you as you type.</p></blockquote>

<p>GPA is one multiplication, one addition and one division. Still, two mistakes are very common: averaging the semester GPAs instead of weighting them by credits, and turning the GPA into a percentage with a formula that belongs to another country. This page does the sums step by step and shows what each mistake costs.</p>

<h2>Step 1: Convert each grade to grade points</h2>
<p>Most universities in the USA use a 4.0 scale like this one, and many other countries, Pakistan among them, use something very close to it:</p>
<div class="table-wrap"><table class="table">
<thead><tr><th>Grade</th><th class="num">Points</th><th>Grade</th><th class="num">Points</th></tr></thead>
<tbody>
<tr><td>A+ / A</td><td class="num">4.00</td><td>C+</td><td class="num">2.33</td></tr>
<tr><td>A-</td><td class="num">3.67</td><td>C</td><td class="num">2.00</td></tr>
<tr><td>B+</td><td class="num">3.33</td><td>C-</td><td class="num">1.67</td></tr>
<tr><td>B</td><td class="num">3.00</td><td>D+</td><td class="num">1.33</td></tr>
<tr><td>B-</td><td class="num">2.67</td><td>D</td><td class="num">1.00</td></tr>
<tr><td></td><td></td><td>F</td><td class="num">0.00</td></tr>
</tbody></table></div>
<p>Some schools use slightly different values (for example 3.7 for an A-, or 4.3 for an A+), so check your own grading policy.</p>

<h2>Step 2: Multiply by credit hours and divide</h2>
<p>Here's a worked example for one semester:</p>
<div class="table-wrap"><table class="table">
<thead><tr><th>Course</th><th>Grade</th><th class="num">Points</th><th class="num">Credits</th><th class="num">Points × credits</th></tr></thead>
<tbody>
<tr><td>Mathematics</td><td>A</td><td class="num">4.00</td><td class="num">3</td><td class="num">12.00</td></tr>
<tr><td>Physics</td><td>B+</td><td class="num">3.33</td><td class="num">4</td><td class="num">13.32</td></tr>
<tr><td>English</td><td>A-</td><td class="num">3.67</td><td class="num">3</td><td class="num">11.01</td></tr>
<tr><td><strong>Total</strong></td><td></td><td></td><td class="num"><strong>10</strong></td><td class="num"><strong>36.33</strong></td></tr>
</tbody></table></div>
<p><strong>GPA = 36.33 ÷ 10 = 3.63.</strong></p>
<p>Physics, with 4 credits, pulls the average more than the 3-credit courses. If you have one evening left before the exams, that is where it counts.</p>
<p>Enter your courses, grades and credits into the calculator to get your GPA instantly, along with the matching letter grade and percentage:</p>
{{tool:gpa-calculator}}

<h2>How cumulative GPA (CGPA) works</h2>
<p>Your cumulative GPA combines every semester, weighted by credit hours. It is <em>not</em> the average of your semester GPAs. A 2.0 over 6 credits and a 4.0 over 18 credits look like 3.0, but the real result is (2 × 6 + 4 × 18) ÷ 24 = <strong>3.5</strong>.</p>
<p>Example: you have a CGPA of 3.40 from 60 credits, and you just earned a 3.63 over 10 credits. Your new CGPA is:</p>
<p><strong>(3.40 × 60 + 3.63 × 10) ÷ (60 + 10) = 240.3 ÷ 70 ≈ 3.43</strong></p>
<h3>How much can one great semester change?</h3>
<p>Less every year. Say your CGPA is 3.00 and you get straight A's (4.0) in the next 15 credits:</p>
<div class="table-wrap"><table class="table">
<thead><tr><th class="num">Credits you already have</th><th class="num">New CGPA</th></tr></thead>
<tbody>
<tr><td class="num">15</td><td class="num">3.50</td></tr>
<tr><td class="num">30</td><td class="num">3.33</td></tr>
<tr><td class="num">60</td><td class="num">3.20</td></tr>
<tr><td class="num">90</td><td class="num">3.14</td></tr>
</tbody></table></div>
<p>So if you need a certain CGPA for a scholarship or a master's degree, do this sum in your second year, not in your last. The <a href="/gpa-calculator">GPA calculator</a> can add a semester to your current CGPA, and the <a href="/cgpa-calculator">CGPA calculator</a> combines several semesters at once.</p>
{{tool:cgpa-calculator}}

<h2>Weighted vs unweighted GPA</h2>
<p>An <strong>unweighted GPA</strong> uses the standard 0–4.0 scale for every course. Many US high schools also report a <strong>weighted GPA</strong>, which adds extra points for harder classes, commonly +0.5 for honors and +1.0 for AP or IB courses, so it can go above 4.0. Colleges usually see both. The calculators here give unweighted GPA; to estimate a weighted GPA, add your school's bonus to each eligible course's points before multiplying by credits. If your course grade itself comes from weighted assignments and exams, work it out first with the <a href="/grade-calculator">grade calculator</a>, and use the <a href="/average-calculator">average calculator</a> to find the simple mean of a list of scores.</p>

<h2>Other grading scales</h2>
<ul>
<li><strong>10-point scale</strong> (common in India): O = 10, A+ = 9, A = 8, B+ = 7, B = 6, C = 5, P = 4, F = 0.</li>
<li><strong>5.0 scale</strong> (used in some countries and universities): A = 5, B = 4, C = 3, D = 2, E = 1, F = 0.</li>
</ul>
<p>The method is the same on every scale: grade points × credits, added up, divided by total credits.</p>

<h2>How to convert GPA or CGPA to a percentage</h2>
<p>There is no worldwide formula. If your university has an official one (look on the back of the transcript), use that and ignore the rest of this section. Otherwise these are common:</p>
<div class="table-wrap"><table class="table">
<thead><tr><th>Scale</th><th>Method</th><th>Example</th></tr></thead>
<tbody>
<tr><td>4.0 scale</td><td>GPA ÷ 4 × 100</td><td>3.5 → 87.5%</td></tr>
<tr><td>5.0 scale</td><td>GPA ÷ 5 × 100</td><td>4.2 → 84%</td></tr>
<tr><td>10-point (CBSE class 9–10, and some universities)</td><td>CGPA × 9.5</td><td>8.2 → 77.9%</td></tr>
<tr><td>10-point (VTU, some schemes)</td><td>(CGPA − 0.75) × 10</td><td>8.2 → 74.5%</td></tr>
</tbody></table></div>
<p>VTU has used different formulas for different schemes, so check the one for your batch.</p>
<p><strong>Be careful with "÷ 4 × 100".</strong> It turns a 3.0 into 75%. But in the US a 3.0 is a B, and the College Board's table puts a B at 80–89%. The simple formula makes a US student look worse than they were. If a form asks for a percentage, write the GPA with its scale next to it, for example "3.0 / 4.0".</p>
<p>The converter supports all of these and also works backwards, from percentage to CGPA:</p>
{{tool:cgpa-to-percentage}}

<h2>How to raise your GPA</h2>
<ul>
<li><strong>Focus on high-credit courses.</strong> They carry the most weight.</li>
<li><strong>Check retake policies.</strong> Many universities replace a failed or low grade when you retake the course.</li>
<li><strong>Plan your target.</strong> Use the calculator to see what grades you need this semester to reach a goal CGPA.</li>
<li><strong>Act early.</strong> The table above shows why.</li>
</ul>
`,
};
