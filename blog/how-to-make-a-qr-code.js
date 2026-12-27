module.exports = {
  title: "How to Make a QR Code for Free (That Never Expires)",
  desc: 'Make a free QR code for a link, Wi-Fi, WhatsApp, Google reviews, a form or a PDF, and see why static codes keep working when some "free" ones stop.',
  date: '2026-10-26',
  updated: '2026-12-25',
  tools: ['qr-code-generator', 'qr-code-scanner'],
  faq: [
    ['Do free QR codes expire?', 'Static QR codes never expire, because the link or information is stored inside the code itself. Codes from some "free" generators are dynamic: they point to the company\'s redirect service, which can stop working when a free trial ends.'],
    ['Can I make a QR code for a PDF?', 'Yes. Upload the PDF to Google Drive, Dropbox or OneDrive, set sharing to "anyone with the link", copy the link and turn that link into a QR code.'],
    ['How big should a printed QR code be?', 'At least 2 × 2 cm (about 0.8 inches) for scanning up close, and about 1 cm of width for every 10 cm of distance. A long link needs a bigger code, because its squares get smaller: go to 3–4 cm for anything over 100 characters.'],
    ['Can I put a logo in my QR code?', 'Yes. Add the logo in the centre and use high error correction, which lets the code still scan even though part of it is covered. Always test it before printing.'],
    ['Can I change where a QR code points after printing it?', 'Not with a static code, because its content is fixed. If you may need to change it later, point the code at a page you control, such as your own website, and update that page instead.'],
    ['Can I make a QR code in Microsoft Word?', 'Yes, in Word for Windows. Press Ctrl + F9 and type DISPLAYBARCODE "https://example.com" QR \\q 3 between the brackets, then right-click it and choose Toggle Field Codes. For colours, logos or a picture file, use a generator.'],
  ],
  html: `
<blockquote><p><strong>Quick answer:</strong> open a free <a href="/qr-code-generator">QR code generator</a>, choose what the code is for (link, Wi-Fi, WhatsApp, contact and more), enter the details and download the PNG. Codes made this way are <strong>static</strong>, so they never expire.</p></blockquote>

<p>Making a QR code takes ten seconds. The mistakes show up later, when 500 flyers are printed and the code is too small, too crowded, or belongs to a free trial that ended last month. All three are easy to avoid if you know about them before you print.</p>

<h2>Static vs dynamic QR codes (why some "free" codes stop working)</h2>
<ul>
<li><strong>Static QR codes</strong> hold the link, Wi-Fi password or text in the pattern itself. They need no account, nobody tracks the scans, and nobody can switch them off.</li>
<li><strong>Dynamic QR codes</strong> store a short link to a company's server, which then redirects to your page. They let you change the destination and count scans, but if the service shuts down or your free trial ends, every printed code stops working.</li>
</ul>
<p>Some sites that advertise "free" QR codes make dynamic ones and mention the trial only in the small print. An easy check: scan the finished code and look at the address on the screen before you open it. If it shows the generator's own domain instead of yours, it is dynamic. The generator on WebToolNest makes static codes in your browser.</p>

<h2>How to make a QR code in 3 steps</h2>
<ol class="steps">
<li>Open the <a href="/qr-code-generator">QR Code Generator</a> and pick a type: URL, text, Wi-Fi, WhatsApp, email, phone, SMS or contact card.</li>
<li>Fill in the details. Optionally change the size, colours and style (square, rounded or dots), make the background transparent, or add a logo in the centre.</li>
<li>Download it as PNG, or as SVG if a print shop asks for a vector file, and test it with your phone's camera before you print.</li>
</ol>
{{tool:qr-code-generator}}

<h2>Short link, better code: what we measured</h2>
<p>The more characters a code holds, the more squares it needs, and the smaller each square becomes at the same print size. We made codes for four links and counted the squares:</p>
<div class="table-wrap"><table class="table">
<thead><tr><th>What the link looked like</th><th class="num">Characters</th><th class="num">Squares per side</th><th class="num">Size of one square at 2 cm</th></tr></thead>
<tbody>
<tr><td>A home page</td><td class="num">23</td><td class="num">25</td><td class="num">0.8 mm</td></tr>
<tr><td>A page on that site</td><td class="num">41</td><td class="num">29</td><td class="num">0.7 mm</td></tr>
<tr><td>The same page with tracking tags (utm_source…)</td><td class="num">105</td><td class="num">41</td><td class="num">0.5 mm</td></tr>
<tr><td>A Google Maps link</td><td class="num">178</td><td class="num">53</td><td class="num">0.4 mm</td></tr>
</tbody></table></div>
<p>The Maps code has squares half the size of the first one. On a business card, in a dim restaurant, with an older phone, that is the difference between scanning and not scanning. So delete everything after the question mark if the link works without it, or print the code larger: the Maps code needs about 4.2 cm to be as easy to read as the first one at 2 cm.</p>

<h2>QR codes for popular uses</h2>
<h3>A website or link</h3>
<p>Choose <strong>URL</strong> and paste the full address, including <code>https://</code>.</p>
<h3>Wi-Fi (guests join without typing the password)</h3>
<p>Choose <strong>Wi-Fi</strong>, enter the network name (SSID) exactly as it appears, the password and the security type (usually WPA/WPA2/WPA3). iPhone and Android cameras recognise Wi-Fi codes and offer to join the network. Great for homes, cafés and offices.</p>
<h3>WhatsApp chat</h3>
<p>Choose <strong>WhatsApp</strong>, enter your number with the country code (for example +44…), and optionally a pre-filled message. Customers scan it and land straight in a chat with you.</p>
<h3>Google reviews</h3>
<p>In your Google Business Profile, find the option to <strong>ask for reviews</strong> and copy your review link. Turn that link into a QR code and put it on receipts, tables or the counter.</p>
<h3>Google Form</h3>
<p>In Google Forms, click <strong>Send</strong>, choose the link tab, copy the link, and paste it into the URL option.</p>
<h3>A PDF, menu or document</h3>
<p>QR codes can't hold a whole file, so upload the PDF to Google Drive, Dropbox or OneDrive, set sharing to <em>anyone with the link</em>, copy the link and make a URL QR code. Keep the file in the same place. If you delete or move it, the code breaks.</p>
<h3>Instagram, Facebook or a business card</h3>
<p>Use the URL option with your profile link, or the <strong>Contact</strong> option to create a vCard code that adds your name, phone, email, company and website straight to someone's contacts. (For a whole list of contacts, see how to <a href="/blog/import-contacts-from-excel-to-iphone-android">import contacts from Excel to a phone</a>.)</p>

<h2>Design tips so your QR code always scans</h2>
<ul>
<li><strong>Keep strong contrast.</strong> Dark code on a light background works best. Light codes on dark backgrounds and low-contrast colour pairs fail on many phones.</li>
<li><strong>Leave a quiet zone.</strong> Keep an empty margin around the code. The company that invented QR codes, DENSO WAVE, asks for four squares' width on every side.</li>
<li><strong>Logos need error correction.</strong> When you add a logo, the generator switches to high error correction, which lets the code survive part of it being covered. Keep the logo small.</li>
<li><strong>Size it for the distance.</strong> At least 2 × 2 cm for a business card; for a poster read from 2 metres away, about 20 cm wide.</li>
<li><strong>Test the printed version,</strong> not just the screen, and if you can on both an iPhone and an Android phone.</li>
</ul>

<h2>QR codes in Canva, Word and Google Docs</h2>
<ul>
<li><strong>Word for Windows</strong> can make one itself, although hardly anyone knows it. Press <strong>Ctrl + F9</strong>, type <code>DISPLAYBARCODE "https://example.com" QR \\q 3</code> between the curly brackets, then right-click and choose <strong>Toggle Field Codes</strong>. The <code>\\q 3</code> asks for the highest error correction. We tried it: the code scans, but it is always black and white and you can't add a logo.</li>
<li><strong>Canva</strong> has a QR code app for links.</li>
<li><strong>Google Docs</strong> has nothing built in. Download the PNG from the generator and insert it as an image.</li>
</ul>

<h2>How to scan a QR code</h2>
<p>On iPhone and most Android phones, open the camera app and point it at the code, then tap the link that appears. On a computer, or for a QR code inside a screenshot, use the <a href="/qr-code-scanner">QR code scanner</a>, which reads codes from your webcam or from an image file.</p>
{{tool:qr-code-scanner}}

<h2>Stay safe with QR codes</h2>
<p>Criminals stick fake codes over real ones, for example on parking meters. The FBI's advice is simple: look at the web address before you open it, check that a printed code isn't a sticker on top of another one, and don't type passwords or card details on a page you reached through a code. If you put codes up in public yourself, look at them now and then.</p>
`,
};
