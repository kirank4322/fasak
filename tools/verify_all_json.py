import json, os

files = [
  'd:/bp/data/daksh/simplification-bodmas.js',
  'd:/bp/data/daksh/simplification-bodmas-answers.js',
  'd:/bp/data/daksh/simplification-fraction.js',
  'd:/bp/data/daksh/simplification-fraction-answers.js',
  'd:/bp/data/daksh/simplification-percentage.js',
  'd:/bp/data/daksh/simplification-percentage-answers.js',
  'd:/bp/data/daksh/simplification-surds-indices.js',
  'd:/bp/data/daksh/simplification-surds-indices-answers.js'
]

for f in files:
    with open(f, 'r', encoding='utf-8') as fh:
        lines = fh.readlines()
    # Find line where QBANK[...] = [
    data_lines = []
    started = False
    for line in lines:
        if '= [' in line:
            started = True
            data_lines.append('[\n')
        elif started:
            data_lines.append(line)
    json_str = ''.join(data_lines).strip()
    if json_str.endswith(';'):
        json_str = json_str[:-1].strip()
    data = json.loads(json_str)
    fname = os.path.basename(f)
    print(f'PASS: {fname} ({len(data)} items verified)')
