/**
 * patch_book_picker.js
 * Adds a multi-book landing page at #/ and moves the Sreedhar preparation
 * dashboard to #/book/sreedhar. #/book/daksh shows "Coming Soon".
 * The existing sidebar "Dashboard" link now goes to #/ (book picker), and a
 * new "Sreedhar Book" link goes to #/book/sreedhar for quick access.
 *
 * Run from d:\bp: agy-node.cmd tools/patch_book_picker.js
 */
const fs = require('fs');
const path = require('path');

// ── 1. Patch index.html sidebar ──────────────────────────────────────────────
let indexHtml = fs.readFileSync('index.html', 'utf8');

const oldSidebarNav = `      <nav class="sidebar-nav">
        <div class="nav-section-title">Navigation</div>
        <a href="#/" class="nav-link" id="nav-dashboard">
          <span>📊</span> Dashboard
        </a>`;

const newSidebarNav = `      <nav class="sidebar-nav">
        <div class="nav-section-title">My Books</div>
        <a href="#/" class="nav-link" id="nav-book-picker">
          <span>📚</span> All Books
        </a>
        <a href="#/book/sreedhar" class="nav-link" id="nav-sreedhar">
          <span>📘</span> Sreedhar Book
        </a>
        <a href="#/book/daksh" class="nav-link" id="nav-daksh">
          <span>📗</span> Daksh Book
        </a>
        <div class="nav-section-title">Navigation</div>
        <a href="#/book/sreedhar" class="nav-link" id="nav-dashboard">
          <span>📊</span> Dashboard
        </a>`;

if (!indexHtml.includes(oldSidebarNav)) {
  console.error('Could not find old sidebar nav in index.html');
  process.exit(1);
}
indexHtml = indexHtml.replace(oldSidebarNav, newSidebarNav);
fs.writeFileSync('index.html', indexHtml, 'utf8');
console.log('✅ index.html sidebar updated');

// ── 2. Patch js/app.js ────────────────────────────────────────────────────────
let appJs = fs.readFileSync('js/app.js', 'utf8');

// 2a. Add `book` route and change default from renderDashboard → renderBookPicker
const oldDefault = `    // Default to Dashboard
    renderDashboard();
  }`;

const newDefault = `    if (page === 'book') {
      return renderBookPage(h[1]);
    }

    // Default: Book Picker landing
    renderBookPicker();
  }`;

if (!appJs.includes(oldDefault)) {
  console.error('Could not find default route block in js/app.js');
  process.exit(1);
}
appJs = appJs.replace(oldDefault, newDefault);

// 2b. Update sidebar highlight logic to also match book-picker and book pages
const oldSidebarHighlight = `    // Highlight sidebar links
    document.querySelectorAll('.nav-link').forEach(link => {
      const href = link.getAttribute('href') || '';
      if (
        (page === 'dashboard' && href === '#/') ||
          (page === 'mock-tests' && href.startsWith('#/mock-tests')) ||
        href === '#/' + page ||
        (page === 'subject' && href === '#/subject/' + h[1]) ||
        (page === 'topic' && href === '#/subject/' + h[1])
      ) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });`;

const newSidebarHighlight = `    // Highlight sidebar links
    document.querySelectorAll('.nav-link').forEach(link => {
      const href = link.getAttribute('href') || '';
      const isBookPickerActive = (page === 'dashboard' || page === '') && href === '#/';
      const isBookPageActive   = page === 'book' && href === '#/book/' + h[1];
      const isMockActive       = page === 'mock-tests' && href.startsWith('#/mock-tests');
      const isGenericActive    = href === '#/' + page;
      const isSubjectActive    = page === 'subject' && href === '#/subject/' + h[1];
      const isTopicActive      = page === 'topic' && href === '#/subject/' + h[1];
      if (isBookPickerActive || isBookPageActive || isMockActive || isGenericActive || isSubjectActive || isTopicActive) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });`;

if (!appJs.includes(oldSidebarHighlight)) {
  console.error('Could not find sidebar highlight block in js/app.js');
  process.exit(1);
}
appJs = appJs.replace(oldSidebarHighlight, newSidebarHighlight);

// 2c. Add renderBookPicker and renderBookPage functions right before the existing renderDashboard comment
const insertBefore = `  // --------------------------------------------------------------------------
  // PAGE: DASHBOARD (Master View)
  // --------------------------------------------------------------------------
  function renderDashboard() {`;

const bookPickerCode = `  // --------------------------------------------------------------------------
  // LANDING: BOOK SELECTION (Choose which book to study)
  // --------------------------------------------------------------------------
  function renderBookPicker() {
    const html = \`
      <div style="min-height:70vh; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:40px 20px; text-align:center;">
        <div style="margin-bottom:32px;">
          <div style="font-size:3rem; margin-bottom:12px;">📚</div>
          <h1 style="font-size:2rem; font-weight:800; margin-bottom:8px; background: linear-gradient(135deg, #2563eb, #8b5cf6); -webkit-background-clip:text; -webkit-text-fill-color:transparent;">My Study Library</h1>
          <p style="color:var(--text-muted); font-size:1rem; max-width:460px; margin:0 auto; line-height:1.6;">Select a book to open its preparation dashboard — full chapter practice, analytics, mock tests, and PYQ.</p>
        </div>

        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap:28px; max-width:800px; width:100%;">

          <!-- Book 1: Sreedhar -->
          <a href="#/book/sreedhar" style="text-decoration:none;" id="book-card-sreedhar">
            <div style="background:var(--bg-surface); border:2px solid rgba(37,99,235,0.35); border-radius:20px; padding:32px 28px; cursor:pointer; transition:all 0.2s; box-shadow:0 4px 24px rgba(37,99,235,0.08); display:flex; flex-direction:column; align-items:flex-start; text-align:left; position:relative; overflow:hidden;" onmouseover="this.style.transform='translateY(-4px)';this.style.boxShadow='0 10px 36px rgba(37,99,235,0.18)';" onmouseout="this.style.transform='';this.style.boxShadow='0 4px 24px rgba(37,99,235,0.08)';">
              <div style="position:absolute;top:0;right:0;bottom:0;left:0;background:linear-gradient(135deg,rgba(37,99,235,0.04) 0%,transparent 60%);pointer-events:none;"></div>
              <div style="display:flex; justify-content:space-between; align-items:flex-start; width:100%; margin-bottom:16px;">
                <div style="width:56px;height:56px;border-radius:16px;background:linear-gradient(135deg,#2563eb,#4f46e5);display:flex;align-items:center;justify-content:center;font-size:1.6rem;color:#fff;box-shadow:0 4px 12px rgba(37,99,235,0.3);">📘</div>
                <span style="background:rgba(37,99,235,0.12);color:#2563eb;border:1px solid rgba(37,99,235,0.3);border-radius:20px;padding:4px 12px;font-size:0.75rem;font-weight:700;">Active</span>
              </div>
              <div style="font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:var(--text-muted);margin-bottom:6px;">Book 1</div>
              <h2 style="font-size:1.4rem;font-weight:800;color:var(--text-primary);margin:0 0 8px;">Sreedhar Book</h2>
              <p style="color:var(--text-muted);font-size:0.9rem;line-height:1.5;margin:0 0 20px;">Complete Arithmetic (24 chapters) + Reasoning Ability (19 chapters) with PYQ papers, Mock Tests, Data Interpretation, and Drill modules.</p>
              <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:20px;">
                <span style="background:var(--bg-secondary);color:var(--text-muted);border-radius:8px;padding:3px 10px;font-size:0.76rem;font-weight:600;">🧮 Arithmetic 24 Ch</span>
                <span style="background:var(--bg-secondary);color:var(--text-muted);border-radius:8px;padding:3px 10px;font-size:0.76rem;font-weight:600;">🧠 Reasoning 19 Ch</span>
                <span style="background:var(--bg-secondary);color:var(--text-muted);border-radius:8px;padding:3px 10px;font-size:0.76rem;font-weight:600;">🏆 PYQ Papers</span>
                <span style="background:var(--bg-secondary);color:var(--text-muted);border-radius:8px;padding:3px 10px;font-size:0.76rem;font-weight:600;">📝 Mock Tests</span>
              </div>
              <div style="display:flex;align-items:center;gap:8px;font-weight:700;color:#2563eb;font-size:0.9rem;">
                <span>Open Dashboard</span>
                <span>→</span>
              </div>
            </div>
          </a>

          <!-- Book 2: Daksh -->
          <a href="#/book/daksh" style="text-decoration:none;" id="book-card-daksh">
            <div style="background:var(--bg-surface); border:2px solid rgba(16,185,129,0.3); border-radius:20px; padding:32px 28px; cursor:pointer; transition:all 0.2s; box-shadow:0 4px 24px rgba(16,185,129,0.06); display:flex; flex-direction:column; align-items:flex-start; text-align:left; position:relative; overflow:hidden;" onmouseover="this.style.transform='translateY(-4px)';this.style.boxShadow='0 10px 36px rgba(16,185,129,0.15)';" onmouseout="this.style.transform='';this.style.boxShadow='0 4px 24px rgba(16,185,129,0.06)';">
              <div style="position:absolute;top:0;right:0;bottom:0;left:0;background:linear-gradient(135deg,rgba(16,185,129,0.04) 0%,transparent 60%);pointer-events:none;"></div>
              <div style="display:flex; justify-content:space-between; align-items:flex-start; width:100%; margin-bottom:16px;">
                <div style="width:56px;height:56px;border-radius:16px;background:linear-gradient(135deg,#059669,#10b981);display:flex;align-items:center;justify-content:center;font-size:1.6rem;color:#fff;box-shadow:0 4px 12px rgba(16,185,129,0.3);">📗</div>
                <span style="background:rgba(16,185,129,0.12);color:#059669;border:1px solid rgba(16,185,129,0.3);border-radius:20px;padding:4px 12px;font-size:0.75rem;font-weight:700;">Coming Soon</span>
              </div>
              <div style="font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:var(--text-muted);margin-bottom:6px;">Book 2</div>
              <h2 style="font-size:1.4rem;font-weight:800;color:var(--text-primary);margin:0 0 8px;">Daksh Book</h2>
              <p style="color:var(--text-muted);font-size:0.9rem;line-height:1.5;margin:0 0 20px;">A dedicated preparation dashboard for the Daksh Book syllabus — chapters, tests, and analytics will be added after data upload.</p>
              <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:20px;">
                <span style="background:var(--bg-secondary);color:var(--text-muted);border-radius:8px;padding:3px 10px;font-size:0.76rem;font-weight:600;">⚡ Syllabus TBD</span>
                <span style="background:var(--bg-secondary);color:var(--text-muted);border-radius:8px;padding:3px 10px;font-size:0.76rem;font-weight:600;">📦 Awaiting Data</span>
              </div>
              <div style="display:flex;align-items:center;gap:8px;font-weight:700;color:#059669;font-size:0.9rem;">
                <span>Preview</span>
                <span>→</span>
              </div>
            </div>
          </a>

        </div>
      </div>
    \`;
    app.innerHTML = html;
    window.scrollTo(0, 0);
  }

  // Dispatcher: routes /book/sreedhar → renderDashboard(), /book/daksh → Coming Soon
  function renderBookPage(bookKey) {
    if (bookKey === 'sreedhar') {
      return renderDashboard();
    }
    // Daksh or unknown
    app.innerHTML = \`
      <nav class="crumb">
        <a href="#/">My Books</a> &rsaquo;
        <span><b>Daksh Book</b></span>
      </nav>
      <div style="text-align:center; padding:60px 20px;">
        <div style="font-size:3rem; margin-bottom:16px;">📗</div>
        <h1 style="margin-bottom:8px;">Daksh Book — Coming Soon</h1>
        <p class="text-muted" style="max-width:500px;margin:0 auto 24px;line-height:1.6;">
          The Daksh Book module is being prepared. Once you share the book data, we will build the full syllabus, chapters, tests, and analytics here.
        </p>
        <a href="#/" class="btn alt" style="display:inline-flex;align-items:center;gap:6px;">
          ← Back to My Books
        </a>
      </div>
    \`;
    window.scrollTo(0, 0);
  }

  // --------------------------------------------------------------------------
  // PAGE: DASHBOARD (Master View)
  // --------------------------------------------------------------------------
  function renderDashboard() {`;

if (!appJs.includes(insertBefore)) {
  console.error('Could not find insertBefore anchor in js/app.js');
  process.exit(1);
}
appJs = appJs.replace(insertBefore, bookPickerCode);

// ── Write updated app.js ──────────────────────────────────────────────────────
fs.writeFileSync('js/app.js', appJs, 'utf8');
fs.writeFileSync('app.js',    appJs, 'utf8');

// ── 3. Update cache buster in index.html ─────────────────────────────────────
let idx2 = fs.readFileSync('index.html', 'utf8');
const ts = Date.now();
idx2 = idx2.replace(/modern\.css\?v=\d+/, 'modern.css?v=' + ts);
idx2 = idx2.replace(/app\.js\?v=\d+/,    'app.js?v='    + ts);
fs.writeFileSync('index.html', idx2, 'utf8');

console.log('✅ js/app.js updated with renderBookPicker + renderBookPage');
console.log('✅ Cache busters updated:', ts);
console.log('Done! Open index.html#/ to see the Book Selection page.');
