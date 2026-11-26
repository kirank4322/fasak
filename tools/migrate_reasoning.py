"""Migration script: Split merged direction+question text in analytical-reasoning-1.js.
Reads the existing QBANK data, separates Direction passages from sub-questions,
adds a `dir` key to each question, and writes the updated file.
"""
import json, re, sys, io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')

DATA_PATH = r'D:\bp\data\reasoning\analytical-reasoning-1.js'
OUTPUT_PATH = r'D:\bp\data\reasoning\analytical-reasoning-1.js'

def splitMerged(oldText):
    """Split merged direction+question text.
    
    Returns: {range, set, direction, question}
    - range: e.g. "1-5"
    - set: e.g. "A"
    - direction: the shared passage text (may be empty)
    - question: the sub-question text (may be empty if uncertain)
    """
    m = re.match(r'\[(\d+)\(([A-Za-z])\)\] Direction\((\d+-\d+)\)\s*\(([A-Z])\):\s*(.*)', oldText, re.DOTALL)
    if not m:
        return {'range': '', 'set': '', 'direction': '', 'question': oldText}
    
    range_str = m.group(3)
    set_letter = m.group(4)
    after_colon = m.group(5)
    
    # Split by newline - question is the last line
    lines = after_colon.strip().split('\n')
    
    question_text = ''
    direction_text = ''
    
    if len(lines) >= 2:
        question_text = lines[-1].strip()
        direction_text = '\n'.join(lines[:-1]).strip()
    else:
        if '?' in lines[0] or '__' in lines[0]:
            question_text = lines[0].strip()
            direction_text = ''
        else:
            direction_text = lines[0].strip()
            question_text = ''
    
    return {
        'range': range_str,
        'set': set_letter,
        'direction': direction_text,
        'question': question_text
    }

def main():
    with open(DATA_PATH, 'r', encoding='utf-8') as f:
        text = f.read()
    
    m = re.search(r'QBANK\[[^\]]+\]\s*=\s*(\[.*\]);', text, re.DOTALL)
    qbank = json.loads(m.group(1))
    
    # Build DIRECTIONS map: key = "range|set" -> {range, set, text}
    DIRECTIONS = {}
    uncertain = []
    
    for q in qbank:
        parsed = splitMerged(q['q'])
        dir_key = f"{parsed['range']}|{parsed['set']}"
        
        if dir_key not in DIRECTIONS:
            DIRECTIONS[dir_key] = {
                'range': parsed['range'],
                'set': parsed['set'],
                'text': parsed['direction']
            }
        
        # Assign dir key to question
        q['dir'] = dir_key
        q['q'] = parsed['question']  # replace merged text with just the question
        
        # Track uncertain splits
        if not parsed['question'] or len(parsed['direction']) < 10:
            uncertain.append({
                'n': q['n'],
                'direction_len': len(parsed['direction']),
                'has_question_mark': '?' in parsed['question'],
                'has_blank': '__' in parsed['question'],
                'preview': parsed['question'][:100]
            })
    
    # Write updated file
    lines = ['window.QBANK = window.QBANK || {};']
    lines.append(f'QBANK["analytical-reasoning-1"] = [')
    for i, q in enumerate(qbank):
        comma = ',' if i < len(qbank) - 1 else ''
        lines.append('  {')
        lines.append(f'    "n": {json.dumps(q["n"])},')
        lines.append(f'    "dir": {json.dumps(q.get("dir", ""))},')
        lines.append(f'    "q": {json.dumps(q["q"], ensure_ascii=False)},')
        lines.append(f'    "o": {json.dumps(q["o"], ensure_ascii=False)},')
        lines.append(f'    "a": {q["a"]}')
        lines.append(f'  }}{comma}')
    lines.append('];')
    
    with open(OUTPUT_PATH, 'w', encoding='utf-8') as f:
        f.write('\n'.join(lines))
    
    print(f'Processed {len(qbank)} questions')
    print(f'Unique direction groups: {len(DIRECTIONS)}')
    print(f'Uncertain splits: {len(uncertain)}')
    if uncertain:
        print('\nUncertain questions (for manual review):')
        for u in uncertain:
            print(f'  {u["n"]}: dir_len={u["direction_len"]}, has_q_mark={u["has_question_mark"]}, has_blank={u["has_blank"]}, preview="{u["preview"]}"')
    
    # Also write DIRECTIONS to a separate file for reference
    dir_lines = ['window.DIRECTIONS = window.DIRECTIONS || {};']
    dir_lines.append('window.DIRECTIONS["analytical-reasoning-1"] = {')
    dir_keys = sorted(DIRECTIONS.keys())
    for i, key in enumerate(dir_keys):
        d = DIRECTIONS[key]
        comma = ',' if i < len(dir_keys) - 1 else ''
        dir_lines.append(f'  {json.dumps(key)}: {json.dumps(d)}{comma}')
    dir_lines.append('};')
    
    with open(r'D:\bp\data\reasoning\analytical-directions-1.js', 'w', encoding='utf-8') as f:
        f.write('\n'.join(dir_lines))
    
    print(f'\nWrote DIRECTIONS map to data/reasoning/analytical-directions-1.js')

if __name__ == '__main__':
    main()