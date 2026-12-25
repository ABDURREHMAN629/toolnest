module.exports = {
  title: 'How to Create a Robots.txt File (With Examples for WordPress and Shopify)',
  desc: 'What robots.txt does, how to create one in minutes, examples to copy (including ours), how to block AI training but stay in AI search, and common mistakes.',
  date: '2026-11-01',
  updated: '2026-12-25',
  tools: ['robots-txt-generator', 'meta-tag-generator'],
  faq: [
    ['Where do I put robots.txt?', 'In the root of your domain, so it loads at https://yourdomain.com/robots.txt. A robots.txt file in a subfolder is ignored. Each subdomain (like blog.yourdomain.com) needs its own file.'],
    ['Does robots.txt stop a page from appearing in Google?', 'Not reliably. It stops Google from crawling the page, but a blocked URL can still be indexed (without a description) if other sites link to it. To keep a page out of search results, allow crawling and add a noindex meta tag instead.'],
    ['Do I need a robots.txt file?', 'It\'s not required. Without one, search engines crawl everything they can find. A simple file that allows everything and lists your sitemap is still a good idea, and it stops 404 errors in your logs.'],
    ['How do I block ChatGPT and other AI crawlers?', 'Add a group for each crawler, such as "User-agent: GPTBot" followed by "Disallow: /". Block GPTBot, ClaudeBot, CCBot and Google-Extended to keep your content out of AI training. Blocking OAI-SearchBot or PerplexityBot as well takes your pages out of AI search answers. The robots.txt generator has a separate checkbox for each kind.'],
    ['How do I test my robots.txt?', 'Open yourdomain.com/robots.txt in a browser to check it is live, then check Google Search Console under Settings → robots.txt, which shows the version Google fetched and any errors.'],
  ],
  html: `
<blockquote><p><strong>Quick answer:</strong> robots.txt is a plain text file at <code>yourdomain.com/robots.txt</code> that tells search engine crawlers which parts of your site they may visit. A safe file for most sites is just three lines: <code>User-agent: *</code>, <code>Disallow:</code> (with nothing after it, meaning "allow everything"), and <code>Sitemap: https://yourdomain.com/sitemap.xml</code>.</p></blockquote>

<p>One wrong slash in this file can take a whole website out of Google, and the file itself is often only a few lines long. Below is what each line does, versions you can copy, and the one we use ourselves.</p>
{{tool:robots-txt-generator}}

<h2>How robots.txt works</h2>
<p>A robots.txt file is made of <strong>groups</strong>. Each group starts with a <code>User-agent</code> line naming the crawler (or <code>*</code> for all crawlers), followed by rules:</p>
<ul>
<li><code>Disallow: /path/</code> means: don't crawl anything that starts with this path.</li>
<li><code>Allow: /path/</code> makes an exception inside a disallowed folder.</li>
<li><code>Sitemap: https://…</code> says where your XML sitemap lives. It can go anywhere in the file.</li>
<li><code>Crawl-delay: 10</code> asks for ten seconds between requests. <strong>Google ignores it</strong>, and Yandex stopped using it in February 2018. Bing still respects it, and so does Anthropic's ClaudeBot.</li>
</ul>
<p>Paths are case-sensitive and match from the start of the URL. <code>Disallow: /admin</code> also blocks <code>/admin-login</code> and <code>/administrator</code>, so end folder paths with a slash when you mean just the folder.</p>

<h2>How to create a robots.txt file in 3 steps</h2>
<ol>
<li><strong>Generate it.</strong> In the <a href="/robots-txt-generator">robots.txt generator</a>, choose whether to allow or block all robots by default, list any folders to keep crawlers out of, add your sitemap URL, and tick the boxes for AI crawlers if you want them kept out.</li>
<li><strong>Download it.</strong> Click download to get a file named exactly <code>robots.txt</code> (all lowercase, plain text, UTF-8).</li>
<li><strong>Upload it to the root of your site</strong> so it opens at <code>https://yourdomain.com/robots.txt</code>, then open that address in your browser to check.</li>
</ol>

<h2>Robots.txt examples you can copy</h2>
<h3>Allow everything (recommended for most sites)</h3>
<pre><code>User-agent: *
Disallow:

Sitemap: https://www.example.com/sitemap.xml</code></pre>

<h3>The one we use</h3>
<p>Every robots.txt is public, ours included. You can read it at webtoolnest.com/robots.txt. This is the core of it:</p>
<pre><code>User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /

Sitemap: https://www.webtoolnest.com/sitemap.xml</code></pre>
<p>We let AI crawlers in on purpose, because an assistant that can read a page can also link to it. The <code>Content-Signal</code> line is a newer, optional one from contentsignals.org that says what the content may be used for. It's a request, not a lock. If you'd choose differently, the AI example further down is for you.</p>

<h3>Block a few private folders</h3>
<pre><code>User-agent: *
Disallow: /admin/
Disallow: /cart/
Disallow: /checkout/
Disallow: /search

Sitemap: https://www.example.com/sitemap.xml</code></pre>

<h3>Block AI training crawlers but allow search engines</h3>
<pre><code>User-agent: *
Disallow:

User-agent: GPTBot
Disallow: /

User-agent: CCBot
Disallow: /

User-agent: Google-Extended
Disallow: /

Sitemap: https://www.example.com/sitemap.xml</code></pre>
<p>Two kinds of AI crawler get mixed up all the time, and it matters which one you block:</p>
<div class="table-wrap"><table class="table">
<thead><tr><th>Company</th><th>Collects for AI training</th><th>Fetches for search and answers</th></tr></thead>
<tbody>
<tr><td>OpenAI</td><td>GPTBot</td><td>OAI-SearchBot, ChatGPT-User</td></tr>
<tr><td>Anthropic</td><td>ClaudeBot</td><td>Claude-SearchBot, Claude-User</td></tr>
<tr><td>Perplexity</td><td>None, according to Perplexity</td><td>PerplexityBot, Perplexity-User</td></tr>
<tr><td>Amazon</td><td>Amazonbot</td><td>Amzn-SearchBot, Amzn-User</td></tr>
</tbody></table></div>
<p>Block the middle column and ChatGPT, Claude and Perplexity can still quote and link your pages. Block the right one too and you give most of that up. OpenAI says that sites which opt out of OAI-SearchBot aren't shown in ChatGPT's search answers, although a plain link can still appear. OpenAI and Perplexity also say that visits made for a person who asked a question (ChatGPT-User and Perplexity-User) may ignore robots.txt.</p>
<p><strong>Google-Extended</strong> is different again. It isn't a crawler, only a name you can use in the file to keep your content out of Gemini training. Google says it has no effect on whether you appear in Search or how you rank. For AI Overviews and AI Mode there is a separate control in Search Console.</p>

<h3>Block the whole site (staging or development sites only)</h3>
<pre><code>User-agent: *
Disallow: /</code></pre>
<p>⚠️ This is the single most common robots.txt disaster: a developer blocks the staging site, and the same file gets copied to the live site. If your traffic suddenly drops to zero after a redesign, check robots.txt first.</p>

<h2>Robots.txt on WordPress</h2>
<p>WordPress creates a <em>virtual</em> robots.txt automatically. To customise it:</p>
<ul>
<li><strong>Yoast SEO:</strong> Yoast → Tools → File editor → Create robots.txt file, paste your rules and save.</li>
<li><strong>Rank Math:</strong> Rank Math → General Settings → Edit robots.txt.</li>
<li><strong>Without a plugin:</strong> upload a robots.txt file to your site's root folder (where wp-config.php is) with your host's file manager or FTP. A real file overrides the virtual one.</li>
</ul>
<p>A typical WordPress file blocks <code>/wp-admin/</code> but allows <code>/wp-admin/admin-ajax.php</code>, because some themes and plugins need it. Don't block <code>/wp-content/</code> or <code>/wp-includes/</code>, because Google needs your CSS and JavaScript to render pages properly.</p>

<h2>Robots.txt on Shopify</h2>
<p>Shopify generates a sensible robots.txt for every store, blocking cart, checkout and internal search pages. To change it, go to Online Store, open the menu next to your theme and choose <strong>Edit code</strong>. Then click <strong>Add a new template</strong>, select <strong>robots</strong> and create it. You get a file called <code>robots.txt.liquid</code> where you can add rules.</p>
<p>Think twice first. Shopify calls this an unsupported customization, so its support team won't help if a rule goes wrong, and it warns that a mistake can cost you all your traffic. Most stores never need to touch it.</p>

<h2>Common robots.txt mistakes</h2>
<ul>
<li><strong>Using robots.txt to hide a page from Google.</strong> Blocked pages can still be indexed from links. Use a <code>noindex</code> meta tag instead (the <a href="/meta-tag-generator">meta tag generator</a> can create one) and make sure the page is <em>not</em> blocked, or Google will never see the tag.</li>
<li><strong>Blocking CSS, JavaScript or images</strong> that pages need to render.</li>
<li><strong>Putting the file in the wrong place.</strong> It must be at the root, not at <code>/blog/robots.txt</code>.</li>
<li><strong>Getting the file name wrong.</strong> It must be <code>robots.txt</code> in lowercase, not <code>Robots.TXT</code> or <code>robots.txt.txt</code>.</li>
<li><strong>Treating it as security.</strong> robots.txt is public and only well-behaved bots follow it. Protect private areas with a password, not a Disallow line.</li>
</ul>

<h2>How to check your robots.txt is working</h2>
<ol>
<li>Visit <code>yourdomain.com/robots.txt</code>. You should see your rules as plain text.</li>
<li>In Google Search Console, open <strong>Settings → robots.txt</strong> to see when Google last fetched it and whether there were errors.</li>
<li>Use <strong>URL Inspection</strong> on an important page; it tells you if robots.txt is blocking it.</li>
</ol>
`,
};
