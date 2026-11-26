with open('d:/bp/tools/patch_pyq_hub.js', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for idx, line in enumerate(lines[50:110]):
    print(f'{idx+51}: {line}', end='')
