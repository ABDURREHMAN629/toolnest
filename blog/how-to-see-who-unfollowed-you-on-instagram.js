module.exports = {
  title: 'How to See Who Unfollowed You on Instagram (Free, No App)',
  desc: 'See who doesn\'t follow you back on Instagram with Instagram\'s own data export: no password, no risky follower apps. Steps for the app and computer.',
  date: '2026-10-26',
  updated: '2026-12-25',
  tools: ['instagram-unfollowers-tracker', 'text-compare'],
  faq: [
    ['Does Instagram notify someone when I check if they unfollowed me?', "No. Downloading your own Instagram data and comparing the lists happens on your side only. Nobody is notified."],
    ['Is it safe to use an Instagram unfollower checker?', 'It depends on how it works. Tools that ask for your Instagram password can get your account locked or stolen. The method here never asks for your login: you export your data from Instagram yourself, and the file is read in your browser.'],
    ['Why does the list include people who never followed me?', 'The \'not following you back\' list shows everyone you follow who doesn\'t follow you right now. That includes people who unfollowed you and accounts that never followed you in the first place, such as celebrities and brands.'],
    ['How long does Instagram take to prepare my data?', 'Followers and following alone is a small file, so it is often ready quickly, but Instagram says it can take up to 30 days. You get an email when it\'s ready, and then you have 4 days to download it.'],
    ['Can I see who unfollowed me without downloading my data?', 'Only one person at a time: open your Followers list and search for their username. If they don\'t appear, they don\'t follow you. To check everyone at once, you need the export.'],
  ],
  html: `
<blockquote><p><strong>Quick answer:</strong> download your <em>Followers and following</em> data from Instagram (Settings → Accounts Center → Your information and permissions → Export your information), then open the ZIP file in a free <a href="/instagram-unfollowers-tracker">Instagram unfollowers tracker</a>. It lists everyone you follow who doesn't follow you back, without your password.</p></blockquote>

<p>Instagram never tells you when someone unfollows you. Hundreds of apps promise to, and most of them want your password first, which is a bad trade for a bit of curiosity. Instagram already lets you export both lists yourself. You only need something to compare them.</p>

<h2>Why you should avoid apps that ask for your password</h2>
<ul>
<li><strong>Your account can be locked.</strong> Logins from unknown apps and servers often trigger Instagram's security checks, "suspicious login" warnings or temporary restrictions.</li>
<li><strong>It breaks Instagram's rules.</strong> Instagram's terms don't allow you to give your login to others or let third parties collect data automatically.</li>
<li><strong>Some apps steal accounts.</strong> Handing your password to an unknown developer is exactly how many accounts get hijacked.</li>
</ul>
<p>The method below never asks for your login.</p>

<h2>Step 1: Export your followers and following from Instagram</h2>
<p>Instagram renamed this menu, so older guides that say "Download your information" no longer match what you see. In December 2026 the steps are:</p>
<ol class="steps">
<li>In the app, open your profile, tap the menu (☰) and go to <strong>Accounts Center</strong> (it may be called <strong>Meta Account</strong>). On a computer it is under <strong>More → Settings</strong>.</li>
<li>Choose <strong>Your information and permissions → Export your information → Create export</strong>.</li>
<li>Pick your Instagram profile, then <strong>Export to device</strong>.</li>
<li>Select only <strong>Followers and following</strong>. Everything else makes the file bigger and the wait longer.</li>
<li>Set the <strong>date range to "All time"</strong> and the <strong>format to "JSON"</strong>, then tap <strong>Start export</strong>.</li>
</ol>
<p><strong>The setting people get wrong</strong> is the date range. With anything shorter than "All time", only followers from that period are in the file, and nearly everyone you follow looks like an unfollower. If you picked HTML instead of JSON by mistake, don't worry, the tracker reads both.</p>
<p>You'll get an email when the file is ready. Instagram gives you <strong>4 days</strong> to download it and asks for your password again when you do. That is Instagram itself asking, on instagram.com or in its app, which is fine.</p>

<h2>Step 2: Open the file in the unfollowers tracker</h2>
<p>Open the tracker and choose the ZIP file you downloaded (you don't need to unzip it). If you've already unzipped it, choose the <code>followers_1.json</code> and <code>following.json</code> files instead.</p>
{{tool:instagram-unfollowers-tracker}}
<p>You'll see three lists:</p>
<ul>
<li><strong>Don't follow you back:</strong> accounts you follow that don't follow you. This is the one most people want.</li>
<li><strong>You don't follow back:</strong> your followers that you don't follow.</li>
<li><strong>Mutual:</strong> you follow each other.</li>
</ul>
<p>Each name links to the profile, shows the date you followed them, and can be searched. You can also copy all usernames or download the list as a CSV file. Your file is processed in your browser and is never uploaded.</p>

<h2>"Don't follow back" vs "unfollowed you"</h2>
<p>The list shows a snapshot: everyone you follow who isn't following you <em>at the moment your file was created</em>. That includes people who unfollowed you, but also celebrities, brands and news pages that never followed you. The export can't tell the two apart, and neither can any app. You will recognise the names that matter.</p>

<h2>How to find out exactly who unfollowed you recently</h2>
<p>Because Instagram's download is a snapshot, the way to catch new unfollowers is to compare two downloads taken at different times:</p>
<ol class="steps">
<li>Download your data today and keep the ZIP file.</li>
<li>In a week or a month, download it again.</li>
<li>Open each file in the tracker and copy the <strong>Don't follow you back</strong> usernames from each.</li>
<li>Paste the old list and the new list into <a href="/text-compare">Text Compare</a>. Names that appear only in the new list have unfollowed you since your first download, unless they are accounts you started following in the meantime. Opening the profile settles it.</li>
</ol>
{{tool:text-compare}}

<h2>Checking one person manually</h2>
<p>If you only want to check a single account, open <strong>your profile → Followers</strong> and type their username into the search box. If they don't show up, they don't follow you. This is fine for one or two people and hopeless for hundreds.</p>

<h2>Things to keep in mind</h2>
<ul>
<li><strong>Private and deactivated accounts.</strong> If someone deactivates their account, they disappear from your lists until they come back, so they can look like an unfollow.</li>
<li><strong>Blocks.</strong> If someone blocked you, they also disappear from your followers.</li>
<li><strong>Not every drop is a person leaving.</strong> Instagram also removes spam and fake accounts, sometimes many at once.</li>
</ul>
`,
};
