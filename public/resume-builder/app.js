/* RB-v6-TARGET-JOB: v5 builder + optional "Target job" tailoring (roles.js).
   With no company/role chosen the resume is exactly the same as v5. */
(function () {
  'use strict';

  const STORAGE = 'ap-rb-v5';
  const VERSIONS = 'ap-rb-v5-versions';
  const MAX_VERSIONS = 20;
  const $ = (s) => document.querySelector(s);
  const D = window.RB_DATA || null; // company / role data (roles.js); the builder still works without it
  const baseTitle = document.title;

  function demoState() {
    return {
      fullName: 'Adam Deo',
      email: 'adam.deo@email.com',
      phone: '+91-98765-43210',
      location: 'New Delhi, 110001',
      portfolio: 'https://portfolio.example.com',
      linkedin: 'https://linkedin.com/in/sample',
      github: 'https://github.com/sample',
      leetcode: 'https://leetcode.com/sample',
      includeEdu: true,
      includeExp: true,
      includeProj: true,
      includeSkills: true,
      includeCert: true,
      includeAch: true,
      education: [
        { degree: 'Bachelor of Technology in Computer Science & Engineering', school: 'XYZ University', score: '9.4 CPI', years: '2020-2024' },
        { degree: 'Intermediate, CBSE Board', school: 'ABC School, Mathura', score: '95%', years: '2019-2020' },
        { degree: 'High School, CBSE Board', school: 'XYZ School, Mathura', score: '96.5%', years: '2017-2018' }
      ],
      experience: [
        {
          role: 'Infosys Springboard Internship',
          org: 'Coding Question Bank',
          period: 'January 2023 - May 2023',
          skillsUsed: 'Java, Python and DSA',
          bullets: 'Created a hands-on question bank to be used for online coding contests'
        }
      ],
      projects: [
        {
          name: 'Health Care System',
          role: 'Data Scientist & Full Stack Developer',
          period: 'August 2023 - December 2023',
          link: 'https://healthcare-sample.demo',
          team: '4',
          tech: 'EJS, Bootstrap, Node, Express, MongoDB',
          bullets: 'Model Training & Prediction using Python, Machine Learning, Decision Tree, Sklearn, Flask, React.\nDisease Prediction system using symptoms and also doctor appointment booking.'
        },
        {
          name: 'Social Media',
          role: 'Full Stack Developer (MERN)',
          period: 'April 2023 - August 2023',
          link: 'https://socialmedia-sample.demo',
          team: 'Individual Project',
          tech: 'React (Frontend), Express (Server), MySQL (Database)',
          bullets: 'Social Media Website to allow users to create accounts, post photos, add likes, comments & follow users.'
        }
      ],
      skillsFs: 'HTML, CSS, JavaScript, Bootstrap, MongoDB, Express, React, NodeJS, Flask, MySQL.',
      skillsLang: 'JAVA, PYTHON, C.',
      skillsCore: 'SQL, DSA, Machine Learning, Cybersecurity.',
      skillsTools: 'Git, Github, VS Code, NAGIOS, JIRA, Burp Suite, ZAP, Docker.',
      skillsSoft: 'Problem solving skills, Efficient Time Management.',
      certifications: [
        { text: 'GOLD Badges & Certifications from HackerRank.', link: 'https://hackerrank.com/sample' },
        { text: 'Certifications from Infosys Springboard in Java, Python, DSA, HTML, CSS, Time Management, Agile.', link: '' }
      ],
      achievements: [
        { text: '1854 contest ratings (Knight) on LeetCode.', link: 'https://leetcode.com/sample' },
        { text: '1577 (max) rating (Specialist) on CodeForces.', link: 'https://codeforces.com/sample' },
        { text: '2200+ Contributions on GitHub.', link: 'https://github.com/sample' },
        { text: 'Freelance tutoring at Tutor.com as part of Trivium Eduservices.', link: '' }
      ]
    };
  }

  function emptyTarget() {
    return { company: '', companyType: '', role: '', roleOther: '', level: 'intern', jd: '', style: '' };
  }

  function emptyState() {
    return {
      fullName: '', email: '', phone: '', location: '',
      portfolio: '', linkedin: '', github: '', leetcode: '',
      summary: '',
      target: emptyTarget(),
      includeEdu: true, includeExp: true, includeProj: true,
      includeSkills: true, includeCert: true, includeAch: true,
      education: [{ degree: '', school: '', score: '', years: '' }],
      experience: [{ role: '', org: '', period: '', skillsUsed: '', bullets: '' }],
      projects: [{ name: '', role: '', period: '', link: '', tech: '', team: '', bullets: '' }],
      skillsFs: '', skillsLang: '', skillsCore: '', skillsTools: '', skillsSoft: '',
      certifications: [{ text: '', link: '' }],
      achievements: [{ text: '', link: '' }]
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE);
      if (!raw) return emptyState();
      return Object.assign(emptyState(), JSON.parse(raw));
    } catch (e) {
      return emptyState();
    }
  }

  const state = load();

  // old saved resumes have no "target" / "summary": give them safe defaults
  function normalize() {
    const t = state.target && typeof state.target === 'object' ? state.target : {};
    state.target = Object.assign(emptyTarget(), t);
    if (typeof state.summary !== 'string') state.summary = '';
  }
  normalize();

  function save() {
    try { localStorage.setItem(STORAGE, JSON.stringify(state)); } catch (e) {}
  }

  function setStatus(msg, isErr) {
    const el = $('#rb-status');
    if (!el) return;
    el.textContent = msg || '';
    el.classList.toggle('is-err', !!isErr);
    el.classList.toggle('is-ok', !!msg && !isErr);
  }

  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function bulletsHtml(text) {
    const lines = String(text || '').split(/\n/).map(function (l) { return l.trim(); }).filter(Boolean);
    if (!lines.length) return '';
    return '<ul class="rb-bullets">' + lines.map(function (l) {
      return '<li>' + escapeHtml(l) + '</li>';
    }).join('') + '</ul>';
  }

  function linkOrText(url, label) {
    if (!url) return '';
    const safe = escapeHtml(url);
    return '<a href="' + safe + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(label || safe) + '</a>';
  }

  /* ---------- target job: role / company helpers ---------- */

  const DEFAULT_ORDER = ['edu', 'exp', 'proj', 'skills', 'cert', 'ach'];
  const DEFAULT_RESUME_LABELS = ['Full-Stack', 'Programming Languages', 'Core CS', 'Tools', 'Soft Skills'];
  const SKILL_SLOTS = [
    { key: 'skillsFs', input: 'f-skills-fs', chips: 'chips-fs' },
    { key: 'skillsLang', input: 'f-skills-lang', chips: 'chips-lang' },
    { key: 'skillsCore', input: 'f-skills-core', chips: 'chips-core' },
    { key: 'skillsTools', input: 'f-skills-tools', chips: 'chips-tools' },
    { key: 'skillsSoft', input: 'f-skills-soft', chips: 'chips-soft' }
  ];

  function currentRole() {
    if (!D || !state.target.role) return null;
    for (let i = 0; i < D.roles.length; i++) {
      if (D.roles[i].id === state.target.role) return D.roles[i];
    }
    return null;
  }

  function roleTitle(role) {
    if (!role) return '';
    return role.id === 'other' ? String(state.target.roleOther || '').trim() : role.title;
  }

  /* ---------- resume look (font, colours, header, headings) ---------- */

  // Picks the look from company type + position family. Nothing chosen -> '' (the original look).
  function autoStyle() {
    const role = currentRole();
    const fam = role ? role.family : '';
    const ct = state.target.companyType;
    if (!role && !ct) return '';
    if (ct === 'consulting' || ct === 'bank') return 'formal';
    if (fam === 'design') return 'design';
    if (ct === 'it') return 'standard';
    const productish = ct === 'bigtech' || ct === 'newage' || ct === 'startup';
    if (fam === 'tech') return productish ? 'modern' : 'standard';
    if (fam === 'business') return 'business';
    if (ct === 'bigtech' || ct === 'newage') return 'modern';
    return 'standard';
  }

  function styleDef(id) {
    if (!D || !id) return null;
    for (let i = 0; i < D.styles.length; i++) if (D.styles[i].id === id) return D.styles[i];
    return null;
  }

  function currentStyle() {
    if (!D) return '';
    const pick = state.target.style;
    if (pick === 'original') return '';
    if (pick && styleDef(pick)) return pick;
    return autoStyle();
  }

  /* ---------- resume HTML ---------- */

  function buildParts(s, role, st) {
    const parts = { edu: '', exp: '', proj: '', skills: '', cert: '', ach: '' };
    let html = '';

    if (s.includeEdu && (s.education || []).some(function (e) { return e.degree || e.school; })) {
      html += '<div class="rb-sec-title">Education</div>';
      s.education.forEach(function (e) {
        if (!e.degree && !e.school) return;
        const leftParts = [];
        if (e.degree) leftParts.push(escapeHtml(e.degree));
        if (e.school) leftParts.push(escapeHtml(e.school));
        if (e.score) leftParts.push('with ' + (st ? '<span class="rb-score">' + escapeHtml(e.score) + '</span>' : escapeHtml(e.score)));
        html += '<div class="rb-row"><span>' + leftParts.join(', ') + '</span><span class="rb-date">' + escapeHtml(e.years || '') + '</span></div>';
      });
    }
    parts.edu = html; html = '';

    if (s.includeExp && (s.experience || []).some(function (e) { return e.role || e.org; })) {
      html += '<div class="rb-sec-title">Professional Experience</div>';
      s.experience.forEach(function (e) {
        if (!e.role && !e.org) return;
        html += '<div class="rb-row"><span class="rb-job-title">' + escapeHtml(e.role || '') + '</span><span class="rb-date">' + escapeHtml(e.period || '') + '</span></div>';
        if (e.org) html += '<div class="rb-sub">' + escapeHtml(e.org) + '</div>';
        if (e.skillsUsed) html += '<div class="rb-skills-used">Skills Used: ' + escapeHtml(e.skillsUsed) + '</div>';
        html += bulletsHtml(e.bullets);
      });
    }
    parts.exp = html; html = '';

    if (s.includeProj && (s.projects || []).some(function (p) { return p.name; })) {
      html += '<div class="rb-sec-title">Projects</div>';
      s.projects.forEach(function (p) {
        if (!p.name) return;
        html += '<div class="rb-row"><span class="rb-job-title">' + escapeHtml(p.name) + '</span><span class="rb-date">' + escapeHtml(p.period || '') + '</span></div>';
        if (p.role) html += '<div class="rb-sub">' + escapeHtml(p.role) + '</div>';
        if (p.link) html += '<div class="rb-meta">Link — ' + linkOrText(p.link, p.link) + '</div>';
        if (p.team) html += '<div class="rb-meta">Team Size: ' + escapeHtml(p.team) + '</div>';
        if (p.tech) html += '<div class="rb-meta">Technologies Used — ' + escapeHtml(p.tech) + '</div>';
        html += bulletsHtml(p.bullets);
      });
    }
    parts.proj = html; html = '';

    if (s.includeSkills) {
      const labels = role ? role.labels : DEFAULT_RESUME_LABELS;
      const skillLines = [
        [labels[0], s.skillsFs],
        [labels[1], s.skillsLang],
        [labels[2], s.skillsCore],
        [labels[3], s.skillsTools],
        [labels[4], s.skillsSoft]
      ].filter(function (x) { return x[1] && String(x[1]).trim(); });
      if (skillLines.length) {
        html += '<div class="rb-sec-title">Skills</div>';
        skillLines.forEach(function (x) {
          html += '<p class="rb-skills-line"><b>' + escapeHtml(x[0]) + ':</b> ' + escapeHtml(x[1]) + '</p>';
        });
      }
    }
    parts.skills = html; html = '';

    if (s.includeCert && (s.certifications || []).some(function (c) { return c.text; })) {
      html += '<div class="rb-sec-title">Certifications</div><ul class="rb-bullets">';
      s.certifications.forEach(function (c) {
        if (!c.text) return;
        html += '<li>' + escapeHtml(c.text) + (c.link ? ' — ' + linkOrText(c.link, 'Link') : '') + '</li>';
      });
      html += '</ul>';
    }
    parts.cert = html; html = '';

    if (s.includeAch && (s.achievements || []).some(function (a) { return a.text; })) {
      html += '<div class="rb-sec-title">Achievements</div><ul class="rb-bullets">';
      s.achievements.forEach(function (a) {
        if (!a.text) return;
        html += '<li>' + escapeHtml(a.text) + (a.link ? ' — ' + linkOrText(a.link, 'Link') : '') + '</li>';
      });
      html += '</ul>';
    }
    parts.ach = html;
    return parts;
  }

  // sample resume for the chosen position (shown only while the form is empty; the download needs a real name)
  function demoForRole(role) {
    const d = demoState();
    const sm = role.sample;
    const fresher = state.target.level === 'fresher';
    const yrs = fresher ? ['2021-2025', '2020-2021', '2018-2019'] : ['2023-2027', '2022-2023', '2020-2021'];
    d.education = [
      { degree: sm.degree, school: 'XYZ University', score: sm.score, years: yrs[0] },
      { degree: 'Intermediate, CBSE Board', school: 'ABC School, Mathura', score: '94%', years: yrs[1] },
      { degree: 'High School, CBSE Board', school: 'ABC School, Mathura', score: '96%', years: yrs[2] }
    ];
    d.experience = sm.exp.map(function (x) {
      return { role: x.role, org: x.org, period: x.period, skillsUsed: x.skills, bullets: x.bullets.join('\n') };
    });
    d.projects = sm.proj.map(function (x) {
      return { name: x.name, role: x.role, period: x.period, link: x.link, team: x.team, tech: x.tech, bullets: x.bullets.join('\n') };
    });
    d.skillsFs = sm.skills[0]; d.skillsLang = sm.skills[1]; d.skillsCore = sm.skills[2]; d.skillsTools = sm.skills[3]; d.skillsSoft = sm.skills[4];
    d.certifications = sm.certs.map(function (x) { return { text: x, link: '' }; });
    d.achievements = sm.ach.map(function (x) { return { text: x, link: '' }; });
    if (role.family !== 'tech') { d.leetcode = ''; d.github = ''; } else if (role.id === 'qa') { d.leetcode = ''; }
    d.summary = summaryFor(role, d.education[0], [d.skillsFs, d.skillsLang]);
    return d;
  }

  function summaryText(s) {
    return String(s.summary || '').replace(/\s+/g, ' ').trim();
  }

  function buildResumeHtml() {
    const isDemo = !(state.fullName || state.email);
    const picked = currentRole();
    const sampleRole = isDemo && picked && picked.sample ? picked : null;
    const s = isDemo ? (sampleRole ? demoForRole(sampleRole) : demoState()) : state;
    const name = (s.fullName || '').trim();
    if (!name && !s.email) {
      return '<div class="rb-a4"><div class="rb-empty">Start typing on the left — your resume appears here live.</div></div>';
    }
    // the sample follows the chosen position too (layout, labels, look); with no position it is the plain Adam Deo sample
    const role = isDemo ? sampleRole : picked;
    const st = currentStyle();
    const contactParts = [s.email, s.phone, s.location].filter(Boolean).map(escapeHtml);
    const linkParts = [];
    if (s.portfolio) linkParts.push(st === 'design' ? '<span class="rb-port">' + linkOrText(s.portfolio, 'Portfolio') + '</span>' : linkOrText(s.portfolio, 'Portfolio'));
    if (s.linkedin) linkParts.push(linkOrText(s.linkedin, 'LinkedIn'));
    if (s.leetcode) linkParts.push(linkOrText(s.leetcode, 'LeetCode'));
    if (s.github) linkParts.push(linkOrText(s.github, 'GitHub'));

    let html = '<div class="rb-a4' + (st ? ' rbs-' + st : '') + '">';
    html += '<h1 class="rb-name">' + escapeHtml(name || 'Your Name') + '</h1>';
    if (contactParts.length) html += '<p class="rb-contact">' + contactParts.join('  |  ') + '</p>';
    if (linkParts.length) html += '<p class="rb-links">' + linkParts.join('  |  ') + '</p>';

    const sum = summaryText(s);
    if (sum) {
      const def = styleDef(st);
      html += '<div class="rb-sec-title">' + escapeHtml(def ? def.summaryLabel : 'Summary') + '</div><p class="rb-summary">' + escapeHtml(sum) + '</p>';
    }

    const parts = buildParts(s, role, st);
    const order = role ? role.order : DEFAULT_ORDER;
    order.forEach(function (k) { html += parts[k] || ''; });

    html += '</div>';
    return html;
  }

  // sections that still contain the "___" placeholders from the starter templates
  function sectionsWithBlanks() {
    const names = { edu: 'Education', exp: 'Experience', proj: 'Projects', skills: 'Skills', cert: 'Certifications', ach: 'Achievements' };
    const parts = buildParts(state, currentRole(), currentStyle());
    const out = [];
    if (summaryText(state).indexOf('___') >= 0) out.push('Summary');
    DEFAULT_ORDER.forEach(function (k) {
      if (parts[k].indexOf('___') >= 0) out.push(names[k]);
    });
    return out;
  }

  function updateLive() {
    const live = $('#rb-live-preview');
    if (live) live.innerHTML = buildResumeHtml();
    const printRoot = $('#rb-print-root');
    if (printRoot) printRoot.innerHTML = buildResumeHtml();
    renderReport();
    updateDemoNote();
  }

  /* ---------- form binding ---------- */

  const bindings = [];

  function bind(id, key) {
    const el = document.getElementById(id);
    if (!el) return;
    el.value = state[key] || '';
    bindings.push({ el: el, key: key, toggle: false });
    el.addEventListener('input', function () {
      state[key] = el.value; save(); updateLive();
    });
  }

  function bindToggle(id, key) {
    const el = document.getElementById(id);
    if (!el) return;
    el.checked = !!state[key];
    bindings.push({ el: el, key: key, toggle: true });
    el.addEventListener('change', function () {
      state[key] = el.checked; save(); updateLive();
    });
  }

  function refreshBindings() {
    bindings.forEach(function (b) {
      if (b.toggle) b.el.checked = !!state[b.key];
      else b.el.value = state[b.key] || '';
    });
  }

  function entryCard(title, fields, onRemove) {
    const box = document.createElement('div');
    box.className = 'rb-entry';
    const head = document.createElement('div');
    head.className = 'rb-entry-head';
    const strong = document.createElement('strong');
    strong.textContent = title;
    const rm = document.createElement('button');
    rm.type = 'button';
    rm.className = 'btn o rb-rm';
    rm.textContent = 'Remove';
    rm.addEventListener('click', onRemove);
    head.appendChild(strong);
    head.appendChild(rm);
    box.appendChild(head);
    fields.forEach(function (f) {
      const field = document.createElement('div');
      field.className = 'rb-field';
      const lab = document.createElement('label');
      lab.textContent = f.label;
      let input;
      if (f.multiline) {
        input = document.createElement('textarea');
        input.rows = 3;
        input.placeholder = f.placeholder || 'One point per line';
      } else {
        input = document.createElement('input');
        if (f.type) input.type = f.type;
        if (f.placeholder) input.placeholder = f.placeholder;
      }
      input.value = f.value || '';
      input.addEventListener('input', function () {
        f.onChange(input.value); save(); updateLive();
      });
      field.appendChild(lab);
      field.appendChild(input);
      box.appendChild(field);
    });
    return box;
  }

  function renderEdu() {
    const list = $('#edu-list');
    if (!list) return;
    list.textContent = '';
    (state.education || []).forEach(function (ed, i) {
      list.appendChild(entryCard('Education ' + (i + 1), [
        { label: 'Degree / course', value: ed.degree, placeholder: 'B.Tech in CSE', onChange: function (v) { ed.degree = v; } },
        { label: 'School / college', value: ed.school, placeholder: 'University name', onChange: function (v) { ed.school = v; } },
        { label: 'Score / CPI', value: ed.score, placeholder: '9.4 CPI or 95%', onChange: function (v) { ed.score = v; } },
        { label: 'Years', value: ed.years, placeholder: '2020-2024', onChange: function (v) { ed.years = v; } }
      ], function () { state.education.splice(i, 1); save(); renderEdu(); updateLive(); }));
    });
  }

  function renderExp() {
    const list = $('#exp-list');
    if (!list) return;
    list.textContent = '';
    (state.experience || []).forEach(function (ex, i) {
      list.appendChild(entryCard('Experience ' + (i + 1), [
        { label: 'Role / title', value: ex.role, placeholder: 'Internship title', onChange: function (v) { ex.role = v; } },
        { label: 'Organisation / subtitle', value: ex.org, placeholder: 'Company or project', onChange: function (v) { ex.org = v; } },
        { label: 'Period', value: ex.period, placeholder: 'Jan 2023 - May 2023', onChange: function (v) { ex.period = v; } },
        { label: 'Skills Used', value: ex.skillsUsed, placeholder: 'Java, Python, DSA', onChange: function (v) { ex.skillsUsed = v; } },
        { label: 'Points (one per line)', value: ex.bullets, multiline: true, placeholder: 'What you built…', onChange: function (v) { ex.bullets = v; } }
      ], function () { state.experience.splice(i, 1); save(); renderExp(); updateLive(); }));
    });
  }

  function renderProj() {
    const list = $('#proj-list');
    if (!list) return;
    list.textContent = '';
    (state.projects || []).forEach(function (pr, i) {
      list.appendChild(entryCard('Project ' + (i + 1), [
        { label: 'Project name', value: pr.name, placeholder: 'Project name', onChange: function (v) { pr.name = v; } },
        { label: 'Your role', value: pr.role, placeholder: 'Full Stack Developer', onChange: function (v) { pr.role = v; } },
        { label: 'Period', value: pr.period, placeholder: 'Aug 2023 - Dec 2023', onChange: function (v) { pr.period = v; } },
        { label: 'Link', value: pr.link, type: 'url', placeholder: 'https://…', onChange: function (v) { pr.link = v; } },
        { label: 'Team Size', value: pr.team, placeholder: '4 or Individual', onChange: function (v) { pr.team = v; } },
        { label: 'Technologies', value: pr.tech, placeholder: 'React, Node, MongoDB', onChange: function (v) { pr.tech = v; } },
        { label: 'Points (one per line)', value: pr.bullets, multiline: true, onChange: function (v) { pr.bullets = v; } }
      ], function () { state.projects.splice(i, 1); save(); renderProj(); updateLive(); }));
    });
  }

  function renderCert() {
    const list = $('#cert-list');
    if (!list) return;
    list.textContent = '';
    (state.certifications || []).forEach(function (c, i) {
      list.appendChild(entryCard('Certification ' + (i + 1), [
        { label: 'Description', value: c.text, placeholder: 'Certification name', onChange: function (v) { c.text = v; } },
        { label: 'Link (optional)', value: c.link, type: 'url', onChange: function (v) { c.link = v; } }
      ], function () { state.certifications.splice(i, 1); save(); renderCert(); updateLive(); }));
    });
  }

  function renderAch() {
    const list = $('#ach-list');
    if (!list) return;
    list.textContent = '';
    (state.achievements || []).forEach(function (a, i) {
      list.appendChild(entryCard('Achievement ' + (i + 1), [
        { label: 'Description', value: a.text, placeholder: 'Achievement', onChange: function (v) { a.text = v; } },
        { label: 'Link (optional)', value: a.link, type: 'url', onChange: function (v) { a.link = v; } }
      ], function () { state.achievements.splice(i, 1); save(); renderAch(); updateLive(); }));
    });
  }

  /* ---------- skills: role labels + one-click suggestions ---------- */

  const origLabels = [];
  const origPlaceholders = [];
  SKILL_SLOTS.forEach(function (slot, i) {
    const inp = document.getElementById(slot.input);
    const lab = inp ? document.querySelector('label[for="' + slot.input + '"]') : null;
    origLabels[i] = lab ? lab.textContent : '';
    origPlaceholders[i] = inp ? inp.placeholder : '';
  });

  function splitList(v) {
    return String(v || '').replace(/\.\s*$/, '').split(/[,;]+/)
      .map(function (x) { return x.trim(); }).filter(Boolean);
  }

  function hasItem(list, name) {
    const n = name.toLowerCase();
    return list.some(function (x) { return x.toLowerCase() === n; });
  }

  function toggleSkill(slotIdx, name) {
    const slot = SKILL_SLOTS[slotIdx];
    let list = splitList(state[slot.key]);
    if (hasItem(list, name)) {
      const n = name.toLowerCase();
      list = list.filter(function (x) { return x.toLowerCase() !== n; });
    } else {
      list.push(name);
    }
    state[slot.key] = list.join(', ');
    const inp = document.getElementById(slot.input);
    if (inp) inp.value = state[slot.key];
    save(); renderChips(); updateLive();
  }

  function renderChips() {
    const role = currentRole();
    const hint = $('#skills-hint');
    if (hint) hint.hidden = !role;
    SKILL_SLOTS.forEach(function (slot, i) {
      const box = document.getElementById(slot.chips);
      const inp = document.getElementById(slot.input);
      const lab = document.querySelector('label[for="' + slot.input + '"]');
      if (lab) lab.textContent = role ? role.labels[i] : origLabels[i];
      if (inp) {
        inp.placeholder = (role && role.chips[i].length)
          ? 'e.g. ' + role.chips[i].slice(0, 4).join(', ')
          : origPlaceholders[i];
      }
      if (!box) return;
      box.textContent = '';
      box.hidden = !role || !role.chips[i].length;
      if (!role) return;
      const list = splitList(state[slot.key]);
      role.chips[i].forEach(function (name) {
        const on = hasItem(list, name);
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'rb-chip' + (on ? ' is-on' : '');
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        b.textContent = (on ? '✓ ' : '+ ') + name;
        b.addEventListener('click', function () { toggleSkill(i, name); });
        box.appendChild(b);
      });
    });
  }

  /* ---------- summary draft ---------- */

  function joinList(items) {
    if (items.length <= 1) return items.join('');
    return items.slice(0, -1).join(', ') + ' and ' + items[items.length - 1];
  }

  // opening sentence (who, what for, which company) + the position's body text with the person's own skills
  function summaryFor(role, ed, skillLists) {
    const t = state.target;
    const intern = t.level !== 'fresher';
    const degree = String((ed && ed.degree) || '').trim();
    const school = String((ed && ed.school) || '').trim();
    let who = degree ? degree + (intern ? ' student' : ' graduate') : (intern ? 'Motivated student' : 'Motivated fresher');
    if (school) who += ' at ' + school;
    const title = roleTitle(role);
    const thing = title ? title + (intern ? ' internship' : ' role') : (intern ? 'internship' : 'full-time role');
    const art = /^(hr\b|[aeio])/i.test(thing) ? 'an' : 'a';
    const company = String(t.company || '').trim();
    const opening = who + ', looking for ' + art + ' ' + thing + (company ? ' at ' + company : '') + '.';
    // skills already written: tools / languages first, then the first box
    const used = [];
    [1, 0].forEach(function (idx) {
      splitList(skillLists[idx]).forEach(function (x) {
        if (used.length < 4 && !hasItem(used, x)) used.push(x);
      });
    });
    const using = used.length ? ' using ' + joinList(used) : '';
    return opening + ' ' + role.summary.replace('{using}', using);
  }

  function draftSummary() {
    const role = currentRole();
    if (!role) return '';
    return summaryFor(role, (state.education || [])[0] || {}, [state[SKILL_SLOTS[0].key], state[SKILL_SLOTS[1].key]]);
  }

  /* ---------- JD keyword match (runs only in this browser) ---------- */

  // words that are also normal English: only count them when written with a capital letter
  const CASE_FORMS = { react: 1, excel: 1, tally: 1, notion: 1, zoom: 1, buffer: 1, indeed: 1, c: 1, r: 1 };

  function isWordCh(ch) { return !!ch && /[a-z0-9]/i.test(ch); }

  function findForm(low, orig, form) {
    const cs = Object.prototype.hasOwnProperty.call(CASE_FORMS, form);
    const hay = cs ? orig : low;
    const variants = cs ? [form.charAt(0).toUpperCase() + form.slice(1), form.toUpperCase()] : [form];
    for (let k = 0; k < variants.length; k++) {
      const v = variants[k];
      let from = 0;
      for (;;) {
        const i = hay.indexOf(v, from);
        if (i < 0) break;
        from = i + 1;
        const b = hay.charAt(i - 1);
        const e = hay.charAt(i + v.length);
        const e2 = hay.charAt(i + v.length + 1);
        if (v.length === 1) {
          // lone letters such as C and R: only when they stand alone ("C, C++" yes, "R&D" no)
          if ((b && !/[\s,\/(:]/.test(b)) || (e && !/[\s,\/);:.]/.test(e))) continue;
          return true;
        }
        if (isWordCh(b)) continue;
        if (isWordCh(e)) {
          if (!(e === 's' && v.length >= 4 && !isWordCh(e2))) continue;
        } else if (/[a-z0-9]/i.test(v.charAt(v.length - 1)) && (e === '+' || e === '#')) {
          continue;
        }
        return true;
      }
    }
    return false;
  }

  let vocabCache = {};

  // list of { name, slot, forms[] } for the chosen role (or for all roles when none is chosen)
  function vocabulary() {
    const role = currentRole();
    const key = role && role.id !== 'other' ? role.id : 'all';
    if (vocabCache[key]) return vocabCache[key];
    const seen = {};
    const out = [];
    function add(name, slot) {
      const low = name.toLowerCase();
      if (seen[low]) return;
      seen[low] = true;
      const forms = [low].concat(D.aliases[name] || []);
      out.push({ name: name, slot: slot, forms: forms });
    }
    const roles = key === 'all' ? D.roles : [role];
    roles.forEach(function (r) {
      r.chips.forEach(function (list, i) { list.forEach(function (n) { add(n, i); }); });
      (r.extra || []).forEach(function (n) { add(n, 2); });
    });
    D.general.forEach(function (n) { add(n, 4); });
    vocabCache[key] = out;
    return out;
  }

  function resumeText() {
    const s = state;
    const t = [];
    t.push(summaryText(s));
    if (s.includeEdu) (s.education || []).forEach(function (e) { t.push(e.degree, e.school); });
    if (s.includeExp) (s.experience || []).forEach(function (e) { t.push(e.role, e.org, e.skillsUsed, e.bullets); });
    if (s.includeProj) (s.projects || []).forEach(function (p) { t.push(p.name, p.role, p.tech, p.bullets); });
    if (s.includeSkills) SKILL_SLOTS.forEach(function (sl) { t.push(s[sl.key]); });
    if (s.includeCert) (s.certifications || []).forEach(function (c) { t.push(c.text); });
    if (s.includeAch) (s.achievements || []).forEach(function (a) { t.push(a.text); });
    return t.filter(Boolean).join('\n');
  }

  function hasAny(text, forms) {
    const low = text.toLowerCase();
    for (let i = 0; i < forms.length; i++) {
      if (findForm(low, text, forms[i])) return true;
    }
    return false;
  }

  function kwChip(label, cls, onClick) {
    const el = document.createElement(onClick ? 'button' : 'span');
    el.className = 'rb-kw ' + cls;
    el.textContent = label;
    if (onClick) { el.type = 'button'; el.addEventListener('click', onClick); }
    return el;
  }

  function renderReport() {
    const box = $('#jd-report');
    if (!box || !D) return;
    const jd = String(state.target.jd || '').trim();
    box.textContent = '';
    if (jd.length < 20) { box.hidden = true; return; }
    box.hidden = false;
    const mine = resumeText();
    const matched = [];
    const missing = [];
    vocabulary().forEach(function (term) {
      if (!hasAny(jd, term.forms)) return;
      (hasAny(mine, term.forms) ? matched : missing).push(term);
    });
    const total = matched.length + missing.length;
    const h = document.createElement('h3');
    h.className = 'rb-sub-h';
    h.textContent = 'Job description check';
    box.appendChild(h);
    if (!total) {
      const p = document.createElement('p');
      p.className = 'rb-hint';
      p.textContent = 'No common skill keywords found in this text. Paste the full job description for a better check.';
      box.appendChild(p);
      return;
    }
    const pct = Math.round(matched.length / total * 100);
    const score = document.createElement('p');
    score.className = 'rb-report-score';
    const strong = document.createElement('strong');
    strong.textContent = pct + '% keyword match';
    score.appendChild(strong);
    score.appendChild(document.createTextNode(' · ' + matched.length + ' of ' + total + ' keywords from the job description are in your resume.'));
    box.appendChild(score);
    if (matched.length) {
      const l = document.createElement('p');
      l.className = 'rb-kw-label';
      l.textContent = 'In your resume';
      box.appendChild(l);
      const row = document.createElement('div');
      row.className = 'rb-kw-row';
      matched.forEach(function (t) { row.appendChild(kwChip('✓ ' + t.name, 'is-ok')); });
      box.appendChild(row);
    }
    if (missing.length) {
      const l = document.createElement('p');
      l.className = 'rb-kw-label';
      l.textContent = 'In the job description, not in your resume';
      box.appendChild(l);
      const row = document.createElement('div');
      row.className = 'rb-kw-row';
      missing.slice(0, 24).forEach(function (t) {
        row.appendChild(kwChip('+ ' + t.name, 'is-miss', function () { toggleSkill(slotFor(t), t.name); }));
      });
      box.appendChild(row);
      const n = document.createElement('p');
      n.className = 'rb-hint';
      n.textContent = 'Tap a keyword to add it to Skills. Add only skills you really have. It also helps to use the word in a project or internship point.';
      box.appendChild(n);
    }
  }

  // which skill box a keyword belongs in
  function slotFor(term) {
    const role = currentRole();
    if (role) {
      for (let i = 0; i < 5; i++) if (hasItem(role.chips[i], term.name)) return i;
    }
    return term.slot;
  }

  /* ---------- target job card ---------- */

  function matchCompany(raw) {
    const low = String(raw || '').trim().toLowerCase();
    if (!low || !D) return null;
    const alias = D.companyAliases[low];
    for (let i = 0; i < D.companies.length; i++) {
      const c = D.companies[i];
      if (c.n.toLowerCase() === low || (alias && c.n === alias)) return c;
    }
    return null;
  }

  function fillSelect(sel, items, firstLabel) {
    sel.textContent = '';
    if (firstLabel != null) {
      const o = document.createElement('option');
      o.value = ''; o.textContent = firstLabel;
      sel.appendChild(o);
    }
    items.forEach(function (it) {
      const o = document.createElement('option');
      o.value = it.v; o.textContent = it.t;
      sel.appendChild(o);
    });
  }

  function renderTips() {
    const box = $('#rb-tips');
    if (!box || !D) return;
    box.textContent = '';
    const t = state.target;
    const role = currentRole();
    const type = D.companyTypes[t.companyType];
    const tips = [];
    if (type) type.tips.forEach(function (x) { tips.push(x); });
    if (role) role.tips.forEach(function (x) { tips.push(x); });
    if (!tips.length) { box.hidden = true; return; }
    box.hidden = false;
    const h = document.createElement('h3');
    h.className = 'rb-sub-h';
    h.textContent = 'Tips for this application';
    box.appendChild(h);
    const ul = document.createElement('ul');
    tips.forEach(function (x) {
      const li = document.createElement('li');
      li.textContent = x;
      ul.appendChild(li);
    });
    box.appendChild(ul);
    const note = document.createElement('p');
    note.className = 'rb-hint';
    note.textContent = 'These are general tips for this kind of company and role. We do not know any company\u2019s private hiring rules.';
    box.appendChild(note);
  }

  function renderStyleNote() {
    const note = $('#t-style-note');
    if (!note || !D) return;
    const id = currentStyle();
    const def = styleDef(id);
    if (def) note.textContent = def.name.split(' (')[0] + ': ' + def.desc;
    else if (state.target.style === 'original') note.textContent = 'Original look: Times-style font, navy headings.';
    else note.textContent = 'Pick a company or a position and the look follows. Until then you get the original look.';
  }

  function updateDemoNote() {
    const note = $('#t-demo-note');
    if (!note) return;
    const role = currentRole();
    const sample = !!(role && role.sample && !(state.fullName || state.email));
    note.hidden = !sample;
    if (sample) note.textContent = 'This is a sample resume for ' + role.name + '. It turns into your own resume as soon as you type your name or email.';
    const hint = $('#rb-preview-hint');
    if (hint) hint.textContent = sample ? 'Sample for ' + (role.title || 'this position') : 'Demo until you type';
  }

  function applyRoleUi() {
    const role = currentRole();
    const otherWrap = $('#t-role-other-wrap');
    if (otherWrap) otherWrap.hidden = !(role && role.id === 'other');
    const draft = $('#btn-sum-draft');
    if (draft) draft.hidden = !role;
    ['proj', 'exp'].forEach(function (k) {
      const box = document.getElementById(k + '-starter');
      if (box) box.hidden = !role;
    });
    renderChips();
    renderTips();
    renderStyleNote();
    updateDemoNote();
  }

  function fillTarget() {
    const t = state.target;
    const set = function (id, v) { const el = document.getElementById(id); if (el) el.value = v || ''; };
    set('t-company', t.company);
    set('t-ctype', t.companyType);
    set('t-role', t.role);
    set('t-role-other', t.roleOther);
    set('t-level', t.level);
    set('t-style', t.style);
    set('t-jd', t.jd);
    const m = matchCompany(t.company);
    const hint = $('#t-company-hint');
    if (hint) hint.textContent = m ? 'Recognised: ' + m.n + ' (' + D.companyTypes[m.t].label + ')' : '';
  }

  function initTarget() {
    const card = $('#rb-target');
    if (!card) return;
    if (!D) { card.hidden = true; return; }

    const dl = $('#t-company-list');
    if (dl) {
      D.companies.forEach(function (c) {
        const o = document.createElement('option');
        o.value = c.n;
        dl.appendChild(o);
      });
    }
    const types = Object.keys(D.companyTypes).map(function (k) { return { v: k, t: D.companyTypes[k].label }; });
    fillSelect($('#t-ctype'), types, 'Choose type…');
    fillSelect($('#t-role'), D.roles.map(function (r) { return { v: r.id, t: r.name }; }), 'Select position…');
    fillSelect($('#t-level'), D.levels.map(function (l) { return { v: l.id, t: l.label }; }), null);
    fillSelect($('#t-style'), D.styles.map(function (x) { return { v: x.id, t: x.name }; }).concat([{ v: 'original', t: 'Original look (as before)' }]), 'Auto: matches company and position');
    fillTarget();

    const t = state.target;
    $('#t-company').addEventListener('input', function () {
      t.company = this.value;
      const m = matchCompany(t.company);
      const hint = $('#t-company-hint');
      if (m) {
        t.companyType = m.t;
        $('#t-ctype').value = m.t;
        if (hint) hint.textContent = 'Recognised: ' + m.n + ' (' + D.companyTypes[m.t].label + ')';
      } else if (hint) {
        hint.textContent = '';
      }
      save(); renderTips(); renderStyleNote(); updateLive();
    });
    $('#t-ctype').addEventListener('change', function () { t.companyType = this.value; save(); renderTips(); renderStyleNote(); updateLive(); });
    $('#t-style').addEventListener('change', function () { t.style = this.value; save(); renderStyleNote(); updateLive(); });
    $('#t-role').addEventListener('change', function () {
      t.role = this.value; save(); applyRoleUi(); updateLive();
    });
    $('#t-role-other').addEventListener('input', function () { t.roleOther = this.value; save(); });
    $('#t-level').addEventListener('change', function () { t.level = this.value; save(); updateLive(); });
    $('#t-jd').addEventListener('input', function () { t.jd = this.value; save(); renderReport(); });
  }

  /* ---------- starter project / internship ---------- */

  function isBlankEntry(e, keys) {
    return keys.every(function (k) { return !String(e[k] || '').trim(); });
  }

  function addStarter(kind) {
    const role = currentRole();
    if (!role) return;
    if (kind === 'proj') {
      const p = role.project;
      const entry = { name: p.name, role: p.role, period: '', link: '', tech: p.tech, team: '', bullets: p.bullets.join('\n') };
      const list = state.projects;
      if (list.length === 1 && isBlankEntry(list[0], ['name', 'role', 'period', 'link', 'tech', 'team', 'bullets'])) list[0] = entry;
      else list.push(entry);
      state.includeProj = true;
      refreshBindings();
      renderProj();
    } else {
      const x = role.intern;
      const entry = { role: x.role, org: x.org, period: '', skillsUsed: x.skills, bullets: x.bullets.join('\n') };
      const list = state.experience;
      if (list.length === 1 && isBlankEntry(list[0], ['role', 'org', 'period', 'skillsUsed', 'bullets'])) list[0] = entry;
      else list.push(entry);
      state.includeExp = true;
      refreshBindings();
      renderExp();
    }
    save(); updateLive();
    setStatus('Template added. Replace every ___ with your own real details. Delete what is not true for you.');
  }

  /* ---------- saved versions (this browser only) ---------- */

  function readVersions() {
    try {
      const v = JSON.parse(localStorage.getItem(VERSIONS) || '[]');
      return Array.isArray(v) ? v.filter(function (x) { return x && x.id && x.data; }) : [];
    } catch (e) { return []; }
  }

  function writeVersions(list) {
    try { localStorage.setItem(VERSIONS, JSON.stringify(list)); return true; } catch (e) { return false; }
  }

  function versionLabel() {
    const typed = ($('#ver-name') && $('#ver-name').value || '').trim();
    if (typed) return typed.slice(0, 60);
    const role = currentRole();
    const bits = [String(state.target.company || '').trim(), roleTitle(role)].filter(Boolean);
    return (bits.length ? bits.join(' – ') : 'Resume') + ' · ' + new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  }

  function renderVersions() {
    const ul = $('#ver-list');
    if (!ul) return;
    ul.textContent = '';
    const list = readVersions();
    if (!list.length) {
      const li = document.createElement('li');
      li.className = 'rb-hint';
      li.textContent = 'No saved versions yet.';
      ul.appendChild(li);
      return;
    }
    list.forEach(function (v) {
      const li = document.createElement('li');
      li.className = 'rb-ver-row';
      const name = document.createElement('span');
      name.className = 'rb-ver-name';
      name.textContent = v.label || 'Resume';
      const load = document.createElement('button');
      load.type = 'button'; load.className = 'btn o rb-rm'; load.textContent = 'Open';
      load.addEventListener('click', function () { loadVersion(v.id); });
      const del = document.createElement('button');
      del.type = 'button'; del.className = 'btn o rb-rm'; del.textContent = 'Delete';
      del.addEventListener('click', function () {
        if (!confirm('Delete the saved version "' + (v.label || 'Resume') + '"?')) return;
        writeVersions(readVersions().filter(function (x) { return x.id !== v.id; }));
        renderVersions();
      });
      li.appendChild(name); li.appendChild(load); li.appendChild(del);
      ul.appendChild(li);
    });
  }

  function saveVersion() {
    if (!(state.fullName || '').trim() && !(state.email || '').trim()) {
      setStatus('Add your name or email first, then save this version.', true);
      return;
    }
    const list = readVersions();
    if (list.length >= MAX_VERSIONS) {
      setStatus('You already have ' + MAX_VERSIONS + ' saved versions. Delete one first.', true);
      return;
    }
    list.push({ id: String(Date.now()) + Math.random().toString(36).slice(2, 6), label: versionLabel(), savedAt: Date.now(), data: JSON.parse(JSON.stringify(state)) });
    if (!writeVersions(list)) {
      setStatus('Could not save: browser storage is full or blocked.', true);
      return;
    }
    if ($('#ver-name')) $('#ver-name').value = '';
    renderVersions();
    setStatus('Version saved in this browser.');
  }

  function loadVersion(id) {
    const v = readVersions().filter(function (x) { return x.id === id; })[0];
    if (!v) return;
    if (!confirm('Open "' + (v.label || 'Resume') + '"? What is on screen now will be replaced (save it first if you want to keep it).')) return;
    const fresh = Object.assign(emptyState(), JSON.parse(JSON.stringify(v.data)));
    Object.keys(state).forEach(function (k) { delete state[k]; });
    Object.assign(state, fresh);
    normalize();
    save();
    refreshAll();
    setStatus('Opened "' + (v.label || 'Resume') + '".');
  }

  function refreshAll() {
    refreshBindings();
    renderEdu(); renderExp(); renderProj(); renderCert(); renderAch();
    if (D) fillTarget();
    applyRoleUi();
    updateLive();
  }

  /* ---------- PDF ---------- */

  function pdfName() {
    const role = currentRole();
    const company = String(state.target.company || '').trim();
    const roleName = roleTitle(role);
    if (!company && !roleName) return '';
    const safe = function (x) {
      return String(x || '').trim().replace(/[^A-Za-z0-9\u00C0-\uFFFF]+/g, '_').replace(/^_+|_+$/g, '');
    };
    return [safe(state.fullName), safe(company), safe(roleName)].filter(Boolean).join('_');
  }

  function restoreTitle() {
    document.title = baseTitle;
    window.removeEventListener('afterprint', restoreTitle);
  }

  function downloadPdf() {
    if (!(state.fullName || '').trim() || !(state.email || '').trim()) {
      setStatus('Name and email are required to download.', true);
      return;
    }
    const blanks = sectionsWithBlanks();
    if (blanks.length) {
      setStatus('Replace every ___ with your own details before downloading (' + blanks.join(', ') + ').', true);
      return;
    }
    updateLive();
    // the browser uses the page title as the default PDF file name
    const file = pdfName();
    if (file) {
      document.title = file;
      window.addEventListener('afterprint', restoreTitle);
      setTimeout(restoreTitle, 120000);
    }
    setStatus('Opening print dialog — choose “Save as PDF”.');
    setTimeout(function () {
      let done = false;
      const go = function () { if (done) return; done = true; window.print(); };
      try {
        if (document.fonts && document.fonts.ready) { document.fonts.ready.then(go, go); setTimeout(go, 1500); } else go();
      } catch (e) { go(); }
    }, 150);
  }

  bind('f-name', 'fullName');
  bind('f-email', 'email');
  bind('f-phone', 'phone');
  bind('f-location', 'location');
  bind('f-portfolio', 'portfolio');
  bind('f-linkedin', 'linkedin');
  bind('f-github', 'github');
  bind('f-leetcode', 'leetcode');
  bind('f-summary', 'summary');
  bind('f-skills-fs', 'skillsFs');
  bind('f-skills-lang', 'skillsLang');
  bind('f-skills-core', 'skillsCore');
  bind('f-skills-tools', 'skillsTools');
  bind('f-skills-soft', 'skillsSoft');
  bindToggle('sec-edu', 'includeEdu');
  bindToggle('sec-exp', 'includeExp');
  bindToggle('sec-proj', 'includeProj');
  bindToggle('sec-skills', 'includeSkills');
  bindToggle('sec-cert', 'includeCert');
  bindToggle('sec-ach', 'includeAch');

  // typing in a skill box keeps the suggestion buttons (✓ / +) in step
  SKILL_SLOTS.forEach(function (slot) {
    const el = document.getElementById(slot.input);
    if (el) el.addEventListener('input', renderChips);
  });

  if ($('#btn-add-edu')) $('#btn-add-edu').addEventListener('click', function () {
    state.education.push({ degree: '', school: '', score: '', years: '' });
    save(); renderEdu(); updateLive();
  });
  if ($('#btn-add-exp')) $('#btn-add-exp').addEventListener('click', function () {
    state.experience.push({ role: '', org: '', period: '', skillsUsed: '', bullets: '' });
    save(); renderExp(); updateLive();
  });
  if ($('#btn-add-proj')) $('#btn-add-proj').addEventListener('click', function () {
    state.projects.push({ name: '', role: '', period: '', link: '', tech: '', team: '', bullets: '' });
    save(); renderProj(); updateLive();
  });
  if ($('#btn-add-cert')) $('#btn-add-cert').addEventListener('click', function () {
    state.certifications.push({ text: '', link: '' });
    save(); renderCert(); updateLive();
  });
  if ($('#btn-add-ach')) $('#btn-add-ach').addEventListener('click', function () {
    state.achievements.push({ text: '', link: '' });
    save(); renderAch(); updateLive();
  });

  if ($('#btn-starter-proj')) $('#btn-starter-proj').addEventListener('click', function () { addStarter('proj'); });
  if ($('#btn-starter-exp')) $('#btn-starter-exp').addEventListener('click', function () { addStarter('exp'); });
  if ($('#btn-sum-draft')) $('#btn-sum-draft').addEventListener('click', function () {
    const d = draftSummary();
    if (!d) return;
    if (summaryText(state) && !confirm('Replace your current summary with a new draft?')) return;
    state.summary = d;
    refreshBindings();
    save(); updateLive();
    setStatus('Draft written. Edit it so every line is true for you.');
  });
  if ($('#btn-ver-save')) $('#btn-ver-save').addEventListener('click', saveVersion);

  if ($('#btn-download')) $('#btn-download').addEventListener('click', downloadPdf);
  if ($('#btn-reset')) {
    $('#btn-reset').addEventListener('click', function () {
      if (!confirm('Clear all fields? Preview will show demo resume again.')) return;
      try { localStorage.removeItem(STORAGE); } catch (e) {}
      location.reload();
    });
  }

  const yr = $('#yr');
  if (yr) yr.textContent = new Date().getFullYear();

  initTarget();
  renderEdu();
  renderExp();
  renderProj();
  renderCert();
  renderAch();
  renderVersions();
  applyRoleUi();
  updateLive();
})();
