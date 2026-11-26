import re

with open('d:/bp/tools/dashboard_current.txt', 'r', encoding='utf-8') as f:
    text = f.read()

matches = re.findall(r'<a href="[^"]+" class="subject-select-card"[^>]*>[\s\S]*?</a>', text)
print(f'Found {len(matches)} cards:')
for idx, m in enumerate(matches):
    print(f'--- Card {idx+1} ---')
    print(m[:150])
