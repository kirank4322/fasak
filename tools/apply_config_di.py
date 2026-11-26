with open('data/config.js', 'r', encoding='utf-8') as f:
    s = f.read()

targetTopic = "{ id: 'probability', num: 23, name: 'Probability', category: 'Modern Math', filePdf: '23.probability.pdf' }"
newTopic = targetTopic + ",\n        { id: 'data-interpretation', num: 24, name: 'Data Interpretation', category: 'DI & Analytics', filePdf: '22.Data_Analysis_Sets_A-B-C-D_Combined.pdf' }"

if "'data-interpretation'" not in s:
    if targetTopic in s:
        s = s.replace(targetTopic, newTopic)
        print('Added data-interpretation topic.')
    else:
        print('targetTopic not found in config.js!')
else:
    print('data-interpretation already present.')

targetTest = "tests: ["
newTest = """tests: [
      {
        id: 'di-1',
        topic: 'data-interpretation',
        name: 'Data Interpretation - Practice Test 1',
        source: '22.Data_Analysis_Sets_A-B-C-D_Combined.pdf',
        file: 'data/arithmetic/data-interpretation-1.js',
        count: 540,
        marking: { correct: 1, wrong: 0.25 }
      },"""

if "'di-1'" not in s:
    s = s.replace(targetTest, newTest, 1)
    print('Added di-1 test.')
else:
    print('di-1 already present.')

with open('data/config.js', 'w', encoding='utf-8') as f:
    f.write(s)
print('Saved data/config.js')
