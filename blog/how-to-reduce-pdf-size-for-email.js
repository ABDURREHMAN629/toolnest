module.exports = {
  title: 'How to Reduce PDF File Size for Email (Without Ruining Quality)',
  desc: 'Too big to attach? Shrink a PDF under the 20–25 MB email limit for free. See what each compression level did to a real 10 MB scan, and which to pick.',
  date: '2026-10-26',
  updated: '2026-12-25',
  tools: ['compress-pdf', 'split-pdf', 'pdf-to-jpg'],
  faq: [
    ['What is the maximum attachment size for email?', 'Gmail and Outlook.com allow 25 MB per email, iCloud Mail and the classic Outlook program 20 MB. Work accounts on Microsoft Exchange are often limited to 10 MB. Files grow by about a third when they are sent, so stay well below the limit.'],
    ['Will compressing a PDF reduce its quality?', 'The images inside can lose some sharpness, depending on the level you choose. Text and vector graphics stay sharp at the standard levels. The Extreme level turns each page into an image, so the text can no longer be selected or searched.'],
    ['Why is my PDF so large?', 'Usually because of images: scanned pages, high-resolution photos or images pasted in at full size. Embedded fonts and many pages add to it too.'],
    ['How do I reduce PDF size on a Mac?', 'Open the PDF in Preview, choose File → Export, and set Quartz Filter to "Reduce File Size". It can lower image quality a lot, so check the result.'],
    ['How do I send a PDF that is still too big?', 'Upload it to Google Drive, OneDrive or iCloud and email the link, or split it into smaller parts with a PDF splitter. Gmail offers the Drive link by itself when a file is over 25 MB.'],
  ],
  html: `
<blockquote><p><strong>Quick answer:</strong> open a free <a href="/compress-pdf">PDF compressor</a>, keep the <strong>Recommended</strong> level, and download the smaller file. Gmail and Outlook.com allow <strong>25 MB</strong> per email, but files grow by a third on the way, so aim for <strong>18 MB or less</strong>. Still too big? Try the Strong level, or send a link.</p></blockquote>

<p>Nearly every oversized PDF is a scan or has photos in it. That is good news, because pictures shrink a lot. We put a 10 MB scan through each level of our compressor to see how much, and one of the options turned out to do nothing at all.</p>

<h2>Email attachment size limits</h2>
<div class="table-wrap"><table class="table">
<thead><tr><th>Service</th><th>Limit per email</th><th>Safe file size</th></tr></thead>
<tbody>
<tr><td>Gmail</td><td>25 MB (bigger files become a Google Drive link)</td><td>18 MB</td></tr>
<tr><td>Outlook.com</td><td>25 MB (2 GB as a OneDrive file)</td><td>18 MB</td></tr>
<tr><td>Classic Outlook program</td><td>20 MB by default</td><td>15 MB</td></tr>
<tr><td>iCloud Mail</td><td>20 MB (5 GB with Mail Drop)</td><td>15 MB</td></tr>
<tr><td>Work email on Microsoft Exchange</td><td>10 MB by default, set by your company</td><td>7 MB</td></tr>
</tbody></table></div>
<p>Why the third column? Email can only carry text, so an attachment is translated into letters and numbers for the journey, and that makes it about 33% larger. A 20 MB PDF travels as roughly 27 MB. The person at the other end has a limit too, and it may be lower than yours.</p>

<h2>How to compress a PDF</h2>
<ol class="steps">
<li>Open the <a href="/compress-pdf">Compress PDF</a> tool and choose your file.</li>
<li>Pick a compression level (see the table below). <strong>Recommended</strong> is the best balance for most documents.</li>
<li>Download the compressed PDF and check it looks right.</li>
</ol>
{{tool:compress-pdf}}
<p>Your PDF is compressed inside your browser and never uploaded, which matters for contracts, payslips and IDs.</p>

<h2>Which compression level should you choose?</h2>
<div class="table-wrap"><table class="table">
<thead><tr><th>Level</th><th>What it does</th><th>Our 10.2 MB scan became</th></tr></thead>
<tbody>
<tr><td>Lossless</td><td>Tidies the file, leaves the images alone</td><td>10.2 MB (no gain)</td></tr>
<tr><td>Recommended</td><td>Re-compresses images, up to about 2,000 pixels</td><td><strong>1.48 MB</strong> (−85%)</td></tr>
<tr><td>Strong</td><td>Smaller images (about 1,300 pixels), lower quality</td><td>589 KB (−94%)</td></tr>
<tr><td>Extreme</td><td>Turns every page into one compressed image</td><td>324 KB (−97%)</td></tr>
</tbody></table></div>
<p>The test file was five colour pages at 300 DPI. Three things we learned from it:</p>
<ul>
<li><strong>Recommended is enough for email.</strong> The step from 10 MB to 1.5 MB matters; the step from 1.5 MB to 0.3 MB rarely does.</li>
<li><strong>Grayscale saved nothing.</strong> The same scan came out at 1.51 MB in grey and 1.48 MB in colour, so use it for the look, not for the size.</li>
<li><strong>Extreme can backfire.</strong> A text-only PDF of 27 KB would have grown to 510 KB, 19 times bigger, because letters became pictures. Our tool notices and keeps the original.</li>
</ul>
<p>Extreme also means that text can't be selected or searched any more, so keep it for scans that must fit a tiny limit.</p>

<h2>Why PDFs get so big</h2>
<ul>
<li><strong>Scanned pages.</strong> Each scanned page is a full image. Our five test pages at 300 DPI made 10 MB; at 600 DPI there are four times as many pixels.</li>
<li><strong>Photos pasted at full size.</strong> A photo from a phone camera can be several megabytes, even if it's shown small on the page.</li>
<li><strong>Embedded fonts.</strong> Unusual fonts are stored inside the PDF so it looks the same everywhere.</li>
<li><strong>Many pages.</strong> Long reports, especially with images on each page, add up.</li>
</ul>

<h2>Scanning documents? Make them small from the start</h2>
<ul>
<li>Scan text documents at <strong>150–200 DPI</strong>. That is enough to read and print clearly.</li>
<li>Use pure <strong>black-and-white</strong> for plain text pages if your scanner offers it. Those files are far smaller than colour or grey ones.</li>
<li>Phone scanner apps (including the scanner in the iPhone Notes app and Google Drive on Android) usually create smaller files than a photo of the page.</li>
</ul>

<h2>Other ways to reduce PDF size</h2>
<ul>
<li><strong>Mac Preview:</strong> File → Export → Quartz Filter → <em>Reduce File Size</em>. Quick, but it often reduces image quality a lot.</li>
<li><strong>Adobe Acrobat:</strong> has a "Compress PDF" or "Reduce File Size" option; the full version is a paid product.</li>
<li><strong>Microsoft Word:</strong> if you made the PDF from Word, use File → Save As → PDF and choose <em>Minimum size (publishing online)</em>.</li>
</ul>

<h2>Still too big? Split it or send a link</h2>
<p>If a long document is still over the limit, <a href="/split-pdf">split the PDF</a> into parts and send them in separate emails, or upload it to Google Drive, OneDrive or Dropbox and share a link. For forms that only accept images, convert pages with <a href="/pdf-to-jpg">PDF to JPG</a>.</p>
{{tool:split-pdf}}
`,
};
