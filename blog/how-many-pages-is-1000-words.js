module.exports = {
  title: 'How Many Pages Is 1,000 Words? (Single and Double Spaced Chart)',
  desc: '1,000 words fills about 1½ pages single-spaced or 3 pages double-spaced in 12 pt type, so expect 2 or 4 sheets. Chart for 250 to 10,000 words, tested in Word.',
  date: '2026-10-26',
  updated: '2026-12-25',
  tools: ['word-counter', 'character-counter', 'words-to-minutes'],
  faq: [
    ['How many pages is 1,000 words double spaced?', 'About 3 to 3½ pages in 12 pt Times New Roman, Arial or Calibri with 1-inch margins, so the text runs onto a fourth page once a heading is added. The common rule of 250 words per page gives 4.'],
    ['How many pages is 1,000 words handwritten?', 'Roughly 3 to 4 sides of standard lined paper, but handwriting varies a lot. Count the words on one full page of your own and divide.'],
    ['How long does it take to read 1,000 words?', 'About 4 minutes reading silently at an average 238 words per minute, or about 7–8 minutes reading aloud.'],
    ['How many words is a 5-page essay?', 'By the usual rule, 1,250 words double-spaced or 2,500 single-spaced. In our Word test, five full double-spaced pages of 12 pt Times New Roman held closer to 1,700 words.'],
    ['How many pages is 1,000 words in a book?', 'About 3–4 pages in a typical paperback, which fits around 250–300 words per page.'],
  ],
  html: `
<blockquote><p><strong>Quick answer:</strong> 1,000 words is about <strong>2 pages single-spaced</strong> or <strong>4 pages double-spaced</strong> in 12 pt type with 1-inch (2.5 cm) margins. Those are the page numbers you will see at the bottom of the document. The text itself fills roughly <strong>1½ and 3 pages</strong>, so the last page is only partly used.</p></blockquote>

<p>Almost every page about this gives the same rule: 500 words on a single-spaced page, 250 on a double-spaced one. We wanted to know if it is true, so we opened Microsoft Word and measured it.</p>

<h2>We put 1,000 words in Word. This is what came out</h2>
<p>We used three different texts of exactly 1,000 words (our own blog posts, President Kennedy's inaugural address and a section of US labor law), 12 pt type, 1-inch margins and US Letter paper. The numbers are pages of text, from the shortest result to the longest.</p>
<div class="table-wrap"><table class="table">
<thead><tr><th>Font (12 pt)</th><th class="num">Single</th><th class="num">1.5 spacing</th><th class="num">Double</th></tr></thead>
<tbody>
<tr><td>Times New Roman</td><td class="num">1.4–1.5</td><td class="num">2.1–2.3</td><td class="num">2.8–3.1</td></tr>
<tr><td>Calibri</td><td class="num">1.5–1.6</td><td class="num">2.2–2.5</td><td class="num">3.0–3.3</td></tr>
<tr><td>Arial</td><td class="num">1.5–1.6</td><td class="num">2.3–2.4</td><td class="num">3.0–3.3</td></tr>
<tr><td>Courier New</td><td class="num">2.0–2.2</td><td class="num">about 3</td><td class="num">3.9–4.2</td></tr>
</tbody></table></div>
<p>So the famous rule is right for <strong>Courier New</strong>, a typewriter-style font, and too high for everything people use today. With an MLA heading and a title on top, the same double-spaced essays came to 3.0–3.5 pages, which is why your teacher's "about 4 pages" still works: the text does reach page four.</p>

<h2>Words to pages chart</h2>
<p>The measured columns use the average of our Times New Roman, Arial and Calibri results: 1½ pages single-spaced and 3 pages double-spaced per 1,000 words. The last column is the old rule, which is the safe one if someone only wants to know how much paper to expect.</p>
<div class="table-wrap"><table class="table">
<thead><tr><th class="num">Words</th><th class="num">Single-spaced (measured)</th><th class="num">Double-spaced (measured)</th><th class="num">Old rule: single / double</th></tr></thead>
<tbody>
<tr><td class="num">250</td><td class="num">0.4</td><td class="num">0.75</td><td class="num">½ / 1</td></tr>
<tr><td class="num">500</td><td class="num">0.75</td><td class="num">1.5</td><td class="num">1 / 2</td></tr>
<tr><td class="num">750</td><td class="num">1.1</td><td class="num">2.25</td><td class="num">1½ / 3</td></tr>
<tr><td class="num"><strong>1,000</strong></td><td class="num"><strong>1.5</strong></td><td class="num"><strong>3</strong></td><td class="num"><strong>2 / 4</strong></td></tr>
<tr><td class="num">1,500</td><td class="num">2.25</td><td class="num">4.5</td><td class="num">3 / 6</td></tr>
<tr><td class="num">2,000</td><td class="num">3</td><td class="num">6</td><td class="num">4 / 8</td></tr>
<tr><td class="num">2,500</td><td class="num">3.75</td><td class="num">7.5</td><td class="num">5 / 10</td></tr>
<tr><td class="num">3,000</td><td class="num">4.5</td><td class="num">9</td><td class="num">6 / 12</td></tr>
<tr><td class="num">4,000</td><td class="num">6</td><td class="num">12</td><td class="num">8 / 16</td></tr>
<tr><td class="num">5,000</td><td class="num">7.5</td><td class="num">15</td><td class="num">10 / 20</td></tr>
<tr><td class="num">10,000</td><td class="num">15</td><td class="num">30</td><td class="num">20 / 40</td></tr>
</tbody></table></div>
<p>Going the other way, count about 330 words for each full double-spaced page. "Write 5 pages, double-spaced" is then around 1,700 words, not 1,250. If the limit is in pages, watch the page number, not the word count.</p>

<h2>Count the words in your document</h2>
<p>The quickest way to know exactly where you stand is to paste your text into a word counter. It also shows characters, sentences, paragraphs and reading time.</p>
{{tool:word-counter}}
<p>In Microsoft Word, the word count is in the status bar at the bottom of the window (or Review → Word Count). In Google Docs, press Ctrl + Shift + C (Cmd + Shift + C on a Mac). Both also show your page count.</p>

<h2>What changes the number of words per page</h2>
<ul>
<li><strong>Your words.</strong> The law text had longer words than the speech and needed about 10% more paper in the same font.</li>
<li><strong>Font.</strong> Double-spaced, one full page held about 365 words of Times New Roman, 335 of Arial, 275 of Verdana and 260 of Courier New.</li>
<li><strong>Font size.</strong> At 14 pt instead of 12, the 1,000 words in Times New Roman grew from about 3 double-spaced pages to between 3½ and 4.</li>
<li><strong>Paragraphs and headings.</strong> Every short last line of a paragraph is wasted space. Dialogue and bullet points use up pages quickly.</li>
<li><strong>Paper.</strong> A4 is a little longer and narrower than US Letter. The difference in our test was about 3%, too small to matter.</li>
</ul>

<h2>Essay formats: MLA, APA and Chicago</h2>
<p>All three use double spacing and 1-inch margins, so the double-spaced column applies. The fonts are not identical, though. MLA papers are normally set in 12 pt Times New Roman. APA also accepts 11 pt Calibri and 11 pt Arial, and that shortens the paper: our 1,000 words came to about 2.6 pages in 11 pt Calibri, against about 3 in 12 pt. The title page and the reference list usually don't count toward the limit.</p>

<h2>Handwritten pages and book pages</h2>
<ul>
<li><strong>Handwritten:</strong> roughly 250–300 words per side of lined paper, so 1,000 words is 3–4 sides. This one is an estimate, because handwriting differs so much. Count one full page of your own and divide.</li>
<li><strong>Books:</strong> a typical paperback page holds about 250–300 words, so 1,000 words is 3–4 book pages. A 300-page novel is usually 75,000–90,000 words.</li>
</ul>

<h2>How long does 1,000 words take to read or say?</h2>
<p>Silent reading averages about 238 words per minute for adults (Brysbaert, 2019), so 1,000 words takes about <strong>4 minutes</strong>. Given as a speech at 130 words per minute, it takes about <strong>7 minutes 40 seconds</strong>. For speeches, see <a href="/blog/how-many-words-is-a-5-minute-speech">how many words is a 5-minute speech</a>, or use the converter:</p>
{{tool:words-to-minutes}}

<h2>Tips for hitting a page or word limit</h2>
<ul>
<li><strong>Too long?</strong> Cut filler words ("very", "really", "in order to"), merge sentences that repeat each other and drop the weakest example. Leave the font alone.</li>
<li><strong>Too short?</strong> Add evidence, an example or a counter-argument. Padding is easy to spot.</li>
<li><strong>Don't fiddle with formatting.</strong> Teachers recognise 12.5 pt fonts and widened margins.</li>
<li><strong>Character limits</strong> on forms and applications count letters, not words. Check them with the <a href="/character-counter">character counter</a>.</li>
<li><strong>Printing it as a booklet?</strong> Four pages fit on each sheet of paper, so plan for a multiple of four. Here is <a href="/blog/how-to-make-a-booklet-from-a-pdf">how to make a booklet from a PDF</a>.</li>
</ul>
`,
};
