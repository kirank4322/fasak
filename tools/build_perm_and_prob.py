# tools/build_perm_and_prob.py
import re, json, os

# -------------------------------------------------------------
# 1. PROCESS PERMUTATIONS AND COMBINATIONS (Set 1: 120 questions)
# -------------------------------------------------------------
with open('d:/bp/tools/perm_lines.txt', 'r', encoding='utf-8') as f:
    perm_lines = [l.strip() for l in f if l.strip()]

# Find sections
sol_idx = -1
for i, l in enumerate(perm_lines):
    if l.startswith('Solutions'):
        sol_idx = i
        break

# Parse solutions first: map "1(A)" -> { sol: "...", ans: 3 }
sol_map = {}
current_sol_key = None
current_sol_text = []

for l in perm_lines[sol_idx+1:]:
    # e.g., "1(A). (4) 210 - Going: 15 ways..."
    m = re.match(r'^(\d+\([A-D]\))\.\s*(?:\((\d+)\))?\s*(.*)', l)
    if m:
        if current_sol_key:
            sol_map[current_sol_key] = ' '.join(current_sol_text).strip()
        current_sol_key = m.group(1)
        ans_num = m.group(2)
        rest = m.group(3)
        current_sol_text = []
        if ans_num:
            current_sol_text.append(f"({ans_num}) {rest}")
        else:
            current_sol_text.append(rest)
    else:
        if current_sol_key and not l.startswith('Notes on items marked') and not l.isdigit():
            current_sol_text.append(l)

if current_sol_key:
    sol_map[current_sol_key] = ' '.join(current_sol_text).strip()

print(f"Parsed {len(sol_map)} permutation solutions.")

# Parse Questions
# Between line 4 and sol_idx
perm_questions = []
i = 4
while i < sol_idx:
    line = perm_lines[i]
    if line.startswith('Answer Key'):
        break
    # Match question header: "1(A).  There are..."
    m = re.match(r'^(\d+\([A-D]\))\.\s*(.*)', line)
    if m:
        q_label = m.group(1)
        q_text = m.group(2).strip()
        i += 1
        # accumulate question text until option line
        while i < sol_idx and not re.search(r'1\)\s*.*2\)\s*.*3\)\s*.*4\)\s*.*5\)', perm_lines[i]) and not re.match(r'^\d+\([A-D]\)\.', perm_lines[i]):
            if not perm_lines[i].isdigit() and not perm_lines[i].startswith('Permutations'):
                q_text += ' ' + perm_lines[i]
            i += 1
        
        # Option line
        opts = []
        if i < sol_idx and re.search(r'1\)\s*.*2\)\s*.*3\)\s*.*4\)\s*.*5\)', perm_lines[i]):
            opt_line = perm_lines[i]
            # split by 1) 2) 3) 4) 5)
            opt_matches = re.split(r'\s*[1-5]\)\s*', opt_line)
            opts = [o.strip() for o in opt_matches if o.strip()]
            i += 1
        
        # extract ans from solution
        sol_full = sol_map.get(q_label, '')
        ans_idx = 0
        ans_m = re.match(r'^\(?([1-5])\)?', sol_full)
        if ans_m:
            ans_idx = int(ans_m.group(1)) - 1
            
        perm_questions.append({
            "n": q_label,
            "q": q_text,
            "o": opts,
            "a": ans_idx,
            "sol": sol_full
        })
    else:
        i += 1

print(f"Extracted {len(perm_questions)} permutation questions.")

# -------------------------------------------------------------
# 2. PROCESS PROBABILITY (Set 1: 140 questions)
# -------------------------------------------------------------
with open('d:/bp/tools/prob_lines.txt', 'r', encoding='utf-8') as f:
    prob_lines = [l.strip() for l in f if l.strip()]

prob_sol_idx = -1
for i, l in enumerate(prob_lines):
    if l.startswith('Solutions'):
        prob_sol_idx = i
        break

prob_sol_map = {}
cur_prob_key = None
cur_prob_text = []

for l in prob_lines[prob_sol_idx+1:]:
    # e.g., "1. (A) 35/128 - 8C4 / 2^8..."
    m = re.match(r'^(\d+)\.\s*(?:\(([A-E])\))?\s*(.*)', l)
    if m:
        if cur_prob_key:
            prob_sol_map[cur_prob_key] = ' '.join(cur_prob_text).strip()
        cur_prob_key = int(m.group(1))
        ans_letter = m.group(2)
        rest = m.group(3)
        cur_prob_text = []
        if ans_letter:
            cur_prob_text.append(f"({ans_letter}) {rest}")
        else:
            cur_prob_text.append(rest)
    else:
        if cur_prob_key and not l.startswith('Probability - Set 1') and not l.isdigit():
            cur_prob_text.append(l)

if cur_prob_key:
    prob_sol_map[cur_prob_key] = ' '.join(cur_prob_text).strip()

print(f"Parsed {len(prob_sol_map)} probability solutions.")

# Parse questions
prob_questions = []
i = 4
letter_to_idx = {'A': 0, 'B': 1, 'C': 2, 'D': 3, 'E': 4}

while i < prob_sol_idx:
    line = prob_lines[i]
    if line.startswith('Answer Key'):
        break
    # Match: "1.   [1-A]  A fair coin..."
    m = re.match(r'^(\d+)\.\s*(?:\[([^\]]+)\])?\s*(.*)', line)
    if m:
        q_num = int(m.group(1))
        ref_tag = m.group(2) or '' # e.g. "1-A"
        # Label in Sreedhar standard format: e.g. "1(A)" or "1"
        if '-' in ref_tag:
            p_parts = ref_tag.split('-')
            label = f"{p_parts[0]}({p_parts[1]})"
        else:
            label = str(q_num)
            
        q_text = m.group(3).strip()
        i += 1
        
        # Collect question text until option (A)
        while i < prob_sol_idx and not prob_lines[i].startswith('(A)') and not re.match(r'^\d+\.\s*\[', prob_lines[i]):
            if not prob_lines[i].startswith('Probability - Set 1') and not prob_lines[i].isdigit():
                q_text += ' ' + prob_lines[i]
            i += 1
            
        # Collect options (A), (B), (C), (D), (E)
        opts = []
        while i < prob_sol_idx and len(opts) < 5:
            opt_line = prob_lines[i]
            opt_m = re.match(r'^\(([A-E])\)\s*(.*)', opt_line)
            if opt_m:
                opts.append(opt_m.group(2).strip())
                i += 1
            else:
                break
                
        sol_full = prob_sol_map.get(q_num, '')
        ans_idx = 0
        ans_m = re.match(r'^\(?([A-E])\)?', sol_full)
        if ans_m:
            ans_idx = letter_to_idx.get(ans_m.group(1).upper(), 0)
            
        prob_questions.append({
            "n": label,
            "q": q_text,
            "o": opts,
            "a": ans_idx,
            "sol": sol_full
        })
    else:
        i += 1

print(f"Extracted {len(prob_questions)} probability questions.")

# -------------------------------------------------------------
# SAVE JS FILES
# -------------------------------------------------------------
out_perm = 'd:/bp/data/arithmetic/permutations-combinations-1.js'
out_prob = 'd:/bp/data/arithmetic/probability-1.js'

js_perm = f"""// BankPrep Pro - Permutations and Combinations Practice Test 1
// Generated from Sreedhar's CCE Arithmetic Chapter 22
// Total questions: {len(perm_questions)}
window.QBANK = window.QBANK || {{}};
window.QBANK["permutations-combinations-1"] = window.QBANK["perm-1"] = {json.dumps(perm_questions, indent=2)};
"""

js_prob = f"""// BankPrep Pro - Probability Practice Test 1
// Generated from Sreedhar's CCE Arithmetic Chapter 23
// Total questions: {len(prob_questions)}
window.QBANK = window.QBANK || {{}};
window.QBANK["probability-1"] = window.QBANK["prob-1"] = {json.dumps(prob_questions, indent=2)};
"""

with open(out_perm, 'w', encoding='utf-8') as f:
    f.write(js_perm)

with open(out_prob, 'w', encoding='utf-8') as f:
    f.write(js_prob)

print(f"Saved {out_perm} and {out_prob}.")
