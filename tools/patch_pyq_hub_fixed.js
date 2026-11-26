const fs = require('fs');

let content = fs.readFileSync('js/app.js', 'utf8');
const isCRLF = content.includes('\r\n');
const nl = isCRLF ? '\r\n' : '\n';

// 1. In route(h): Add 'pyq' route
const routeTarget = ["    if (page === 'settings') {", "      return renderSettings();", "    }"].join(nl);
const routeReplacement = [
  "    if (page === 'settings') {",
  "      return renderSettings();",
  "    }",
  "",
  "    if (page === 'pyq') {",
  "      return renderPYQHub(h[1]);",
  "    }"
].join(nl);

if (!content.includes(routeTarget)) {
  console.error("Failed to find routeTarget in js/app.js");
  process.exit(1);
}
content = content.replace(routeTarget, routeReplacement);

// 2. In renderDashboard(): Update the PYQ card href to '#/pyq' and description
const cardTarget = [
  '          <!-- Previous Year Questions Paper-1 Card -->',
  '          <a href="#/topic/arithmetic/pyq-paper-1" class="subject-select-card" id="card-subj-pyq-paper1" style="border-color: rgba(193, 18, 31, 0.4); background: linear-gradient(180deg, rgba(193, 18, 31, 0.05) 0%, var(--bg-surface) 100%);">',
  '            <div>',
  '              <div class="subject-select-header">',
  '                <div class="subject-select-icon" style="background:rgba(193, 18, 31, 0.12); color:#c1121f;">🏆</div>',
  '                <span class="badge" style="background:rgba(193, 18, 31, 0.15); color:#c1121f; border:1px solid rgba(193, 18, 31, 0.3);">176 Questions · Paper-1</span>',
  '              </div>',
  '              <h3 class="subject-select-title">Previous Year Questions (PYQ)</h3>',
  '              <p class="subject-select-desc">',
  '                High-yield arithmetic practice from actual exams: RRB Clerk Pre, SBI Clerk Prelims, IBPS PO &amp; Clerk shift questions with timer and live accuracy tracking.',
  '              </p>',
  '              <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:14px;">',
  '                <span class="badge badge-muted" style="font-size:0.75rem;">Paper-1 (176 Qs)</span>',
  '                <span class="badge badge-muted" style="font-size:0.75rem;">RRB Clerk / PO</span>',
  '                <span class="badge badge-muted" style="font-size:0.75rem;">SBI Clerk Pre</span>',
  '                <span class="badge badge-primary" style="font-size:0.75rem; background:#c1121f;">🎯 Real Exam Level</span>',
  '              </div>',
  '            </div>',
  '            <div class="subject-select-footer" style="color:#c1121f;">',
  '              <span>Start Paper-1 Mock &middot; 176 Questions</span>',
  '              <span>&rarr;</span>',
  '            </div>',
  '          </a>'
].join(nl);

const cardReplacement = [
  '          <!-- Previous Year Questions Hub Card -->',
  '          <a href="#/pyq" class="subject-select-card" id="card-subj-pyq-hub" style="border-color: rgba(193, 18, 31, 0.4); background: linear-gradient(180deg, rgba(193, 18, 31, 0.05) 0%, var(--bg-surface) 100%);">',
  '            <div>',
  '              <div class="subject-select-header">',
  '                <div class="subject-select-icon" style="background:rgba(193, 18, 31, 0.12); color:#c1121f;">🏆</div>',
  '                <span class="badge" style="background:rgba(193, 18, 31, 0.15); color:#c1121f; border:1px solid rgba(193, 18, 31, 0.3);">Exam Papers Hub</span>',
  '              </div>',
  '              <h3 class="subject-select-title">Previous Year Questions (PYQ)</h3>',
  '              <p class="subject-select-desc">',
  '                Access curated Previous Year Question papers directly from actual banking exams: RRB Clerk Pre, SBI Clerk Prelims, IBPS PO &amp; Clerk shift questions.',
  '              </p>',
  '              <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:14px;">',
  '                <span class="badge badge-muted" style="font-size:0.75rem;">1. Arithmetic PYQs</span>',
  '                <span class="badge badge-muted" style="font-size:0.75rem;">2. Reasoning PYQs</span>',
  '                <span class="badge badge-muted" style="font-size:0.75rem;">Paper 1 (176 Qs)</span>',
  '                <span class="badge badge-primary" style="font-size:0.75rem; background:#c1121f;">🎯 Real Exam Level</span>',
  '              </div>',
  '            </div>',
  '            <div class="subject-select-footer" style="color:#c1121f;">',
  '              <span>Explore PYQ Papers &middot; Arithmetic &amp; Reasoning</span>',
  '              <span>&rarr;</span>',
  '            </div>',
  '          </a>'
].join(nl);

const approxMarker = 'id="card-subj-simp-approx"';
const approxIdx = content.indexOf(approxMarker);
if (approxIdx === -1) {
  console.error("Failed to find card-subj-simp-approx in js/app.js");
  process.exit(1);
}
const endAnchor = content.indexOf('</a>', approxIdx) + 4;
content = content.substring(0, endAnchor) + nl + cardReplacement + content.substring(endAnchor);
// 3. Define renderPYQHub function
const pyqHubCode = `
  // --------------------------------------------------------------------------
  // PAGE: PREVIOUS YEAR QUESTIONS (PYQ) HUB
  // --------------------------------------------------------------------------
  function renderPYQHub(subSection) {
    // If subSection is 'arithmetic' or 'reasoning', render that section's papers
    if (subSection === 'arithmetic') {
      return renderPYQSubjectPapers('arithmetic');
    }
    if (subSection === 'reasoning') {
      return renderPYQSubjectPapers('reasoning');
    }

    let html = \`
      <nav class="crumb">
        <a href="#/">Dashboard</a> &rsaquo;
        <span><b>Previous Year Questions (PYQ)</b></span>
      </nav>

      <div class="flex-between mb-4">
        <div>
          <a href="#/" class="btn sm alt mb-3" style="display:inline-flex; align-items:center; gap:6px;">
            &larr; Back to Dashboard
          </a>
          <h1 style="margin-top:4px;">Previous Year Questions (PYQ)</h1>
          <p class="subtitle">Select a subject below to access authentic previous year examination papers with timer and detailed solutions.</p>
        </div>
      </div>

      <div class="subject-select-grid" style="grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));">
        <!-- Card 1: Arithmetic PYQs -->
        <a href="#/pyq/arithmetic" class="subject-select-card" id="card-pyq-arithmetic" style="border-color: rgba(59, 130, 246, 0.4); background: linear-gradient(180deg, rgba(59, 130, 246, 0.04) 0%, var(--bg-surface) 100%);">
          <div>
            <div class="subject-select-header">
              <div class="subject-select-icon" style="background:rgba(59, 130, 246, 0.12); color:#2563eb;">🧮</div>
              <span class="badge badge-primary" style="background:#2563eb; color:#fff;">Paper 1 Available</span>
            </div>
            <h3 class="subject-select-title">1. Arithmetic PYQs</h3>
            <p class="subject-select-desc">
              High-yield quantitative aptitude questions from actual shifts: IBPS RRB PO / Clerk, SBI Clerk Prelims, and IBPS PO. Includes complete solutions and step-by-step shortcuts.
            </p>
            <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:14px;">
              <span class="badge badge-muted" style="font-size:0.75rem;">Paper 1 (176 Qs)</span>
              <span class="badge badge-muted" style="font-size:0.75rem;">IBPS RRB PO/Clerk</span>
              <span class="badge badge-muted" style="font-size:0.75rem;">SBI Clerk Prelims</span>
              <span class="badge badge-primary" style="font-size:0.75rem; background:#2563eb;">🎯 Real Exam Shift Qs</span>
            </div>
          </div>
          <div class="subject-select-footer" style="color:#2563eb;">
            <span>Explore Arithmetic PYQ Papers</span>
            <span>&rarr;</span>
          </div>
        </a>

        <!-- Card 2: Reasoning PYQs -->
        <a href="#/pyq/reasoning" class="subject-select-card" id="card-pyq-reasoning" style="border-color: rgba(139, 92, 246, 0.4); background: linear-gradient(180deg, rgba(139, 92, 246, 0.04) 0%, var(--bg-surface) 100%);">
          <div>
            <div class="subject-select-header">
              <div class="subject-select-icon" style="background:rgba(139, 92, 246, 0.12); color:#8b5cf6;">🧠</div>
              <span class="badge" style="background:rgba(139, 92, 246, 0.15); color:#8b5cf6; border:1px solid rgba(139, 92, 246, 0.3);">Coming Soon</span>
            </div>
            <h3 class="subject-select-title">2. Reasoning PYQs</h3>
            <p class="subject-select-desc">
              Curated Reasoning shift questions covering Seating Arrangement, Puzzles, Syllogisms, Coding-Decoding, and Machine Input from past banking exams.
            </p>
            <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:14px;">
              <span class="badge badge-muted" style="font-size:0.75rem;">Puzzles &amp; Seating</span>
              <span class="badge badge-muted" style="font-size:0.75rem;">Logical &amp; Analytical</span>
              <span class="badge badge-muted" style="font-size:0.75rem;">IBPS / SBI / RRB</span>
              <span class="badge badge-muted" style="font-size:0.75rem;">⚡ In Preparation</span>
            </div>
          </div>
          <div class="subject-select-footer" style="color:#8b5cf6;">
            <span>Explore Reasoning PYQ Papers</span>
            <span>&rarr;</span>
          </div>
        </a>
      </div>
    \`;

    app.innerHTML = html;
    window.scrollTo(0, 0);
  }

  function renderPYQSubjectPapers(subjKey) {
    const isArith = subjKey === 'arithmetic';
    const subjTitle = isArith ? 'Arithmetic PYQs' : 'Reasoning PYQs';
    const pyqTests = (C.tests || []).filter(t => t.id && t.id.startsWith('pyq-paper-') && (!t.subject || t.subject === subjKey));

    let html = \`
      <nav class="crumb">
        <a href="#/">Dashboard</a> &rsaquo;
        <a href="#/pyq">Previous Year Questions (PYQ)</a> &rsaquo;
        <span><b>\${esc(subjTitle)}</b></span>
      </nav>

      <div class="flex-between mb-4">
        <div>
          <a href="#/pyq" class="btn sm alt mb-3" style="display:inline-flex; align-items:center; gap:6px;">
            &larr; Back to PYQ Hub
          </a>
          <h1 style="margin-top:4px;">\${esc(subjTitle)}</h1>
          <p class="subtitle">Select a PYQ practice paper below to test your speed and accuracy under real exam conditions.</p>
        </div>
      </div>
    \`;

    if (isArith && pyqTests.length) {
      html += \`
        <div class="pyq-papers-list">
          \${pyqTests.map(t => {
            const wrongList = wrongIdsForTest(t.id);
            const qInfo = getTestQuestionInfo(t);
            const maxQ = qInfo.mainCount;
            return \`
              <form class="card mb-4 test-config-form" data-testid="\${esc(t.id)}" data-grouped="0" style="border-left: 4px solid #c1121f;">
                <div class="flex-between">
                  <div>
                    <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
                      <h3 style="margin:0;">\${esc(t.name)}</h3>
                      <span class="badge badge-primary" style="background:#c1121f;">Real Exam PYQ</span>
                    </div>
                    <p class="text-muted" style="font-size:0.88rem; margin:0;">
                       Source: <b>\${esc(t.source)}</b> &middot; Total <b>\${maxQ} Questions</b>
                    </p>
                  </div>
                  <div>
                    <span class="badge badge-success">Active &amp; Ready</span>
                  </div>
                </div>

                <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 14px; margin: 18px 0; padding: 14px; background: var(--bg-secondary); border-radius: var(--radius-md); align-items: stretch;">
                  <div class="test-input-card">
                    <label class="test-input-card-label" for="from-q-\${esc(t.id)}">
                      <span>📌</span> From Question
                    </label>
                    <input id="from-q-\${esc(t.id)}" name="from" type="number" min="1" max="\${maxQ}" value="1" class="test-input-field">
                  </div>
                  <div class="test-input-card">
                    <label class="test-input-card-label" for="to-q-\${esc(t.id)}">
                      <span>🎯</span> To Question
                    </label>
                    <input id="to-q-\${esc(t.id)}" name="to" type="number" min="1" max="\${maxQ}" value="\${maxQ}" class="test-input-field">
                  </div>
                  <div class="test-input-card">
                    <label class="test-input-card-label" for="lim-q-\${esc(t.id)}">
                      <span>⏱️</span> Time Limit (Mins)
                    </label>
                    <input id="lim-q-\${esc(t.id)}" name="lim" type="number" min="0" value="0" class="test-input-field">
                    <span style="font-size:0.75rem; color:var(--text-muted); margin-top:4px;">0 = Untimed Practice</span>
                  </div>
                  <label class="test-toggle-label" title="Randomize question sequence">
                    <input type="checkbox" name="sq">
                    <div>
                      <span class="test-toggle-title">🔀 Shuffle Questions</span>
                      <span class="test-toggle-sub">Randomize order</span>
                    </div>
                  </label>
                  <label class="test-toggle-label" title="Randomize options order">
                    <input type="checkbox" name="so" checked>
                    <div>
                      <span class="test-toggle-title">🎲 Shuffle Options</span>
                      <span class="test-toggle-sub">Randomize choices</span>
                    </div>
                  </label>
                </div>

                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
                  <button type="submit" class="btn" style="background:#c1121f; border-color:#c1121f; color:#fff; display:inline-flex; align-items:center; gap:8px; font-weight:700; padding:10px 20px;">
                    <span>🚀</span> Start PYQ Practice Test
                  </button>
                  \${wrongList.length ? \`
                    <button type="button" class="btn sm alt" data-practisewrong="true" style="color:var(--color-danger); border-color:var(--color-danger);">
                      <span>⚠️</span> Practice \${wrongList.length} Mistakes
                    </button>
                  \` : ''}
                </div>
              </form>
            \`;
          }).join('')}
        </div>
      \`;
    } else {
      html += \`
        <div class="card mb-4" style="text-align:center; padding:48px 20px;">
          <div style="font-size:2.8rem; margin-bottom:12px;">🧠</div>
          <h2 style="margin-bottom:8px;">Reasoning PYQ Papers Coming Soon</h2>
          <p class="text-muted" style="max-width:540px; margin:0 auto 20px auto; font-size:0.95rem; line-height:1.6;">
            We are curating and formatting previous year question papers for Reasoning Ability (IBPS RRB, SBI PO/Clerk, and IBPS Clerk).
          </p>
          <a href="#/pyq" class="btn sm" style="display:inline-flex; align-items:center; gap:6px;">
            &larr; Back to PYQ Hub
          </a>
        </div>
      \`;
    }

    app.innerHTML = html;
    window.scrollTo(0, 0);

    // Attach form submit handlers
    app.querySelectorAll('.test-config-form').forEach(form => {
      const testId = form.dataset.testid;
      const testConfig = C.tests.find(x => x.id === testId);
      if (!testConfig) return;

      form.onsubmit = e => {
        e.preventDefault();
        const d = new FormData(form);
        startTest(testConfig, {
          from: Math.max(1, +d.get('from') || 1),
          to: Math.max(1, +d.get('to') || 1),
          lim: Math.max(0, +d.get('lim') || 0),
          sq: !!d.get('sq'),
          so: !!d.get('so')
        });
      };

      const wrongBtn = form.querySelector('[data-practisewrong]');
      if (wrongBtn) {
        wrongBtn.onclick = () => {
          const wList = wrongIdsForTest(testId);
          startTest(testConfig, {
            lim: 0,
            sq: false,
            so: !!form.querySelector('[name=so]').checked,
            only: wList
          });
        };
      }
    });
  }
`;

// Insert renderPYQHub right before renderSubject(sid)
const subjTarget = "  // PAGE: SUBJECT SYLLABUS (Level 2: Arithmetic Section)";
if (!content.includes(subjTarget)) {
  console.error("Failed to find subjTarget in js/app.js");
  process.exit(1);
}
content = content.replace(subjTarget, pyqHubCode + nl + "  " + subjTarget);

fs.writeFileSync('js/app.js', content, 'utf8');
fs.writeFileSync('app.js', content, 'utf8');
console.log('Successfully updated js/app.js and app.js!');
