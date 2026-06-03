/* ============================================================
   11 SME OS — App Logic
   screens: Job Detail, Client Profile, Document Generator
   ============================================================ */

/* ─────────────────────────────────────────
   SCREEN 1 — STEP WIZARD
   ───────────────────────────────────────── */

const steps = [
  { label: 'Collect ID copy from client',            done: true,  date: '29 May 2026' },
  { label: 'Collect proof of address',               done: true,  date: '29 May 2026' },
  { label: 'Submit name reservation on CIPC',        done: true,  date: '30 May 2026' },
  { label: 'Await CIPC name approval (3–5 days)',    done: false, date: null },
  { label: 'Submit Pty registration & pay R175 fee', done: false, date: null }
];

function renderSteps() {
  const doneCount = steps.filter(s => s.done).length;

  document.getElementById('step-counter').textContent =
    doneCount + ' of ' + steps.length + ' done';

  document.getElementById('progress-fill').style.width =
    Math.round(doneCount / steps.length * 100) + '%';

  document.getElementById('steps-list').innerHTML = steps.map((s, i) => `
    <div class="step-row" onclick="toggleStep(${i})">
      <div class="step-check ${s.done ? 'done' : ''}">
        ${s.done ? '<i class="ti ti-check" style="font-size:12px"></i>' : ''}
      </div>
      <div style="flex:1">
        <div class="step-lbl ${s.done ? 'done' : ''}">${s.label}</div>
        ${s.date ? `<div class="step-date">${s.date}</div>` : ''}
      </div>
      <div class="step-num">${i + 1}/${steps.length}</div>
    </div>
  `).join('');
}

function toggleStep(i) {
  steps[i].done = !steps[i].done;

  if (steps[i].done) {
    const d = new Date();
    steps[i].date =
      d.getDate() + ' ' +
      d.toLocaleString('en-ZA', { month: 'short' }) + ' ' +
      d.getFullYear();
  } else {
    steps[i].date = null;
  }

  renderSteps();
}

/* ─────────────────────────────────────────
   WHATSAPP COPY
   ───────────────────────────────────────── */

function copyWA() {
  const msg =
    "Hi Siphamandla, your Pty registration is in progress — we've submitted " +
    "to CIPC and are awaiting confirmation. We'll update you within 3–5 " +
    "business days. — 11 SME Support";

  navigator.clipboard.writeText(msg).then(() => {
    const lbl = document.getElementById('wa-label');
    lbl.textContent = 'Copied!';
    setTimeout(() => {
      lbl.textContent = 'Copy Message to Clipboard';
    }, 2000);
  });
}

/* ─────────────────────────────────────────
   TAB SWITCHER
   ───────────────────────────────────────── */

function showTab(t) {
  const tabNames = ['jobs', 'client', 'docgen'];

  document.querySelectorAll('.tab').forEach((el, i) => {
    el.classList.toggle('active', tabNames[i] === t);
  });

  document.querySelectorAll('.screen').forEach(el => {
    el.classList.remove('active');
  });

  document.getElementById('screen-' + t).classList.add('active');
}

/* ─────────────────────────────────────────
   SCREEN 3 — DOCUMENT GENERATOR
   ───────────────────────────────────────── */

const templateTitles = {
  bbbee:   'B-BBEE Affidavit',
  profile: 'Company Profile',
  coida:   'COIDA Cover Letter',
  tender:  'Tender Cover Letter',
  jv:      'JV Agreement',
  good:    'Letter of Good Standing'
};

function selectTemplate(el, type) {
  document.querySelectorAll('.tmpl-row').forEach(r => r.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('gen-title').textContent = templateTitles[type];
  updatePreview();
}

function updatePreview() {
  const name     = document.getElementById('f-name')?.value     || '';
  const company  = document.getElementById('f-company')?.value  || '';
  const idNum    = document.getElementById('f-id')?.value       || '___________';
  const turnover = document.getElementById('f-turnover')?.value || '';
  const level    = document.getElementById('f-level')?.value    || '';
  const date     = document.getElementById('f-date')?.value     || '';

  const fmtDate = date
    ? new Date(date).toLocaleDateString('en-ZA', {
        day: 'numeric', month: 'long', year: 'numeric'
      })
    : '';

  document.getElementById('preview-box').textContent =
`B-BBEE AFFIDAVIT
════════════════════════════════════

I, ${name} (ID: ${idNum}),
the authorised representative of
${company}, hereby declare that:

1. The company is an Exempted Micro
   Enterprise (EME) with annual turnover
   not exceeding R${turnover}.

2. The company qualifies for automatic
   ${level.split('—')[0].trim()} B-BBEE recognition
   in terms of the B-BBEE Act
   (No. 53 of 2003).

3. This declaration is made in good faith
   and the information supplied is true
   and correct.

Signed: ___________________________

Date: ${fmtDate}

Commissioner of Oaths stamp below:
`;
}

/* ─────────────────────────────────────────
   INIT — runs when the page loads
   ───────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {
  renderSteps();
  updatePreview();
});
