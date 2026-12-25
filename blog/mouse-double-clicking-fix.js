module.exports = {
  title: 'Mouse Double Clicking on a Single Click? How to Test and Fix It',
  desc: 'Mouse double clicks when you click once? Test it in your browser to prove the fault, then try the fixes: Windows settings, cleaning, a new switch.',
  date: '2026-10-26',
  updated: '2026-12-25',
  tools: ['mouse-double-click-test', 'cps-test'],
  faq: [
    ['Why does my mouse double click when I click once?', 'Almost always because the small switch under the button is wearing out. Its metal contact bounces and sends two clicks instead of one. Less often, it\'s caused by a Windows setting, a driver problem or dirt inside the switch.'],
    ['Can a double-clicking mouse be fixed?', 'Sometimes. Settings and driver problems are easy to fix, and a static discharge or cleaning occasionally helps. If the switch itself is worn, the reliable fixes are replacing the switch (soldering) or replacing the mouse.'],
    ['How can I tell if my mouse is double clicking?', 'Click normally in a mouse double-click test about 50–100 times. It flags any two clicks closer together than a hand can manage, usually under 80 milliseconds, and tells you which button is faulty.'],
    ['Is mouse double clicking covered by warranty?', 'Usually yes, if the mouse is still within its warranty period. Double-clicking from a worn switch is a common and well-known fault.'],
    ['How do I change my mouse to open files with a single click?', 'In Windows, open File Explorer options and under "Click items as follows" choose single-click or double-click. This is a setting, not a fault, so it doesn\'t cause random double clicks.'],
  ],
  html: `
<blockquote><p><strong>Quick answer:</strong> a mouse that double clicks on a single click almost always has a worn button switch. Confirm it with a free <a href="/mouse-double-click-test">mouse double click test</a>, then try: checking Windows mouse settings, updating the mouse software, discharging static, and cleaning. If the test still shows double clicks, use the warranty, replace the switch, or replace the mouse.</p></blockquote>

<p>You click once to select a file and it opens. You drag a window and it lets go halfway. In a game, one shot becomes two. Before you blame Windows, count the clicks: a worn mouse sends two of them a few hundredths of a second apart, and that is easy to prove in a minute.</p>

<h2>Why mice start double clicking</h2>
<p>Under each mouse button is a small <strong>microswitch</strong>: a thin metal spring that snaps against a contact when you press. With use, the metal tires and oxidises. Instead of making one clean contact it bounces, and the computer sees two clicks. Other causes include:</p>
<ul>
<li>Dust or debris inside the switch.</li>
<li>Static build-up in wireless mice.</li>
<li>Mouse software or driver settings (for example a very low "debounce time" on some gaming mice).</li>
<li>Windows settings that make normal clicking behave unexpectedly.</li>
</ul>

<h2>Step 1: Test your mouse for double clicking</h2>
<ol class="steps">
<li>Open the <a href="/mouse-double-click-test">Mouse Double Click Test</a>.</li>
<li>Click normally inside the box, single clicks at your usual speed, 50 to 100 times. A switch that is just starting to fail may misfire only once in thirty clicks, so ten good ones prove nothing.</li>
<li>Test the right, middle (wheel) and side buttons too, and scroll the wheel both ways.</li>
<li>Read the result. Any two presses closer together than the threshold (80 ms by default) are flagged as a double click, and the table shows which button is affected.</li>
</ol>
{{tool:mouse-double-click-test}}
<p>We checked the test itself with simulated clicks. Pairs 5, 15, 40 and 75 milliseconds apart were all flagged; pairs 90 and 150 milliseconds apart were not. Few people can get two clicks that close together on purpose, so a warning points at the mouse, not at you. If you do click very fast, switch the limit to 50 ms and look at the exact gaps in the log. A worn switch gives itself away: its gaps are tiny and random.</p>

<h2>Step 2: Rule out settings and software</h2>
<ul>
<li><strong>File Explorer click setting (Windows):</strong> open File Explorer options and check <em>Click items as follows</em>. "Single-click to open" can feel like a double click, but it isn't a fault.</li>
<li><strong>Double-click speed:</strong> Settings → Bluetooth &amp; devices → Mouse → Additional mouse settings → Buttons tab. If the slider is at the slow end, two separate clicks can count as one double click. Windows allows up to 5 seconds.</li>
<li><strong>ClickLock:</strong> on the same Buttons tab, make sure <em>ClickLock</em> is off. It holds the button down after a long press, which makes dragging behave strangely.</li>
<li><strong>Mouse software:</strong> update Logitech, Razer, SteelSeries or other mouse software and firmware. Some gaming mice have a <em>debounce time</em> setting. Raising it a little makes the mouse ignore the second contact, which can buy a worn switch a few more months.</li>
<li><strong>Driver:</strong> in Device Manager, expand Mice and other pointing devices, uninstall the mouse and restart.</li>
<li><strong>Try another computer or USB port.</strong> If the mouse double clicks everywhere, the problem is in the mouse.</li>
</ul>

<h2>Step 3: Quick hardware fixes to try</h2>
<p>None of these repairs a worn switch. They cost nothing and sometimes help for a while.</p>
<ol class="steps">
<li><strong>Discharge static (wireless mice):</strong> switch the mouse off, remove the battery, then hold down both buttons for about 30 seconds. Put the battery back and test again.</li>
<li><strong>Blow out dust:</strong> use short bursts of compressed air into the gaps around the button while clicking it.</li>
<li><strong>Click firmly a few dozen times:</strong> sometimes this temporarily clears oxidation from the switch contacts. It's a short-term fix at best.</li>
</ol>
<p>After each step, run the <a href="/mouse-double-click-test">double click test</a> again to see if anything changed.</p>

<h2>Step 4: Permanent fixes</h2>
<ul>
<li><strong>Warranty:</strong> if the mouse is still under warranty, contact the manufacturer. Double clicking is a well-known fault and is usually covered. A screenshot of the test result with the click gaps makes the claim easier.</li>
<li><strong>Replace the switch:</strong> with a soldering iron, you can replace the worn microswitch with a new one, often for a few dollars. Many tutorials exist for popular mice; it takes 20–30 minutes if you're comfortable with soldering.</li>
<li><strong>Swap buttons temporarily:</strong> in Windows mouse settings you can swap the primary and secondary buttons to keep working while you wait for a repair.</li>
<li><strong>Replace the mouse:</strong> if you buy a new one, look for models with <strong>optical switches</strong>, which use light instead of a metal contact and don't suffer from this kind of bounce.</li>
</ul>

<h2>Double clicking in games</h2>
<p>In games, a bouncing switch causes double shots, accidental item drops and failed drag-clicks. If you also want to check how fast you can click, the <a href="/cps-test">CPS test</a> measures clicks per second. Run the double-click test first, because a faulty switch inflates your score with clicks you never made.</p>
{{tool:cps-test}}
`,
};
