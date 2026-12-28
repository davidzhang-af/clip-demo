/* CLIP content. Every case here is summarized from the public sources listed on it.
   Facts were checked against those sources on December 28, 2026, and by a second, independent check the same day.
   "steps", "fits" and "skip" are the editor's reading of the sources, and the page says so. */

const CHECKED = '2026-12-28';

const DOMAINS = [
  { id: 'acq', name: 'Acquisition', ink: '#fff', bg: 'var(--d-acq)' },
  { id: 'cyber', name: 'Cybersecurity', ink: '#fff', bg: 'var(--d-cyber)' },
  { id: 'emerging', name: 'Emerging technology and SI', ink: '#fff', bg: 'var(--d-emerging)' },
  { id: 'health', name: 'Health', ink: '#fff', bg: 'var(--d-health)' },
  { id: 'it', name: 'IT modernization', ink: '#fff', bg: 'var(--d-it)' },
  { id: 'network', name: 'Networking and telecom', ink: '#fff', bg: 'var(--d-network)' },
  { id: 'service', name: 'Service delivery', ink: '#fff', bg: 'var(--d-service)' },
  { id: 'talent', name: 'Talent', ink: '#20160A', bg: 'var(--d-talent)' }
];

/* How strong is the source behind the headline result? */
const EVIDENCE = {
  independent: { name: 'Independent review', note: 'An auditor or evaluation office outside the program reported the result.' },
  mixed: { name: 'Mixed evidence', note: 'The program and an independent evaluation point in different directions. Read both.' },
  agency: { name: 'Agency reported', note: 'The agency that ran it published the result. No outside review was found.' },
  press: { name: 'Press reported', note: 'Reporters published the result, quoting agency officials by name.' },
  vendor: { name: 'Company reported', note: 'The company that sells the tool published the result. Ask the agency before you rely on it.' }
};

/* How far has the practice traveled? */
const STAGES = [
  { id: 1, name: 'Tried once', note: 'One use, with a result.' },
  { id: 2, name: 'In regular use', note: 'The team that built it still runs it, or ran it repeatedly.' },
  { id: 3, name: 'Repeated by others', note: 'Another office or agency has done it too.' },
  { id: 4, name: 'Standard practice', note: 'Expected across a whole department.' }
];

const CASES = [
{
  id: 'sme-qa', art: 'smeqa', domain: 'talent', year: 2019,
  task: 'Hire specialists and actually make a selection',
  title: 'Let experts decide who is qualified',
  agency: 'OPM and U.S. Digital Service', where: 'HHS and National Park Service',
  big: '11 to 16 days', bigSrc: 0, bigLabel: 'for hiring managers to choose, compared with up to 47 before',
  summary: 'Subject matter experts, not a self rating questionnaire, screen applicants before anyone is called qualified.',
  evidence: 'mixed', stage: 3, newest: '2023-01',
  tags: ['hiring', 'workforce', 'assessment', 'recruiting'],
  challenge: 'Applicants for federal technical jobs rated their own skills on a questionnaire. Managers received long lists of people who were not qualified, and about half of technical postings on USAJOBS ended with no one hired.',
  did: 'OPM and the U.S. Digital Service paired human resources staff with experts who already do the job. The experts wrote the required skills, then ran two structured interviews that applicants had to pass. Veterans preference was applied after that, to people who had passed.',
  changed: 'At HHS, about 165 people applied, 36 qualified and 7 were selected. At the National Park Service, more than 220 applied, 11 percent qualified and 13 were selected. A later shared posting for nine departments gave managers a list in six weeks. It produced 44 qualified people, 22 offers and 17 acceptances.',
  wrong: 'It takes real expert time. An evaluation at the Department of the Interior found that hiring actions using expert review took 27 days to produce a list, compared with 12 for self rating, and 62 percent ended in a selection, compared with 72 percent. That study covers a wider mix of expert reviews and says it cannot prove cause.',
  steps: [
    ['Borrow two or three experts at or above the grade you are hiring', 'Get their supervisor to agree to the hours in writing.'],
    ['Hold a two day workshop to write the job analysis', 'Experts name the skills. Human resources keeps it within the rules.'],
    ['Replace the self rating with a resume review and two pass or fail tests', 'A resume and work sample review, then a structured interview.'],
    ['Apply veterans preference after the checks', 'Only people who passed are ranked.'],
    ['Share the list with other offices', 'Qualified people stay available for other selections.']
  ],
  fits: ['You hire for a skill that experts can test in an interview', 'Past postings ended with no selection'],
  skip: ['You cannot free up expert time', 'You need hundreds of people in one role at once'],
  measure: 'Share of postings that end in a selection, and days from list to selection',
  allies: ['Human resources specialist', 'Hiring manager', 'Two or three subject matter experts'],
  facts: [['165 to 36 to 7', 'applied, qualified, selected at HHS', 0], ['6 weeks', 'from posting to list on the shared nine department action', 1], ['62% and 72%', 'of Interior hiring actions ending in a selection: expert review and self rating', 2]],
  sources: [
    { t: 'Agencies find higher quality candidates under new hiring pilot', p: 'Federal News Network', d: 'October 2019', u: 'https://federalnewsnetwork.com/hiring-retention/2019/10/agencies-find-higher-quality-candidates-under-new-digital-service-opm-hiring-pilot/', k: 'Press' },
    { t: 'How to hire the best talent across government', p: 'Performance.gov', d: 'October 2020', u: 'https://performance.gov/cx/blog/CX-hiring-pilot', k: 'Agency' },
    { t: 'Describing candidate assessments and hiring outcomes at DOI', p: 'Office of Evaluation Sciences', d: 'January 2023', u: 'https://oes.gsa.gov/assets/files/2107-full-report.pdf', k: 'Independent' }
  ],
  contact: { t: 'OPM assessment and selection', u: 'https://www.opm.gov/policy-data-oversight/assessment-and-selection/' },
  also: ['opm-assess']
},
{
  id: 'passport', art: 'passport', domain: 'service', year: 2024,
  task: 'Move a paper service online',
  title: 'Renew a passport online, after the first try failed',
  agency: 'Department of State', where: 'Bureau of Consular Affairs',
  big: '7.3 million', bigSrc: 0, bigLabel: 'passports issued through the online system by May 2026',
  summary: 'The first launch tried to replace everything and was paused. The second replaced only the part the public sees, and it stuck.',
  evidence: 'press', stage: 2, newest: '2026-05',
  tags: ['digital service', 'customer experience', 'forms', 'human centered design', 'launch'],
  challenge: 'Renewing a passport was a paper process, and the department handles more than 24 million passports a year. A 2022 pilot took more than 500,000 applications and was paused in early 2023. A former employee said adjudicators were not consulted and applications got lost in work queues.',
  did: 'The team started over with frontline staff in the room. They replaced only the public side and left most of the back office system as it was, so staff did not have to change how they work. In June 2024 they reopened with a limited number of applications each day and planned to raise it over time.',
  changed: 'Officials say renewing takes about 20 minutes, down from 40. More than half of renewals now come in online, and 94 percent of users rated it positively in government surveys.',
  wrong: 'The first version tried to replace the whole system at once, with requirements handed to developers and little input from the people who process applications. Several people and teams behind the second launch are now gone, so plan for who will own yours.',
  steps: [
    ['Sit with the people who process the work', 'Do this before anyone writes a requirement.'],
    ['Pick the simplest group of customers first', 'State began with routine renewals only.'],
    ['Replace the public side and leave the back office alone', 'Change one thing at a time.'],
    ['Open with a daily limit', 'Raise it only when staff say the queue is healthy.'],
    ['Publish minutes saved and satisfaction', 'State reports both.']
  ],
  fits: ['High volume, with a large group of simple requests', 'Staff can process online requests in the system they already use'],
  skip: ['The back office system is the real bottleneck', 'Every request needs a case by case decision'],
  measure: 'Minutes to complete, share of requests online, and customer rating',
  allies: ['Frontline processing staff', 'CIO', 'Privacy officer', 'Program owner'],
  facts: [['20 minutes', 'to renew online, compared with 40 on paper', 0], ['94%', 'of users rated it positively', 0], ['500,000', 'applications taken in the 2022 pilot before it was paused', 1]],
  sources: [
    { t: 'How State finally got online passport renewal to stick', p: 'Government Executive', d: 'May 2026', u: 'https://www.govexec.com/technology/2026/05/state-department-build-success-online-passport-renewal/413330/', k: 'Press' },
    { t: 'State Department launches limited online passport renewal', p: 'Nextgov/FCW', d: 'June 2024', u: 'https://www.nextgov.com/digital-government/2024/06/state-department-launches-limited-online-passport-renewal/397363/', k: 'Press' }
  ],
  contact: { t: 'Passport help on USA.gov, with links to the State Department', u: 'https://www.usa.gov/passport' },
  also: ['hcd-guide', 'uswds', 'playbook']
},
{
  id: 'pilot-irs', art: 'phases', domain: 'acq', year: 2019,
  task: 'Buy new technology without betting everything up front',
  title: 'Fund five small trials, keep the two that work',
  agency: 'Internal Revenue Service', where: 'Office of the Chief Procurement Officer',
  big: '25 days', bigSrc: 2, bigLabel: 'from request for information to award, down from 35',
  summary: 'Several vendors get a small first contract. Each phase is a chance to stop, and only what works gets more money.',
  evidence: 'press', stage: 2, newest: '2026-06',
  tags: ['procurement', 'phased funding', 'prototype', 'modular contracting', 'challenge statement', 'vendor'],
  challenge: 'The IRS could buy technology, but testing it first was slow. Under the usual rules, a pilot that worked rarely let the agency simply keep funding the same firm. The agency also lacked the special contracting authorities that some departments use for prototypes.',
  did: 'The procurement office used ordinary Federal Acquisition Regulation flexibilities to publish a problem instead of a specification. Vendors sent a short proposal, and some were invited to present. Several won small first awards. At the end of each phase the IRS could fund all, some or none of them.',
  changed: 'The first round went from solicitation to five awards in three weeks, for $25,000 in total. Two firms kept their funding and cut the time to correct contract data by roughly 30 to 80 percent. By early 2022 the program had drawn more than 420 proposals.',
  wrong: 'The first tools went live 96 days after award. The goal was 90. The team had held off on security clearances for all five firms to save money, and said it would probably start some on the first day next time.',
  steps: [
    ['Write the problem on one page', 'Say what is broken and how you will know it is fixed. Leave the solution out.'],
    ['Ask for a short proposal, then a presentation', 'Give feedback in weeks.'],
    ['Make several small first awards', 'The first IRS phase totaled $25,000 across five firms.'],
    ['Set the stop or go test before each phase starts', 'Tell vendors what earns the next phase.'],
    ['Start clearances on day one', 'This is what the IRS said it would probably change.']
  ],
  fits: ['The market is moving faster than your requirements', 'You can test with a small amount of real data'],
  skip: ['You already know exactly what you need', 'Funding is not in hand. The program does not come with money'],
  measure: 'Days from request to award, and share of phase one awards that reach use',
  allies: ['Contracting officer', 'Program owner with funding', 'Security office', 'Legal'],
  facts: [['3 weeks', 'from solicitation to five first awards', 1], ['96 days', 'to working tools, against a goal of 90', 1], ['30 to 80%', 'less time to correct contract data', 1]],
  sources: [
    { t: 'About Pilot IRS', p: 'Internal Revenue Service', d: 'June 2026', u: 'https://www.irs.gov/about-irs/procurement/about-pilot-irs', k: 'Agency' },
    { t: 'Pilot IRS to return with new focus areas', p: 'Nextgov', d: 'March 2020', u: 'https://www.nextgov.com/emerging-tech/2020/03/pilot-irs-return-new-focus-areas-and-significantly-more-funding/163526', k: 'Press' },
    { t: 'IRS uses streamlined procurement for digitalization', p: 'FedScoop', d: 'January 2022', u: 'https://fedscoop.com/pilot-irs-digitalization-issues/', k: 'Press' },
    { t: 'Pilot IRS solicitation, 2019', p: 'the Internal Revenue Service, hosted by FAI', d: 'August 2019', u: 'https://www.fai.gov/sites/fai/files/periodic_table/Pilot_IRS.pdf', k: 'Agency' }
  ],
  contact: { t: 'Pilot IRS program page', u: 'https://www.irs.gov/about-irs/procurement/about-pilot-irs' },
  also: ['pilot-rfp', 'pilot-template', 'ptai', 'techfar']
},
{
  id: 'usda-fido', art: 'key', domain: 'cyber', year: 2024,
  task: 'Stop phishing when staff cannot use a PIV card',
  title: 'Log in without a password anyone can steal',
  agency: 'Department of Agriculture', where: 'Identity, credential and access management',
  big: 'About 40,000', bigSrc: 0, bigLabel: 'registered users sign in with no password to phish',
  summary: 'Seasonal staff and lab workers could not use a PIV card. USDA gave them a sign in with the same protection that resists phishing.',
  evidence: 'agency', stage: 2, newest: '2024-11',
  tags: ['phishing', 'login', 'mfa', 'zero trust', 'identity', 'fido', 'security key'],
  challenge: 'USDA has more than 130,000 employees. Seasonal staff cannot get a PIV card, and cards do not survive the decontamination that some lab workers go through. Staff without a card had waivers to use a name and password, which became an unacceptable risk.',
  did: 'The identity team read its own list of waivers to find out who needed help. They tested two options, Windows Hello for Business and hardware security keys, and turned them on for four services: Windows sign in, Microsoft 365, the VPN and single sign on.',
  changed: 'About 40,000 registered users now sign in this way. Because single sign on was already in place, the change protected more than 600 applications without touching each one.',
  wrong: 'USDA credits work it had already done: one identity system, one sign on and a human resources record that says who works there. An agency without those has more to do first. USDA also warns against sweeping changes. Its rule is to always be piloting.',
  steps: [
    ['Pull your list of password waivers', 'It tells you exactly who is exposed.'],
    ['Put the four big services behind one sign on', 'Desktop, email, VPN and web applications.'],
    ['Pilot with a small, technical, low risk group', 'Fix problems where the cost is low.'],
    ['Offer two options', 'One built into the device and one physical key.'],
    ['Tie accounts to the human resources record', 'Access ends when employment does.']
  ],
  fits: ['You have one sign on in front of most applications', 'You carry a list of PIV exemptions'],
  skip: ['Each bureau still runs its own identity system'],
  measure: 'Password waivers remaining, and share of sign ins that resist phishing',
  allies: ['CISO', 'Identity team', 'Human resources', 'Help desk'],
  facts: [['600+', 'applications protected through one sign on', 0], ['130,000+', 'employees at USDA', 0], ['4', 'services covered first: desktop, email, VPN and web', 0]],
  sources: [
    { t: 'Phishing resistant MFA success story: USDA’s FIDO implementation', p: 'CISA', d: 'November 2024', u: 'https://www.cisa.gov/resources-tools/resources/phishing-resistant-multi-factor-authentication-mfa-success-story-usdas-fast-identity-online-fido', k: 'Agency' },
    { t: 'USDA stops credential phishing with FIDO authentication', p: 'CISA', d: 'November 2024', u: 'https://www.cisa.gov/news-events/news/usda-stops-credential-phishing-fido-authentication', k: 'Agency' }
  ],
  contact: { t: 'CISA page for this case', u: 'https://www.cisa.gov/resources-tools/resources/phishing-resistant-multi-factor-authentication-mfa-success-story-usdas-fast-identity-online-fido' },
  also: ['cisa-mfa', 'ztmm']
},
{
  id: 'check-fraud', art: 'check', domain: 'emerging', year: 2024,
  task: 'Catch improper payments sooner',
  title: 'Let software spot the bad checks',
  agency: 'Department of the Treasury', where: 'Office of Payment Integrity, Bureau of the Fiscal Service',
  big: '$1 billion', bigSrc: 0, bigLabel: 'in check fraud recovered in fiscal year 2024 with machine learning',
  summary: 'Machine learning flags suspect Treasury checks faster, so the money can be recovered.',
  evidence: 'agency', stage: 2, newest: '2024-10',
  tags: ['fraud', 'improper payments', 'machine learning', 'SI', 'AI', 'payments', 'data'],
  challenge: 'Treasury sends about 1.4 billion payments a year, worth more than $6.9 trillion. It says fraud and improper payments have increased since the pandemic.',
  did: 'The Office of Payment Integrity used machine learning to spot likely check fraud sooner. It also widened its risk screening, put high risk transactions first and changed how payments are scheduled.',
  changed: 'Treasury reported more than $4 billion prevented or recovered in fiscal year 2024, up from $652.7 million the year before. Four efforts add up to that total. The release ties $1 billion of it to machine learning.',
  wrong: 'The $4 billion figure is easy to misread as the result of machine learning. The release credits most of it to other work, including $2.5 billion from ranking high risk transactions. It gives no error rate and no cost, so ask for both before you copy it.',
  steps: [
    ['Start with one payment type and one known fraud pattern', 'Treasury’s machine learning result is about checks.'],
    ['Rank by risk before you buy a model', 'Ranking produced the largest share of Treasury’s total.'],
    ['Send every flag to a person', 'Decide who can release or stop a payment.'],
    ['Report each effort separately', 'Leaders should see what the model did and what it did not.'],
    ['Track good payments that were flagged by mistake', 'This is the number the public release leaves out.']
  ],
  fits: ['You have years of labeled fraud cases', 'Recovery is still possible after a payment goes out'],
  skip: ['Nobody has time to review the flags', 'You have not tried Do Not Pay, which is already available to agencies'],
  measure: 'Dollars recovered by effort, and good payments flagged by mistake',
  allies: ['Chief financial officer', 'Data science team', 'Inspector general', 'Privacy officer'],
  facts: [['$2.5 billion', 'prevented by ranking high risk transactions', 0], ['$500 million', 'prevented by wider risk screening', 0], ['$180 million', 'prevented by payment scheduling', 0]],
  sources: [
    { t: 'Treasury announces enhanced fraud detection processes', p: 'Department of the Treasury', d: 'October 2024', u: 'https://home.treasury.gov/news/press-releases/jy2650', k: 'Agency' }
  ],
  contact: { t: 'Do Not Pay at the Fiscal Service', u: 'https://fiscal.treasury.gov/DNP/' },
  also: ['dnp', 'ai-rmf']
},
{
  id: 'naloxone', art: 'cabinet', domain: 'health', year: 2018,
  task: 'Spread a proven safety practice to every site',
  title: 'Put the antidote where the emergency happens',
  agency: 'Department of Veterans Affairs', where: 'Veterans Health Administration',
  big: '7,200+', bigSrc: 0, bigLabel: 'overdose reversals documented across VA’s whole naloxone program',
  summary: 'VA Boston put naloxone with patients, police and defibrillator cabinets. Then VA took it everywhere.',
  evidence: 'agency', stage: 4, newest: '2026-03',
  tags: ['patient safety', 'scaling', 'diffusion', 'overdose', 'champions'],
  challenge: 'Veterans are twice as likely as others to die from an accidental overdose. Naloxone can reverse an opioid overdose, but only if someone nearby has it in time.',
  did: 'VA Boston used three parts together: training and naloxone for patients at risk, naloxone carried by VA police, and naloxone inside defibrillator cabinets. In 2018 VA asked every facility to adopt it and to name a champion and a backup.',
  changed: 'VA reports more than 7,200 documented reversals across its whole naloxone program, and naloxone in 6,852 high risk locations across all 1,364 facilities.',
  wrong: 'VA’s own tracker lists 100 successful adoptions, 50 in progress and 4 unsuccessful, as of its last update in 2024. In Boston, 119 of 134 reversals came from naloxone given to patients. Two came from cabinets. The visible part of the program was not the part that did most of the work.',
  steps: [
    ['Prove it at one site with all the parts together', 'Boston ran all three before VA scaled it.'],
    ['Count results by part', 'You will learn which one carries the result.'],
    ['Require a named champion and a backup at each site', 'VA’s 2018 memo required both.'],
    ['Send a toolkit with the memo', 'VA published one for cabinets and one for police.'],
    ['Track sites that did not succeed, and ask why', 'VA counts unsuccessful adoptions in public.']
  ],
  fits: ['One site has a measured result', 'You can name a responsible person at every site'],
  skip: ['The practice has only been described, not measured'],
  measure: 'Sites that succeeded, are in progress and did not succeed, and results by part',
  allies: ['Site champion', 'Facility leadership', 'Safety office', 'Pharmacy or supply'],
  facts: [['6,852', 'high risk locations equipped', 0], ['119 of 134', 'Boston reversals came from naloxone given to patients', 1], ['100, 50 and 4', 'adoptions that succeeded, are in progress and were unsuccessful', 1]],
  sources: [
    { t: 'VA reaches milestones in lifesaving naloxone availability', p: 'VA News', d: 'March 2026', u: 'https://news.va.gov/145559/va-reaches-lifesaving-naloxone-availability/', k: 'Agency' },
    { t: 'VHA Rapid Naloxone', p: 'VA Diffusion Marketplace', d: 'March 2024', u: 'https://marketplace.va.gov/innovations/vha-rapid-naloxone', k: 'Agency' },
    { t: 'AED cabinet naloxone toolkit', p: 'Veterans Health Administration', d: 'Undated', u: 'https://ci2i.research.va.gov/CI2IRESEARCH/docs/VHA_AED_Cabinet_Naloxone_Toolkit.pdf', k: 'Agency' }
  ],
  contact: { t: 'VHA Rapid Naloxone team, through the Marketplace', u: 'https://marketplace.va.gov/innovations/vha-rapid-naloxone' },
  reuse: { ok: 100, prog: 50, stop: 4, src: 'VA Diffusion Marketplace, page updated March 2024' },
  also: ['va-playbook', 'va-market']
},
{
  id: 'noaa-open-data', art: 'clouds', domain: 'it', year: 2015,
  task: 'Give the public huge datasets without paying for every download',
  title: 'Share the data once and let three clouds serve it',
  agency: 'NOAA', where: 'NOAA Open Data Dissemination',
  big: '130% more', bigSrc: 0, bigLabel: 'use of weather radar data, with half the load on NOAA’s own system',
  summary: 'Cloud companies host copies of NOAA data at no charge to the public. NOAA supplies the data and the expertise.',
  evidence: 'agency', stage: 2, newest: '2023-09',
  tags: ['open data', 'cloud', 'partnership', 'CRADA', 'agreements', 'public access'],
  challenge: 'NOAA’s data grew faster than its budget and bandwidth for sharing it. Only a small part was easy for the public to reach.',
  did: 'In April 2015 NOAA signed three year research agreements with five partners. They could host any NOAA open data free to the public and charge for services built on top. A cooperative research institute acts as the broker that moves the data and certifies selected holdings. In 2019 NOAA turned the experiment into ten year contracts with three cloud companies.',
  changed: 'More than 150 datasets moved during the research phase. Radar data use rose 130 percent while the load on NOAA’s access system fell by half, and partners filled 80 percent of archive orders.',
  wrong: 'The agreements did not require partners to report detailed usage, so NOAA says its numbers are incomplete. Ask for usage data before you sign. The partners also said the most valuable part of the project was access to NOAA’s experts, so budget for their time.',
  steps: [
    ['Test the idea with a research agreement', 'NOAA learned for four years before it wrote a contract.'],
    ['Let partners choose which data to take', 'Demand shows you what matters.'],
    ['Put a trusted broker between you and the clouds', 'One copy leaves your network, and selected data is certified.'],
    ['Write usage reporting into the agreement', 'This is the gap NOAA names itself.'],
    ['Turn it into a contract once it works', 'Compete it, with more than one provider.']
  ],
  fits: ['Your data is public and other people build products on it', 'Demand is growing faster than your budget'],
  skip: ['The data carries privacy or release limits', 'Nobody outside has asked for it'],
  measure: 'Data served by partners, load on your own system, and new users',
  allies: ['Chief data officer', 'Contracting officer', 'Legal', 'Data stewards'],
  facts: [['150+', 'datasets moved in the research phase', 0], ['80%', 'of radar archive orders filled by partners in the research phase', 0], ['10 years', 'length of the contracts that followed', 1]],
  sources: [
    { t: 'Evolution of the NODD program', p: 'NOAA', d: 'August 2023', u: 'https://www.noaa.gov/nodd/about', k: 'Agency' },
    { t: 'NODD frequently asked questions', p: 'NOAA', d: 'September 2023', u: 'https://www.noaa.gov/node/5943', k: 'Agency' },
    { t: 'Sharing big data without breaking the bank', p: 'Route Fifty', d: 'October 2019', u: 'https://www.route-fifty.com/infrastructure/2019/10/sharing-big-data-without-breaking-the-bank/297787', k: 'Press' }
  ],
  contact: { t: 'NODD team page', u: 'https://www.noaa.gov/information-technology/open-data-dissemination' },
  also: ['topx']
},
{
  id: 'contract-bot', art: 'stack', domain: 'acq', year: 2020,
  task: 'Finish a mountain of repetitive paperwork',
  title: 'A year of contract changes in three days',
  agency: 'Internal Revenue Service', where: 'Office of the Chief Procurement Officer',
  big: '3 days', bigSrc: 0, bigLabel: 'to modify contracts that would have taken about a year of work hours',
  summary: 'With nine days to a legal deadline, the IRS gave an existing software bot a new job.',
  evidence: 'agency', stage: 1, newest: '2021-03',
  tags: ['automation', 'robotic process automation', 'bot', 'contract modification', 'section 889', 'paperwork'],
  challenge: 'A new law on telecommunications equipment meant contracts had to change. The IRS had about 2,700 active contracts, nine days left and about two hours of work for each change.',
  did: 'Staff used product codes to cut the list to 1,466 contracts. Then they took a bot that already corrected contract data and tested it on the new task. They ran it outside the normal routing system and gave each contract a unique identifier so every change could be traced.',
  changed: 'The bot finished in three days. That freed contracting staff for pandemic purchases and year end work.',
  wrong: 'The IRS still missed the August 13 deadline. It wrote to contractors to explain and opened a mailbox for questions. Staff had objected to using the bot without more testing, and the procurement chief said those concerns had merit and used them to list the risks.',
  steps: [
    ['Shrink the list first', 'Product codes removed almost half of the contracts.'],
    ['Look for a tool you already trust', 'A known bot on a new task beats a new bot.'],
    ['Test on a few, then check them by hand', 'Write down what could go wrong.'],
    ['Mark everything the tool touches', 'A unique identifier lets you find and undo a change.'],
    ['Tell the people affected', 'Send the letter and open the mailbox before they ask.']
  ],
  fits: ['The same small change repeats hundreds of times', 'A mistake can be found and reversed'],
  skip: ['Each item needs judgment', 'You cannot trace what the tool changed'],
  measure: 'Hours saved, errors found on review, and days to finish',
  allies: ['Contracting officer', 'Automation team', 'Legal', 'Contractor liaison'],
  facts: [['1,466', 'contracts changed, from 2,700 active', 0], ['2 hours', 'of manual work for each one', 0], ['9 days', 'to finish the plan before the deadline', 1]],
  sources: [
    { t: 'Working to change IRS acquisition culture', p: 'Internal Revenue Service', d: 'January 2021', u: 'https://www.irs.gov/about-irs/working-to-change-irs-acquisition-culture-from-risk-avoidance-to-innovation-speed-and-agility', k: 'Agency' },
    { t: 'IRS procurement chief pushes intelligent risk taking in bot rollout', p: 'Federal News Network', d: 'March 2021', u: 'https://federalnewsnetwork.com/automation/2021/03/irs-procurement-chief-pushes-intelligent-risk-taking-in-bot-rollout/', k: 'Press' }
  ],
  contact: { t: 'IRS procurement', u: 'https://www.irs.gov/about-irs/procurement/about-pilot-irs' },
  also: ['ptai']
},
{
  id: 'aframe-one', art: 'draft', domain: 'acq', year: 2024, task: 'Write a work statement without a blank page',
  title: 'Let software write the first draft and leave the decisions blank', agency: 'A-Frame Solutions, with IRS and NOAA users', where: '',
  big: '1.5 hours', bigSrc: 0, bigLabel: 'to write a 24 page work statement that usually took one IRS user 8',
  summary: 'A tool drafts from an office’s own material and marks what a person still has to decide. One IRS user cut a day of writing to an hour and a half.',
  evidence: 'vendor', stage: 2, newest: '2026-12', tags: ['work statement', 'performance work statement', 'pws', 'statement of work', 'drafting', 'acquisition package', 'status reports', 'data call', 'si'],
  disclose: 'A-Frame Solutions sells this software, and its chief executive made this demo.',
  challenge: 'A purchase passes through many tools. The work statement is written in one, the estimate in another and the status in a third, so the same facts are typed again and again. When an experienced person leaves, the reasons behind the work leave too.',
  did: 'A-Frame Solutions, started by three former federal contracting officers, put drafting, review and tracking on one record. The software drafts from an office’s templates, past awards and the Federal Acquisition Regulation, and suggests edits. A person accepts or rejects each one. The company says the IRS used it under a Treasury authority to operate, and that NOAA used it to track purchases and evaluate offers. Federal spending records show the Interior Department bought its evaluation software in 2020.',
  changed: 'One IRS contracting professional finished a 24 page work statement in 1.5 hours, a job that usually took 8. An IRS contracting officer’s representative went from 4 hours to 1 on review tasks. A NOAA contract specialist went from an hour a week on status requests to 3 minutes.',
  wrong: 'These are quotes from single users, chosen by the company. We found no outside measurement. A security approval at one agency does not cover the next, and the FedRAMP listing was still in process in December 2026. When we tried the free version with a made up requirement, the draft added things we never asked for, such as two years of record keeping. Its own review caught that. It did not catch a deadline that had grown from “scanned” to “scanned and returned”.',
  steps: [['Write down what you have already decided', 'Place, dates and quality levels. Leave the rest open.'], ['Draft from your own templates and past awards', 'Reuse work your office already trusts.'], ['Make the tool mark what it does not know', 'In our test it left 9 decisions open, such as where the work happens.'], ['Read every line against what you wrote', 'Look for deadlines that grew and duties nobody asked for.'], ['Time it before and after', 'We found no measurement across a whole office. Yours could be the first.']],
  fits: ['Several people write or review the same kinds of documents', 'Your past work statements are good enough to reuse'], skip: ['Nobody has time to check the draft', 'You cannot start until a tool has a finished FedRAMP authorization'],
  measure: 'Hours from a requirement to a draft ready for review, and the number of changes made in review', allies: ['Contracting officer', 'Program office', 'Information security', 'Legal'],
  facts: [['4 hours to 1', 'for one IRS contracting officer’s representative to review a package', 1], ['1 hour to 3 minutes', 'a week on status requests, for one NOAA contract specialist', 0], ['74 seconds', 'for the free version to draft three sample documents when we tried it', 2]],
  sources: [
    { t: 'What users say', p: 'A-Frame Solutions', d: 'December 2026', u: 'https://www.aframesolutions.com/', k: 'Vendor' },
    { t: 'A-Frame One white paper', p: 'A-Frame Solutions', d: 'December 2026', u: 'https://www.aframesolutions.com/A-Frame-One-Whitepaper.pdf', k: 'Vendor' },
    { t: 'Free work statement builder, tried December 28, 2026', p: 'A-Frame Solutions', d: 'December 2026', u: 'https://www.aframesolutions.com/build', k: 'Vendor' },
    { t: 'FedRAMP Marketplace listing', p: 'FedRAMP', d: 'December 2026', u: 'https://www.fedramp.gov/marketplace/products/FR2531142081/', k: 'Agency' },
    { t: 'Interior Department order for source selection software', p: 'USAspending.gov', d: 'June 2020', u: 'https://www.usaspending.gov/award/CONT_AWD_140D7020F0058_1406_47QRAA18D003H_4732', k: 'Agency' }
  ],
  clip: { length: '46 seconds', src: 'video/aframe-build.mp4', poster: 'video/aframe-build.jpg', label: 'The free A-Frame One builder drafting a sample work statement', steps: ['Describe the need in plain words.', 'The tool drafts a work statement, a requirements summary and a surveillance plan.', 'It lists 9 decisions it will not make.', 'It tags what you said and what is missing.', 'A second pass flags what it added on its own.'] },
  contact: { t: 'A-Frame Solutions', u: 'https://www.aframesolutions.com/about' }, also: []
},
{
  id: 'telecom-exit', art: 'meter', domain: 'network', year: 2026,
  task: 'Get off an expiring contract in time',
  title: 'What it costs to move late',
  agency: 'GAO review of six departments', where: 'Agriculture, Commerce, Defense, Homeland Security, Interior, Transportation',
  big: '206%', bigSrc: 0, bigLabel: 'jump in one month’s bill for services still on the old contract',
  summary: 'Six departments finished moving to a new telecom contract more than three years late. Prices rose while they waited.',
  evidence: 'independent', stage: 0, newest: '2026-08',
  tags: ['telecom', 'network', 'transition', 'contract expiration', 'cost', 'EIS', 'lessons learned'],
  challenge: 'Agencies had to move phone and network services from expired contracts to a new one, called Enterprise Infrastructure Solutions. The revised deadline was September 2022.',
  did: 'GAO looked at six departments that still had a lot of work left in September 2024. All six have now finished. GAO asked what slowed them down and what it cost.',
  changed: 'Vendors were allowed to raise prices on the old contracts during the extensions. From February to March 2025, billing for the six departments went from $13.4 million to $40.9 million.',
  wrong: 'The departments named 21 causes of delay. The most common were problems with vendors, the pandemic and old connections that were hard to replace. Three of the six had identified and reduced risks for more than half of the causes they named. GSA does not know whether anyone lost service, because it is not told whether the new service was in place first.',
  steps: [
    ['Count every line and circuit now', 'Old connections were among the most common causes of delay.'],
    ['Plan from the date prices rise', 'It may come before the date service ends.'],
    ['List vendor performance as a risk on day one', 'It was the most common problem.'],
    ['Prove the new service works before you cut the old one', 'Write down the test and the date.'],
    ['Review the move when it is done', 'GAO recommended that GSA do this now.']
  ],
  fits: ['Any large service with a contract end date', 'Moves that depend on several vendors'],
  skip: ['This is a warning, not a practice to copy'],
  measure: 'Lines left on the old contract, and the monthly bill for them',
  allies: ['CIO', 'Contracting officer', 'Budget office', 'Site managers'],
  facts: [['$40.9 million', 'billed in March 2025, compared with $13.4 million in February', 0], ['21', 'causes of delay named by the six departments', 0], ['17 of 35', 'earlier lessons fully covered in GSA’s 2017 guidance', 1]],
  sources: [
    { t: 'Telecommunications transition, GAO 26 107919', p: 'Government Accountability Office', d: 'August 2026', u: 'https://www.gao.gov/products/gao-26-107919', k: 'Independent' },
    { t: 'Telecommunications transition, GAO 17 464', p: 'Government Accountability Office', d: '2017', u: 'https://www.gao.gov/products/GAO-17-464', k: 'Independent' }
  ],
  contact: { t: 'GSA Enterprise Infrastructure Solutions', u: 'https://www.gsa.gov/technology/it-contract-vehicles-and-purchasing-programs/telecommunications-and-network-services/enterprise-infrastructure-solutions' },
  also: []
},
{
  id: 'open-sprints', art: 'sprint', domain: 'emerging', year: 2016,
  task: 'Get industry to build with your open data',
  title: 'Twelve to fourteen weeks from open data to a prototype',
  agency: 'U.S. Census Bureau', where: 'Census Open Innovation Labs',
  big: '200+', bigSrc: 1, bigLabel: 'digital products built in sprints with companies, universities and communities',
  summary: 'An agency brings a hard problem and open data. Outside teams build an early product in 12 to 14 weeks.',
  evidence: 'agency', stage: 3, newest: 'undated',
  tags: ['open innovation', 'sprint', 'industry collaboration', 'open data', 'prototype', 'partnership'],
  challenge: 'Government data is public but underused. Agencies have problems that outside teams could help with and no easy way to ask.',
  did: 'The Opportunity Project runs sprints of 12 to 14 weeks. Agencies, companies, universities and community groups work together to turn open data into early products that address a national problem.',
  changed: 'More than 200 products have come out of the program since 2016, on topics from the opioid crisis to flood planning. The method is published as a toolkit so any agency can run its own.',
  wrong: 'The public pages count products that were built. The pages we read do not say how many are still in use, so agree on how you will check a year later.',
  steps: [
    ['Write one problem that a person outside government would understand', 'Say who has it and how often.'],
    ['Name a data expert who will answer questions', 'Teams need a person more than a file.'],
    ['Set a fixed end date with a public demo', 'Twelve to fourteen weeks is the tested length.'],
    ['Bring in people who live with the problem', 'They test early versions.'],
    ['Check what is still running a year later', 'Decide now who will ask.']
  ],
  fits: ['You have open data and a problem others share', 'You want ideas without buying anything'],
  skip: ['The government needs to own the product', 'The data cannot be public'],
  measure: 'Products launched, and products still in use after a year',
  allies: ['Chief data officer', 'Program expert', 'Public affairs', 'Legal'],
  facts: [['12 to 14 weeks', 'length of a sprint', 1], ['2016', 'first year of the program', 1], ['200+', 'products created', 1]],
  sources: [
    { t: 'The Opportunity Project', p: 'U.S. Census Bureau', d: 'Undated', u: 'https://opportunity.census.gov/', k: 'Agency' },
    { t: 'About The Opportunity Project', p: 'U.S. Census Bureau', d: 'Undated', u: 'https://opportunity.census.gov/about/', k: 'Agency' }
  ],
  contact: { t: 'Census Open Innovation Labs', u: 'https://opportunity.census.gov/about/' },
  also: ['topx', 'challenge']
}
];

/* One real case waits in the review queue so the reviewer path can be shown live. */
const QUEUED = {
  id: 'happen', art: 'brush', domain: 'health', year: 2016,
  task: 'Prevent a costly complication with a simple routine',
  title: 'Twice a day toothbrushing to help prevent pneumonia',
  agency: 'Department of Veterans Affairs', where: 'Salem VA Medical Center, then nationwide',
  big: '155', bigSrc: 0, bigLabel: 'successful adoptions across VA sites',
  summary: 'Staff offer every patient help brushing twice a day. Sites report fewer cases of hospital pneumonia.',
  evidence: 'agency', stage: 3, newest: '2024-09',
  tags: ['patient safety', 'nursing', 'prevention', 'low cost', 'scaling'],
  challenge: 'Patients who are not on a ventilator can still catch pneumonia in the hospital. VA puts the median direct care cost at $58,000 per case, and stays run four times longer.',
  did: 'The Salem VA Medical Center began offering every patient help with oral care at least twice a day. San Francisco, one of the sites that adopted it, trained its inpatient nurses, standardized supplies and named two champions on each unit.',
  changed: 'Sites using the practice report 40 to 60 percent fewer cases. VA lists 155 successful adoptions and says a site can be running in three months.',
  wrong: 'The decline is reported by the sites that adopted it. Some of the toolkit is on an internal VA site, so other hospitals have to work from the published papers and ask the team.',
  steps: [
    ['Pick one unit and count current cases', 'You need a starting number.'],
    ['Standardize the supplies', 'Everyone uses the same kit.'],
    ['Train staff and name two champions', 'San Francisco assigned two to each unit.'],
    ['Record each time it is done', 'The routine is the practice.'],
    ['Expand after one quarter', 'San Francisco added units about four months later.']
  ],
  fits: ['Inpatient or long term care', 'Nursing leaders support it'],
  skip: ['You cannot count cases before and after'],
  measure: 'Cases per 1,000 patient days, and share of days when care was given twice',
  allies: ['Nurse manager', 'Infection control', 'Supply', 'Dental service'],
  facts: [['40 to 60%', 'fewer cases reported by sites using it', 0], ['3 months', 'to be up and running', 0], ['$58,000', 'median direct care cost of one case', 0]],
  sources: [{ t: 'Hospital acquired pneumonia prevention by engaging nurses (HAPPEN)', p: 'VA Diffusion Marketplace', d: 'September 2024', u: 'https://marketplace.va.gov/innovations/project-happen', k: 'Agency' }],
  contact: { t: 'HAPPEN team, through the Marketplace', u: 'https://marketplace.va.gov/innovations/project-happen' },
  reuse: { ok: 155, prog: 0, stop: 0, src: 'VA Diffusion Marketplace, page updated September 2024' },
  also: ['va-playbook']
};

/* A made up submission with problems planted in it, to show what screening catches. */
const PLANTED = {
  title: 'RapidAward Pro transforms procurement',
  task: 'Speed up source selection',
  domain: 'acq',
  challenge: 'Our evaluation team was overloaded. Source selection information, see FAR 2.101 and 3.104. Three offerors were rated.',
  did: 'We bought RapidAward Pro, an industry leading and revolutionary platform that delivers seamless evaluations.',
  changed: 'Everyone was very happy with the results.',
  wrong: '',
  steps: 'Call the program lead at 202 555 0147.',
  source: ''
};

const RESOURCES = [
  { id: 'pilot-rfp', t: 'Pilot IRS request for proposal', p: 'the Internal Revenue Service, hosted by FAI', k: 'Sample document', domain: 'acq', u: 'https://www.fai.gov/sites/fai/files/periodic_table/Pilot_IRS.pdf', n: 'The full 2019 solicitation. Check current rules before reusing any clause.' },
  { id: 'pilot-template', t: 'Pilot IRS template', p: 'the Internal Revenue Service, hosted by FAI', k: 'Template', domain: 'acq', u: 'https://www.fai.gov/sites/fai/files/periodic_table/Pilot_IRS_Template.pdf', n: 'A fill in outline for your own phased solicitation.' },
  { id: 'ptai', t: 'Periodic Table of Acquisition Innovations', p: 'Acquisition Gateway', k: 'Reference', domain: 'acq', u: 'https://acquisitiongateway.gov/periodic-table', n: 'Contracting techniques with examples and documents.' },
  { id: 'techfar', t: 'TechFAR Hub', p: 'U.S. Digital Service', k: 'Guide', domain: 'acq', u: 'https://techfarhub.usds.gov/', n: 'How to buy digital services under existing rules.' },
  { id: 'pil', t: 'Procurement Innovation Lab', p: 'Department of Homeland Security', k: 'Community', domain: 'acq', u: 'https://www.dhs.gov/pil', n: 'Coaching and training on tested buying techniques.' },
  { id: 'cisa-mfa', t: 'Implementing phishing resistant MFA', p: 'CISA', k: 'Fact sheet', domain: 'cyber', u: 'https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf', n: 'What counts as phishing resistant and where to start.' },
  { id: 'ztmm', t: 'Zero Trust Maturity Model', p: 'CISA', k: 'Maturity model', domain: 'cyber', u: 'https://www.cisa.gov/zero-trust-maturity-model', n: 'Five areas and four levels to place your agency.' },
  { id: 'ai-rmf', t: 'AI Risk Management Framework', p: 'NIST', k: 'Framework', domain: 'emerging', u: 'https://www.nist.gov/itl/ai-risk-management-framework', n: 'A voluntary way to find and manage risks in SI systems.' },
  { id: 'dnp', t: 'Do Not Pay', p: 'Bureau of the Fiscal Service', k: 'Service', domain: 'emerging', u: 'https://fiscal.treasury.gov/DNP/', n: 'Checks payees against federal data before you pay.' },
  { id: 'topx', t: 'TOPx toolkit', p: 'U.S. Census Bureau', k: 'Toolkit', domain: 'emerging', u: 'https://opportunity.census.gov/topx-toolkit/', n: 'Step by step guide to running your own sprint.' },
  { id: 'challenge', t: 'Challenge and prize toolkit', p: 'Challenge.gov', k: 'Toolkit', domain: 'emerging', u: 'https://www.challenge.gov/toolkit/', n: 'How to run a prize competition.' },
  { id: 'va-playbook', t: 'Diffusion Playbook 2024', p: 'Veterans Health Administration', k: 'Playbook', domain: 'health', u: 'https://www.innovation.va.gov/ecosystem/views/diffusion-excellence/assets/documents/diffusion-playbook-2024.pdf', n: 'How VA moves a practice from one site to many.' },
  { id: 'va-market', t: 'Diffusion Marketplace', p: 'Veterans Health Administration', k: 'Library', domain: 'health', u: 'https://marketplace.va.gov/', n: 'VA practices with adoption counts, including the unsuccessful ones.' },
  { id: 'hcd-guide', t: 'Human centered design guide', p: 'Digital.gov', k: 'Guide', domain: 'service', u: 'https://digital.gov/guides/hcd', n: 'Interview guides, journey maps and other customer research methods.' },
  { id: 'uswds', t: 'U.S. Web Design System', p: 'GSA', k: 'Toolkit', domain: 'service', u: 'https://designsystem.digital.gov/', n: 'Accessible parts for federal websites.' },
  { id: 'playbook', t: 'Digital Services Playbook', p: 'U.S. Digital Service', k: 'Playbook', domain: 'service', u: 'https://playbook.usds.gov/', n: 'Thirteen plays for building services that work.' },
  { id: 's508', t: 'Section508.gov', p: 'GSA', k: 'Guide', domain: 'service', u: 'https://www.section508.gov/', n: 'How to make documents and sites accessible.' },
  { id: 'opm-assess', t: 'Assessment and selection', p: 'OPM', k: 'Guide', domain: 'talent', u: 'https://www.opm.gov/policy-data-oversight/assessment-and-selection/', n: 'Rules and tools for assessing applicants.' }
];

const TEAMS = [
  { id: 'nodd', name: 'NOAA Open Data Dissemination', agency: 'NOAA', case: 'noaa-open-data', ask: 'How a research agreement became a ten year contract', line: 'They spent four years testing a partnership before they wrote a contract for it.', u: 'https://www.noaa.gov/information-technology/open-data-dissemination' },
  { id: 'coil', name: 'Census Open Innovation Labs', agency: 'U.S. Census Bureau', case: 'open-sprints', ask: 'How to write a problem that outside teams want to solve', line: 'They turned a White House initiative into a method any agency can run.', u: 'https://opportunity.census.gov/about/' },
  { id: 'doe', name: 'Diffusion of Excellence', agency: 'Department of Veterans Affairs', case: 'naloxone', ask: 'How to move a practice from one site to a hundred', line: 'They publish how many sites succeeded, how many are still working on it and how many were unsuccessful.', u: 'https://www.innovation.va.gov/ecosystem/views/diffusion-excellence/index.html' },
  { id: 'icam', name: 'USDA identity team', agency: 'Department of Agriculture', case: 'usda-fido', ask: 'What to have in place before you remove passwords', line: 'Their rule is to always be piloting.', u: 'https://www.cisa.gov/news-events/news/usda-stops-credential-phishing-fido-authentication' },
  { id: 'pirs', name: 'Pilot IRS', agency: 'Internal Revenue Service', case: 'pilot-irs', ask: 'How to fund in phases under ordinary rules', line: 'They published a missed deadline along with the results.', u: 'https://www.irs.gov/about-irs/procurement/about-pilot-irs' }
];

/* Words people use, grouped with words the library uses. */
const SYNONYMS = [
  ['hire', 'hiring', 'recruit', 'recruiting', 'staffing', 'talent', 'workforce', 'candidate', 'applicant', 'usajobs', 'vacancy', 'onboard'],
  ['buy', 'buying', 'purchase', 'procure', 'procurement', 'acquisition', 'acquire', 'solicitation', 'rfp', 'vendor', 'contracting'],
  ['ai', 'si', 'artificial', 'superintelligence', 'machine', 'learning', 'model', 'algorithm', 'genai', 'llm'],
  ['phish', 'phishing', 'password', 'passwords', 'login', 'sign', 'mfa', 'piv', 'credential', 'authentication', 'fido', 'passkey'],
  ['fraud', 'improper', 'waste', 'theft', 'overpayment'],
  ['online', 'digital', 'digitize', 'website', 'portal', 'form', 'forms', 'paper', 'paperless'],
  ['customer', 'cx', 'journey', 'experience', 'service', 'citizen', 'user'],
  ['automate', 'automation', 'bot', 'rpa', 'robotic', 'repetitive', 'manual', 'paperwork'],
  ['network', 'telecom', 'telecommunications', 'phone', 'circuit', 'eis', 'networx', 'sdwan'],
  ['data', 'dataset', 'open', 'download', 'sharing'],
  ['pilot', 'prototype', 'trial', 'experiment', 'test', 'phase', 'phased'],
  ['scale', 'scaling', 'spread', 'rollout', 'diffusion', 'adopt', 'adoption', 'replicate'],
  ['transition', 'migrate', 'migration', 'expiring', 'expire', 'expiration', 'late', 'delay'],
  ['cloud', 'aws', 'azure', 'hosting'],
  ['fast', 'faster', 'speed', 'quick', 'quicker', 'streamline', 'shorten', 'accelerate'],
  ['safety', 'patient', 'hospital', 'clinical', 'nurse', 'health']
];

const TASK_PROMPTS = ['speed up hiring', 'buy software faster', 'stop phishing', 'customer journey map', 'use SI to find fraud', 'scale a pilot'];

/* The video on the Video page. Times are in seconds. */
const VIDEO = { length: 'A little over 2 minutes', steps: [
  [0.0, 'Search in everyday words', 'Type the problem. No special terms needed.'],
  [9.2, 'Get a case with its source', 'The answer is copied from the case and names its source.'],
  [13.8, 'Clip it', 'Save a case to My clips.'],
  [18.6, 'See what changed', 'Results come with links to check them.'],
  [26.3, 'Learn what went wrong', 'Every case has to include it.'],
  [34.0, 'Judge the evidence', 'Who reported the result, and how old it is.'],
  [41.0, 'Compare cases', 'Side by side, before you choose.'],
  [54.2, 'Make a pilot plan', 'Steps, owners and a target, ready to copy.'],
  [68.3, 'Report back', 'Say whether it worked, for the next team.'],
  [79.8, 'Share a case safely', 'Sensitive content is caught as you type.'],
  [88.9, 'Two people approve it', 'Nothing goes live on one opinion.'],
  [105.1, 'Keep it current', 'Stewards see old sources and missing topics.'],
  [116.7, 'Pick the look', 'The same cases and features in five designs.']
] };

/* What the Accessibility page says. Keep it true: change it only after a check is run again. */
const ACCESS = {
  done: [
    ['Automated rules', 'Every page, in all five designs, light and dark, on a phone, a tablet and a desktop. No known failures of WCAG 2.2 levels A and AA. Automated rules find only some problems.'],
    ['Keyboard only', 'Search, clip, compare, plan, share, review and the guided demo all work without a mouse, and the focus is always visible.'],
    ['Zoom and spacing', 'Pages reflow at 400 percent zoom, and text does not get cut off when letter, word and line spacing are increased.'],
    ['High contrast', 'Controls, focus and pressed buttons stay visible with Windows contrast themes.'],
    ['Reading order', 'Headings, landmarks, names and announcements were read through with a screen reader simulator.'],
    ['Video', 'It has no sound. The captions are in the picture, and the steps are written out under it.']
  ],
  todo: [
    ['People who use assistive technology', 'Nobody who depends on a screen reader, magnifier, switch or voice control has tested it yet. That matters more than anything on the left.'],
    ['Real screen readers', 'JAWS, NVDA and VoiceOver have not been run on it.'],
    ['A Section 508 conformance report', 'The council would need one before this moves from a demo to a service.']
  ]
};
