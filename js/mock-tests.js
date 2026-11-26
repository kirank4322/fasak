/* ============================================================
   Chapter-wise Mock Tests — BankPrep Pro
   File: js/mock-tests.js

   HOW TO CONNECT CONTENT LATER:
     Set the "file" property of any test object to a URL/path
     and the "Start Test →" button will automatically become
     active and open that file in a new tab.
   ============================================================ */

(function () {
  'use strict';

  // ── DATA CONFIG ────────────────────────────────────────────
  // Edit ONLY this array to connect content later.
  // Accent colors give each chapter its own visual identity.
  const mockTests = [
    {
      chapter: 'Percentages',
      icon: '%',
      color: '#6366f1',   // indigo
      tests: [
        { name: 'Mock Test 1', file: 'data/arithmetic/percentages-mock-1.js', testId: 'mock-percentages-1' },
        { name: 'Mock Test 2', file: 'data/arithmetic/percentages-mock-2.js', testId: 'mock-percentages-2' },
        { name: 'Mock Test 3', file: 'data/arithmetic/percentages-mock-3.js', testId: 'mock-percentages-3' },
        { name: 'Mock Test 4', file: 'data/arithmetic/percentages-mock-4.js', testId: 'mock-percentages-4' },
        { name: 'Mock Test 5', file: 'data/arithmetic/percentages-mock-5.js', testId: 'mock-percentages-5' },
      ],
    },
    {
      chapter: 'Profit and Loss',
      icon: '₹',
      color: '#10b981',   // emerald
      tests: [
        { name: 'Mock Test 1', file: 'data/arithmetic/profit-loss-mock-1.js', testId: 'mock-profit-loss-1' },
        { name: 'Mock Test 2', file: 'data/arithmetic/profit-loss-mock-2.js', testId: 'mock-profit-loss-2' },
        { name: 'Mock Test 3', file: 'data/arithmetic/profit-loss-mock-3.js', testId: 'mock-profit-loss-3' },
        { name: 'Mock Test 4', file: 'data/arithmetic/profit-loss-mock-4.js', testId: 'mock-profit-loss-4' },
        { name: 'Mock Test 5', file: 'data/arithmetic/profit-loss-mock-5.js', testId: 'mock-profit-loss-5' },
        { name: 'Mock Test 6', file: 'data/arithmetic/profit-loss-mock-6.js', testId: 'mock-profit-loss-6' },
      ],
    },
    {
      chapter: 'Simple Interest',
      icon: '📐',
      color: '#f59e0b',   // amber
      tests: [
        { name: 'Mock Test 1', file: 'data/arithmetic/simple-interest-mock-1.js', testId: 'mock-simple-interest-1' },
        { name: 'Mock Test 2', file: 'data/arithmetic/simple-interest-mock-2.js', testId: 'mock-simple-interest-2' },
      ],
    },
    {
      chapter: 'Compound Interest',
      icon: '📈',
      color: '#ec4899',   // pink
      tests: [
        { name: 'Mock Test 1', file: 'data/arithmetic/compound-interest-mock-1.js', testId: 'mock-compound-interest-1' },
        { name: 'Mock Test 2', file: 'data/arithmetic/compound-interest-mock-2.js', testId: 'mock-compound-interest-2' },
      ],
    },
    {
      chapter: 'Ratio and Proportion',
      icon: '⚖️',
      color: '#8b5cf6',   // violet
      tests: [
        { name: 'Mock Test 1', file: 'data/arithmetic/ratio-proportion-mock-1.js', testId: 'mock-ratio-proportion-1' },
        { name: 'Mock Test 2', file: 'data/arithmetic/ratio-proportion-mock-2.js', testId: 'mock-ratio-proportion-2' },
        { name: 'Mock Test 3', file: 'data/arithmetic/ratio-proportion-mock-3.js', testId: 'mock-ratio-proportion-3' },
        { name: 'Mock Test 4', file: 'data/arithmetic/ratio-proportion-mock-4.js', testId: 'mock-ratio-proportion-4' },
        { name: 'Mock Test 5', file: 'data/arithmetic/ratio-proportion-mock-5.js', testId: 'mock-ratio-proportion-5' },
        { name: 'Mock Test 6', file: 'data/arithmetic/ratio-proportion-mock-6.js', testId: 'mock-ratio-proportion-6' },
        { name: 'Mock Test 7', file: 'data/arithmetic/ratio-proportion-mock-7.js', testId: 'mock-ratio-proportion-7' },
        { name: 'Mock Test 8', file: 'data/arithmetic/ratio-proportion-mock-8.js', testId: 'mock-ratio-proportion-8' },
      ],
    },
    {
      chapter: 'Partnership',
      icon: '🤝',
      color: '#06b6d4',   // cyan
      tests: [
        { name: 'Mock Test 1', file: 'data/arithmetic/partnership-mock-1.js', testId: 'mock-partnership-1' },
        { name: 'Mock Test 2', file: 'data/arithmetic/partnership-mock-2.js', testId: 'mock-partnership-2' },
      ],
    },
    {
      chapter: 'Averages',
      icon: '📊',
      color: '#f97316',   // orange
      tests: [
        { name: 'Mock Test 1', file: '' },
        { name: 'Mock Test 2', file: '' },
        { name: 'Mock Test 3', file: '' },
        { name: 'Mock Test 4', file: '' },
        { name: 'Mock Test 5', file: '' },
        { name: 'Mock Test 6', file: '' },
        { name: 'Mock Test 7', file: '' },
        { name: 'Mock Test 8', file: '' },
        { name: 'Mock Test 9', file: '' },
      ],
    },
    {
      chapter: 'Mixtures and Allegations',
      icon: '🧪',
      color: '#14b8a6',   // teal
      tests: [
        { name: 'Mock Test 1', file: 'data/arithmetic/mixtures-allegations-mock-1.js', testId: 'mock-mixtures-allegations-1' },
        { name: 'Mock Test 2', file: 'data/arithmetic/mixtures-allegations-mock-2.js', testId: 'mock-mixtures-allegations-2' },
        { name: 'Mock Test 3', file: 'data/arithmetic/mixtures-allegations-mock-3.js', testId: 'mock-mixtures-allegations-3' },
        { name: 'Mock Test 4', file: 'data/arithmetic/mixtures-allegations-mock-4.js', testId: 'mock-mixtures-allegations-4' },
        { name: 'Mock Test 5', file: 'data/arithmetic/mixtures-allegations-mock-5.js', testId: 'mock-mixtures-allegations-5' },
      ],
    },
    {
      chapter: 'Time and Distance',
      icon: '🚗',
      color: '#3b82f6',   // blue
      tests: [
        { name: 'Mock Test 1', file: 'data/arithmetic/time-distance-mock-1.js', testId: 'mock-time-distance-1' },
        { name: 'Mock Test 2', file: 'data/arithmetic/time-distance-mock-2.js', testId: 'mock-time-distance-2' },
        { name: 'Mock Test 3', file: 'data/arithmetic/time-distance-mock-3.js', testId: 'mock-time-distance-3' },
      ],
    },
    {
      chapter: 'Trains',
      icon: '🚆',
      color: '#a855f7',   // purple
      tests: [
        { name: 'Mock Test 1', file: 'data/arithmetic/trains-mock-1.js', testId: 'mock-trains-1' },
        { name: 'Mock Test 2', file: 'data/arithmetic/trains-mock-2.js', testId: 'mock-trains-2' },
      ],
    },
    {
      chapter: 'Pipes and Cisterns',
      icon: '🚰',
      color: '#ef4444',   // red
      tests: [
        { name: 'Mock Test 1', file: '' },
        { name: 'Mock Test 2', file: '' },
        { name: 'Mock Test 3', file: '' },
      ],
    },
    {
      chapter: 'LCM and HCF',
      icon: '🔢',
      color: '#d946ef',   // fuchsia
      tests: [
        { name: 'Mock Test 1', file: '' },
        { name: 'Mock Test 2', file: '' },
        { name: 'Mock Test 3', file: '' },
      ],
    },
    {
      chapter: 'Data Analysis',
      icon: '📉',
      color: '#84cc16',   // lime
      tests: [
        { name: 'Mock Test 1', file: '' },
      ],
    },
  ];

  // ── LOCALSTORAGE HELPERS ───────────────────────────────────
  const LS_KEY = 'cmt_done_v1';

  function getDoneSet() {
    try {
      return new Set(JSON.parse(localStorage.getItem(LS_KEY) || '[]'));
    } catch (_) {
      return new Set();
    }
  }

  function saveDoneSet(set) {
    localStorage.setItem(LS_KEY, JSON.stringify([...set]));
  }

  function testKey(chapterName, testName) {
    return `${chapterName}::${testName}`;
  }

  // ── HELPERS ───────────────────────────────────────────────
  function hexToRgb(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `${r},${g},${b}`;
  }

  function totalTests() {
    return mockTests.reduce((s, c) => s + c.tests.length, 0);
  }

  // ── CHAPTER BLOCK HTML ─────────────────────────────────────
  function renderChapterBlock(chapterObj, chIdx, doneSet, hidden) {
    const { chapter, icon, color, tests } = chapterObj;
    const rgb = hexToRgb(color);
    const total = tests.length;
    const done  = tests.filter(t => doneSet.has(testKey(chapter, t.name))).length;
    const pct   = total ? Math.round((done / total) * 100) : 0;
    const blockId = `cmt-block-${chIdx}`;
    const bodyId  = `cmt-body-${chIdx}`;

    const cards = tests.map((t, tIdx) => {
      const key     = testKey(chapter, t.name);
      const isDone  = doneSet.has(key);
      const hasFile = !!t.file;
      const cardId  = `cmt-card-${chIdx}-${tIdx}`;

      return `
        <div class="cmt-card"
             id="${cardId}"
             data-chapter-idx="${chIdx}"
             data-test-idx="${tIdx}"
             data-key="${key}"
             data-file="${t.file || ''}"
             style="border-top-color:${color};">

          <div class="cmt-card-top">
            <div class="cmt-card-icon-wrap"
                 style="background:rgba(${rgb},0.12); color:${color};">
              ${icon}
            </div>
            <div class="cmt-card-meta">
              <p class="cmt-card-title">${t.name}</p>
              <p class="cmt-card-chapter">${chapter}</p>
            </div>
          </div>

          <div class="cmt-status-chip ${isDone ? 'completed' : 'not-attempted'}">
            ${isDone ? '✅ Completed' : '⭕ Not Attempted'}
          </div>

          <div class="cmt-card-footer">
            <button class="cmt-btn-start ${hasFile ? 'active-test' : 'coming-soon'}"
                    ${!hasFile ? 'disabled title="Content coming soon"' : ''}
                    data-file="${t.file || ''}"
                    data-testid="${t.testId || ''}"
                    aria-label="${hasFile ? 'Start ' + t.name : 'Coming soon'}">
              ${hasFile ? '▶ Start Test →' : '🔒 Coming Soon'}
            </button>
            <button class="cmt-mark-done-btn ${isDone ? 'done' : ''}"
                    title="${isDone ? 'Mark as Not Done' : 'Mark as Done'}"
                    data-key="${key}"
                    data-chapter-idx="${chIdx}"
                    aria-label="${isDone ? 'Mark as Not Done' : 'Mark as Done'}">
              ${isDone ? '✅' : '☑'}
            </button>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="cmt-chapter-block" id="${blockId}" data-chapter-idx="${chIdx}"
           ${hidden ? 'style="display:none"' : ''}>
        <div class="cmt-ch-header" data-toggle="${bodyId}">
          <div class="cmt-ch-icon"
               style="background:rgba(${rgb},0.14); color:${color};">${icon}</div>
          <div class="cmt-ch-info">
            <div class="cmt-ch-title-row">
              <h3 class="cmt-ch-name">${chapter}</h3>
              <span class="cmt-ch-count-badge"
                    style="background:rgba(${rgb},0.14); color:${color}; border:1px solid rgba(${rgb},0.3);">
                ${total} Mock Test${total !== 1 ? 's' : ''}
              </span>
            </div>
            <div class="cmt-ch-progress-row">
              <span class="cmt-ch-progress-text" id="cmt-prog-text-${chIdx}">${done}/${total} done</span>
              <div class="cmt-ch-progress-bar-wrap">
                <div class="cmt-ch-progress-bar-fill"
                     id="cmt-prog-bar-${chIdx}"
                     style="width:${pct}%; background:${color};"></div>
              </div>
            </div>
          </div>
          <span class="cmt-ch-chevron" id="cmt-chevron-${chIdx}">▶</span>
        </div>
        <div class="cmt-ch-body" id="${bodyId}">
          <div class="cmt-cards-grid">${cards}</div>
        </div>
      </div>
    `;
  }

  // ── MAIN RENDER FUNCTION ───────────────────────────────────
  // Called by renderDashboard() or renderMockTestsPage() — inserts the chapter blocks.
  function renderMockTestsSection(containerEl) {
    const doneSet = getDoneSet();

    // Build chapter blocks
    const blocksHtml = mockTests.map((ch, i) =>
      renderChapterBlock(ch, i, doneSet, false)
    ).join('');

    const sectionHtml = `
      <div class="cmt-section" id="cmt-root">
        <!-- Chapter Blocks -->
        <div id="cmt-chapters">${blocksHtml}</div>
      </div>
    `;

    containerEl.insertAdjacentHTML('beforeend', sectionHtml);

    // Wire up all interactions
    _bindEvents(containerEl);
  }

  // ── EVENT BINDING ──────────────────────────────────────────
  function _bindEvents(root) {

    // ── Collapsible chapter headers ──
    root.querySelectorAll('.cmt-ch-header').forEach(hdr => {
      hdr.addEventListener('click', () => {
        const bodyId  = hdr.dataset.toggle;
        const chIdx   = hdr.closest('.cmt-chapter-block').dataset.chapterIdx;
        const body    = document.getElementById(bodyId);
        const chevron = document.getElementById(`cmt-chevron-${chIdx}`);
        const isOpen  = body.classList.contains('open');
        body.classList.toggle('open', !isOpen);
        chevron.classList.toggle('open', !isOpen);
      });
    });

    // ── Start Test buttons ──
    root.querySelectorAll('.cmt-btn-start.active-test').forEach(btn => {
      btn.addEventListener('click', () => {
        const testId = btn.dataset.testid;
        const file = btn.dataset.file;
        if (testId && window.startTest && window.APP_CONFIG) {
          const testConf = (window.APP_CONFIG.tests || []).find(t => t.id === testId);
          if (testConf) {
            window.startTest(testConf, { lim: testConf.count || 30 });
            return;
          }
        }
        if (file) window.open(file, '_blank', 'noopener,noreferrer');
      });
    });

    // ── Mark as Done toggle ──
    root.addEventListener('click', e => {
      const btn = e.target.closest('.cmt-mark-done-btn');
      if (!btn) return;

      const key      = btn.dataset.key;
      const chIdx    = parseInt(btn.dataset.chapterIdx, 10);
      const doneSet  = getDoneSet();

      if (doneSet.has(key)) {
        doneSet.delete(key);
      } else {
        doneSet.add(key);
      }
      saveDoneSet(doneSet);

      // Update the card's status chip
      const card     = btn.closest('.cmt-card');
      const isDone   = doneSet.has(key);
      const chip     = card.querySelector('.cmt-status-chip');
      chip.className = `cmt-status-chip ${isDone ? 'completed' : 'not-attempted'}`;
      chip.textContent = isDone ? '✅ Completed' : '⭕ Not Attempted';

      btn.className  = `cmt-mark-done-btn ${isDone ? 'done' : ''}`;
      btn.title      = isDone ? 'Mark as Not Done' : 'Mark as Done';
      btn.textContent = isDone ? '✅' : '☑';

      // Update the chapter progress bar
      _refreshChapterProgress(chIdx, doneSet);
    });
  }

  // ── PROGRESS REFRESH ──────────────────────────────────────
  function _refreshChapterProgress(chIdx, doneSet) {
    const ch = mockTests[chIdx];
    if (!ch) return;
    const total = ch.tests.length;
    const done  = ch.tests.filter(t => doneSet.has(testKey(ch.chapter, t.name))).length;
    const pct   = total ? Math.round((done / total) * 100) : 0;

    const bar  = document.getElementById(`cmt-prog-bar-${chIdx}`);
    const text = document.getElementById(`cmt-prog-text-${chIdx}`);
    if (bar)  bar.style.width = pct + '%';
    if (text) text.textContent = `${done}/${total} done`;
  }

  // ── PUBLIC API ─────────────────────────────────────────────
  window.MockTests = { renderSection: renderMockTestsSection };

})();
