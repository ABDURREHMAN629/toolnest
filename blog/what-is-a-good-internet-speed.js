module.exports = {
  title: 'What Is a Good Internet Speed? Mbps Explained for Streaming, Gaming and Work',
  desc: 'A good speed for most homes is 100 Mbps down and 10–20 Mbps up. See what streaming, gaming, video calls and big downloads really use, with real times.',
  date: '2026-10-26',
  updated: '2026-12-25',
  tools: ['internet-speed-test', 'what-is-my-ip'],
  faq: [
    ['Is 100 Mbps fast?', 'It is enough for most homes. Two 4K Netflix streams and a video call together use about 35 Mbps. More speed mainly shortens big downloads: a 100 GB game takes about 2 hours 13 minutes at 100 Mbps and 44 minutes at 300 Mbps.'],
    ['Is 50 Mbps good for gaming?', 'Yes. Online games use only a few Mbps while you play. What matters more for gaming is a low ping (ideally under 50 ms) and low jitter. Faster speeds mainly help you download games and updates sooner.'],
    ['What is a good upload speed?', 'For video calls and uploading files, 10 Mbps is comfortable. For live streaming in 1080p, YouTube recommends sending 10 to 17 Mbps, so you want 20 Mbps or more.'],
    ['What is the difference between Mbps and MB/s?', 'Mbps means megabits per second; MB/s means megabytes per second. One byte is 8 bits, so 100 Mbps equals about 12.5 MB/s of download speed.'],
    ['Why is my speed test lower than my plan?', 'Wi-Fi distance and walls, other devices using the connection, an old router, a VPN or busy evening hours can all reduce your speed. Test with a cable plugged into the router to see the speed your provider is actually delivering.'],
    ['What counts as broadband in the United States?', 'The FCC uses 100 Mbps download and 20 Mbps upload as its benchmark for fixed broadband. In its 2026 report, 96.9% of Americans could get a fixed connection at that speed.'],
  ],
  html: `
<blockquote><p><strong>Quick answer:</strong> for most households, a good internet speed is around <strong>100 Mbps download</strong> and <strong>10–20 Mbps upload</strong>, with a ping under 50 ms. One or two people who browse and stream manage well on 25–50 Mbps. Faster plans mostly save you time on big downloads.</p></blockquote>

<p>Providers sell internet by one big number, and the number keeps growing. Your streaming doesn't: a 4K film needs the same speed on a 1,000 Mbps plan as on a 50 Mbps plan. Below is what common activities really use, so you can add up your own evening and see what you're paying for.</p>

<h2>What the numbers in a speed test mean</h2>
<ul>
<li><strong>Download speed:</strong> how fast data reaches you: streaming, browsing, downloading. Measured in megabits per second (Mbps).</li>
<li><strong>Upload speed:</strong> how fast you send data: video calls, uploading files and photos, live streaming, cloud backup.</li>
<li><strong>Ping (latency):</strong> how long a tiny message takes to reach a server and come back, in milliseconds (ms). Lower is better, and it matters most for gaming and video calls.</li>
<li><strong>Jitter:</strong> how much the ping varies. High jitter causes choppy calls and lag spikes even when speed is good.</li>
</ul>
<p>Check your own connection in about 20 seconds:</p>
{{tool:internet-speed-test}}

<h2>How much speed do you need for each activity?</h2>
<div class="table-wrap"><table class="table">
<thead><tr><th>Activity</th><th>Speed it needs</th></tr></thead>
<tbody>
<tr><td>Email, browsing, social media</td><td>1–5 Mbps</td></tr>
<tr><td>Netflix in HD (720p) / Full HD (1080p)</td><td>3 Mbps / 5 Mbps</td></tr>
<tr><td>Netflix in 4K</td><td>15 Mbps</td></tr>
<tr><td>YouTube in 1080p / 4K</td><td>5 Mbps / 20 Mbps</td></tr>
<tr><td>Video calls in HD (Zoom, Teams, Meet)</td><td>up to about 4 Mbps, both ways</td></tr>
<tr><td>Online gaming (while playing)</td><td>3–6 Mbps, with ping under 50 ms</td></tr>
<tr><td>Live streaming on YouTube in 1080p</td><td>10–17 Mbps upload</td></tr>
</tbody></table></div>
<p>The Netflix and YouTube figures are their own recommendations. Everything here is for one activity on one device, so add up what happens in your home at the same time.</p>
<p><strong>Example:</strong> two 4K Netflix streams (30), one video call (4) and two people scrolling on their phones (6) come to <strong>40 Mbps</strong>. On a 100 Mbps plan that leaves more than half unused.</p>

<h2>Recommended speed by household</h2>
<div class="table-wrap"><table class="table">
<thead><tr><th>Household</th><th>Download</th><th>Upload</th></tr></thead>
<tbody>
<tr><td>1–2 people, browsing and HD streaming</td><td>25–50 Mbps</td><td>5–10 Mbps</td></tr>
<tr><td>3–4 people, 4K streaming and video calls</td><td>100–200 Mbps</td><td>10–20 Mbps</td></tr>
<tr><td>5+ people, gamers, home office, smart devices</td><td>300 Mbps – 1 Gbps</td><td>20–50+ Mbps</td></tr>
</tbody></table></div>

<p>These are our own rules of thumb, with room to spare. For comparison, the US regulator, the FCC, measures fixed broadband against 100 Mbps down and 20 Mbps up, and reported in 2026 that 96.9% of Americans can get it.</p>

<h2>Where a faster plan really helps: big downloads</h2>
<p>This is the honest reason to pay for more. These are the best possible times; real ones are a bit longer.</p>
<div class="table-wrap"><table class="table">
<thead><tr><th>Speed</th><th>1 GB (updates)</th><th>5 GB (a film)</th><th>100 GB (a big game)</th></tr></thead>
<tbody>
<tr><td>25 Mbps</td><td>5 min</td><td>27 min</td><td>8 h 53 min</td></tr>
<tr><td>50 Mbps</td><td>2 min 40 s</td><td>13 min</td><td>4 h 27 min</td></tr>
<tr><td>100 Mbps</td><td>1 min 20 s</td><td>6 min 40 s</td><td>2 h 13 min</td></tr>
<tr><td>300 Mbps</td><td>27 s</td><td>2 min 13 s</td><td>44 min</td></tr>
<tr><td>1,000 Mbps</td><td>8 s</td><td>40 s</td><td>13 min</td></tr>
</tbody></table></div>
<p>If you download a new game every month, 300 Mbps is worth having. If you mostly watch Netflix, you won't notice the difference.</p>

<h2>Mbps vs MB/s: why downloads seem slower than your plan</h2>
<p>Speeds are sold in <strong>megabits</strong> per second (Mbps), but file sizes and download windows usually show <strong>megabytes</strong> (MB). One byte is 8 bits, so divide your speed by 8. A download window that says 12.5 MB/s on a 100 Mbps plan is not slow; it is your full speed. If it says 5 MB/s, the game server, the Wi-Fi or something else in the house is holding it back.</p>

<h2>What is a good speed for gaming?</h2>
<p>While you're playing, most online games use only a few megabits per second. A gigabit plan won't make you hit more shots. These matter more:</p>
<ul>
<li><strong>Ping:</strong> under 20 ms is excellent, 20–50 ms is good, and above 100 ms you'll notice lag in fast games.</li>
<li><strong>Jitter:</strong> ideally under 10 ms.</li>
<li><strong>Download speed:</strong> mostly decides how long you wait for games and updates (see the table above).</li>
<li><strong>A wired connection:</strong> plugging your console or PC into the router with an Ethernet cable usually lowers ping and jitter more than a faster plan does.</li>
</ul>

<h2>Why your speed test result is lower than your plan</h2>
<ul>
<li><strong>Wi-Fi.</strong> Distance, walls and floors weaken the signal. Test next to the router, or with a cable, to see your real line speed.</li>
<li><strong>Other devices.</strong> Downloads, cloud backups, game updates and streaming on other devices all share the connection.</li>
<li><strong>Busy hours.</strong> Evenings are peak time, when shared networks get congested.</li>
<li><strong>Your equipment.</strong> An old router, or a laptop with an older Wi-Fi card, can cap your speed.</li>
<li><strong>VPN.</strong> A VPN routes traffic through another server, which usually reduces speed and increases ping.</li>
</ul>
<p>For the most accurate result, pause other downloads and streaming, and run the test two or three times at different times of day. You can also check which network and provider you're on with <a href="/what-is-my-ip">What Is My IP</a>, which is a quick way to spot a VPN that's still switched on.</p>
{{tool:what-is-my-ip}}

<h2>How to get faster internet without changing plans</h2>
<ol class="steps">
<li>Test once with a cable first. If the cable is fast and Wi-Fi is slow, a bigger plan won't help; the steps below will.</li>
<li>Restart the router if speeds have dropped for no clear reason.</li>
<li>Place the router centrally and up high, away from thick walls, mirrors and microwaves.</li>
<li>Use the 5 GHz Wi-Fi band for devices near the router; it's faster than 2.4 GHz over short distances.</li>
<li>Plug fixed devices (TV, console, desktop) into the router with Ethernet cables.</li>
<li>For large homes, use a mesh Wi-Fi system or a wired access point instead of a simple extender.</li>
<li>If speeds are still far below your plan when wired, contact your provider with your test results.</li>
</ol>
`,
};
