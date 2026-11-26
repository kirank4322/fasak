const fs = require('fs');
let appJs = fs.readFileSync('js/app.js', 'utf8');

const oldRenderBookPage = `  // Routes /book/<key> → correct dashboard
  function renderBookPage(bookKey) {
    if (bookKey === 'sreedhar') {
      return renderDashboard();
    }
    app.innerHTML = \`
      <nav class="crumb">
        <a href="#/">My Books</a> &rsaquo;
        <span><b>Daksh Book</b></span>
      </nav>
      <div style="text-align:center; padding:60px 20px;">
        <div style="font-size:3rem; margin-bottom:16px;">📗</div>
        <h1 style="margin-bottom:8px;">Daksh Book — Coming Soon</h1>
        <p class="text-muted" style="max-width:500px;margin:0 auto 24px;line-height:1.6;">
          The Daksh Book module is being prepared. Once you share the book data, the full syllabus, chapters, tests, and analytics will appear here.
        </p>
        <a href="#/" class="btn alt" style="display:inline-flex;align-items:center;gap:6px;">
          ← Back to My Books
        </a>
      </div>
    \`;
    window.scrollTo(0, 0);
  }`;

const newRenderBookPage = `  // Routes /book/<key> → correct dashboard
  function renderBookPage(bookKey) {
    if (bookKey === 'sreedhar') {
      return renderDashboard();
    }
    if (bookKey === 'daksh') {
      return renderDakshDashboard();
    }
    // Unknown book key — go to book picker
    renderBookPicker();
  }

  // --------------------------------------------------------------------------
  // PAGE: DAKSH BOOK DASHBOARD
  // --------------------------------------------------------------------------
  function renderDakshDashboard() {
    const dakshArith = C.subjects.find(s => s.id === 'daksh-arithmetic') || { topics: [] };
    const chapterCount = dakshArith.topics.length;

    // Category colour map (matches Sreedhar style)
    const catColors = {
      'Foundation':       { bg: '#eff6ff', text: '#1d4ed8', border: '#bfdbfe' },
      'Commercial':       { bg: '#fefce8', text: '#854d0e', border: '#fde68a' },
      'Motion & Work':    { bg: '#f0fdf4', text: '#166534', border: '#bbf7d0' },
      'Modern Math':      { bg: '#faf5ff', text: '#6b21a8', border: '#e9d5ff' },
      'Algebraic':        { bg: '#fff7ed', text: '#9a3412', border: '#fed7aa' },
      'Mensuration':      { bg: '#fff1f2', text: '#9f1239', border: '#fecdd3' },
      'DI & Analytics':   { bg: '#ecfeff', text: '#155e75', border: '#a5f3fc' },
      'Series & Patterns':{ bg: '#f0f9ff', text: '#0369a1', border: '#bae6fd' },
    };

    const topicCards = dakshArith.topics.map(t => {
      const col = catColors[t.category] || { bg: 'var(--bg-secondary)', text: 'var(--text-muted)', border: 'var(--border-color)' };
      return \`
        <a href="#/subject/daksh-arithmetic/\${esc(t.id)}" class="daksh-chapter-card">
          <div class="daksh-chapter-num">\${t.num}</div>
          <div class="daksh-chapter-body">
            <div class="daksh-chapter-name">\${esc(t.name)}</div>
            <span class="daksh-chapter-cat" style="background:\${col.bg};color:\${col.text};border:1px solid \${col.border};">\${esc(t.category)}</span>
          </div>
          <div class="daksh-chapter-arrow">→</div>
        </a>
      \`;
    }).join('');

    app.innerHTML = \`
      <nav class="crumb">
        <a href="#/">My Books</a> &rsaquo;
        <span><b>Daksh Book Dashboard</b></span>
      </nav>

      <div class="flex-between mb-4">
        <div>
          <a href="#/" class="btn sm alt mb-3" style="display:inline-flex;align-items:center;gap:6px;">← My Books</a>
          <h1 style="margin-top:4px;">📗 Daksh Book</h1>
          <p class="subtitle">Banking exam preparation — Arithmetic syllabus with \${chapterCount} chapters. Tests and analytics will be added after data upload.</p>
        </div>
      </div>

      <!-- Subject Card: Arithmetic -->
      <div class="card mb-4" style="border-left:4px solid #059669; overflow:hidden;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px; margin-bottom:20px;">
          <div style="display:flex; align-items:center; gap:14px;">
            <div style="width:48px;height:48px;border-radius:14px;background:linear-gradient(135deg,#059669,#10b981);display:flex;align-items:center;justify-content:center;font-size:1.5rem;color:#fff;flex-shrink:0;">🧮</div>
            <div>
              <div style="font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#059669;margin-bottom:3px;">Daksh Book · Subject 1</div>
              <h2 style="margin:0;font-size:1.3rem;font-weight:800;">Arithmetic</h2>
              <p style="margin:4px 0 0;color:var(--text-muted);font-size:0.86rem;">\${chapterCount} Chapters &middot; Core quantitative aptitude for banking exams</p>
            </div>
          </div>
          <span class="badge" style="background:rgba(5,150,105,0.12);color:#059669;border:1px solid rgba(5,150,105,0.3);font-weight:700;align-self:flex-start;">\${chapterCount} Chapters Active</span>
        </div>

        <!-- Chapter Cards Grid -->
        <div class="daksh-chapters-grid">
          \${topicCards}
        </div>
      </div>

      <!-- More subjects placeholder -->
      <div class="card mb-4" style="border:1.5px dashed var(--border-color); background:var(--bg-secondary); text-align:center; padding:32px 20px;">
        <div style="font-size:2rem; margin-bottom:10px;">🧠</div>
        <h3 style="margin:0 0 6px; color:var(--text-muted);">Reasoning — Coming Soon</h3>
        <p style="color:var(--text-muted); font-size:0.88rem; margin:0;">Reasoning syllabus for Daksh Book will appear here once data is uploaded.</p>
      </div>
    \`;

    window.scrollTo(0, 0);

    // Attach chapter card click → renderSubject style (for now, navigate to topic)
    app.querySelectorAll('.daksh-chapter-card').forEach(card => {
      card.addEventListener('click', e => {
        e.preventDefault();
        const href = card.getAttribute('href');
        const parts = href.replace('#/', '').split('/');
        // parts = ['subject', 'daksh-arithmetic', topicId]
        location.hash = href;
      });
    });
  }`;

// Find and verify target
const isCRLF = appJs.includes('\r\n');
const nl = isCRLF ? '\r\n' : '\n';

// Build the exact CRLF version of old code to find
const targetLines = [
  "  // Routes /book/<key> → correct dashboard",
  "  function renderBookPage(bookKey) {",
  "    if (bookKey === 'sreedhar') {",
  "      return renderDashboard();",
  "    }",
  "    app.innerHTML = `",
  "      <nav class=\"crumb\">",
  "        <a href=\"#/\">My Books</a> &rsaquo;",
  "        <span><b>Daksh Book</b></span>",
  "      </nav>",
  "      <div style=\"text-align:center; padding:60px 20px;\">",
  "        <div style=\"font-size:3rem; margin-bottom:16px;\">📗</div>",
  "        <h1 style=\"margin-bottom:8px;\">Daksh Book — Coming Soon</h1>",
  "        <p class=\"text-muted\" style=\"max-width:500px;margin:0 auto 24px;line-height:1.6;\">",
  "          The Daksh Book module is being prepared. Once you share the book data, the full syllabus, chapters, tests, and analytics will appear here.",
  "        </p>",
  "        <a href=\"#/\" class=\"btn alt\" style=\"display:inline-flex;align-items:center;gap:6px;\">",
  "          ← Back to My Books",
  "        </a>",
  "      </div>",
  "    `;",
  "    window.scrollTo(0, 0);",
  "  }"
].join(nl);

if (!appJs.includes(targetLines)) {
  console.error('Target not found — trying to find partial match...');
  const marker = "Routes /book/<key> → correct dashboard";
  const idx = appJs.indexOf(marker);
  if (idx < 0) { console.error('Cannot find marker either.'); process.exit(1); }
  console.log('Marker found at index:', idx);
  console.log('Context:', JSON.stringify(appJs.slice(idx, idx + 200)));
  process.exit(1);
}

appJs = appJs.replace(targetLines, newRenderBookPage);
fs.writeFileSync('js/app.js', appJs, 'utf8');
fs.writeFileSync('app.js',    appJs, 'utf8');
console.log('Done! renderDakshDashboard added to js/app.js');
