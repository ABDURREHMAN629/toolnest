module.exports = {
  title: 'How Many Days Between Two Dates? How to Count Days, Weeks and Workdays',
  desc: 'Count the days between any two dates: the quick method, when the end date counts (Schengen counts it, hotels don\'t), working days, and the Excel formulas.',
  date: '2026-11-01',
  updated: '2026-12-25',
  tools: ['date-difference-calculator', 'date-calculator', 'age-calculator'],
  faq: [
    ['How do I count the days between two dates?', 'Subtract the earlier date from the later one. The easiest way is a date difference calculator, or in Excel simply =B1-A1. By hand, count the remaining days in the first month, add the full months in between, then add the days in the last month.'],
    ['Do you include the start and end date when counting days?', 'A normal date difference counts the nights in between, so Monday to Friday is 4 days. If both dates belong in the total, as with event days, leave from work or a Schengen short stay, add 1: Monday to Friday is then 5 days.'],
    ['How many days are there between January 1 and December 31?', 'In a non-leap year like 2026, there are 364 days between January 1 and December 31, or 365 if you count both dates.'],
    ['How do I count only working days?', 'Use a business day count that skips weekends: in Excel, =NETWORKDAYS(A1,B1) counts Monday–Friday and includes both dates. The date difference calculator also shows business days and lets you choose which days are the weekend.'],
    ['How many weeks are there between two dates?', 'Divide the number of days by 7. 139 days is 19 weeks and 6 days.'],
  ],
  html: `
<blockquote><p><strong>Quick answer:</strong> subtract the earlier date from the later one. From <strong>March 15 to August 1, 2026 is 139 days</strong>, which is 19 weeks and 6 days, or 4 months and 17 days. Add 1 if you want to count both the start and end date. Enter any two dates below to get days, weeks, months and business days.</p></blockquote>

<p>The subtraction is the easy part. The arguments start over one question: does the last day count? A hotel guest and a visitor to Europe's Schengen area can have the same two dates, get two different answers, and both be right.</p>
{{tool:date-difference-calculator}}

<h2>How to count days between dates by hand</h2>
<p>Example: <strong>March 15 to August 1, 2026</strong>.</p>
<ol>
<li><strong>Days left in the first month:</strong> March has 31 days, so 31 − 15 = 16 days.</li>
<li><strong>Full months in between:</strong> April (30) + May (31) + June (30) + July (31) = 122 days.</li>
<li><strong>Days in the last month:</strong> 1 (up to August 1).</li>
<li><strong>Total:</strong> 16 + 122 + 1 = <strong>139 days</strong>.</li>
</ol>

<h2>Days in each month, and a shortcut</h2>
<div class="table-wrap"><table class="table">
<thead><tr><th>Month</th><th class="num">Days</th><th class="num">The 1st is day</th><th>Month</th><th class="num">Days</th><th class="num">The 1st is day</th></tr></thead>
<tbody>
<tr><td>January</td><td class="num">31</td><td class="num">1</td><td>July</td><td class="num">31</td><td class="num">182</td></tr>
<tr><td>February</td><td class="num">28 (29 in a leap year)</td><td class="num">32</td><td>August</td><td class="num">31</td><td class="num">213</td></tr>
<tr><td>March</td><td class="num">31</td><td class="num">60</td><td>September</td><td class="num">30</td><td class="num">244</td></tr>
<tr><td>April</td><td class="num">30</td><td class="num">91</td><td>October</td><td class="num">31</td><td class="num">274</td></tr>
<tr><td>May</td><td class="num">31</td><td class="num">121</td><td>November</td><td class="num">30</td><td class="num">305</td></tr>
<tr><td>June</td><td class="num">30</td><td class="num">152</td><td>December</td><td class="num">31</td><td class="num">335</td></tr>
</tbody></table></div>
<p>The "1st is day" column is a shortcut for two dates in the same year. Turn each date into a day number and subtract. March 15 is 60 + 14 = day 74, August 1 is day 213, and 213 − 74 = <strong>139</strong>, the same answer as the long way. In a leap year, add 1 to every number from March on.</p>
<p>The old rhyme helps: "Thirty days hath September, April, June and November." Leap years, when February has 29 days, are the years divisible by 4, except century years not divisible by 400. 2028 is the next leap year; 2100 won't be one.</p>

<h2>Should you include the end date?</h2>
<p>Both answers are right for something. Take <strong>March 1 to May 29, 2027</strong>. The calculator says 89 days. Tick <strong>Include end date</strong> and it says 90.</p>
<p>A hotel charges you for 89 nights. The Schengen area counts 90 days, because its border rules count the day you enter and the day you leave. Someone allowed 90 days in any 180-day period would have used up every one of them, and leaving on May 30 would be a day too late.</p>
<div class="table-wrap"><table class="table">
<thead><tr><th>What you're counting</th><th>Last day</th><th class="num">March 1 to May 29</th></tr></thead>
<tbody>
<tr><td>Countdowns, ages, "days since"</td><td>Not counted</td><td class="num">89 days</td></tr>
<tr><td>Hotel or rental nights</td><td>Not counted</td><td class="num">89 nights</td></tr>
<tr><td>Excel <code>=B1-A1</code></td><td>Not counted</td><td class="num">89</td></tr>
<tr><td>Schengen short stay</td><td>Counted</td><td class="num">90 days</td></tr>
<tr><td>Leave from work, event days, contracts that say "inclusive"</td><td>Counted</td><td class="num">90 days</td></tr>
</tbody></table></div>
<p>For a real trip, check your dates in the EU's own short-stay calculator too, because earlier visits count towards the 90 days.</p>

<h2>How to count business days</h2>
<p>For deadlines, delivery estimates and notice periods you often need working days only. From March 15 to August 1, 2026 there are <strong>100 weekdays</strong> (Monday–Friday). The calculator shows business days automatically, and you can change the weekend to Friday–Saturday, Friday only or Sunday only for countries with a different working week.</p>
<p>Public holidays aren't removed, because they differ by country and region. Subtract any that fall in your range.</p>

<h2>Counting days in Excel and Google Sheets</h2>
<ul>
<li><code>=B1-A1</code> gives the days between two dates. If you see a date instead, format the cell as a number.</li>
<li><code>=B1-A1+1</code> counts both dates.</li>
<li><code>=DATEDIF(A1,B1,"m")</code> gives complete months, and <code>"y"</code> complete years. Avoid the <code>"md"</code> unit: Microsoft itself advises against it because of known limitations.</li>
<li><code>=NETWORKDAYS(A1,B1)</code> gives working days from Monday to Friday, including both dates. Add a range of holiday dates as a third argument to skip them.</li>
<li><code>=NETWORKDAYS.INTL(A1,B1,7)</code> does the same with a Friday and Saturday weekend.</li>
<li><code>=TODAY()-A1</code> counts the days since a date.</li>
</ul>

<h2>Other counts people need</h2>
<ul>
<li><strong>Days until a date:</strong> put today as the start date and the event as the end date. The calculator also shows the gap in weeks and in years, months and days.</li>
<li><strong>A date X days from now:</strong> "What's the date 90 days from today?" is the opposite question. Use the <a href="/date-calculator">date calculator</a> to add or subtract days, weeks, months or years.</li>
<li><strong>Your age in days:</strong> the <a href="/age-calculator">age calculator</a> gives your exact age in years, months and days, and your total days alive.</li>
<li><strong>Weeks between dates:</strong> divide the days by 7. The calculator shows weeks and remaining days.</li>
<li><strong>Working hours across those days:</strong> see <a href="/blog/how-to-calculate-hours-worked">how to calculate hours worked</a>.</li>
</ul>

<h2>Why months and years can be tricky</h2>
<p>"One month" isn't a fixed number of days. January 31 plus one month has no exact answer, because February has no 31st. Most systems, including the date calculator here, land on the last day of February. That's one reason visa rules and contracts often say "90 days" and not "three months".</p>
`,
};
