const fs = require('fs');

function updateFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Replace renderDakshDashboard
  const startMarker = 'function renderDakshDashboard() {';
  const endMarker = 'function renderDashboard() {';

  const startIdx = content.indexOf(startMarker);
  const endIdx = content.indexOf(endMarker, startIdx);

  if (startIdx === -1 || endIdx === -1) {
    console.error('Could not find markers in ' + filePath);
    process.exit(1);
  }

  const newFunction = `function renderDakshDashboard() {
    const dakshArith = C.subjects.find(s => s.id === 'daksh-arithmetic') || { topics: [] };
    const chapterCount = dakshArith.topics.length;

    let html = \`
      <nav class="crumb">
        <a href="#/">My Books</a> &rsaquo;
        <span><b>Daksh Book</b></span>
      </nav>

      <div class="flex-between mb-4">
        <div>
          <a href="#/" class="btn sm alt mb-3" style="display:inline-flex; align-items:center; gap:6px;">
            &larr; Back to My Books
          </a>
          <h1 style="margin-top:4px;">📗 Daksh Book Dashboard</h1>
          <p class="subtitle">Complete banking syllabus &middot; Select a subject below to explore chapters and practice modules.</p>
        </div>
      </div>

      <!-- Subject Curriculum Selection Cards -->
      <div class="mb-4">
        <h2>Subject Curriculum</h2>
        <p class="subtitle">Select a subject below to explore its chapters, question books, and test modules.</p>

        <div class="subject-select-grid">
          <!-- Daksh Arithmetic Subject Card -->
          <a href="#/subject/daksh-arithmetic" class="subject-select-card" id="card-subj-daksh-arithmetic" style="border-color: rgba(5, 150, 105, 0.4); background: linear-gradient(180deg, rgba(5, 150, 105, 0.04) 0%, var(--bg-surface) 100%);">
            <div>
              <div class="subject-select-header">
                <div class="subject-select-icon" style="background:rgba(5, 150, 105, 0.12); color:#059669;">🧮</div>
                <span class="badge badge-success" style="background:rgba(5, 150, 105, 0.15); color:#059669; border:1px solid rgba(5, 150, 105, 0.3);">\${chapterCount} Chapters · Active</span>
              </div>
              <h3 class="subject-select-title">Arithmetic</h3>
              <p class="subject-select-desc">
                Daksh Book quantitative aptitude syllabus covering \${chapterCount} key topics for banking exams — Simplification, Number Series, Commercial Math, Work & Time, Modern Math, and Data Interpretation.
              </p>
              <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:14px;">
                <span class="badge badge-muted" style="font-size:0.75rem;">1. Simplification &amp; Approx</span>
                <span class="badge badge-muted" style="font-size:0.75rem;">2. Number Series</span>
                <span class="badge badge-muted" style="font-size:0.75rem;">3. Quadratic Equation</span>
                <span class="badge badge-muted" style="font-size:0.75rem;">4. Ratio &amp; Proportion</span>
                <span class="badge badge-primary" style="font-size:0.75rem; background:#059669;">+ 16 more</span>
              </div>
            </div>
            <div class="subject-select-footer" style="color:#059669;">
              <span>Explore \${chapterCount} Chapters Syllabus</span>
              <span>&rarr;</span>
            </div>
          </a>

          <!-- Daksh Reasoning Subject Card (Placeholder) -->
          <div class="subject-select-card" style="opacity: 0.85; border: 1.5px dashed var(--border-color); background: var(--bg-secondary);">
            <div>
              <div class="subject-select-header">
                <div class="subject-select-icon" style="background:rgba(124, 58, 237, 0.1); color:#7c3aed;">🧠</div>
                <span class="badge badge-muted">Coming Soon</span>
              </div>
              <h3 class="subject-select-title" style="color:var(--text-muted);">Reasoning Ability</h3>
              <p class="subject-select-desc">
                Comprehensive logical and analytical syllabus for Daksh Book will appear here once syllabus and question data are uploaded.
              </p>
              <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:14px;">
                <span class="badge badge-muted" style="font-size:0.75rem;">Syllabus TBD</span>
                <span class="badge badge-muted" style="font-size:0.75rem;">Awaiting Data</span>
              </div>
            </div>
            <div class="subject-select-footer" style="color:var(--text-muted);">
              <span>Awaiting Syllabus Data</span>
              <span>🔒</span>
            </div>
          </div>
        </div>
      </div>
    \`;

    app.innerHTML = html;
    window.scrollTo(0, 0);
  }

  `;

  content = content.substring(0, startIdx) + newFunction + content.substring(endIdx);
  fs.writeFileSync(filePath, content, 'utf8');
  console.log('Updated ' + filePath);
}

updateFile('d:/bp/js/app.js');
updateFile('d:/bp/app.js');
