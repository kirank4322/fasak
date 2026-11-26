with open('js/app.js', 'r', encoding='utf-8') as f:
    c = f.read()
print('di-1 in KNOWN_GROUPED_TESTS:', "'di-1':" in c)
print('PATTERN 0 DI in app.js:', 'PATTERN 0: Data Interpretation' in c)
print('Only Part A & B in app.js:', ('Only Part A &amp; B' in c or 'Only Part A & B' in c))
print('update_split_regex applied:', ('Choose' in c and 'Identify' in c))
print('update_dir_regex applied:', 'answer the question' in c)
