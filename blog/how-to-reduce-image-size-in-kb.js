module.exports = {
  title: 'How to Reduce Image Size in KB (to 100 KB, 50 KB, 20 KB or Less)',
  desc: 'Shrink a photo to 100, 50 or 20 KB for online forms, free and in your browser. Includes our test: why fewer pixels beat a lower quality setting.',
  date: '2026-10-26',
  updated: '2026-12-25',
  tools: ['compress-image', 'resize-image', 'crop-image'],
  faq: [
    ['How do I reduce a photo to 100 KB?', 'Open an image compressor, choose "Target size (KB)", enter 100 and download the result. Our compressor also makes a very large photo smaller in pixels, because a 4K photo squeezed to 100 KB at full size turns into blocks.'],
    ['How do I reduce image size without losing quality?', 'Reduce the pixel dimensions to what you actually need and use a quality setting around 75–85%. At normal viewing sizes the difference is very hard to see, while the file can shrink by 80–90%.'],
    ['What is the difference between KB and MB?', '1 MB is about 1,000 KB (1,024 KB in some software). A 2 MB photo is roughly 2,000 KB, so getting it under 100 KB means making it about 20 times smaller.'],
    ['Why does my form reject my photo even though it is under the size limit?', 'Many forms also require exact pixel dimensions (for example 200 × 230 pixels) or a specific format like JPG. Resize to the required dimensions first, then compress.'],
    ['Which format makes the smallest images?', 'For photos, WebP is usually smallest, followed by JPG. PNG is best for screenshots, logos and graphics with flat colours, but it makes large files for photos.'],
  ],
  html: `
<blockquote><p><strong>Quick answer:</strong> open a free <a href="/compress-image">image compressor</a>, choose <strong>Target size (KB)</strong>, enter the limit you need (for example 100) and download the result. The trick is to have fewer <strong>pixels</strong>, not a lower quality. Our tool does that for you; in other tools, reduce the width to about 1,000–1,200 pixels first.</p></blockquote>

<p>"File too large. Maximum 50 KB." Job portals, exam forms and visa websites still say this, while a phone photo is 2 to 5 MB, which is 2,000 to 5,000 KB. Getting under the limit is easy. Getting there without turning your face into coloured squares takes one extra step, and most people skip it.</p>

<h2>How to compress an image to a target size in KB</h2>
<ol class="steps">
<li>Open <a href="/compress-image">Compress Image</a> and choose your photo (you can add several at once).</li>
<li>Set <strong>Compression mode</strong> to <strong>Target size (KB)</strong> and enter your limit: 100, 50, 20 or whatever the form asks for.</li>
<li>Choose the output format. JPG is accepted almost everywhere.</li>
<li>Download the compressed image and look at it at full size before you upload it.</li>
</ol>
{{tool:compress-image}}
<p>Your photos are compressed in your browser and never uploaded, which matters for ID photos, signatures and documents.</p>

<h2>Our test: one photo, 100 KB, four widths</h2>
<p>We took a 3,840 × 2,160 landscape photo (1.49 MB) and squeezed it to 100 KB at four different widths. The number on the right is the JPG quality that was left, on a scale from 1 to 100:</p>
<div class="table-wrap"><table class="table">
<thead><tr><th>Width</th><th class="num">Quality that fits in 100 KB</th></tr></thead>
<tbody>
<tr><td>3,840 px (original)</td><td class="num">7</td></tr>
<tr><td>1,920 px</td><td class="num">44</td></tr>
<tr><td>1,600 px</td><td class="num">68</td></tr>
<tr><td>1,200 px</td><td class="num">85</td></tr>
</tbody></table></div>
<p>Quality 7 is a mess of blocks. Quality 85 looks normal. Same photo, same 100 KB. At 50 KB the full-size version didn't fit at any quality, while 1,200 pixels still managed 57.</p>
<p>That test also changed our own compressor. It used to keep all the pixels and drop the quality, like most tools do. Since December 2026 it makes the picture smaller first. If a form demands an exact pixel size, tick <strong>Keep the pixel size</strong> to switch that off.</p>

<h2>What to expect at common size limits</h2>
<div class="table-wrap"><table class="table">
<thead><tr><th>Limit</th><th>What our tool made of that photo</th><th>Good for</th></tr></thead>
<tbody>
<tr><td>200 KB</td><td>2,504 × 1,409 px</td><td>Profile pictures, blog images</td></tr>
<tr><td>100 KB</td><td>1,770 × 996 px</td><td>Job and exam applications</td></tr>
<tr><td>50 KB</td><td>1,175 × 662 px</td><td>Strict forms, still clear on a screen</td></tr>
<tr><td>20 KB</td><td>1,000 × 563 px, visibly softer</td><td>Signatures and small photos</td></tr>
</tbody></table></div>
<p>Photos full of detail, such as trees, crowds or patterned cloth, need fewer pixels for the same limit. A second photo with more detail came out at 1,068 × 668 pixels for 100 KB.</p>

<h2>Resize to exact pixel dimensions</h2>
<p>Some forms ask for an exact size, such as <em>200 × 230 pixels</em> for a photo or <em>140 × 60 pixels</em> for a signature. Use <a href="/resize-image">Resize Image</a>:</p>
<ol class="steps">
<li>Choose your image and select <strong>Pixels</strong>.</li>
<li>Enter the width and height.</li>
<li>Choose <strong>Crop to exact size</strong> so the photo fills the frame without stretching (or <em>Fit inside</em> to keep the whole picture).</li>
<li>Download, then compress it to the KB limit if needed.</li>
</ol>
{{tool:resize-image}}
<p>The resizer also has ready-made sizes for Instagram posts and stories, YouTube thumbnails and banners, Facebook covers, LinkedIn banners and profile pictures. To cut out part of a photo first, use <a href="/crop-image">Crop Image</a>.</p>

<h2>JPG, PNG or WebP?</h2>
<ul>
<li><strong>JPG:</strong> best for photos, and accepted by almost every form and website.</li>
<li><strong>WebP:</strong> usually smaller than JPG, but some forms refuse it.</li>
<li><strong>PNG:</strong> keeps text and logos perfectly sharp and can be transparent. For photos it is the wrong choice.</li>
</ul>
<p>How wrong? We saved one 1,920 × 1,200 photo in all three formats: 242 KB as JPG, 153 KB as WebP and <strong>3.9 MB</strong> as PNG. If your picture is a PNG photo, changing the format alone may get you under the limit.</p>

<h2>Reduce image size on your computer without a website</h2>
<ul>
<li><strong>Mac:</strong> open the image in Preview, choose <strong>Tools → Adjust Size</strong> to reduce the pixels, then <strong>File → Export</strong> with a lower JPEG quality.</li>
<li><strong>Windows 11:</strong> open the image in Photos, click the "…" menu and choose <strong>Resize image</strong>, then pick a smaller size or quality.</li>
<li><strong>Paint (Windows):</strong> Home → Resize, choose pixels or percentage, then save as JPG.</li>
</ul>
<p>None of these can aim for an exact number of KB, so you may need a few tries.</p>

<h2>Tips for photos on application forms</h2>
<ul>
<li>Start from the best original you have. A photo that came through WhatsApp has already been compressed once.</li>
<li>Crop away empty space before compressing, so the important part keeps more pixels.</li>
<li>Check the required format (usually JPG), dimensions and background colour as well as the size.</li>
<li>Don't overwrite the original. Compress a copy.</li>
<li>For passport photos, shrinking the file is fine. Changing the background or your face is not.</li>
</ul>
`,
};
