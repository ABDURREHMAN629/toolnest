module.exports = {
  title: 'What Week of the Year Is It? Week Numbers for 2026 and 2027',
  desc: 'This week\'s number, every ISO week of 2026 and 2027 with its dates, and why January 3, 2027 is week 53 in Europe but week 2 in the US.',
  date: '2026-11-01',
  updated: '2026-12-25',
  tools: ['week-number', 'day-of-week-calculator', 'date-calculator'],
  faq: [
    ['How many weeks are in 2026?', 'Under the ISO 8601 system used in Europe and most business software, 2026 has 53 weeks, because it starts on a Thursday. Week 53 runs from Monday, December 28, 2026 to Sunday, January 3, 2027. The next year with an ISO week 53 is 2032.'],
    ['What week number is it today?', 'Open the week number tool on this page. It shows today\'s week in the ISO system (Monday start) or the US system (Sunday start). The two often differ, so check which one your calendar or your employer uses.'],
    ['Does the week start on Sunday or Monday?', 'It depends on the system. ISO 8601 weeks start on Monday and are standard in Europe, the UK and most of Asia. In the US, calendars usually start the week on Sunday.'],
    ['What is week 1 of the year?', 'In ISO 8601, week 1 is the week that contains the first Thursday of January, which is always the week with January 4 in it. In 2027 it starts on Monday, January 4. In the US system, week 1 is simply the week that contains January 1.'],
    ['How do I show week numbers in Excel?', 'Use =ISOWEEKNUM(A1) for ISO weeks or =WEEKNUM(A1) for US-style weeks that start on Sunday. In Google Sheets the same two functions work.'],
  ],
  html: `
<blockquote><p><strong>Quick answer:</strong> the year is split into <strong>52 or 53 numbered weeks</strong>. Most of the world uses <strong>ISO 8601</strong>: weeks start on Monday, and week 1 is the week with the year's first Thursday. US calendars usually start the week on Sunday and call the week with January 1 week 1. The tool below shows today's week in both systems.</p></blockquote>

<p>Week numbers turn up on delivery schedules, school calendars and production plans, often with no dates next to them. That works until two people count differently, and around New Year they do.</p>
{{tool:week-number}}

<h2>Week 53 and the New Year muddle</h2>
<p>2026 is one of the rare years with a week 53. The days around New Year are where people get caught out, so we ran them through the calculator in both systems:</p>
<div class="table-wrap"><table class="table">
<thead><tr><th>Date</th><th>ISO 8601</th><th>US system</th></tr></thead>
<tbody>
<tr><td>Fri, Dec 25, 2026</td><td>Week 52 of 2026</td><td>Week 52 of 2026</td></tr>
<tr><td>Sun, Dec 27, 2026</td><td>Week 52 of 2026</td><td>Week 53 of 2026</td></tr>
<tr><td>Mon, Dec 28, 2026</td><td>Week 53 of 2026</td><td>Week 53 of 2026</td></tr>
<tr><td>Fri, Jan 1, 2027</td><td>Week 53 of 2026</td><td>Week 1 of 2027</td></tr>
<tr><td><strong>Sun, Jan 3, 2027</strong></td><td><strong>Week 53 of 2026</strong></td><td><strong>Week 2 of 2027</strong></td></tr>
<tr><td>Mon, Jan 4, 2027</td><td>Week 1 of 2027</td><td>Week 2 of 2027</td></tr>
</tbody></table></div>
<p>Look at Sunday, January 3. A supplier in Germany calls it week 53. An office in Texas using Excel's <code>WEEKNUM</code> calls it week 2. Neither of them is wrong.</p>
<p>The gap doesn't close after the holidays either. For the rest of 2027 the US number runs one ahead of the ISO number, and two ahead on Sundays. If you tell someone abroad "delivery in week 10", add the dates.</p>

<h2>ISO 8601 week numbers vs US week numbers</h2>
<div class="table-wrap"><table class="table">
<thead><tr><th></th><th>ISO 8601</th><th>US system</th></tr></thead>
<tbody>
<tr><td>Week starts on</td><td>Monday</td><td>Sunday</td></tr>
<tr><td>Week 1 is</td><td>The week with the first Thursday of January</td><td>The week containing January 1</td></tr>
<tr><td>Weeks per year</td><td>52 or 53</td><td>53, sometimes 54 (the first and last can be part-weeks)</td></tr>
<tr><td>Used by</td><td>Europe, UK, most of Asia, ISO standards, SAP and many ERP systems</td><td>US and Canadian calendars, Excel's WEEKNUM by default</td></tr>
<tr><td>Can week 1 start in December?</td><td>Yes. Week 1 of 2026 began on Dec 29, 2025</td><td>No. It always starts on January 1</td></tr>
</tbody></table></div>

<h2>2026 week numbers (ISO 8601)</h2>
<p>2026 starts on a Thursday, so it's a <strong>53-week year</strong> in the ISO system. Every week below runs Monday to Sunday.</p>
<div class="table-wrap"><table class="table">
<thead><tr><th>Week</th><th>Dates</th><th>Week</th><th>Dates</th></tr></thead>
<tbody>
<tr><td>1</td><td>Dec 29, 2025 – Jan 4</td><td>28</td><td>Jul 6 – Jul 12</td></tr>
<tr><td>2</td><td>Jan 5 – Jan 11</td><td>29</td><td>Jul 13 – Jul 19</td></tr>
<tr><td>3</td><td>Jan 12 – Jan 18</td><td>30</td><td>Jul 20 – Jul 26</td></tr>
<tr><td>4</td><td>Jan 19 – Jan 25</td><td>31</td><td>Jul 27 – Aug 2</td></tr>
<tr><td>5</td><td>Jan 26 – Feb 1</td><td>32</td><td>Aug 3 – Aug 9</td></tr>
<tr><td>6</td><td>Feb 2 – Feb 8</td><td>33</td><td>Aug 10 – Aug 16</td></tr>
<tr><td>7</td><td>Feb 9 – Feb 15</td><td>34</td><td>Aug 17 – Aug 23</td></tr>
<tr><td>8</td><td>Feb 16 – Feb 22</td><td>35</td><td>Aug 24 – Aug 30</td></tr>
<tr><td>9</td><td>Feb 23 – Mar 1</td><td>36</td><td>Aug 31 – Sep 6</td></tr>
<tr><td>10</td><td>Mar 2 – Mar 8</td><td>37</td><td>Sep 7 – Sep 13</td></tr>
<tr><td>11</td><td>Mar 9 – Mar 15</td><td>38</td><td>Sep 14 – Sep 20</td></tr>
<tr><td>12</td><td>Mar 16 – Mar 22</td><td>39</td><td>Sep 21 – Sep 27</td></tr>
<tr><td>13</td><td>Mar 23 – Mar 29</td><td>40</td><td>Sep 28 – Oct 4</td></tr>
<tr><td>14</td><td>Mar 30 – Apr 5</td><td>41</td><td>Oct 5 – Oct 11</td></tr>
<tr><td>15</td><td>Apr 6 – Apr 12</td><td>42</td><td>Oct 12 – Oct 18</td></tr>
<tr><td>16</td><td>Apr 13 – Apr 19</td><td>43</td><td>Oct 19 – Oct 25</td></tr>
<tr><td>17</td><td>Apr 20 – Apr 26</td><td>44</td><td>Oct 26 – Nov 1</td></tr>
<tr><td>18</td><td>Apr 27 – May 3</td><td>45</td><td>Nov 2 – Nov 8</td></tr>
<tr><td>19</td><td>May 4 – May 10</td><td>46</td><td>Nov 9 – Nov 15</td></tr>
<tr><td>20</td><td>May 11 – May 17</td><td>47</td><td>Nov 16 – Nov 22</td></tr>
<tr><td>21</td><td>May 18 – May 24</td><td>48</td><td>Nov 23 – Nov 29</td></tr>
<tr><td>22</td><td>May 25 – May 31</td><td>49</td><td>Nov 30 – Dec 6</td></tr>
<tr><td>23</td><td>Jun 1 – Jun 7</td><td>50</td><td>Dec 7 – Dec 13</td></tr>
<tr><td>24</td><td>Jun 8 – Jun 14</td><td>51</td><td>Dec 14 – Dec 20</td></tr>
<tr><td>25</td><td>Jun 15 – Jun 21</td><td>52</td><td>Dec 21 – Dec 27</td></tr>
<tr><td>26</td><td>Jun 22 – Jun 28</td><td>53</td><td>Dec 28 – Jan 3, 2027</td></tr>
<tr><td>27</td><td>Jun 29 – Jul 5</td><td></td><td></td></tr>
</tbody></table></div>

<h2>2027 week numbers (ISO 8601)</h2>
<p>January 1, 2027 is a Friday, so it still belongs to week 53 of 2026. Week 1 of 2027 starts on <strong>Monday, January 4</strong>, and the year has 52 weeks.</p>
<div class="table-wrap"><table class="table">
<thead><tr><th>Week</th><th>Dates</th><th>Week</th><th>Dates</th></tr></thead>
<tbody>
<tr><td>1</td><td>Jan 4 – Jan 10</td><td>27</td><td>Jul 5 – Jul 11</td></tr>
<tr><td>2</td><td>Jan 11 – Jan 17</td><td>28</td><td>Jul 12 – Jul 18</td></tr>
<tr><td>3</td><td>Jan 18 – Jan 24</td><td>29</td><td>Jul 19 – Jul 25</td></tr>
<tr><td>4</td><td>Jan 25 – Jan 31</td><td>30</td><td>Jul 26 – Aug 1</td></tr>
<tr><td>5</td><td>Feb 1 – Feb 7</td><td>31</td><td>Aug 2 – Aug 8</td></tr>
<tr><td>6</td><td>Feb 8 – Feb 14</td><td>32</td><td>Aug 9 – Aug 15</td></tr>
<tr><td>7</td><td>Feb 15 – Feb 21</td><td>33</td><td>Aug 16 – Aug 22</td></tr>
<tr><td>8</td><td>Feb 22 – Feb 28</td><td>34</td><td>Aug 23 – Aug 29</td></tr>
<tr><td>9</td><td>Mar 1 – Mar 7</td><td>35</td><td>Aug 30 – Sep 5</td></tr>
<tr><td>10</td><td>Mar 8 – Mar 14</td><td>36</td><td>Sep 6 – Sep 12</td></tr>
<tr><td>11</td><td>Mar 15 – Mar 21</td><td>37</td><td>Sep 13 – Sep 19</td></tr>
<tr><td>12</td><td>Mar 22 – Mar 28</td><td>38</td><td>Sep 20 – Sep 26</td></tr>
<tr><td>13</td><td>Mar 29 – Apr 4</td><td>39</td><td>Sep 27 – Oct 3</td></tr>
<tr><td>14</td><td>Apr 5 – Apr 11</td><td>40</td><td>Oct 4 – Oct 10</td></tr>
<tr><td>15</td><td>Apr 12 – Apr 18</td><td>41</td><td>Oct 11 – Oct 17</td></tr>
<tr><td>16</td><td>Apr 19 – Apr 25</td><td>42</td><td>Oct 18 – Oct 24</td></tr>
<tr><td>17</td><td>Apr 26 – May 2</td><td>43</td><td>Oct 25 – Oct 31</td></tr>
<tr><td>18</td><td>May 3 – May 9</td><td>44</td><td>Nov 1 – Nov 7</td></tr>
<tr><td>19</td><td>May 10 – May 16</td><td>45</td><td>Nov 8 – Nov 14</td></tr>
<tr><td>20</td><td>May 17 – May 23</td><td>46</td><td>Nov 15 – Nov 21</td></tr>
<tr><td>21</td><td>May 24 – May 30</td><td>47</td><td>Nov 22 – Nov 28</td></tr>
<tr><td>22</td><td>May 31 – Jun 6</td><td>48</td><td>Nov 29 – Dec 5</td></tr>
<tr><td>23</td><td>Jun 7 – Jun 13</td><td>49</td><td>Dec 6 – Dec 12</td></tr>
<tr><td>24</td><td>Jun 14 – Jun 20</td><td>50</td><td>Dec 13 – Dec 19</td></tr>
<tr><td>25</td><td>Jun 21 – Jun 27</td><td>51</td><td>Dec 20 – Dec 26</td></tr>
<tr><td>26</td><td>Jun 28 – Jul 4</td><td>52</td><td>Dec 27 – Jan 2, 2028</td></tr>
</tbody></table></div>
<p>2028 has 52 ISO weeks as well. In the US system it's the odd one out: it starts on a Saturday and is a leap year, so it touches 54 calendar weeks.</p>

<h2>Why some years have 53 weeks</h2>
<p>A year has 365 days, which is 52 weeks plus one day (two in a leap year). Those spare days add up, so every five or six years the ISO calendar needs a 53rd week to stay in step. An ISO year gets 53 weeks when it <strong>starts on a Thursday</strong>, or when it's a leap year that starts on a Wednesday. 2020 and 2026 are 53-week years; the next one after 2026 is 2032.</p>
<p>If you compare weekly sales with the same week last year, decide early what week 53 gets compared with. 2025 didn't have one.</p>
<p>UK payroll has a "week 53" too, but it's a different one. HMRC counts tax weeks from April 6, so an extra week appears when a weekly payday lands on April 5 (or April 4 in a leap year). In the 2026–27 tax year that is Monday, April 5, 2027, months after the ISO week 53.</p>

<h2>How to find the week number of any date</h2>
<ol>
<li>Enter the date in the <a href="/week-number">week number calculator</a>.</li>
<li>Choose <strong>ISO 8601</strong> (Monday start) or <strong>US</strong> (Sunday start).</li>
<li>Read the week number, the Monday-to-Sunday (or Sunday-to-Saturday) dates, and the full list of weeks for that year.</li>
</ol>
<p>Need the weekday of a date instead? Use the <a href="/day-of-week-calculator">day of the week calculator</a>. To jump forward a number of weeks ("what date is 12 weeks from today?"), use the <a href="/date-calculator">date calculator</a>.</p>

<h2>Week numbers in Excel, Google Sheets and Outlook</h2>
<ul>
<li><strong>Excel and Google Sheets:</strong> <code>=ISOWEEKNUM(A1)</code> gives the ISO week. <code>=WEEKNUM(A1)</code> gives the US-style week (Sunday start). <code>=WEEKNUM(A1,2)</code> starts weeks on Monday but still treats the week with January 1 as week 1, so it can differ from ISO.</li>
<li><strong>Excel, one more option:</strong> <code>=WEEKNUM(A1,21)</code> also returns the ISO week, which helps in old workbooks that already use WEEKNUM.</li>
<li><strong>Outlook:</strong> in the new Outlook, open the calendar settings, choose View and tick "Show week numbers". In classic Outlook it's File → Options → Calendar → "Show week numbers in the month view and in the Date Navigator". Set "First week of year" to "First 4-day week" to match ISO.</li>
<li><strong>Google Calendar:</strong> Settings → View options → "Show week numbers". It follows the first day of the week you've chosen.</li>
<li><strong>iPhone:</strong> Settings → Apps → Calendar → "Week Numbers". Before iOS 18 it was under Settings → Calendar.</li>
</ul>

<h2>How to write a week number</h2>
<p>The ISO standard writes a week as <strong>2026-W45</strong>: the year, a W and the two-digit week. Add a digit for the weekday if you need it, so <strong>2026-W45-1</strong> is the Monday. In conversation, "week 45" or "W45" is fine. Be careful at New Year, because the year in front follows the week and not the calendar: December 29, 2025 is <strong>2026-W01</strong>, and January 1, 2027 is <strong>2026-W53</strong>.</p>
`,
};
