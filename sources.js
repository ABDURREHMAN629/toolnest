// Sources shown in a "Sources" block at the bottom of tool pages, plus a "Last reviewed" line.
// n = source name (link text), u = URL, s = what the source supports in that calculator.
// Rule: only list sources that support the formulas and figures the tool actually uses; anything that is our own
// rule of thumb is said so in `note`.
const REVIEWED = { label: 'December 2026', iso: '2026-12-24' };

const S = {
  merckWhelp: { n: 'Merck Veterinary Manual — Whelping and Queening in Bitches and Queens', u: 'https://www.merckvetmanual.com/management-and-nutrition/management-of-reproduction-dogs-and-cats/whelping-and-queening-in-bitches-and-queens' },
  aahaBox1: { n: 'AAHA 2021 Nutrition and Weight Management Guidelines — Box 1 (PDF)', u: 'https://www.aaha.org/wp-content/uploads/globalassets/02-guidelines/2021-nutrition-and-weight-management/resourcepdfs/nutritiongl_box1.pdf' },
  aahaTable2: { n: 'AAHA 2021 Nutrition and Weight Management Guidelines — Table 2 (PDF)', u: 'https://www.aaha.org/wp-content/uploads/globalassets/02-guidelines/2021-nutrition-and-weight-management/resourcepdfs/nutritiongl_table2.pdf' },
  pna: { n: 'Pet Nutrition Alliance — Calculating RER and MER (PDF)', u: 'https://petnutritionalliance.org/wp-content/uploads/2023/03/MER.RER_.PNA_.pdf' },
  wsavaDog: { n: 'WSAVA — Body Condition Score chart for dogs (PDF)', u: 'https://wsava.org/wp-content/uploads/2020/01/Body-Condition-Score-Dog.pdf' },
  wsavaCat: { n: 'WSAVA — Body Condition Score chart for cats (PDF)', u: 'https://wsava.org/wp-content/uploads/2020/01/Cat-Body-Condition-Scoring-2017.pdf' },
  dvm360: { n: 'dvm360 — The ins and outs of polyuria and polydipsia', u: 'https://www.dvm360.com/view/ins-and-outs-polyuria-and-polydipsia-veterinary-practice' },
  davies: { n: 'Davies Veterinary Specialists — Polydipsia in dogs and cats (fact sheet)', u: 'https://www.vetspecialists.co.uk/fact-sheets-post/polydipsia-in-dogs-and-cats-increased-drinking-fact-sheet/' },
  pnnl: { n: 'PNNL Building America Solution Center — Unvented, insulated crawlspaces', u: 'https://basc.pnnl.gov/resource-guides/unvented-insulated-crawlspaces' },
  hgCrawl: { n: 'HomeGuide — Crawl space encapsulation cost', u: 'https://homeguide.com/costs/crawl-space-encapsulation-cost' },
  lsFrench: { n: 'LawnStarter — French drain cost', u: 'https://www.lawnstarter.com/blog/cost/french-drain-price/' },
  openstax: (n, page) => ({ n: `OpenStax — ${n}`, u: `https://openstax.org/books/${page}` }),
};
const src = (base, s) => ({ ...base, s });

const PAGES = {
  // ---------- Finance ----------
  'loan-calculator': { list: [
    { n: 'Consumer Financial Protection Bureau — What is amortization?', u: 'https://www.consumerfinance.gov/ask-cfpb/what-is-amortization-and-how-could-it-affect-my-auto-loan-en-771/', s: 'a fixed monthly payment that pays more interest early in the loan and more principal later' },
    src(S.openstax('Principles of Finance 2e, 8.3 Loan Amortization', 'principles-finance-2e/pages/8-3-loan-amortization'), 'the monthly payment formula and how each payment splits between interest and principal'),
  ] },
  'sip-calculator': { list: [
    src(S.openstax('Principles of Finance 2e, 8.2 Annuities', 'principles-finance-2e/pages/8-2-annuities'), 'the future value of equal monthly investments, treated as an annuity due because each instalment is invested at the start of the month'),
  ], note: 'The result assumes the same yearly return every year, compounded monthly; real fund returns go up and down.' },
  'discount-calculator': { list: [
    src(S.openstax('Contemporary Mathematics, 6.2 Discounts, Markups, and Sales Tax', 'contemporary-mathematics/pages/6-2-discounts-markups-and-sales-tax'), 'sale price = original price × (1 − discount), a second discount taken off the reduced price, and sales tax added on top'),
  ] },
  'gst-calculator': { list: [
    { n: 'EY India tax alert — 56th GST Council meeting (September 2025)', u: 'https://www.ey.com/en_in/technical/alerts-hub/2025/09/gst-council-announces-major-rate-rationalization-and-trade-facilitation-measures', s: 'India’s GST rates of 5%, 18% and 40% from 22 September 2025, replacing the 12% and 28% slabs' },
    { n: 'Federal Board of Revenue, Pakistan — Sales Tax Circular No. 1 of 2023 (PDF)', u: 'https://download1.fbr.gov.pk/Docs/20232281524459451Circular01-2023SalesTaxFederalExcise.pdf', s: 'Pakistan’s standard sales tax rising from 17% to 18% in February 2023' },
    { n: 'GOV.UK — VAT rates', u: 'https://www.gov.uk/vat-rates', s: 'the UK standard VAT rate of 20%' },
  ], note: 'Adding tax multiplies the net price by (1 + rate); removing it divides the total by (1 + rate).' },
  'salary-calculator': { list: [
    { n: 'US Bureau of Labor Statistics — Occupational Employment and Wage Statistics, technical notes', u: 'https://www.bls.gov/oes/current/oes_tec.htm', s: 'turning hourly pay into yearly pay with 2,080 hours a year (40 hours × 52 weeks), the calculator’s default' },
  ] },
  'currency-converter': { list: [
    { n: 'ExchangeRate-API — free exchange rate data', u: 'https://www.exchangerate-api.com/docs/free', s: 'the exchange rates, updated once a day' },
  ], note: 'Banks, card providers and money transfer services usually add their own margin on top of these rates.' },

  // ---------- Health ----------
  'bmi-calculator': { list: [
    { n: 'US Centers for Disease Control and Prevention — Adult BMI categories', u: 'https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html', s: 'the BMI formula and the adult categories: under 18.5, 18.5–24.9, 25–29.9 and 30 or more' },
    { n: 'WHO Expert Consultation — The Lancet (2004)', u: 'https://doi.org/10.1016/S0140-6736(03)15268-3', s: 'the lower cut-offs of 23 and 27.5 used for South and East Asian adults' },
  ] },
  'pregnancy-calculator': { list: [
    { n: 'ACOG Committee Opinion No. 700 — Methods for Estimating the Due Date', u: 'https://pubmed.ncbi.nlm.nih.gov/28426621/', s: 'the due date: 280 days after the first day of the last menstrual period' },
    { n: 'NICHD — Know your terms: early, full, late and post-term', u: 'https://www.nichd.nih.gov/ncmhep/initiatives/know-your-terms/health-care-providers', s: 'the term labels: early term from 37 weeks and full term from 39 weeks' },
  ] },
  'water-intake-calculator': { list: [
    { n: 'National Academies of Sciences — water, salt and potassium report (2004)', u: 'https://www.nationalacademies.org/news/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk', s: 'total water of about 3.7 litres a day for men and 2.7 litres for women, around 80% of it from drinks — the 35 ml per kg drinking target is in line with this for most adults' },
  ], note: 'The extra water for exercise and hot weather is a practical allowance, not an official figure.' },
  'sleep-calculator': { list: [
    { n: 'National Heart, Lung, and Blood Institute — Sleep phases and stages', u: 'https://www.nhlbi.nih.gov/health/sleep/stages-of-sleep', s: 'sleep cycles of about 80–100 minutes, repeated four to six times a night' },
    { n: 'National Heart, Lung, and Blood Institute — How much sleep is enough?', u: 'https://www.nhlbi.nih.gov/health/sleep/how-much-sleep', s: '7–9 hours a night for adults' },
    { n: 'US Centers for Disease Control and Prevention — About sleep', u: 'https://www.cdc.gov/sleep/about/index.html', s: 'recommended hours of sleep for each age group' },
  ] },

  // ---------- Pets ----------
  'dog-food-calculator': { list: [
    src(S.aahaBox1, 'resting energy = 70 × body weight in kg to the power 0.75, and the multiplier for each life stage'),
    src(S.pna, 'the same formula and daily energy factors for dogs'),
  ] },
  'cat-food-calculator': { list: [
    src(S.aahaBox1, 'resting energy = 70 × body weight in kg to the power 0.75, and the multiplier for each life stage'),
    src(S.pna, 'the same formula and daily energy factors for cats'),
  ] },
  'dog-age-calculator': { list: [
    { n: 'UC Davis School of Veterinary Medicine — Health Topics: dog years', u: 'https://healthtopics.vetmed.ucdavis.edu/node/1526', s: 'about 15 human years for a dog’s first year, about 9 for the second and about 5 a year after that for a medium-sized dog' },
    { n: 'Wang et al., Cell Systems (2020) — DNA methylation clock for dogs', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7484147/', s: 'the DNA-based estimate: human age = 16 × ln(dog age) + 31' },
    { n: 'AAHA 2019 Canine Life Stage Guidelines — life stage definitions', u: 'https://www.aaha.org/resources/life-stage-canine-2019/canine-life-stage-definitions/', s: 'senior dogs defined as being in the last 25% of their expected lifespan, which comes sooner for bigger breeds' },
  ], note: 'The size-based years after age 2 (4 to 7 human years a year) are a simplified version of common vet charts.' },
  'cat-age-calculator': { list: [
    { n: 'International Cat Care — How to tell your cat’s age in human years', u: 'https://icatcare.org/articles/how-to-tell-your-cats-age-in-human-years', s: 'the cat-to-human age chart and the senior (11–14) and super-senior (15+) stages' },
    { n: 'AAHA/AAFP Feline Life Stage Guidelines (2021)', u: 'https://catvets.com/resource/aaha-aafp-feline-life-stage-guidelines/', s: 'the kitten, young adult, mature adult and senior stages' },
  ] },
  'dog-pregnancy-calculator': { list: [
    src(S.merckWhelp, 'pregnancy of 64–66 days from the LH surge (about 63 days from ovulation) or 58–72 days from the first mating, and the temperature drop 8–24 hours before whelping'),
  ] },
  'cat-pregnancy-calculator': { list: [
    { n: 'Merck Veterinary Manual — Management of Reproduction in Cats', u: 'https://www.merckvetmanual.com/cat-owners/reproductive-disorders-of-cats/management-of-reproduction-of-cats', s: 'birth usually 64–66 days after mating' },
    { n: 'Root Kustritz, Theriogenology (2006) — Clinical management of pregnancy in cats', u: 'https://doi.org/10.1016/j.theriogenology.2006.03.018', s: 'an average of about 65 days (recorded range 52–74) and poorer kitten survival before about day 60' },
  ] },
  'dog-chocolate-toxicity-calculator': { list: [
    { n: 'Merck Veterinary Manual — Chocolate Toxicosis in Animals', u: 'https://www.merckvetmanual.com/toxicology/food-hazards/chocolate-toxicosis-in-animals', s: 'theobromine and caffeine per gram of each chocolate type, the 15.5 mg × cocoa % rule for dark chocolate, and the 20, 40–50 and 60 mg/kg danger levels' },
    { n: 'ASPCA Animal Poison Control Center', u: 'https://www.aspca.org/pet-care/aspca-poison-control', s: 'the 24-hour US helpline, (888) 426-4435, which charges a consultation fee' },
  ] },
  'puppy-weight-calculator': { list: [
    { n: 'Salt et al., PLOS ONE (2017) — Growth standard charts for monitoring bodyweight in dogs of different sizes', u: 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0182064', s: 'how puppies of different adult sizes grow, and when each size reaches adult weight' },
  ], note: 'The four size curves are simplified from published growth data, so treat the result as an estimate.' },
  'dog-ideal-weight-calculator': { list: [
    src(S.wsavaDog, 'the 1–9 body condition scale'),
    src(S.aahaTable2, 'each body condition point above 5 equals about 10% over ideal weight'),
  ] },
  'cat-ideal-weight-calculator': { list: [
    src(S.wsavaCat, 'the 1–9 body condition scale'),
    src(S.aahaTable2, 'each body condition point above 5 equals about 10% over ideal weight'),
  ], note: 'Breed weight ranges are typical adult weights, not a veterinary standard.' },
  'cat-water-intake-calculator': { list: [
    { n: 'Merck Veterinary Manual — Nutritional Requirements of Small Animals', u: 'https://www.merckvetmanual.com/management-and-nutrition/nutrition-small-animals/nutritional-requirements-of-small-animals', s: 'daily water needs of about 44–66 ml per kg, and why cats on canned food drink less' },
    src(S.dvm360, 'healthy cats rarely drinking more than about 45 ml per kg a day'),
    src(S.davies, 'intake over 100 ml per kg a day counting as clearly increased'),
  ] },
  'dog-water-intake-calculator': { list: [
    src(S.davies, 'normal intake of 20–70 ml per kg a day for dogs, and over 100 ml per kg as clearly increased'),
    src(S.dvm360, 'normal intake rarely above about 90 ml per kg a day in dogs'),
  ] },
  'dog-heat-cycle-calculator': { list: [
    { n: 'Cornell University Riney Canine Health Center — Dog estrous cycles', u: 'https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/dog-estrous-cycles', s: 'the stages of the heat cycle, how long each lasts and how often dogs come into heat' },
  ] },
  'raw-dog-food-calculator': { list: [
    { n: 'US Food and Drug Administration — Raw pet food diets can be dangerous to you and your pet', u: 'https://www.fda.gov/animal-veterinary/animal-health-literacy/get-facts-raw-pet-food-diets-can-be-dangerous-you-and-your-pet', s: 'the safety warning: FDA testing found Salmonella and Listeria in raw pet foods' },
    src(S.wsavaDog, 'checking body condition to adjust the daily amount'),
  ], note: 'The 2–3% of body weight figure and the prey model and BARF ratios are raw-feeding rules of thumb, not veterinary standards.' },
  'kitten-weight-calculator': { list: [
    { n: 'ASPCA — Kitten age and weight chart (PDF)', u: 'https://www.aspcapro.org/sites/default/files/2023-08/aspca_kittenchart_2023.pdf', s: 'typical weights from birth to 8 weeks, about 100 g a week' },
  ], note: 'After 8 weeks the calculator uses the common rule of thumb of about 1 lb (450 g) a month up to 6 months.' },
  'rabbit-food-calculator': { list: [
    { n: 'House Rabbit Society — Diet', u: 'https://houserabbit.org/diet', s: 'unlimited hay, 1/4 cup of pellets and at least 2 cups of chopped greens per 6 lb, fruit of about 1 teaspoon per 2 lb, and the age stages' },
    { n: 'Merck Veterinary Manual — Nutrition of Rabbits', u: 'https://www.merckvetmanual.com/exotic-and-laboratory-animals/rabbits/nutrition-of-rabbits', s: 'water intake of about 120 ml per kg a day, and rabbits drinking more from a bowl than a bottle' },
  ] },
  'aquarium-stocking-calculator': { list: [
    { n: 'UF/IFAS Extension — Ammonia in Aquatic Systems (FA031)', u: 'https://ask.ifas.ufl.edu/publication/FA031', s: 'why fish waste (ammonia) limits how many fish a tank can hold, and how the nitrogen cycle removes it' },
  ], note: 'The stocking capacity itself is our own rule of thumb based on each fish’s adult size and body shape, not a published standard.' },

  // ---------- Home costs ----------
  'crawl-space-encapsulation-cost-calculator': { list: [
    src(S.hgCrawl, 'an installed vapor barrier at $2–$4 per sq ft, old insulation removal at $1–$2 per sq ft, mold remediation at $1,500–$4,000 and typical totals of $3,000–$15,000'),
    { n: 'HomeGuide — Crawl space dehumidifier cost', u: 'https://homeguide.com/costs/crawl-space-dehumidifier-cost', s: 'installed dehumidifier prices' },
    src(S.pnnl, 'sealing the vents and covering the ground and walls with a lapped, sealed liner'),
  ] },
  'mold-remediation-cost-calculator': { list: [
    { n: 'HomeAdvisor — Mold remediation cost', u: 'https://www.homeadvisor.com/cost/environmental-safety/remove-mold-and-toxic-materials/', s: 'professional rates of about $10–$25 per sq ft' },
    { n: 'This Old House — Mold remediation cost', u: 'https://www.thisoldhouse.com/foundations/mold-remediation-cost', s: 'an average job cost of about $2,300' },
    { n: 'US EPA — A brief guide to mold, moisture and your home', u: 'https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home', s: 'areas under about 10 sq ft can usually be cleaned by the homeowner' },
  ] },
  'foundation-repair-cost-calculator': { list: [
    { n: 'This Old House — Foundation repair cost', u: 'https://www.thisoldhouse.com/foundations/foundation-repair-cost', s: 'crack repair at $250–$800, piers at $1,000–$3,000 and a national average of about $5,100' },
    { n: 'Angi — Bowing basement wall repair cost', u: 'https://www.angi.com/articles/typical-price-beams-support-bowing-wall.htm', s: 'carbon fiber straps at $350–$1,000 and wall anchors at about $400–$700 each' },
  ] },
  'vapor-barrier-calculator': { list: [
    src(S.pnnl, 'at least 6 mil polyethylene, seams lapped 6–12 in and sealed, and the liner run up the walls'),
    src(S.hgCrawl, 'crawl space liner material at about $0.30–$0.70 per sq ft'),
  ] },
  'basement-waterproofing-cost-calculator': { list: [
    { n: 'HomeGuide — Basement waterproofing cost', u: 'https://homeguide.com/costs/basement-waterproofing-cost', s: 'sealers at $2–$10 per sq ft, exterior membranes at $4–$7 per sq ft plus exterior drains at $30–$90 per ft, crack injection at $250–$800, regrading at $1,000–$5,000 and whole-basement averages' },
    src(S.lsFrench, 'interior basement drains at $40–$100 per ft'),
  ] },
  'french-drain-cost-calculator': { list: [
    { n: 'HomeGuide — French drain cost', u: 'https://homeguide.com/costs/french-drain-cost', s: 'yard drains at about $10–$35 per ft and footing drains at $30–$90 per ft' },
    src(S.lsFrench, 'interior basement drains at $40–$100 per ft'),
  ] },
  'sump-pump-installation-cost-calculator': { list: [
    { n: 'This Old House — Sump pump cost', u: 'https://www.thisoldhouse.com/plumbing/sump-pump-cost', s: 'a new pump and pit at about $1,400, and replacement pumps at $350–$1,000 installed' },
    { n: 'Angi — Sump pump installation cost', u: 'https://www.angi.com/articles/sump-pump-installation-cost.htm', s: 'pedestal pumps at about $60–$170 and submersible pumps at $100–$400' },
  ] },
  'radon-mitigation-cost-calculator': { list: [
    { n: 'US EPA — What is EPA’s action level for radon?', u: 'https://www.epa.gov/radon/what-epas-action-level-radon-and-what-does-it-mean', s: 'fixing homes at 4 pCi/L or more, and considering a fix between 2 and 4 pCi/L' },
    { n: 'World Health Organization — Radon and health', u: 'https://www.who.int/news-room/fact-sheets/detail/radon-and-health', s: 'the 100 Bq/m³ reference level' },
    { n: 'Angi — Radon mitigation cost', u: 'https://www.angi.com/articles/radon-remediation-cost.htm', s: 'sub-slab systems at about $500–$2,500' },
  ] },
  'gutter-cost-calculator': { list: [
    { n: 'HomeAdvisor — Gutter installation cost', u: 'https://www.homeadvisor.com/cost/gutters/install-gutters-and-downspouts/', s: 'installed prices per foot for vinyl, aluminum, steel, zinc and copper' },
    { n: 'Fixr — Seamless gutters cost', u: 'https://www.fixr.com/costs/seamless-gutters-installation', s: 'seamless gutter prices by material' },
  ] },
  'roof-replacement-cost-calculator': { list: [
    { n: 'HomeAdvisor — Roof replacement cost', u: 'https://www.homeadvisor.com/cost/roofing/install-a-roof/', s: 'installed prices of about $4–$11 per sq ft' },
    { n: 'Fixr — Roof replacement cost', u: 'https://www.fixr.com/costs/roof-replacement', s: 'tear-off of the old roof at about $50–$150 per square (100 sq ft)' },
  ] },
  'deck-stain-calculator': { list: [
    { n: 'Rust-Oleum — Wolman DuraStain semi-transparent stain', u: 'https://www.rustoleum.com/product-catalog/consumer-brands/wolman/durastain-semi-transparent-stain/sku/288078', s: 'label coverage of up to 250 sq ft per gallon' },
    { n: 'Fixr — Deck staining cost', u: 'https://www.fixr.com/costs/stain-deck', s: 'professional staining at about $2–$5 per sq ft' },
  ] },
  'drywall-calculator': { list: [
    { n: 'USG — Drywall finishing guide (PDF)', u: 'https://images.finehomebuilding.com/app/uploads/2006/12/27185634/USG_Drywall_Finishing.pdf', s: 'joint compound, tape and screws needed per 100 sq ft of drywall' },
    { n: 'HomeGuide — Drywall installation cost', u: 'https://homeguide.com/costs/drywall-installation-cost', s: 'hanging and finishing at about $1.50–$3.50 per sq ft' },
  ] },
  'sealcoating-calculator': { list: [
    { n: 'LawnStarter — Driveway sealing cost', u: 'https://www.lawnstarter.com/blog/cost/driveway-sealing-price/', s: 'professional sealing at about $0.15–$0.23 per sq ft' },
  ], note: 'Coverage per gallon follows typical sealer labels (roughly 250–400 sq ft per 4.75–5 gallon pail); always check your own pail.' },

  // ---- Blog posts (key = blog/<slug>)
  'blog/what-week-of-the-year-is-it': { list: [
    { n: 'Microsoft Support — WEEKNUM function', u: 'https://support.microsoft.com/en-us/excel/functions/weeknum-function', s: 'the two numbering systems and the ISO option 21' },
    { n: 'Microsoft Support — Week numbers in the Outlook calendar', u: 'https://support.microsoft.com/en-us/outlook/calendar/turn-on-or-off-week-numbers-in-month-view-and-the-date-navigator-for-outlook', s: 'where to switch them on' },
    { n: 'GOV.UK — Send your final payroll report', u: 'https://www.gov.uk/payroll-annual-reporting/send-your-final-payroll-report', s: '“week 53” payments in UK payroll' },
  ], note: 'The week tables and the New Year comparison come from our own week number calculator.' },
  'blog/what-do-i-need-on-my-final': { list: [
    { n: 'Ohio State University — View grades as a student (Canvas)', u: 'https://teaching.resources.osu.edu/toolsets/carmencanvas/guides/view-grades-student', s: 'how Canvas treats work that has not been graded yet' },
  ], note: 'The formula is weighted-average arithmetic, and the examples were checked in our grade calculator.' },
  'blog/how-many-days-between-two-dates': { list: [
    { n: 'Regulation (EU) 2016/399 (Schengen Borders Code), Article 6(2)', u: 'https://www.legislation.gov.uk/eur/2016/399/article/6', s: 'counting both the day of entry and the day of exit' },
    { n: 'European Commission — Short-stay calculator', u: 'https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/short-stay-calculator_en', s: 'the rule of 90 days in any 180-day period' },
    { n: 'Microsoft Support — DATEDIF function', u: 'https://support.microsoft.com/en-us/excel/functions/datedif-function', s: 'the advice against the “md” unit' },
    { n: 'Microsoft Support — NETWORKDAYS.INTL function', u: 'https://support.microsoft.com/en-us/excel/functions/networkdays-intl-function', s: 'the weekend codes' },
  ] },
  'blog/how-to-calculate-average': { list: [
    { n: 'Microsoft Support — AVERAGE function', u: 'https://support.microsoft.com/en-us/excel/functions/average-function', s: 'empty cells are ignored and zeros are counted' },
  ] },
  'blog/roman-numerals-chart': { list: [
    { n: 'Wikipedia — Super Bowl LXI', u: 'https://en.wikipedia.org/wiki/Super_Bowl_LXI', s: 'the date of the 2027 game' },
    { n: 'NPR — NFL says when it comes to Super Bowl 50, “L” is for losers', u: 'https://www.npr.org/sections/thetwo-way/2014/06/04/318882091/nfl-says-when-it-comes-to-super-bowl-50-l-is-for-losers', s: 'why the 50th game had no Roman numeral' },
    { n: 'Wikipedia — Big Ben', u: 'https://en.wikipedia.org/wiki/Big_Ben', s: 'IV on the clock face, where many dials show IIII' },
  ] },
  'blog/how-to-write-numbers-in-words': { list: [
    { n: 'Cornell Law School — Uniform Commercial Code § 3-114', u: 'https://www.law.cornell.edu/ucc/3/3-114', s: 'words prevail over numbers when a check contradicts itself' },
  ] },
  'blog/healthy-bmi-chart': { list: [
    { n: 'NHS — Overweight and obesity', u: 'https://www.nhs.uk/conditions/overweight-and-obesity/', s: 'the categories and the lower limits by ethnic background' },
    { n: 'NICE guideline NG246 — Identifying and assessing overweight, obesity and central adiposity', u: 'https://www.nice.org.uk/guidance/ng246/chapter/Identifying-and-assessing-overweight-obesity-and-central-adiposity', s: 'the waist-to-height bands and the worked example' },
    { n: 'WHO Expert Consultation — The Lancet (2004)', u: 'https://doi.org/10.1016/S0140-6736(03)15268-3', s: 'the origin of the 23 and 27.5 cut-offs' },
    { n: 'CDC — Child and teen BMI categories', u: 'https://www.cdc.gov/bmi/child-teen-calculator/bmi-categories.html', s: 'the percentiles for ages 2 to 19' },
  ] },
  'blog/how-many-calories-should-i-eat-a-day': { list: [
    { n: 'Dietary Guidelines for Americans, 2020–2025 (PDF), Appendix 2', u: 'https://www.dietaryguidelines.gov/sites/default/files/2020-12/Dietary_Guidelines_for_Americans_2020-2025.pdf', s: 'the daily ranges for women and men' },
    { n: 'NHS — Understanding calories', u: 'https://www.nhs.uk/live-well/healthy-weight/managing-your-weight/understanding-calories/', s: 'the 2,000 and 2,500 guide figures' },
    { n: 'Mifflin, St Jeor and others — American Journal of Clinical Nutrition (1990)', u: 'https://doi.org/10.1093/ajcn/51.2.241', s: 'the formula and the 498 people behind it' },
    { n: 'Frankenfield and others — Journal of the American Dietetic Association (2005)', u: 'https://doi.org/10.1016/j.jada.2005.02.005', s: 'how accurate the common formulas are' },
    { n: 'Hall and others — The Lancet (2011)', u: 'https://doi.org/10.1016/S0140-6736(11)60812-X', s: 'how weight loss slows down over time' },
    { n: 'Harvard Health — Calorie counting made easy', u: 'https://www.harvardhealth.org/healthy-aging-and-longevity/calorie-counting-made-easy', s: 'the 1,200 and 1,500 calorie minimums' },
    { n: 'NIDDK — Body Weight Planner', u: 'https://www.niddk.nih.gov/health-information/weight-management/body-weight-planner', s: 'the planner that models the slowdown' },
  ] },
  'blog/how-to-read-binary-code': { list: [
    { n: 'Unicode — Basic Latin code chart (PDF)', u: 'https://www.unicode.org/charts/PDF/U0000.pdf', s: 'the code of every letter and digit' },
    { n: 'RFC 3629 — UTF-8', u: 'https://www.rfc-editor.org/info/rfc3629/', s: 'why some characters take two to four bytes' },
  ], note: 'The missing-zeros test was run in our own binary translator.' },
  'blog/hex-to-rgb': { list: [
    { n: 'W3C — Understanding contrast (minimum)', u: 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html', s: 'the 4.5:1 minimum for normal text' },
    { n: 'MDN — Hexadecimal colors', u: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/hex-color', s: 'how 3, 4, 6 and 8-digit codes work' },
  ], note: 'The contrast figures come from our own color picker.' },
  'blog/how-to-create-a-robots-txt-file': { list: [
    { n: 'Google — How to write and submit a robots.txt file', u: 'https://developers.google.com/crawling/docs/robots-txt/create-robots-txt', s: 'where the file goes and how to test it' },
    { n: 'Google — How Google interprets robots.txt', u: 'https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec', s: 'supported rules, case-sensitive paths and no Crawl-delay' },
    { n: 'Google — Overview of the Google-Extended token', u: 'https://developers.google.com/crawling/docs/google-extended', s: 'what blocking it does and does not do' },
    { n: 'Yandex — The Crawl-delay directive', u: 'https://yandex.com/support/webmaster/en/robot-workings/crawl-delay', s: 'ignored since February 22, 2018' },
    { n: 'OpenAI — Crawlers', u: 'https://developers.openai.com/api/docs/bots', s: 'GPTBot, OAI-SearchBot and ChatGPT-User' },
    { n: 'Anthropic — Crawlers and how to block them', u: 'https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler', s: 'ClaudeBot, Claude-SearchBot and Claude-User' },
    { n: 'Perplexity — Crawlers', u: 'https://docs.perplexity.ai/docs/resources/perplexity-crawlers', s: 'PerplexityBot and Perplexity-User' },
    { n: 'Amazon — Amazonbot', u: 'https://developer.amazon.com/docs/amazonbot/amazonbot', s: 'Amazon’s three crawlers' },
    { n: 'Shopify — Editing robots.txt.liquid', u: 'https://help.shopify.com/en/manual/promoting-marketing/seo/editing-robots-txt', s: 'the steps and the warning' },
  ] },
  'blog/what-is-keyword-density': { list: [
    { n: 'Google — SEO Starter Guide', u: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide', s: 'keyword stuffing, and keywords in the URL' },
    { n: 'Google — Spam policies', u: 'https://developers.google.com/search/docs/essentials/spam-policies', s: 'what counts as keyword stuffing' },
    { n: 'Search Engine Roundtable — Keyword density is still not a ranking factor', u: 'https://www.seroundtable.com/google-keyword-density-seo-32683.html', s: 'John Mueller’s 2021 answer' },
    { n: 'Search Engine Roundtable — No optimal keyword density', u: 'https://www.seroundtable.com/google-search-optimal-keyword-density-34826.html', s: 'Google’s 2023 answer' },
  ], note: 'The percentage ranges are rules of thumb, not Google rules.' },

  'robots-txt-generator': { list: [
    { n: 'Google — How Google interprets robots.txt', u: 'https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec', s: 'the rules, wildcards and order of precedence' },
    { n: 'OpenAI — Crawlers', u: 'https://developers.openai.com/api/docs/bots', s: 'which crawler is for training and which is for search' },
    { n: 'Anthropic — Crawlers and how to block them', u: 'https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler', s: 'ClaudeBot, Claude-SearchBot and Claude-User' },
    { n: 'Perplexity — Crawlers', u: 'https://docs.perplexity.ai/docs/resources/perplexity-crawlers', s: 'PerplexityBot and Perplexity-User' },
    { n: 'Amazon — Amazonbot', u: 'https://developer.amazon.com/docs/amazonbot/amazonbot', s: 'Amazonbot, Amzn-SearchBot and Amzn-User' },
  ] },
};

module.exports = { REVIEWED, PAGES };
