/* Resume Builder: companies, roles and what to suggest for each.
   Plain data only. To add or change a role or company, edit this file (no other code needs to change).

   skills slots (always 5, same order as the five skill boxes in the form):
     0 = first box   1 = second box   2 = third box   3 = fourth box   4 = soft skills
   labels[i] is the heading shown for slot i, chips[i] are the one-click suggestions for slot i.
   order = order of the resume sections for this role (edu, exp, proj, skills, cert, ach). */
window.RB_DATA = (function () {
  'use strict';

  var SOFT = ['Communication', 'Teamwork', 'Problem solving', 'Time management', 'Quick learner'];

  var DEV_ORDER = ['edu', 'skills', 'proj', 'exp', 'cert', 'ach'];
  var DESIGN_ORDER = ['edu', 'proj', 'skills', 'exp', 'cert', 'ach'];
  var BIZ_ORDER = ['edu', 'exp', 'proj', 'skills', 'cert', 'ach'];
  var HR_ORDER = ['edu', 'skills', 'exp', 'cert', 'proj', 'ach'];

  var roles = [
    {
      id: 'sde', family: 'tech', name: 'Software Developer / SDE Intern', title: 'Software Developer', order: DEV_ORDER,
      labels: ['Web / Frameworks', 'Programming languages', 'Core CS', 'Tools', 'Soft skills'],
      chips: [
        ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Express', 'REST APIs', 'MongoDB'],
        ['Java', 'Python', 'C++', 'C', 'JavaScript', 'TypeScript'],
        ['Data Structures & Algorithms', 'OOP', 'DBMS', 'SQL', 'Operating Systems', 'Computer Networks'],
        ['Git', 'GitHub', 'VS Code', 'Postman', 'Docker', 'Linux', 'JIRA'],
        ['Problem solving', 'Teamwork', 'Communication', 'Time management', 'Quick learner']
      ],
      extra: ['Agile / Scrum', 'Debugging', 'Unit testing', 'Microservices', 'AWS', 'Azure', 'Cloud', 'System design'],
      summary: 'Built hands-on projects{using}, with a solid base in data structures, algorithms and clean, well-tested code. Keen to learn fast and contribute in a team.',
      project: { name: '___ (project name)', role: 'Developer', tech: '___ (languages, framework, database)',
        bullets: ['Built ___ that lets users ___ using ___.', 'Implemented ___ (feature) to solve ___ (problem).', 'Tested the app and deployed it on ___; code is on GitHub.'] },
      intern: { role: 'Software Developer Intern', org: '___ (company)', skills: '___',
        bullets: ['Worked on ___ (module / feature) using ___.', 'Fixed ___ (bugs / issues) and wrote ___ (tests / documentation).', 'Collaborated with ___ (team) using Git and code reviews.'] },
      tips: ['Two or three solid projects with a GitHub link beat a long list of skills.', 'Add a coding profile (LeetCode, Codeforces, CodeChef) only if you actively use it.']
    },
    {
      id: 'web', family: 'tech', name: 'Web Developer (Frontend / Full-stack) Intern', title: 'Web Developer', order: DEV_ORDER,
      labels: ['Frontend', 'Languages & backend', 'Core concepts', 'Tools & deployment', 'Soft skills'],
      chips: [
        ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Bootstrap', 'Next.js', 'Responsive design'],
        ['JavaScript', 'TypeScript', 'Node.js', 'Express', 'Python', 'MongoDB', 'MySQL'],
        ['REST APIs', 'DOM', 'Web accessibility', 'SEO basics', 'JWT authentication', 'Performance optimization'],
        ['Git', 'GitHub', 'VS Code', 'Figma', 'Postman', 'Vercel', 'Chrome DevTools'],
        SOFT
      ],
      extra: ['Redux', 'Vue', 'Angular', 'SASS', 'Webpack', 'npm', 'Agile / Scrum'],
      summary: 'Built responsive web projects{using}, focused on clean UI, working features and good performance. Keen to learn fast and ship real work in a team.',
      project: { name: '___ (website / app name)', role: 'Frontend / Full-stack Developer', tech: '___ (HTML, CSS, JavaScript, framework, database)',
        bullets: ['Designed and built a responsive ___ website / app using ___.', 'Added ___ (features such as login, search, cart) with ___ (technology).', 'Made it work on mobile and desktop and deployed it on ___ (Vercel / Netlify).'] },
      intern: { role: 'Web Development Intern', org: '___ (company)', skills: '___',
        bullets: ['Built ___ (pages / components) using ___.', 'Improved ___ (speed / layout / usability) of ___.', 'Worked with ___ (team) using Git and pull requests.'] },
      tips: ['A live link to a deployed project is the strongest proof. Put it in the project link box.', 'Show that your pages work on a phone: mention "responsive".']
    },
    {
      id: 'data', family: 'tech', name: 'Data Analyst Intern', title: 'Data Analyst', order: DEV_ORDER,
      labels: ['Analysis & BI tools', 'Programming & query languages', 'Core concepts', 'Tools', 'Soft skills'],
      chips: [
        ['MS Excel', 'Power BI', 'Tableau', 'Google Sheets', 'Pivot tables', 'Dashboards'],
        ['SQL', 'Python', 'R'],
        ['Data cleaning', 'Exploratory data analysis', 'Statistics', 'Data visualization', 'A/B testing', 'Probability'],
        ['pandas', 'NumPy', 'Matplotlib', 'Jupyter', 'Git', 'Google Analytics'],
        ['Analytical thinking', 'Attention to detail', 'Communication', 'Storytelling with data', 'Problem solving']
      ],
      extra: ['Reporting', 'KPI', 'ETL', 'Data modeling', 'Business intelligence'],
      summary: 'Comfortable turning raw data into clear insights{using}, with attention to accuracy and simple, readable dashboards. Keen to support data-driven decisions.',
      project: { name: '___ (analysis / dashboard name)', role: 'Data Analyst', tech: '___ (Excel, SQL, Python, Power BI)',
        bullets: ['Cleaned and analysed ___ (dataset) using ___ (Excel / SQL / Python).', 'Found ___ (insight) and showed it in a ___ (dashboard / chart) using ___.', 'Summarised the result for ___ (audience) with a clear recommendation.'] },
      intern: { role: 'Data Analyst Intern', org: '___ (company)', skills: '___',
        bullets: ['Prepared ___ (reports / dashboards) using ___.', 'Cleaned and checked ___ (data) for accuracy.', 'Shared findings with ___ (team) in simple charts.'] },
      tips: ['Show one project where you went from messy data to a clear finding.', 'Name the tools exactly (Excel, SQL, Power BI): recruiters search for them.']
    },
    {
      id: 'ml', family: 'tech', name: 'Data Science / ML Intern', title: 'Data Scientist', order: DEV_ORDER,
      labels: ['Libraries & frameworks', 'Programming languages', 'Core concepts', 'Tools', 'Soft skills'],
      chips: [
        ['scikit-learn', 'TensorFlow', 'PyTorch', 'pandas', 'NumPy', 'Matplotlib', 'OpenCV', 'NLP'],
        ['Python', 'SQL', 'R'],
        ['Machine Learning', 'Deep Learning', 'Statistics', 'Linear algebra', 'Feature engineering', 'Model evaluation'],
        ['Jupyter', 'Google Colab', 'Git', 'Docker', 'Streamlit', 'Flask'],
        ['Analytical thinking', 'Problem solving', 'Communication', 'Curiosity', 'Teamwork']
      ],
      extra: ['Computer vision', 'Data preprocessing', 'Regression', 'Classification', 'Clustering', 'Neural networks', 'Kaggle'],
      summary: 'Built machine-learning projects{using}, with a good grasp of statistics and model evaluation. Keen to learn from real data problems and contribute to a team.',
      project: { name: '___ (project name)', role: 'Data Science / ML', tech: '___ (Python, libraries, tools)',
        bullets: ['Trained a ___ (model) on ___ (dataset) using ___ (library).', 'Evaluated it with ___ (metric) and reached ___ (result).', 'Built a simple ___ (app / API / notebook) to show the predictions.'] },
      intern: { role: 'Data Science Intern', org: '___ (company)', skills: '___',
        bullets: ['Worked on ___ (data / model task) using ___.', 'Cleaned data and tested ___ (models / features).', 'Documented the results for ___ (team).'] },
      tips: ['Name the dataset, the model and the metric you used in each project.', 'A Kaggle or GitHub notebook link helps a lot. Add it only if it is yours.']
    },
    {
      id: 'qa', family: 'tech', name: 'Software Testing / QA Intern', title: 'Software Tester', order: DEV_ORDER,
      labels: ['Testing types', 'Languages', 'Core concepts', 'Tools', 'Soft skills'],
      chips: [
        ['Manual testing', 'Automation testing', 'Regression testing', 'API testing', 'Test case design', 'Bug reporting'],
        ['Java', 'Python', 'JavaScript', 'SQL'],
        ['SDLC', 'STLC', 'Agile / Scrum', 'Test plans', 'Defect life cycle', 'Boundary value analysis'],
        ['Selenium', 'Postman', 'JIRA', 'TestNG', 'Cypress', 'Git'],
        ['Attention to detail', 'Analytical thinking', 'Communication', 'Patience', 'Teamwork']
      ],
      extra: ['Test automation', 'Functional testing', 'Smoke testing', 'UAT', 'Bug tracking'],
      summary: 'Careful and detail-oriented, with hands-on practice in writing test cases and finding bugs{using}. Keen to help ship reliable software.',
      project: { name: '___ (application tested)', role: 'QA / Tester', tech: '___ (Selenium, Postman, JIRA)',
        bullets: ['Wrote ___ (number) test cases for ___ (app / feature) covering ___ (scenarios).', 'Found and reported ___ (bugs) with clear steps and screenshots.', 'Automated ___ (tests) using ___ (Selenium / Cypress / Postman).'] },
      intern: { role: 'QA Intern', org: '___ (company)', skills: '___',
        bullets: ['Tested ___ (features) and logged bugs in ___ (JIRA / other tool).', 'Wrote and ran ___ (test cases).', 'Retested fixes and shared status with ___ (team).'] },
      tips: ['Show that you can write a clear bug report: steps, expected result, actual result.', 'Mention one real app or website you tested, even if it was a college project.']
    },
    {
      id: 'uiux', family: 'design', name: 'UI/UX Designer Intern', title: 'UI/UX Designer', order: DESIGN_ORDER,
      labels: ['Design skills', 'Design tools', 'Core concepts', 'Handoff & collaboration', 'Soft skills'],
      chips: [
        ['Wireframing', 'Prototyping', 'User research', 'Visual design', 'Design systems', 'Mobile app design'],
        ['Figma', 'Adobe XD', 'Photoshop', 'Illustrator', 'Canva'],
        ['UX principles', 'Usability testing', 'Information architecture', 'Accessibility', 'Responsive design', 'Typography'],
        ['HTML & CSS basics', 'Miro', 'Notion', 'JIRA', 'Zeplin'],
        ['Empathy', 'Communication', 'Creativity', 'Taking feedback', 'Storytelling']
      ],
      extra: ['User flows', 'Personas', 'Case study', 'Interaction design', 'User interface', 'User experience'],
      summary: 'Design-minded learner who researches users, sketches flows and builds clear prototypes{using}. Keen to turn feedback into better experiences.',
      project: { name: '___ (app / website redesign)', role: 'UI/UX Designer', tech: '___ (Figma, Miro)',
        bullets: ['Researched ___ (users / problem) through ___ (survey / interviews).', 'Designed wireframes and a clickable prototype in ___ (Figma).', 'Improved the design after ___ (feedback / testing) by ___.'] },
      intern: { role: 'UI/UX Design Intern', org: '___ (company)', skills: '___',
        bullets: ['Designed ___ (screens / flows) in ___ (Figma).', 'Created ___ (wireframes / prototypes) for ___.', 'Updated the design based on ___ (feedback).'] },
      tips: ['Put a link to your portfolio or case study in the Portfolio URL box. It matters more than anything else.', 'Describe the problem, your process and the result for each project.']
    },
    {
      id: 'graphic', family: 'design', name: 'Graphic Designer Intern', title: 'Graphic Designer', order: DESIGN_ORDER,
      labels: ['Design skills', 'Design software', 'Core concepts', 'Other tools', 'Soft skills'],
      chips: [
        ['Poster design', 'Logo design', 'Social media creatives', 'Branding', 'Photo editing', 'Layout design'],
        ['Photoshop', 'Illustrator', 'Canva', 'CorelDRAW', 'Figma', 'After Effects'],
        ['Typography', 'Colour theory', 'Composition', 'Visual hierarchy', 'Print basics'],
        ['Premiere Pro', 'Lightroom', 'Behance', 'Google Drive'],
        ['Creativity', 'Attention to detail', 'Time management', 'Taking feedback', 'Communication']
      ],
      extra: ['Illustration', 'Motion graphics', 'Adobe Creative Suite'],
      summary: 'Creative designer who builds clear, eye-catching posters and social creatives{using}, with a good eye for layout and typography. Keen to work with real briefs and feedback.',
      project: { name: '___ (design project / campaign)', role: 'Graphic Designer', tech: '___ (Photoshop, Illustrator, Canva)',
        bullets: ['Designed ___ (posters / logos / social posts) for ___ (client / event).', 'Used ___ (software) with a focus on ___ (colour / typography / layout).', 'Delivered ___ (formats) as per the brief within ___ (time).'] },
      intern: { role: 'Graphic Design Intern', org: '___ (company)', skills: '___',
        bullets: ['Created ___ (posts / posters) for ___.', 'Edited ___ (images / videos) using ___.', 'Updated designs after ___ (feedback).'] },
      tips: ['Link a portfolio (Behance, Drive or your own site) in the Portfolio URL box.', 'Name the software you actually used: recruiters search for it.']
    },
    {
      id: 'marketing', family: 'business', name: 'Digital Marketing / Social Media Intern', title: 'Digital Marketer', order: BIZ_ORDER,
      labels: ['Marketing skills', 'Content & design tools', 'Core concepts', 'Analytics & platforms', 'Soft skills'],
      chips: [
        ['SEO', 'Social media marketing', 'Content marketing', 'Email marketing', 'Paid ads basics', 'Influencer outreach'],
        ['Canva', 'CapCut', 'Photoshop', 'WordPress', 'Mailchimp'],
        ['Marketing funnel', 'Audience research', 'Copywriting', 'Brand voice', 'Campaign planning'],
        ['Google Analytics', 'Meta Business Suite', 'Google Ads', 'Google Search Console', 'Hootsuite', 'Buffer'],
        ['Creativity', 'Communication', 'Adaptability', 'Teamwork', 'Curiosity']
      ],
      extra: ['Instagram', 'LinkedIn', 'Facebook', 'YouTube', 'Keyword research', 'Content calendar', 'Brand awareness'],
      summary: 'Creative and curious about digital campaigns, content and audience growth{using}. Keen to learn what works and support real campaigns.',
      project: { name: '___ (campaign / page name)', role: 'Social Media / Marketing', tech: '___ (Canva, Meta Business Suite, Google Analytics)',
        bullets: ['Planned and ran a ___ (campaign / page) for ___ (brand / event) on ___ (platform).', 'Created ___ (posts / reels / emails) and tracked ___ (reach / clicks / engagement).', 'Learned ___ (what worked) and improved ___.'] },
      intern: { role: 'Digital Marketing Intern', org: '___ (company)', skills: '___',
        bullets: ['Created and scheduled ___ (posts / emails) on ___.', 'Researched ___ (keywords / audience / competitors).', 'Tracked ___ (metrics) and shared a report with ___.'] },
      tips: ['Real numbers help (followers, reach, clicks), but only add numbers you can show.', 'Link the page or campaign you ran, even if it was for a college club.']
    },
    {
      id: 'content', family: 'business', name: 'Content Writer Intern', title: 'Content Writer', order: BIZ_ORDER,
      labels: ['Writing skills', 'Writing & editing tools', 'Core concepts', 'Platforms & tools', 'Soft skills'],
      chips: [
        ['Blog writing', 'Copywriting', 'Social media captions', 'Proofreading', 'Editing', 'Research'],
        ['Google Docs', 'Grammarly', 'Notion', 'MS Word', 'WordPress'],
        ['SEO writing', 'Keyword research', 'Storytelling', 'Content calendar', 'Audience research'],
        ['Canva', 'WordPress', 'Medium', 'LinkedIn', 'Google Analytics'],
        ['Creativity', 'Attention to detail', 'Time management', 'Curiosity', 'Communication']
      ],
      extra: ['Newsletter', 'Technical writing', 'Scriptwriting', 'Content strategy'],
      summary: 'Clear, curious writer who researches well and writes engaging content{using}, with attention to grammar and tone. Keen to write for a real audience.',
      project: { name: '___ (blog / writing project)', role: 'Content Writer', tech: '___ (Google Docs, WordPress, Canva)',
        bullets: ['Wrote ___ (blogs / articles / captions) on ___ (topic) for ___ (audience).', 'Researched ___ and used ___ (SEO keywords / sources) to improve reach.', 'Edited and proofread ___ (pieces) for clarity and tone.'] },
      intern: { role: 'Content Writing Intern', org: '___ (company)', skills: '___',
        bullets: ['Wrote ___ (pieces) for ___ (website / page).', 'Researched topics and keywords using ___.', 'Edited content after ___ (feedback).'] },
      tips: ['Add links to 2-3 samples (blog, Medium, Google Docs). Samples matter more than a long skills list.', 'Mention the topics you write best on.']
    },
    {
      id: 'hr', family: 'business', name: 'HR / Recruiter Intern', title: 'HR Recruiter', order: HR_ORDER,
      labels: ['HR skills', 'Software & tools', 'Core concepts', 'Platforms', 'Soft skills'],
      chips: [
        ['Sourcing', 'Resume screening', 'Interview scheduling', 'Onboarding', 'Employee engagement', 'Records management'],
        ['MS Excel', 'Google Sheets', 'MS Word', 'PowerPoint', 'Google Forms'],
        ['Recruitment life cycle', 'Labour law basics', 'Job descriptions', 'Boolean search', 'Employer branding', 'Performance management'],
        ['LinkedIn', 'Naukri', 'Indeed', 'Zoom', 'Google Meet'],
        ['Communication', 'Active listening', 'Confidentiality', 'Empathy', 'Organisation']
      ],
      extra: ['Talent acquisition', 'HRIS', 'Payroll'],
      summary: 'Organised and people-focused, with a good grasp of the recruitment process{using}. Keen to support hiring, onboarding and employee engagement.',
      project: { name: '___ (HR project / event)', role: 'HR Intern', tech: '___ (Excel, LinkedIn, Google Forms)',
        bullets: ['Prepared ___ (job post / interview process / HR policy) for ___ (company / club / event).', 'Screened ___ (resumes) against ___ (requirements) and shortlisted ___.', 'Coordinated ___ (interviews / onboarding / engagement activity) with ___.'] },
      intern: { role: 'HR Intern', org: '___ (company)', skills: '___',
        bullets: ['Sourced and screened candidates for ___ (roles) using ___.', 'Scheduled ___ (interviews) and kept ___ (records) updated.', 'Supported ___ (onboarding / engagement activity).'] },
      tips: ['Show people skills with real examples: leading a club, organising an event, handling a team.', 'Mention confidentiality and being organised, both matter in HR.']
    },
    {
      id: 'bd', family: 'business', name: 'Business Development / Sales Intern', title: 'Business Development Associate', order: BIZ_ORDER,
      labels: ['Sales skills', 'Software & tools', 'Core concepts', 'Platforms', 'Soft skills'],
      chips: [
        ['Lead generation', 'Cold calling', 'Email outreach', 'Client communication', 'Negotiation basics', 'Follow-ups'],
        ['MS Excel', 'Google Sheets', 'PowerPoint', 'CRM basics'],
        ['Sales funnel', 'Market research', 'Competitor analysis', 'Pitching', 'B2B', 'Customer needs analysis'],
        ['LinkedIn', 'HubSpot CRM', 'Zoho CRM', 'Apollo', 'Google Workspace'],
        ['Communication', 'Persuasion', 'Confidence', 'Resilience', 'Teamwork']
      ],
      extra: ['Business development', 'Prospecting', 'Revenue', 'Partnerships'],
      summary: 'Confident communicator who enjoys research, outreach and building relationships{using}. Keen to support lead generation and client conversations.',
      project: { name: '___ (campaign / pitch)', role: 'Business Development', tech: '___ (Excel, LinkedIn, CRM)',
        bullets: ['Researched ___ (market / competitors / leads) and built a list of ___ prospects.', 'Contacted ___ (leads) by ___ (email / calls / LinkedIn) and followed up.', 'Prepared a ___ (pitch / proposal) for ___ (client / college club / event).'] },
      intern: { role: 'Business Development Intern', org: '___ (company)', skills: '___',
        bullets: ['Generated ___ (leads) for ___ (product / service) using ___.', 'Followed up with ___ and updated ___ (CRM / sheet).', 'Shared weekly updates with ___ (team).'] },
      tips: ['Show outreach or selling of any kind: a fest sponsorship, a college event, a small business.', 'Numbers help (leads, sign-ups, sponsors) only when they are real.']
    },
    {
      id: 'finance', family: 'business', name: 'Finance / Accounts / Business Analyst Intern', title: 'Finance Analyst', order: BIZ_ORDER,
      labels: ['Finance skills', 'Software & tools', 'Core concepts', 'Platforms', 'Soft skills'],
      chips: [
        ['Financial statements', 'Bookkeeping', 'Budgeting', 'Reconciliation', 'Financial modelling basics', 'Ratio analysis'],
        ['MS Excel', 'Tally', 'SQL', 'Power BI', 'Google Sheets'],
        ['Accounting principles', 'GST basics', 'Taxation basics', 'Cost accounting', 'Financial analysis', 'Valuation basics'],
        ['Tally Prime', 'Zoho Books', 'QuickBooks', 'VLOOKUP / XLOOKUP', 'Pivot tables'],
        ['Attention to detail', 'Analytical thinking', 'Integrity', 'Time management', 'Communication']
      ],
      extra: ['Accounts payable', 'Accounts receivable', 'Audit', 'Invoicing', 'Forecasting', 'Reporting', 'MIS'],
      summary: 'Detail-oriented and comfortable with numbers{using}, with a good grasp of accounting basics and spreadsheets. Keen to support accurate reporting and analysis.',
      project: { name: '___ (analysis / budget project)', role: 'Finance / Accounts', tech: '___ (Excel, Tally)',
        bullets: ['Prepared ___ (budget / statement / analysis) for ___ (business / club / event) in ___ (Excel / Tally).', 'Checked ___ (entries / reconciliation) and corrected ___ (errors).', 'Summarised ___ (findings) with ___ (chart / ratios).'] },
      intern: { role: 'Finance Intern', org: '___ (company)', skills: '___',
        bullets: ['Recorded ___ (entries / invoices) in ___ (Tally / Excel).', 'Reconciled ___ (accounts) and prepared ___ (reports).', 'Supported ___ (audit / tax / reporting) work with ___ (team).'] },
      tips: ['Name the tools you really used (Excel functions, Tally). Recruiters search for them.', 'Add any relevant course or certificate you have actually completed.']
    },
    {
      id: 'other', family: 'other', name: 'Other role (type it below)', title: '', order: BIZ_ORDER,
      labels: ['Key skills', 'Tools & software', 'Core concepts', 'Platforms', 'Soft skills'],
      chips: [[], [], [], [], SOFT],
      extra: [],
      summary: 'Quick learner with a good foundation{using}. Keen to apply my skills and learn from real work in a team.',
      project: { name: '___ (project name)', role: '___ (your role)', tech: '___ (tools used)',
        bullets: ['Worked on ___ (what) for ___ (who / purpose).', 'Used ___ (tools / skills) to ___ (what you did).', 'Result: ___ (what happened / what you learned).'] },
      intern: { role: '___ (internship title)', org: '___ (company)', skills: '___',
        bullets: ['Worked on ___ (task) using ___.', 'Supported ___ (team / process).', 'Learned ___ (skill / tool).'] },
      tips: ['Paste the job description below. We will show which of its keywords your resume already has.']
    }
  ];

  var companies = [
    { n: 'TCS', t: 'it' }, { n: 'Infosys', t: 'it' }, { n: 'Wipro', t: 'it' }, { n: 'HCLTech', t: 'it' },
    { n: 'Cognizant', t: 'it' }, { n: 'Capgemini', t: 'it' }, { n: 'Accenture', t: 'it' },
    { n: 'Tech Mahindra', t: 'it' }, { n: 'LTIMindtree', t: 'it' },
    { n: 'Google', t: 'bigtech' }, { n: 'Microsoft', t: 'bigtech' }, { n: 'Amazon', t: 'bigtech' },
    { n: 'Adobe', t: 'bigtech' }, { n: 'Oracle', t: 'bigtech' }, { n: 'IBM', t: 'bigtech' }, { n: 'Zoho', t: 'bigtech' },
    { n: 'Flipkart', t: 'newage' }, { n: 'Swiggy', t: 'newage' }, { n: 'Zomato', t: 'newage' },
    { n: 'Paytm', t: 'newage' }, { n: 'Razorpay', t: 'newage' },
    { n: 'Deloitte', t: 'consulting' }, { n: 'EY', t: 'consulting' }, { n: 'KPMG', t: 'consulting' }, { n: 'PwC', t: 'consulting' },
    { n: 'HDFC Bank', t: 'bank' }, { n: 'ICICI Bank', t: 'bank' }, { n: 'Axis Bank', t: 'bank' }
  ];

  // other spellings people type, all lower case
  var companyAliases = {
    'tata consultancy services': 'TCS', 'tata consultancy services ltd': 'TCS', 'infosys limited': 'Infosys',
    'wipro limited': 'Wipro', 'hcl': 'HCLTech', 'hcl technologies': 'HCLTech', 'cognizant technology solutions': 'Cognizant',
    'lti mindtree': 'LTIMindtree', 'ltimindtree': 'LTIMindtree', 'l&t mindtree': 'LTIMindtree', 'techm': 'Tech Mahindra',
    'ernst & young': 'EY', 'ernst and young': 'EY', 'pricewaterhousecoopers': 'PwC', 'pwc india': 'PwC',
    'deloitte india': 'Deloitte', 'amazon india': 'Amazon', 'microsoft india': 'Microsoft', 'google india': 'Google',
    'hdfc': 'HDFC Bank', 'icici': 'ICICI Bank', 'axis': 'Axis Bank'
  };

  var companyTypes = {
    it: {
      label: 'IT services & mass recruiters',
      tips: ['These companies hire in large batches and often screen on academics first. Keep your degree, marks / CGPA and year clearly visible.',
        'Show the basics they test: one programming language, SQL, and one or two simple projects.',
        'Keep it to one page and write clearly. Communication counts.']
    },
    bigtech: {
      label: 'Big tech & product companies',
      tips: ['Projects with a real outcome (live link, GitHub repo, users) matter more than a long skills list.',
        'Add proof of problem solving, such as a LeetCode, Codeforces or CodeChef profile, if you really use one.',
        'Be specific: what you built, with what, and what happened.']
    },
    newage: {
      label: 'New-age tech companies',
      tips: ['Show that you can ship: deployed projects, a portfolio, hackathons.',
        'Mention ownership: features you built end to end, internships, volunteer work.',
        'Skills that match the product (web, data, growth, design) beat a long generic list.']
    },
    consulting: {
      label: 'Consulting & Big 4',
      tips: ['They look for analytical skills and communication: Excel / PowerPoint, case competitions, club leadership.',
        'Show structured thinking and teamwork in your points.',
        'Marks and leadership roles are read closely, so keep both clear.']
    },
    bank: {
      label: 'Banking & finance',
      tips: ['Show customer-facing and number skills: communication, Excel, accounting basics.',
        'Marks, finance-related courses you have really completed and leadership roles matter.',
        'Use a clean, formal layout.']
    },
    startup: {
      label: 'Startup / agency / other',
      tips: ['Read the job post and use its important words where they are true for you.',
        'Lead with your strongest proof: a project, an internship or a portfolio link.',
        'Startups like people who learn fast and finish things, so show finished work.']
    }
  };

  // Resume looks. All are one column, plain text and standard headings so ATS software can read them.
  // The look is chosen from company type + position family (see styleFor in app.js); the user can override it.
  var styles = [
    { id: 'standard', name: 'Standard (IT services & campus hiring)', summaryLabel: 'Summary',
      desc: 'Calibri-style font, navy headings, marks in bold. The plain, safe look usually advised for IT services and campus drives.' },
    { id: 'modern', name: 'Modern (product companies & startups)', summaryLabel: 'Summary',
      desc: 'Clean Inter font, name on the left, blue headings. Plain one-column text.' },
    { id: 'formal', name: 'Formal (consulting & banks)', summaryLabel: 'Objective',
      desc: 'Serif font, black headings, marks in bold, "Objective" heading. A conservative look.' },
    { id: 'design', name: 'Design (UI/UX & graphic)', summaryLabel: 'Summary',
      desc: 'Space Grotesk headings, accent colour, portfolio link stands out. Still one column and plain text.' },
    { id: 'business', name: 'Business (marketing, HR, content, sales)', summaryLabel: 'Summary',
      desc: 'Serif headings with a Calibri-style body and a teal accent. Friendly but professional.' }
  ];

  var levels = [
    { id: 'intern', label: 'Internship' },
    { id: 'fresher', label: 'Full-time job (fresher)' }
  ];

  // alternative ways the same skill is written in job posts (lower case); the name itself is always matched
  var aliases = {
    'JavaScript': ['js'], 'Node.js': ['node', 'nodejs'], 'React': ['reactjs', 'react.js'],
    'Next.js': ['nextjs'], 'MongoDB': ['mongo'], 'C++': ['cpp'], 'Data Structures & Algorithms': ['dsa', 'data structures', 'algorithms'],
    'OOP': ['oops', 'object oriented', 'object-oriented'], 'DBMS': ['database management'],
    'Machine Learning': ['ml'], 'NLP': ['natural language processing'], 'Power BI': ['powerbi'],
    'MS Excel': ['excel', 'microsoft excel'], 'scikit-learn': ['sklearn', 'scikit learn'],
    'Google Analytics': ['ga4'], 'SEO': ['search engine optimization', 'search engine optimisation'],
    'Photoshop': ['adobe photoshop'], 'Illustrator': ['adobe illustrator'], 'Tally': ['tally prime'],
    'Agile / Scrum': ['agile', 'scrum'], 'REST APIs': ['rest api', 'restful'],
    'Problem solving': ['problem-solving'], 'Teamwork': ['team player', 'collaboration', 'collaborate'],
    'Communication': ['communicate', 'communication skills'], 'Quick learner': ['fast learner', 'learn quickly'],
    'Exploratory data analysis': ['eda'], 'Unit testing': ['unit tests'], 'AWS': ['amazon web services'],
    'Azure': ['microsoft azure'], 'Data visualization': ['data visualisation'], 'Responsive design': ['responsive'],
    'HTML': ['html5'], 'CSS': ['css3'], 'JWT authentication': ['jwt'], 'Colour theory': ['color theory'],
    'Attention to detail': ['detail-oriented', 'detail oriented'], 'Analytical thinking': ['analytical'],
    'Tally Prime': ['tally prime'], 'VLOOKUP / XLOOKUP': ['vlookup', 'xlookup'], 'CRM basics': ['crm'],
    'Interview scheduling': ['scheduling interviews'], 'Resume screening': ['screening resumes', 'resume shortlisting'],
    'Lead generation': ['lead gen'], 'Cold calling': ['cold calls'], 'User research': ['ux research'],
    'Social media marketing': ['social media'], 'Employer branding': ['employer brand'],
    'Version control': ['version control']
  };

  // soft skills that appear in almost every job post
  var general = ['Communication', 'Teamwork', 'Leadership', 'Problem solving', 'Time management', 'Analytical thinking',
    'Attention to detail', 'Presentation', 'Research', 'Adaptability', 'Quick learner', 'Creativity', 'Critical thinking'];

  return { roles: roles, companies: companies, companyAliases: companyAliases, companyTypes: companyTypes,
    levels: levels, styles: styles, aliases: aliases, general: general };
})();
