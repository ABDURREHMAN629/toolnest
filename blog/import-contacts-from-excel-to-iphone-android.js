module.exports = {
  title: 'How to Import Contacts From Excel to iPhone, Android or Gmail',
  desc: 'Turn an Excel or CSV list of names and phone numbers into phone contacts: convert it to a VCF file, then import it on iPhone, Android or Google Contacts.',
  date: '2026-10-26',
  updated: '2026-12-25',
  tools: ['excel-to-vcf', 'csv-to-vcf', 'vcf-to-excel'],
  faq: [
    ['Can I import an Excel file directly into my iPhone?', "No. The iPhone Contacts app can't read Excel or CSV files. Convert the spreadsheet to a VCF (vCard) file first, then open the VCF on your iPhone or import it at iCloud.com."],
    ['Why do my phone numbers look like 9.23E+11 in Excel?', 'Excel shows numbers with 12 or more digits in short form. In an Excel file the full number is still there: format the column as Number or Text to see it. If you save the sheet as CSV first, only 9.23E+11 is written and the real digits are gone.'],
    ['Will the contacts show up in WhatsApp?', 'Yes. WhatsApp reads your phone\'s contacts, so anyone who uses WhatsApp appears there after the import, as long as the number includes the right country code.'],
    ['How many contacts can I import at once?', 'A VCF file can hold thousands of contacts, and iPhone, Android and Google Contacts import them in one go. Google asks you to split lists of more than 3,000 contacts and allows 25,000 in total.'],
    ['Is it safe to convert my contacts online?', 'With the converter in this guide, yes: the spreadsheet is read and converted inside your browser and is never uploaded to a server.'],
  ],
  html: `
<blockquote><p><strong>Quick answer:</strong> phones don't import Excel files directly. Convert your spreadsheet to a <strong>VCF (vCard)</strong> file with a free <a href="/excel-to-vcf">Excel to VCF converter</a>, then open the VCF on your phone (iPhone: "Add All Contacts"; Android: Contacts → Fix &amp; manage → Import from file) or import it at contacts.google.com.</p></blockquote>

<p>Nobody wants to type 300 names into a phone. The way round it is a <strong>VCF file</strong> (also called vCard), the format that iPhone, Android, Gmail and most email apps understand. Converting takes a minute. What usually goes wrong is the phone numbers, and it goes wrong in Excel, before you convert anything.</p>

<h2>Step 1: Prepare your spreadsheet</h2>
<p>Put one contact on each row, with a header row on top. Typical columns are:</p>
<div class="table-wrap"><table class="table">
<thead><tr><th>First name</th><th>Last name</th><th>Phone</th><th>Email</th><th>Company</th></tr></thead>
<tbody><tr><td>Sara</td><td>Ahmed</td><td>+44 7700 900123</td><td>sara@example.com</td><td>Acme Ltd</td></tr>
<tr><td>John</td><td>Miller</td><td>+1 415 555 0142</td><td>john@example.com</td><td></td></tr></tbody></table></div>
<ul>
<li><strong>Format the phone column as <em>Text</em> first,</strong> before you type or paste the numbers (see below).</li>
<li><strong>Use full international numbers</strong> with a + and the country code (+1, +44, +92…). They work from any country, and WhatsApp needs them.</li>
<li><strong>Keep one name format.</strong> Either separate first and last name columns, or one "Full name" column. Both work.</li>
</ul>

<h3>What Excel does to phone numbers</h3>
<p>We typed four numbers into a normal, unformatted column to see what survives:</p>
<div class="table-wrap"><table class="table">
<thead><tr><th>You type</th><th>Excel keeps</th></tr></thead>
<tbody>
<tr><td>923001234567</td><td>Shows <strong>9.23E+11</strong>. All digits are still inside the cell</td></tr>
<tr><td>+923001234567</td><td>Loses the <strong>+</strong>, then the same as above</td></tr>
<tr><td>07700900123</td><td>Loses the first <strong>0</strong></td></tr>
<tr><td>+92 300 1234567 (with spaces)</td><td>Stays exactly as typed</td></tr>
</tbody></table></div>
<p>The first case is dangerous only if you save as CSV: then the text 9.23E+11 is written into the file and the number is lost for good. So give the converter the original <strong>.xlsx</strong> file. Ours reads the full digits from it, and warns you if a CSV already contains shortened numbers. (Older versions of our converter got this wrong. If you converted numbers of 12 digits or more here before 25 December 2026, please convert the list again.)</p>
<p>If your contacts are in Google Sheets or another app, export them as a CSV file. That works too.</p>

<h2>Step 2: Convert Excel or CSV to VCF</h2>
<ol class="steps">
<li>Open the <a href="/excel-to-vcf">Excel to VCF converter</a> (or <a href="/csv-to-vcf">CSV to VCF</a> for a CSV file) and choose your file.</li>
<li>Match your columns to contact fields: name, phone, email, company, job title, address, birthday, notes or website.</li>
<li>Keep <strong>vCard 3.0</strong> selected. It's the version iPhone, Android, Google and Outlook all read.</li>
<li>Download the VCF file. One file holds all your contacts; there's also an option to download one file per contact as a ZIP, for older phones that only import the first contact from a file.</li>
</ol>
{{tool:excel-to-vcf}}
<p>The file is converted inside your browser, so your contact list is never uploaded anywhere.</p>

<h2>Step 3: Import the VCF file</h2>
<h3>iPhone</h3>
<p><strong>Option A, directly on the iPhone:</strong> send the VCF to yourself (email, AirDrop, iCloud Drive or a messaging app), tap the file on your iPhone, then tap <strong>Add All Contacts</strong>.</p>
<p><strong>Option B, on a computer with iCloud:</strong> go to icloud.com/contacts, sign in, click the <strong>+</strong> button and choose <strong>Import vCard</strong>, then select the VCF file. If iCloud Contacts is turned on for your iPhone, the contacts appear there within a minute or two.</p>
<h3>Android</h3>
<p>Copy the VCF file to your phone (or download it there). In the <strong>Contacts</strong> app by Google, tap <strong>Fix &amp; manage</strong> (called <strong>Organize</strong> in some versions) <strong>→ Import from file</strong>, choose the account to save to, and pick the VCF. On Samsung phones, open <strong>Contacts → menu (☰) → Manage contacts → Import contacts</strong> and choose the file from your phone storage. Menu names can vary slightly between Android versions.</p>
<h3>Gmail / Google Contacts</h3>
<p>Go to contacts.google.com on a computer, click <strong>Import</strong> in the left menu, then <strong>Select file</strong>, choose your VCF (Google also accepts CSV) and click <strong>Import</strong>. Lists of more than 3,000 contacts have to be split. Every Android phone signed into that Google account gets the contacts automatically.</p>
<h3>Outlook</h3>
<p>Outlook.com imports contacts from CSV files: open <strong>People → Manage contacts → Import contacts</strong> and choose your CSV. If your list is in Excel, save it as CSV first (File → Save As → CSV).</p>

<h2>Importing contacts for WhatsApp</h2>
<p>There's no separate WhatsApp import, because WhatsApp simply reads your phone's contacts. Import the VCF to your phone as above, open WhatsApp, and contacts who use WhatsApp appear in your chat list and when you start a new chat. If someone is missing, check that their number has the correct country code.</p>

<h2>Common problems and fixes</h2>
<ul>
<li><strong>Names in the wrong fields:</strong> go back to step 2 and match the columns again. The preview shows the first contact before you download.</li>
<li><strong>Numbers without their first zero, or like 9.23E+11:</strong> the Excel column wasn't formatted as Text. Fix the column in Excel and convert the .xlsx file again.</li>
<li><strong>You want to undo the whole import:</strong> try with two or three test contacts first. Removing 300 wrong contacts from a phone is slower than adding them.</li>
<li><strong>Duplicate contacts:</strong> on iPhone, the Contacts app shows a "Duplicates Found" card that lets you merge them; Google Contacts has a <em>Merge &amp; fix</em> page.</li>
<li><strong>Only one contact imported:</strong> some older phones only read the first contact in a file. Use the one-file-per-contact ZIP option instead.</li>
<li><strong>Arabic, Urdu or accented names look broken:</strong> make sure you exported with vCard 3.0, which uses UTF-8 so every alphabet displays correctly.</li>
</ul>

<h2>Going the other way: phone contacts to Excel</h2>
<p>To back up your phone's contacts in a spreadsheet, export them as a VCF (iCloud.com: select all → Export vCard; Google Contacts: Export → vCard), then open the file in the <a href="/vcf-to-excel">VCF to Excel converter</a> to get one row per contact.</p>
{{tool:vcf-to-excel}}
`,
};
