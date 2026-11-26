with open('d:/bp/tools/dashboard_current.txt', 'r', encoding='utf-8') as f:
    text = f.read()

idx = text.find('id="card-subj-simp-approx"')
if idx != -1:
    end_card = text.find('</a>', idx) + 4
    print('Found card-subj-simp-approx end at', end_card)
    print(repr(text[end_card:end_card+200]))
