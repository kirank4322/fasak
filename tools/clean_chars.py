# Clean special escape sequences like \327 (multiply sign ×)
with open('d:/bp/data/arithmetic/permutations-combinations-1.js', 'r', encoding='utf-8') as f:
    text = f.read()

text = text.replace(r'\327', '×')
with open('d:/bp/data/arithmetic/permutations-combinations-1.js', 'w', encoding='utf-8') as f:
    f.write(text)

with open('d:/bp/data/arithmetic/probability-1.js', 'r', encoding='utf-8') as f:
    text2 = f.read()

text2 = text2.replace(r'\327', '×')
with open('d:/bp/data/arithmetic/probability-1.js', 'w', encoding='utf-8') as f:
    f.write(text2)

print('Cleaned escape characters.')
