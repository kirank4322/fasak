import os, json, re

data_dir = "data"
passed = 0
failed = 0
results = []

for root, dirs, files in os.walk(data_dir):
    for f in sorted(files):
        if f.endswith('.js') and f != 'config.js':
            p = os.path.join(root, f)
            try:
                c = open(p, 'r', encoding='utf-8').read()
                # Match the array assignment: QBANK... = [ ... ];
                # Find the position of QBANK assignment to array
                m = re.search(r'QBANK[^=]*=\s*(?:QBANK[^=]*=\s*)*(\[[\s\S]*\])\s*;?\s*$', c)
                if not m:
                    # fallback: look for the last '[ ... ]'
                    # specifically start from the first '[' after the last '='
                    last_eq = c.rfind('=')
                    start_b = c.find('[', last_eq)
                    end_b = c.rfind(']')
                    json_str = c[start_b:end_b+1]
                else:
                    json_str = m.group(1)

                data = json.loads(json_str)
                print(f"PASS: {f} ({len(data)} items)")
                results.append((f, "PASS", len(data)))
                passed += 1
            except Exception as e:
                print(f"FAIL: {f} ({e})")
                results.append((f, "FAIL", str(e)))
                failed += 1

print(f"\nFinal: {passed} PASS, {failed} FAIL")
