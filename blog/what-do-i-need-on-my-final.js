module.exports = {
  title: 'What Do I Need on My Final? The Formula and a Quick Calculator',
  desc: 'Work out what score you need on your final exam to pass or get an A: the formula, worked examples, target charts, and a shortcut you can do in your head.',
  date: '2026-11-01',
  updated: '2026-12-25',
  tools: ['grade-calculator', 'gpa-calculator', 'average-calculator'],
  faq: [
    ['What is the formula for the grade I need on my final?', 'Required final score = (target grade − current grade × (1 − final weight)) ÷ final weight, with the weight written as a decimal. With an 82% current grade, a final worth 25% and a target of 80%: (80 − 82 × 0.75) ÷ 0.25 = 74%.'],
    ['What do I need on my final to pass?', 'Use the same formula with your school\'s passing grade as the target, often 60% or 70%. If your current grade is already well above it, you may need surprisingly little, but check your syllabus for a minimum score on the final itself.'],
    ['What if I need more than 100% on the final?', 'Then that target can\'t be reached from the final alone. Ask about extra credit, dropped lowest scores, or whether any assignments can still be resubmitted, and aim for the next grade boundary down.'],
    ['How much does a final worth 20% affect my grade?', 'Every 10 points you score on a final worth 20% changes your course grade by 2 points. A final worth 40% moves your grade 4 points for every 10.'],
    ['Does my current grade include the final?', 'No. For this calculation your current grade should be your weighted grade on everything except the final. Many school portals show exactly this number, but check that missing work has been entered as a zero.'],
  ],
  html: `
<blockquote><p><strong>Quick answer:</strong> <strong>Needed on final = (target − current × (1 − w)) ÷ w</strong>, where <em>w</em> is the final's weight as a decimal. With a current grade of 82%, a final worth 25%, and a target of 80%: (80 − 82 × 0.75) ÷ 0.25 = <strong>74%</strong>. Enter your own numbers in the calculator below.</p></blockquote>

<p>Some students need a 58 on the final to keep their B. Others need a 104 and don't know it yet. Two numbers settle it: your grade so far and what the final is worth.</p>
{{tool:grade-calculator}}

<h2>What you need to know first</h2>
<ol>
<li><strong>Your current grade:</strong> your weighted grade on everything before the final. Canvas, Blackboard and PowerSchool usually show it.</li>
<li><strong>What the final is worth:</strong> it's in the syllabus, often somewhere between 15% and 40% of the course grade.</li>
<li><strong>Your target:</strong> the lowest percentage for the letter you want, for example 90% for an A or 80% for a B on a common US scale.</li>
</ol>
<p><strong>Check what the portal is counting.</strong> Canvas normally shows a grade that skips anything not graded yet. If you missed an assignment and the zero hasn't been entered, the number on your screen is higher than where you really stand. Count that zero yourself before you use the formula.</p>

<h2>The final grade formula, step by step</h2>
<p>Say your current grade is <strong>78%</strong>, the final is worth <strong>40%</strong>, and you want at least <strong>80%</strong> in the course.</p>
<ol>
<li>Write the weight as a decimal: 40% = 0.40. Everything else is worth 1 − 0.40 = 0.60.</li>
<li>Multiply your current grade by the "everything else" share: 78 × 0.60 = 46.8. That's the part of your course grade you've already earned.</li>
<li>Subtract it from your target: 80 − 46.8 = 33.2. That's what the final still has to contribute.</li>
<li>Divide by the final's weight: 33.2 ÷ 0.40 = <strong>83%</strong>.</li>
</ol>
<p>You need 83% on the final to finish with an 80%.</p>

<h2>The shortcut: what each missing point costs</h2>
<p>There's a pattern hiding in that formula. Every point you are below your target has to be paid back on the final several times over, and how many times depends only on the weight:</p>
<div class="table-wrap"><table class="table">
<thead><tr><th>Final is worth</th><th>10%</th><th>15%</th><th>20%</th><th>25%</th><th>30%</th><th>40%</th><th>50%</th></tr></thead>
<tbody><tr><td>Each missing point costs</td><td>9</td><td>5.7</td><td>4</td><td>3</td><td>2.3</td><td>1.5</td><td>1</td></tr></tbody>
</table></div>
<p><strong>Needed on the final = target + points you're short × that number.</strong> Say you have 78 and want 80, so you're 2 points short. If the final is worth 20%, you need 80 + 2 × 4 = <strong>88</strong>. If it's worth 40%, you need 80 + 2 × 1.5 = <strong>83</strong>. Same student, same goal, five points apart.</p>
<p>It works in your favour too. With 83 so far and a 25% final, you are 3 points above 80, so you could score as low as 80 − 3 × 3 = <strong>71</strong> and still finish on 80.</p>

<h2>Final exam target charts</h2>
<p><strong>Current grade 82%, final worth 25%:</strong></p>
<div class="table-wrap"><table class="table">
<thead><tr><th>Target course grade</th><th class="num">Needed on final</th></tr></thead>
<tbody>
<tr><td>A (90%)</td><td class="num">114% (not reachable)</td></tr>
<tr><td>B (80%)</td><td class="num">74%</td></tr>
<tr><td>C (70%)</td><td class="num">34%</td></tr>
<tr><td>D (60%)</td><td class="num">Already secured</td></tr>
</tbody></table></div>
<p><strong>Current grade 78%, final worth 40%:</strong></p>
<div class="table-wrap"><table class="table">
<thead><tr><th>Target course grade</th><th class="num">Needed on final</th></tr></thead>
<tbody>
<tr><td>A (90%)</td><td class="num">108% (not reachable)</td></tr>
<tr><td>B (80%)</td><td class="num">83%</td></tr>
<tr><td>C (70%)</td><td class="num">58%</td></tr>
<tr><td>D (60%)</td><td class="num">33%</td></tr>
</tbody></table></div>
<p>A heavier final gives you more room to move, in both directions.</p>
<p>Ask about rounding as well. If your school turns 89.5 into an A, use 89.5 as your target instead of 90. On a final worth 25%, that half point saves you 2 points on the exam.</p>

<h2>How to use the grade calculator</h2>
<ol>
<li>Add each assessment (assignments, quizzes, midterm, labs) with your score and its weight.</li>
<li>The calculator shows your <strong>current weighted grade</strong> and the matching letter grade.</li>
<li>Under "What do I need on the final?", enter the final's weight and your target. You'll see the score you need, or a message if the target is out of reach or already secured.</li>
</ol>
<p>Your weights won't add up to 100% before the final, and they don't need to. The example that loads with the calculator shows it: 88 on assignments, 76 on quizzes and 81 on the midterm cover 60% of the course. That gives a current grade of 82.08%, and 76.9% on the final is enough to finish with 80.</p>

<h2>If the grade you want is out of reach</h2>
<ul>
<li><strong>Ask about extra credit</strong> and replacement policies. Some courses let the final replace your lowest midterm.</li>
<li><strong>Check for dropped scores.</strong> Many syllabuses drop the lowest quiz or homework, which raises your current grade.</li>
<li><strong>Look for late work</strong> that can still be submitted for partial credit.</li>
<li><strong>Aim for the next boundary.</strong> Securing a solid B+ protects your GPA far more than a missed A becoming a C.</li>
</ul>

<h2>How the final affects your GPA</h2>
<p>Your final course grade becomes the letter grade that goes into your GPA, weighted by the course's credit hours. A 4-credit course moves your GPA more than a 1-credit lab. Once you know your likely letter grades, put them into the <a href="/gpa-calculator">GPA calculator</a> to see your semester GPA, or read <a href="/blog/how-to-calculate-gpa">how GPA is calculated</a>.</p>
<p>Need a simple average of a list of scores instead of a weighted one? The <a href="/average-calculator">average calculator</a> handles that, and our guide to <a href="/blog/how-to-calculate-average">calculating averages</a> explains when to use each.</p>
`,
};
