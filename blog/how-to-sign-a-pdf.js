module.exports = {
  title: 'How to Sign a PDF for Free (Online, iPhone, Mac and Windows)',
  desc: 'Sign a PDF in under a minute: draw, type or upload your signature and place it on any page. Free ways for iPhone, Mac, Windows and Android.',
  date: '2026-10-26',
  updated: '2026-12-25',
  tools: ['sign-pdf', 'signature-generator'],
  faq: [
    ['Is an electronic signature on a PDF legally valid?', 'In most everyday cases, yes. US law says a contract cannot be refused only because the signature is electronic, and EU law has the same principle. Wills, family-law papers, court documents and some official forms are exceptions, so ask if you\'re unsure.'],
    ['Can I sign a PDF without Adobe?', 'Yes. You can sign in your browser with a free PDF signing tool, with Preview on a Mac, or with the Markup tool on iPhone and iPad.'],
    ['How do I sign a PDF on my phone?', 'On iPhone, open the PDF in the Files or Preview app, tap the pen icon, then + → Add Signature. On Android, open a free online signing tool in Chrome, or use the Adobe Acrobat Reader app.'],
    ['What is the difference between an electronic and a digital signature?', 'An electronic signature is any mark that shows you agree, such as an image of your signature on a PDF. A digital signature uses a certificate to prove who signed and that the document hasn\'t changed since.'],
    ['Is it safe to sign a PDF online?', 'Choose a tool that doesn\'t upload your document. The PDF signer in this guide works inside your browser, so your file and signature stay on your device.'],
    ['Can someone change a PDF after I sign it?', 'Yes. A picture of your signature does not lock the file, so the text around it can still be edited. Keep your own copy and send it from your own email address. If changes must be detectable, use a service that signs with a certificate.'],
  ],
  html: `
<blockquote><p><strong>Quick answer:</strong> open a free <a href="/sign-pdf">Sign PDF</a> tool, choose your PDF, create your signature (draw, type or upload it), click on the page where it goes, adjust its size and position, then click <strong>Apply signature &amp; download</strong>.</p></blockquote>

<p>Someone sends a PDF, you print it, sign it, photograph it and send back a crooked grey picture. There is no need for that. Every phone and computer can put a signature on a PDF for free, and most of them don't even need an app. Further down is the part many guides skip: when such a signature counts, and what it doesn't protect.</p>

<h2>How to sign a PDF online (any device)</h2>
<ol class="steps">
<li>Open <a href="/sign-pdf">Sign PDF</a> and choose your document.</li>
<li>Create your signature: <strong>✍️ Draw</strong> it with your mouse, finger or stylus, <strong>⌨️ Type</strong> your name, or <strong>🖼️ Upload</strong> an image of your signature (a PNG with a transparent background looks best).</li>
<li>Go to the right page and <strong>click where the signature should go</strong>.</li>
<li><strong>Drag</strong> it into position and use the slider to resize it. You can place it on several pages, for example to initial every page.</li>
<li>Click <strong>Apply signature &amp; download</strong> to save the signed PDF.</li>
</ol>
{{tool:sign-pdf}}
<p>Your PDF and signature are processed in your browser and never uploaded. The rest of the document isn't touched: we signed a text PDF of 27 KB, and the signed copy was 36 KB with every word still selectable.</p>
<p><strong>Open the signed file before you send it</strong>, above all if the pages were scanned with a phone. Scanner apps often store pages sideways with a hidden "turn this page" note, and signing tools can get confused by it. Ours did: on such pages the signature landed in the wrong corner. We found that while testing for this guide in December 2026 and fixed it, but other tools may still do it.</p>

<h2>Create a reusable signature image</h2>
<p>If you sign documents often, make a signature image once and reuse it. The <a href="/signature-generator">signature generator</a> lets you draw your signature or type your name in handwriting-style fonts, then download a transparent PNG to upload into the PDF signer, Word or email.</p>
{{tool:signature-generator}}

<h2>How to sign a PDF on iPhone and iPad</h2>
<ol class="steps">
<li>Open the PDF in the <strong>Files</strong> app, or in the <strong>Preview</strong> app on newer iOS versions.</li>
<li>Tap the <strong>Markup</strong> icon (a pen tip).</li>
<li>Tap <strong>+</strong> → <strong>Add Signature</strong>, sign with your finger, and tap Done. Turn the phone sideways for more room.</li>
<li>Drag the signature into place and resize it with the blue dots.</li>
</ol>
<p>Your iPhone saves the signature, so next time it is two taps.</p>

<h2>How to sign a PDF on a Mac</h2>
<ol class="steps">
<li>Open the PDF in <strong>Preview</strong>.</li>
<li>Click the <strong>Markup</strong> toolbar button, then the <strong>Sign</strong> button.</li>
<li>Create a signature with your finger on the trackpad, by holding a signature on white paper up to the camera, or on your iPhone or iPad.</li>
<li>Click the signature to add it, drag it into place, then save.</li>
</ol>

<h2>How to sign a PDF on Windows and Android</h2>
<ul>
<li><strong>Any browser:</strong> the <a href="/sign-pdf">online PDF signer</a> works in Chrome, Edge and Firefox on Windows, and in Chrome on Android phones and tablets.</li>
<li><strong>Adobe Acrobat Reader (free):</strong> open the PDF, choose <em>Fill &amp; Sign</em>, then <em>Sign</em> → <em>Add signature</em>.</li>
<li><strong>Microsoft Edge:</strong> its built-in PDF viewer has a <em>Draw</em> tool you can use to sign by hand.</li>
</ul>

<h2>Filling in a form before you sign</h2>
<p>If the PDF has fillable fields, fill them in your PDF viewer first (Preview, Acrobat Reader, Edge or Chrome all support form fields), save it, and then sign. If the form isn't fillable, you can use Preview's text tool on a Mac or Acrobat Reader's <em>Fill &amp; Sign</em> text option to type on top of it.</p>

<h2>Is an electronic signature legally binding?</h2>
<p>For most everyday agreements, yes. The details depend on the country:</p>
<ul>
<li><strong>United States:</strong> under the ESIGN Act, a contract or signature can't be denied legal effect just because it is electronic. The same law lists exceptions, among them wills, adoption and divorce papers, court documents, and eviction or utility shut-off notices.</li>
<li><strong>European Union:</strong> the eIDAS regulation has the same principle. But only a <em>qualified</em> electronic signature, made with a certificate from an approved provider, counts the same as one written by hand.</li>
<li><strong>United Kingdom:</strong> electronic signatures are accepted as evidence in court.</li>
</ul>
<p>So a picture of your signature is fine for a lease, an offer letter or a permission slip in most places. For anything to do with property, courts, inheritance or government, ask the person who sent it which kind of signature they accept.</p>

<h2>Tips for signing documents</h2>
<ul>
<li><strong>Read the whole document</strong> before signing, including any small print.</li>
<li><strong>Keep a copy</strong> of the signed PDF for your records. If it is too big to send, here is how to <a href="/blog/how-to-reduce-pdf-size-for-email">reduce the PDF size for email</a>.</li>
<li><strong>Add the date</strong> next to your signature if the form asks for it.</li>
<li><strong>Don't pass your signature image around.</strong> A clean PNG of it can be pasted onto other documents in seconds.</li>
</ul>
`,
};
