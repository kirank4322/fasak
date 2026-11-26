with open('js/app.js', 'r', encoding='utf-8') as f:
    c = f.read()

target = "'problems-on-numbers-1': { raw: 140, main: 35 },"
replacement = "'problems-on-numbers-1': { raw: 140, main: 35 },\n    'di-1': { raw: 540, main: 135 },"

if target in c and "'di-1':" not in c:
    c = c.replace(target, replacement)
    print("Added di-1 to KNOWN_GROUPED_TESTS in js/app.js")
else:
    print("Already in js/app.js or target not found")

# Check subpart AB mode
target2 = """<label class="subpart-pill" title="Test only sub-part B in sequential order (1st question, 2nd question...)">
                      <input type="radio" name="subpart_mode_${esc(t.id)}" value="B">
                      <span class="pill-btn">Only Part B</span>
                    </label>"""

repl2 = target2 + """\n                    <label class="subpart-pill" title="Test only Part A and Part B (2 variations per question)">
                      <input type="radio" name="subpart_mode_${esc(t.id)}" value="AB">
                      <span class="pill-btn">Only Part A &amp; B</span>
                    </label>"""

if target2 in c and 'value="AB"' not in c:
    c = c.replace(target2, repl2)
    print("Added Only Part A & B pill to js/app.js")

# Check updateFormSummary
target3 = "} else if (subMode === 'A' || subMode === 'B' || subMode === 'C' || subMode === 'D') {"
repl3 = """} else if (subMode === 'AB') {
          totalSelected = qCount * 2;
          infoText = `Testing Part A & Part B only: Question ${fromVal} to ${toVal} (Total: ${totalSelected} Questions).`;
          if (fromHint) fromHint.textContent = `Question ${fromVal} (Parts A & B)`;
          if (toHint) toHint.textContent = `Question ${toVal} (Parts A & B)`;
        } else if (subMode === 'A' || subMode === 'B' || subMode === 'C' || subMode === 'D') {"

if target3 in c and "subMode === 'AB'" not in c:
    c = c.replace(target3, repl3)
    print("Added subMode === 'AB' in updateFormSummary")

# Check startTest
target4 = """if (subMode === 'A' || subMode === 'B' || subMode === 'C' || subMode === 'D') {
          qs = qs.filter(q => q.subPart === subMode);"""

repl4 = """if (subMode === 'AB') {
          qs = qs.filter(q => q.subPart === 'A' || q.subPart === 'B');
        } else if (subMode === 'A' || subMode === 'B' || subMode === 'C' || subMode === 'D') {
          qs = qs.filter(q => q.subPart === subMode);"""

if target4 in c and "subMode === 'AB'" not in c:
    c = c.replace(target4, repl4)
    print("Added subMode === 'AB' filter in startTest")

# Check subPart regex
target5 = """const m = String(q.n || '').match(/^(\\d+)(?:\\(([A-Za-z])\\))?/);
        if (m) {
          groupNum = parseInt(m[1], 10);
          subPart = (m[2] || '').toUpperCase();
          displayN = q.n;
        }"""

repl5 = """const m = String(q.n || '').match(/^(\\d+)(?:\\(([A-Za-z])\\)|([A-Za-z]))/);
        if (m) {
          groupNum = parseInt(m[1], 10);
          subPart = (m[2] || m[3] || '').toUpperCase();
          displayN = q.n;
        }"""

if target5 in c:
    c = c.replace(target5, repl5)
    print("Updated subPart regex in startTest")

with open('js/app.js', 'w', encoding='utf-8') as f:
    f.write(c)

# Sync to root app.js
with open('app.js', 'w', encoding='utf-8') as f:
    f.write(c)
print("js/app.js synced to root app.js")
