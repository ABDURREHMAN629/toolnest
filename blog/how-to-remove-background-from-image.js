module.exports = {
  title: 'How to Remove the Background From an Image for Free',
  desc: 'Cut out the subject of a photo in seconds, free and without uploading it. Plus how to do it on iPhone, Mac, Windows 11, PowerPoint and Canva.',
  date: '2026-10-26',
  updated: '2026-12-25',
  tools: ['remove-background', 'resize-image', 'signature-generator'],
  faq: [
    ['Is there a completely free background remover?', 'Yes. The background remover on WebToolNest is free with no sign-up and no watermark, and it gives you a full-resolution PNG. The photo is processed in your browser, not uploaded.'],
    ['Why does my image still have a white background after removing it?', 'You probably saved it as a JPG. JPG files can\'t be transparent, so the empty area becomes white. Save as PNG or WebP to keep the transparency.'],
    ['Can I remove the background on my iPhone?', 'Yes, on an iPhone XS, XR or later with iOS 16 or newer. Open the photo in Photos, touch and hold the subject until it lights up, then choose Copy or Share.'],
    ['Does background removal work on hair?', 'Modern AI tools handle most hair well, especially against a plain, contrasting background. Very fine flyaway hair against a busy background is the hardest case.'],
    ['How do I make a passport photo background white?', 'Not with software. The US refuses passport photos changed with apps, filters or AI, and UK photos must be unaltered. Take the photo again in front of a plain white wall (US) or a cream or light grey one (UK).'],
  ],
  html: `
<blockquote><p><strong>Quick answer:</strong> open a free <a href="/remove-background">background remover</a>, choose your photo, and an AI model cuts out the subject automatically. Download it as a <strong>transparent PNG</strong>, or swap in a white, coloured or blurred background.</p></blockquote>

<p>Your phone or computer can probably do this already, without any website: iPhones, Macs and Windows 11 all have it built in now. The free tool below works on everything else and gives you more choice of background. There is also one place where you should <em>not</em> do it, and that is a passport photo.</p>

<h2>How to remove a background for free (any device)</h2>
<ol class="steps">
<li>Open <a href="/remove-background">Remove Background</a> and choose a photo.</li>
<li>The first time, the AI model downloads to your browser (it's then remembered). The background is removed automatically.</li>
<li>Pick a new background if you want one: <strong>transparent</strong>, <strong>white</strong>, a <strong>colour</strong> of your choice, or a <strong>blurred</strong> version of the original.</li>
<li>Click <strong>Download PNG</strong>.</li>
</ol>
{{tool:remove-background}}
<p>The first run takes longest, because your browser has to download the AI model. After that it is quick. The photo itself never leaves your device, and there is no sign-up, no watermark and no reduced "preview" size.</p>

<h2>Popular uses</h2>
<ul>
<li><strong>Product photos for online stores:</strong> a clean white background is what marketplaces like Amazon and many shops expect for main product images.</li>
<li><strong>Profile pictures:</strong> remove a messy background and add a colour or blur.</li>
<li><strong>Logos:</strong> turn a logo on a white box into a transparent PNG that sits cleanly on any colour.</li>
<li><strong>Presentations and posters:</strong> cut-out people and objects look better than rectangles.</li>
</ul>
<p><strong>Not for passport photos.</strong> The US refuses pictures that were changed with software, apps or AI, and UK photos must be unaltered. For an official document, take the photo again in front of a plain wall. Our <a href="/blog/how-to-take-a-passport-photo-at-home">passport photo guide</a> explains how.</p>

<h2>Remove a background on iPhone, iPad and Mac</h2>
<p>On an <strong>iPhone XS, XR or later with iOS 16 or newer</strong>, open a photo in the Photos app, touch and hold the main subject until a glowing outline appears, then tap <strong>Copy</strong> or <strong>Share</strong>. You can paste the cut-out into Messages, Notes or another app. On a Mac (macOS Ventura and later), right-click an image in Finder and choose <strong>Quick Actions → Remove Background</strong>.</p>

<h2>Remove a background on Windows 11</h2>
<ul>
<li><strong>Paint:</strong> open the picture and click the <strong>Remove background</strong> button in the toolbar. One click, no settings.</li>
<li><strong>Photos:</strong> open the picture, choose <strong>Edit</strong>, then <strong>Background</strong> (under Enhance in newer versions), and blur, remove or replace it. Save as PNG to keep it transparent.</li>
</ul>
<p>Update both apps in the Microsoft Store if you don't see the buttons. Windows 10 doesn't have them.</p>

<h2>Remove a background in PowerPoint and Word</h2>
<p>Select the picture, go to <strong>Picture Format → Remove Background</strong>, adjust the areas to keep or remove, and click <strong>Keep Changes</strong>. It works best on simple images; right-click the picture and choose <em>Save as Picture</em> (PNG) to export the result.</p>

<h2>Remove a background in Canva and Photoshop</h2>
<ul>
<li><strong>Canva:</strong> select the image and choose <strong>Edit → BG Remover</strong>. It's part of Canva's paid plans, so on the free plan, remove the background here first and upload the PNG to Canva.</li>
<li><strong>Photoshop:</strong> open the image and use <strong>Remove Background</strong> in the Properties panel's Quick Actions, then refine the mask if needed.</li>
<li><strong>Google Slides:</strong> can do it on some paid Google Workspace and Google AI plans. On a free account, remove the background first and insert the PNG.</li>
</ul>

<h2>Tips for clean edges</h2>
<ul>
<li><strong>Contrast helps.</strong> Dark hair against a light wall gives a clean cut-out; dark hair against a dark sofa does not.</li>
<li><strong>Use sharp photos.</strong> Blurry edges become fuzzy outlines.</li>
<li><strong>Good light, no harsh shadows.</strong> Shadows on the ground may be kept or removed unpredictably.</li>
<li><strong>Keep the PNG, but watch its size.</strong> We saved the same 1,920 × 1,200 photo in three formats: 242 KB as JPG, 153 KB as WebP and 3.9 MB as PNG. For a website, reduce the width first or use WebP, which also keeps transparency. JPG turns the empty area white.</li>
<li><strong>Zoom in before you use it.</strong> Check the edges around hair, fingers and transparent objects like glasses.</li>
</ul>

<h2>Signatures with a transparent background</h2>
<p>To put a handwritten signature on documents, you can photograph it on white paper and remove the background, or simply draw or type it in the <a href="/signature-generator">signature generator</a>, which creates a transparent PNG directly.</p>
{{tool:signature-generator}}
`,
};
