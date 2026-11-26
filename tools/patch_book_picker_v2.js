/**
 * patch_book_picker_v2.js — patches js/app.js only (index.html already patched)
 */
const fs = require('fs');
let appJs = fs.readFileSync('js/app.js', 'utf8');
const isCRLF = appJs.includes('\r\n');
const nl = isCRLF ? '\r\n' : '\n';

// 1. Update sidebar highlight (CRLF version)
const oldHL = [
    '    // Highlight sidebar links',
    "    document.querySelectorAll('.nav-link').forEach(link => {",
    "      const href = link.getAttribute('href') || '';",
    '      if (',
    "        (page === 'dashboard' && href === '#/') ||",
    "          (page === 'mock-tests' && href.startsWith('#/mock-tests')) ||",
    "        href === '#/' + page ||",
    "        (page === 'subject' && href === '#/subject/' + h[1]) ||",
    "        (page === 'topic' && href === '#/subject/' + h[1])",
    '      ) {',
    "        link.classList.add('active');",
    '      } else {',
    "        link.classList.remove('active');",
    '      }',
    '    });'
].join(nl);

const newHL = [
    '    // Highlight sidebar links',
    "    document.querySelectorAll('.nav-link').forEach(link => {",
    "      const href = link.getAttribute('href') || '';",
    "      const isBookPickerActive = page === 'dashboard' && href === '#/';",
    "      const isBookPageActive   = page === 'book' && href === '#/book/' + h[1];",
    "      const isMockActive       = page === 'mock-tests' && href.startsWith('#/mock-tests');",
    "      const isGenericActive    = href === '#/' + page;",
    "      const isSubjectActive    = page === 'subject' && href === '#/subject/' + h[1];",
    "      const isTopicActive      = page === 'topic' && href === '#/subject/' + h[1];",
    '      if (isBookPickerActive || isBookPageActive || isMockActive || isGenericActive || isSubjectActive || isTopicActive) {',
    "        link.classList.add('active');",
    '      } else {',
    "        link.classList.remove('active');",
    '      }',
    '    });'
].join(nl);

if (!appJs.includes(oldHL)) {
  // try LF version
  const oldHLlf = oldHL.replace(/\r\n/g, '\n');
  if (!appJs.includes(oldHLlf)) {
    console.error('Cannot find sidebar highlight block');
    process.exit(1);
  }
  appJs = appJs.replace(oldHLlf, newHL.replace(/\r\n/g, '\n'));
} else {
  appJs = appJs.replace(oldHL, newHL);
}
console.log('✅ Sidebar highlight updated');

// 2. Change default route from renderDashboard() → renderBookPicker()
const oldDefault = "    // Default to Dashboard" + nl + "    renderDashboard();" + nl + "  }";
const newDefault = [
    "    if (page === 'book') {",
    "      return renderBookPage(h[1]);",
    "    }",
    "",
    "    // Default: Book Picker landing",
    "    renderBookPicker();",
    "  }"
].join(nl);

if (!appJs.includes(oldDefault)) {
  console.error('Cannot find default route block');
  process.exit(1);
}
appJs = appJs.replace(oldDefault, newDefault);
console.log('✅ Default route updated');

// 3. Insert renderBookPicker + renderBookPage before renderDashboard
const dashAnchor = [
    '  // --------------------------------------------------------------------------',
    '  // PAGE: DASHBOARD (Master View)',
    '  // --------------------------------------------------------------------------',
    '  function renderDashboard() {'
].join(nl);

const bookPickerCode = [
    '  // --------------------------------------------------------------------------',
    '  // LANDING: BOOK SELECTION',
    '  // --------------------------------------------------------------------------',
    '  function renderBookPicker() {',
    '    const html = `',
    '      <div style="min-height:70vh; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:40px 20px; text-align:center;">',
    '        <div style="margin-bottom:32px;">',
    '          <div style="font-size:3rem; margin-bottom:12px;">📚</div>',
    '          <h1 style="font-size:2rem; font-weight:800; margin-bottom:8px; background:linear-gradient(135deg,#2563eb,#8b5cf6); -webkit-background-clip:text; -webkit-text-fill-color:transparent;">My Study Library</h1>',
    '          <p style="color:var(--text-muted); font-size:1rem; max-width:460px; margin:0 auto; line-height:1.6;">Select a book to open its preparation dashboard — full chapter practice, analytics, mock tests, and PYQ.</p>',
    '        </div>',
    '        <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(300px,1fr)); gap:28px; max-width:800px; width:100%;">',
    '',
    '          <!-- Book 1: Sreedhar -->',
    '          <a href="#/book/sreedhar" style="text-decoration:none;" id="book-card-sreedhar">',
    '            <div class="book-picker-card" style="border-color:rgba(37,99,235,0.35); box-shadow:0 4px 24px rgba(37,99,235,0.08);"',
    '                 onmouseover="this.style.transform=\'translateY(-4px)\';this.style.boxShadow=\'0 10px 36px rgba(37,99,235,0.18)\';"',
    '                 onmouseout="this.style.transform=\'\';this.style.boxShadow=\'0 4px 24px rgba(37,99,235,0.08)\';">',
    '              <div style="position:absolute;inset:0;background:linear-gradient(135deg,rgba(37,99,235,0.04) 0%,transparent 60%);pointer-events:none;border-radius:inherit;"></div>',
    '              <div style="display:flex; justify-content:space-between; align-items:flex-start; width:100%; margin-bottom:16px;">',
    '                <div style="width:56px;height:56px;border-radius:16px;background:linear-gradient(135deg,#2563eb,#4f46e5);display:flex;align-items:center;justify-content:center;font-size:1.6rem;box-shadow:0 4px 12px rgba(37,99,235,0.3);">📘</div>',
    '                <span style="background:rgba(37,99,235,0.12);color:#2563eb;border:1px solid rgba(37,99,235,0.3);border-radius:20px;padding:4px 12px;font-size:0.75rem;font-weight:700;">Active</span>',
    '              </div>',
    '              <div style="font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:var(--text-muted);margin-bottom:5px;">Book 1</div>',
    '              <h2 style="font-size:1.4rem;font-weight:800;color:var(--text-primary);margin:0 0 8px;">Sreedhar Book</h2>',
    '              <p style="color:var(--text-muted);font-size:0.88rem;line-height:1.5;margin:0 0 18px;">Complete Arithmetic (24 chapters) + Reasoning Ability (19 chapters) with PYQ papers, Mock Tests, Data Interpretation, and Drill modules.</p>',
    '              <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:20px;">',
    '                <span class="badge badge-muted">🧮 Arithmetic 24 Ch</span>',
    '                <span class="badge badge-muted">🧠 Reasoning 19 Ch</span>',
    '                <span class="badge badge-muted">🏆 PYQ Papers</span>',
    '                <span class="badge badge-muted">📝 Mock Tests</span>',
    '              </div>',
    '              <div style="display:flex;align-items:center;gap:8px;font-weight:700;color:#2563eb;font-size:0.9rem;">',
    '                <span>Open Dashboard</span><span>→</span>',
    '              </div>',
    '            </div>',
    '          </a>',
    '',
    '          <!-- Book 2: Daksh -->',
    '          <a href="#/book/daksh" style="text-decoration:none;" id="book-card-daksh">',
    '            <div class="book-picker-card" style="border-color:rgba(16,185,129,0.3); box-shadow:0 4px 24px rgba(16,185,129,0.06);"',
    '                 onmouseover="this.style.transform=\'translateY(-4px)\';this.style.boxShadow=\'0 10px 36px rgba(16,185,129,0.15)\';"',
    '                 onmouseout="this.style.transform=\'\';this.style.boxShadow=\'0 4px 24px rgba(16,185,129,0.06)\';">',
    '              <div style="position:absolute;inset:0;background:linear-gradient(135deg,rgba(16,185,129,0.04) 0%,transparent 60%);pointer-events:none;border-radius:inherit;"></div>',
    '              <div style="display:flex; justify-content:space-between; align-items:flex-start; width:100%; margin-bottom:16px;">',
    '                <div style="width:56px;height:56px;border-radius:16px;background:linear-gradient(135deg,#059669,#10b981);display:flex;align-items:center;justify-content:center;font-size:1.6rem;box-shadow:0 4px 12px rgba(16,185,129,0.3);">📗</div>',
    '                <span style="background:rgba(16,185,129,0.12);color:#059669;border:1px solid rgba(16,185,129,0.3);border-radius:20px;padding:4px 12px;font-size:0.75rem;font-weight:700;">Coming Soon</span>',
    '              </div>',
    '              <div style="font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:var(--text-muted);margin-bottom:5px;">Book 2</div>',
    '              <h2 style="font-size:1.4rem;font-weight:800;color:var(--text-primary);margin:0 0 8px;">Daksh Book</h2>',
    '              <p style="color:var(--text-muted);font-size:0.88rem;line-height:1.5;margin:0 0 18px;">A dedicated preparation dashboard for the Daksh Book syllabus — chapters, tests, and analytics will be added after data upload.</p>',
    '              <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:20px;">',
    '                <span class="badge badge-muted">⚡ Syllabus TBD</span>',
    '                <span class="badge badge-muted">📦 Awaiting Data</span>',
    '              </div>',
    '              <div style="display:flex;align-items:center;gap:8px;font-weight:700;color:#059669;font-size:0.9rem;">',
    '                <span>Preview</span><span>→</span>',
    '              </div>',
    '            </div>',
    '          </a>',
    '',
    '        </div>',
    '      </div>',
    '    `;',
    '    app.innerHTML = html;',
    '    window.scrollTo(0, 0);',
    '  }',
    '',
    '  // Routes /book/<key> → correct dashboard',
    '  function renderBookPage(bookKey) {',
    "    if (bookKey === 'sreedhar') {",
    '      return renderDashboard();',
    '    }',
    '    app.innerHTML = `',
    '      <nav class="crumb">',
    '        <a href="#/">My Books</a> &rsaquo;',
    '        <span><b>Daksh Book</b></span>',
    '      </nav>',
    '      <div style="text-align:center; padding:60px 20px;">',
    '        <div style="font-size:3rem; margin-bottom:16px;">📗</div>',
    '        <h1 style="margin-bottom:8px;">Daksh Book — Coming Soon</h1>',
    '        <p class="text-muted" style="max-width:500px;margin:0 auto 24px;line-height:1.6;">',
    '          The Daksh Book module is being prepared. Once you share the book data, the full syllabus, chapters, tests, and analytics will appear here.',
    '        </p>',
    '        <a href="#/" class="btn alt" style="display:inline-flex;align-items:center;gap:6px;">',
    '          ← Back to My Books',
    '        </a>',
    '      </div>',
    '    `;',
    '    window.scrollTo(0, 0);',
    '  }',
    '',
    '  // --------------------------------------------------------------------------',
    '  // PAGE: DASHBOARD (Master View)',
    '  // --------------------------------------------------------------------------',
    '  function renderDashboard() {'
].join(nl);

if (!appJs.includes(dashAnchor)) {
  console.error('Cannot find dashAnchor in js/app.js');
  process.exit(1);
}
appJs = appJs.replace(dashAnchor, bookPickerCode);
console.log('✅ renderBookPicker + renderBookPage inserted');

// Write both files
fs.writeFileSync('js/app.js', appJs, 'utf8');
fs.writeFileSync('app.js',    appJs, 'utf8');

// Update cache buster in index.html
let idx = fs.readFileSync('index.html', 'utf8');
const ts = Date.now();
idx = idx.replace(/modern\.css\?v=\d+/, 'modern.css?v=' + ts);
idx = idx.replace(/app\.js\?v=\d+/,    'app.js?v='    + ts);
fs.writeFileSync('index.html', idx, 'utf8');
console.log('✅ Cache busters updated:', ts);
console.log('All done! Reload index.html to see the new Book Picker landing page.');
