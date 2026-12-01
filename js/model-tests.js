/* Model Tests Module - BankPrep Pro */
(function() {
  'use strict';

  var range = function(a, b) { var r = []; for (var i = a; i <= b; i++) r.push(i); return r; };
  function mk(prefix, nums) {
    return nums.map(function(n) {
      return { file: prefix + '-' + n + '.js', key: prefix + '-' + n, title: 'Mock Test ' + n };
    });
  }

  var SECTIONS = [
    { id: 'sa', name: 'Sitting Arrangement', icon: '⇄', tests: mk('sitting-arrangement', range(1, 5)) },
    { id: 'ar', name: 'Analytical Reasoning', icon: '∴', tests: mk('analytical-reasoning', [1].concat(range(6, 100))) }
  ];

  var $ = function(id) { return document.getElementById(id); };
  function el(t, c, x) {
    var e = document.createElement(t);
    if (c) e.className = c;
    if (x != null) e.textContent = x;
    return e;
  }
  function ld(k) { try { return JSON.parse(localStorage.getItem('bpp:' + k)) || {}; } catch(e) { return {}; } }
  function sv(k, s) { try { localStorage.setItem('bpp:' + k, JSON.stringify(s)); } catch(e) {} }

  var closed = {};
  function status(s) {
    if (s.submitted) return 'completed';
    return Object.keys(s.answers || {}).length ? 'progress' : 'none';
  }
  function isDone(s) { return !!(s.done || s.submitted); }

  var cache = {};
  function loadBank(test) {
    return new Promise(function(res, rej) {
      if (cache[test.key]) return res(cache[test.key]);
      var sc = document.createElement('script');
      sc.src = 'js/model-tests/' + test.file;
      sc.onload = function() {
        var qs = window.QBANK && window.QBANK[test.key];
        if (!qs) return rej(new Error('Question bank "' + test.key + '" not found in ' + test.file));
        cache[test.key] = { dirs: window.ANALYTICAL_DIRECTIONS || [], pas: window.ANALYTICAL_PASSAGES || {}, qs: qs };
        sc.remove();
        res(cache[test.key]);
      };
      sc.onerror = function() {
        rej(new Error('Could not load js/model-tests/' + test.file));
      };
      document.head.appendChild(sc);
    });
  }

  var R = null, timerId = null;
  function fmt(n) {
    var m = Math.floor(n / 60), s = n % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }
  function persist() {
    if (!R) return;
    var s = ld(R.test.key);
    s.answers = R.answers;
    s.ver = R.ver;
    s.elapsed = R.elapsed;
    s.submitted = R.submitted;
    if (R.submitted) { s.score = R.score; s.total = R.total; }
    sv(R.test.key, s);
  }
  function stopTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  }

  function setMsg(t) {
    var m = $('mt-msg'), sp = $('mt-split');
    if (m) {
      m.style.display = t == null ? 'none' : 'block';
      m.textContent = t || '';
    }
    if (sp) {
      sp.style.display = t != null ? 'none' : 'grid';
    }
  }

  function setList() {
    if (!R) return;
    R.list = R.b.qs.filter(function(q) { return q.version === R.ver; }).sort(function(a, b) { return a.number - b.number; });
    R.idx = Math.min(R.idx, Math.max(0, R.list.length - 1));
  }

  function getCorrectOpt(q) {
    if (typeof q.a === 'number') return q.a;
    if (typeof q.correct === 'number') return (q.correct > 0 ? q.correct - 1 : q.correct);
    return null;
  }

  function draw() {
    if (!R || !R.list.length) return;
    var q = R.list[R.idx];
    if (!q) return;

    var dh = $('mt-dh'), pt = $('mt-pt'), qn = $('mt-qn'), ask = $('mt-ask'), sl = $('mt-stm'), o = $('mt-opts'), note = $('mt-note');
    if (dh) dh.textContent = q.directionHeading || q.directionLabel || '';
    if (pt) pt.textContent = (R.b.pas && (R.b.pas[q.passageKey] || R.b.pas[q.number + '|' + q.version])) || '';
    if (qn) qn.textContent = 'Question ' + q.number + ' of ' + R.list[R.list.length - 1].number + (q.version ? ' · Version ' + q.version : '');
    if (ask) ask.textContent = q.ask || q.question || '';

    if (sl) {
      sl.innerHTML = '';
      (q.statements || []).forEach(function(t) { sl.appendChild(el('li', null, t)); });
    }

    if (o) {
      o.innerHTML = '';
      var options = q.o || q.options || [];
      var corr = getCorrectOpt(q);
      options.forEach(function(t, i) {
        var b = el('button', 'mt-opt');
        b.type = 'button';
        b.appendChild(el('span', 'r'));
        b.appendChild(el('span', null, (i + 1) + '. ' + t));
        if (R.answers[q.id] === i) b.classList.add('sel');
        if (R.submitted && corr !== null) {
          if (i === corr) b.className = 'mt-opt good';
          else if (R.answers[q.id] === i) b.className = 'mt-opt wrong';
        }
        b.onclick = function() {
          if (R.submitted) return;
          R.answers[q.id] = i;
          persist();
          draw();
        };
        o.appendChild(b);
      });
    }

    if (note) {
      var corr = getCorrectOpt(q);
      note.textContent = R.submitted && corr === null ? 'No answer key is included for this question.' : '';
    }

    var prev = $('mt-prev'), next = $('mt-next'), clr = $('mt-clear'), sub = $('mt-submit');
    if (prev) prev.disabled = R.idx === 0;
    if (next) next.disabled = R.idx === R.list.length - 1;
    if (clr) clr.disabled = R.submitted;
    if (sub) sub.style.display = R.submitted ? 'none' : '';

    // PALETTE: Filter only questions that belong to the current direction
    var pal = $('mt-pal');
    var pTitle = $('mt-pal-title');
    if (pal) {
      pal.innerHTML = '';
      var curDir = q.directionLabel || '';
      var dirQs = R.list.filter(function(x) {
        return curDir ? x.directionLabel === curDir : true;
      });

      if (pTitle) {
        pTitle.textContent = (curDir ? curDir + ' Questions' : 'Question Palette');
      }

      dirQs.forEach(function(x) {
        var listIdx = R.list.indexOf(x);
        var b = el('button', null, String(x.number));
        b.type = 'button';
        var cOpt = getCorrectOpt(x);
        if (R.answers[x.id] != null) b.classList.add('ans');
        if (R.submitted && cOpt !== null && R.answers[x.id] != null) {
          b.className = (R.answers[x.id] === cOpt ? 'ok' : 'no');
        }
        if (listIdx === R.idx) b.classList.add('cur');
        b.onclick = function() {
          R.idx = listIdx;
          draw();
        };
        pal.appendChild(b);
      });
    }

    var rs = $('mt-result');
    if (rs) {
      rs.style.display = R.submitted ? 'block' : 'none';
      if (R.submitted) {
        var an = R.list.filter(function(x) { return R.answers[x.id] != null; }).length;
        rs.textContent = R.total
          ? ('Score: ' + R.score + ' / ' + R.total + ' (keyed questions) · Answered ' + an + ' of ' + R.list.length)
          : ('Submitted · Answered ' + an + ' of ' + R.list.length + ' · (No answer key)');
      }
    }

    var rp = document.querySelector('.mt-pane.right');
    if (rp) rp.scrollTop = 0;
  }

  function openTest(sec, test, container) {
    var home = $('mt-home'), runner = $('mt-runner');
    if (home) home.style.display = 'none';
    if (runner) runner.style.display = 'flex';
    document.body.classList.add('exam-mode');

    var rtitle = $('mt-rtitle');
    if (rtitle) rtitle.textContent = sec.name + ' – ' + test.title;

    setMsg('Loading test questions...');
    loadBank(test).then(function(b) {
      var s = ld(test.key);
      var vers = [];
      b.qs.forEach(function(q) { if (vers.indexOf(q.version) < 0) vers.push(q.version); });
      vers.sort();
      R = {
        sec: sec,
        test: test,
        b: b,
        vers: vers,
        ver: (s.ver && vers.indexOf(s.ver) >= 0) ? s.ver : vers[0],
        answers: s.answers || {},
        submitted: !!s.submitted,
        elapsed: s.elapsed || 0,
        idx: 0,
        score: s.score,
        total: s.total
      };

      var sel = $('mt-ver');
      if (sel) {
        sel.innerHTML = '';
        vers.forEach(function(v) {
          var o = document.createElement('option');
          o.value = v;
          o.textContent = 'Version ' + v;
          sel.appendChild(o);
        });
        sel.value = R.ver;
        sel.style.display = vers.length < 2 ? 'none' : '';
        sel.onchange = function() {
          R.ver = this.value;
          R.idx = 0;
          setList();
          persist();
          draw();
        };
      }

      setList();
      setMsg(null);
      draw();
      stopTimer();

      var timerEl = $('mt-timer');
      if (timerEl) timerEl.textContent = fmt(R.elapsed);
      if (!R.submitted) {
        timerId = setInterval(function() {
          R.elapsed++;
          if (timerEl) timerEl.textContent = fmt(R.elapsed);
          if (R.elapsed % 15 === 0) persist();
        }, 1000);
      }
    }).catch(function(e) {
      setMsg(e.message);
    });
  }

  function renderView(container) {
    if (!container) return;
    container.innerHTML = `
      <div id="mt-home" class="mt-wrap">
        <nav class="crumb" style="margin-bottom:16px;">
          <a href="#/book/sreedhar">Dashboard</a> &rsaquo;
          <span><b>Model Tests</b></span>
        </nav>
        <div class="mt-top">
          <div>
            <a href="#/book/sreedhar" class="btn sm alt mb-3" style="display:inline-flex;align-items:center;gap:6px;">&larr; Back to Dashboard</a>
            <h2>🎯 Model Tests (Sitting &amp; Analytical Reasoning)</h2>
            <div class="sub" id="mt-overall">0 of 0 mock tests done</div>
          </div>
          <button class="btn sm alt" id="mt-resetAll">Reset all progress</button>
        </div>
        <div id="mt-sections"></div>
      </div>

      <div id="mt-runner" style="display:none;">
        <div class="mt-rb">
          <button class="btn sm alt" id="mt-back">&larr; Exit Test</button>
          <div class="ttl" id="mt-rtitle"></div>
          <select class="btn sm" id="mt-ver" style="display:none;"></select>
          <span class="timer" id="mt-timer" style="font-weight:700;font-size:15px;color:var(--text-primary);">00:00</span>
          <button class="btn pri sm" id="mt-submit">Submit Test</button>
        </div>
        <div id="mt-msg" class="mt-msg" style="display:none;"></div>
        <div id="mt-split" class="mt-split">
          <div class="mt-pane left">
            <div class="mt-pbox">
              <h4 id="mt-dh"></h4>
              <p id="mt-pt"></p>
            </div>
          </div>
          <div class="mt-pane right">
            <div class="mt-res-bar" id="mt-result" style="display:none;"></div>
            <div class="mt-qhead">
              <span class="qn" id="mt-qn"></span>
            </div>
            <div class="mt-ask" id="mt-ask"></div>
            <ul class="mt-stms" id="mt-stm"></ul>
            <div class="mt-opts" id="mt-opts"></div>
            <div style="font-size:12px;color:var(--text-muted);margin-bottom:12px;" id="mt-note"></div>
            <div class="mt-foot">
              <button class="btn sm" id="mt-prev">&larr; Previous</button>
              <button class="btn sm alt" id="mt-clear">Clear Choice</button>
              <button class="btn sm" id="mt-next">Next &rarr;</button>
            </div>
            <div class="mt-pal-box">
              <div class="mt-pal-title" id="mt-pal-title">QUESTION PALETTE</div>
              <div class="mt-pal" id="mt-pal"></div>
            </div>
          </div>
        </div>
      </div>
    `;

    var secRoot = $('mt-sections');
    var tot = 0, dn = 0;

    SECTIONS.forEach(function(sec) {
      var d = sec.tests.filter(function(t) { return isDone(ld(t.key)); }).length;
      tot += sec.tests.length;
      dn += d;

      var box = el('section', 'mt-sec' + (closed[sec.id] ? ' closed' : ''));
      var h = el('button', 'mt-sec-h');
      h.type = 'button';
      h.appendChild(el('div', 'mt-ico', sec.icon));

      var t = el('div', 'mt-sec-t'), row = el('div', 'row');
      row.appendChild(el('b', null, sec.name));
      row.appendChild(el('span', 'mt-pill', sec.tests.length + ' Mock Tests'));
      t.appendChild(row);

      var p = el('div', 'mt-prog');
      p.appendChild(el('span', null, d + '/' + sec.tests.length + ' done'));
      var bar = el('div', 'mt-bar'), i = el('i');
      i.style.width = (100 * d / sec.tests.length) + '%';
      bar.appendChild(i);
      p.appendChild(bar);
      t.appendChild(p);

      h.appendChild(t);
      h.appendChild(el('span', 'mt-chev', '▼'));
      h.onclick = function() {
        closed[sec.id] = !closed[sec.id];
        box.classList.toggle('closed', !!closed[sec.id]);
      };
      box.appendChild(h);

      var g = el('div', 'mt-grid');
      sec.tests.forEach(function(test) {
        var s = ld(test.key), st = status(s);
        var c = el('div', 'mt-tc');
        var th = el('div', 'mt-tc-h');
        th.appendChild(el('div', 'mt-ico', sec.icon));
        var tt = el('div');
        tt.appendChild(el('b', null, test.title));
        tt.appendChild(el('span', null, sec.name));
        th.appendChild(tt);
        c.appendChild(th);

        var b = el('div', 'mt-badge ' + st);
        b.appendChild(el('span', 'mt-dot'));
        b.appendChild(document.createTextNode(st === 'none' ? 'Not Attempted' : st === 'progress' ? 'In Progress' : ('Completed' + (s.total ? ' · ' + s.score + '/' + s.total : ''))));
        c.appendChild(b);

        var a = el('div', 'mt-act');
        var sb = el('button', 'mt-start', (st === 'none' ? '▶ Start Test' : st === 'progress' ? '▶ Resume' : '▶ Review'));
        sb.type = 'button';
        sb.onclick = function() { openTest(sec, test, container); };
        a.appendChild(sb);

        var cb = el('button', 'mt-chk' + (s.done ? ' on' : ''), '✓');
        cb.type = 'button';
        cb.title = 'Mark as done';
        cb.onclick = function() {
          var x = ld(test.key);
          x.done = !x.done;
          sv(test.key, x);
          renderView(container);
        };
        a.appendChild(cb);
        c.appendChild(a);
        g.appendChild(c);
      });
      box.appendChild(g);
      secRoot.appendChild(box);
    });

    var ov = $('mt-overall');
    if (ov) ov.textContent = dn + ' of ' + tot + ' mock tests done';

    var rst = $('mt-resetAll');
    if (rst) {
      rst.onclick = function() {
        if (confirm('Clear all saved progress for Model Tests?')) {
          SECTIONS.forEach(function(s) {
            s.tests.forEach(function(t) {
              try { localStorage.removeItem('bpp:' + t.key); } catch(e) {}
            });
          });
          renderView(container);
        }
      };
    }

    var back = $('mt-back');
    if (back) {
      back.onclick = function() {
        stopTimer();
        persist();
        R = null;
        document.body.classList.remove('exam-mode');
        renderView(container);
      };
    }

    var prev = $('mt-prev');
    if (prev) prev.onclick = function() { if (R && R.idx > 0) { R.idx--; draw(); } };

    var next = $('mt-next');
    if (next) next.onclick = function() { if (R && R.idx < R.list.length - 1) { R.idx++; draw(); } };

    var clr = $('mt-clear');
    if (clr) clr.onclick = function() { if (R) { var q = R.list[R.idx]; delete R.answers[q.id]; persist(); draw(); } };

    var sub = $('mt-submit');
    if (sub) {
      sub.onclick = function() {
        if (!R) return;
        var an = R.list.filter(function(x) { return R.answers[x.id] != null; }).length;
        if (!confirm('Submit now? You answered ' + an + ' of ' + R.list.length + ' questions.')) return;
        var sc = 0, tt = 0;
        R.list.forEach(function(x) {
          var cOpt = getCorrectOpt(x);
          if (cOpt !== null) {
            tt++;
            if (R.answers[x.id] === cOpt) sc++;
          }
        });
        R.submitted = true;
        R.score = sc;
        R.total = tt;
        stopTimer();
        persist();
        draw();
      };
    }
  }

  window.BankPrepModelTests = {
    render: renderView
  };
})();
