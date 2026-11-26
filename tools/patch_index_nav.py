import re

with open('d:/bp/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

pattern = r'<nav class="sidebar-nav">\s*<div class="nav-section-title">Navigation</div>\s*<a href="#/" class="nav-link" id="nav-dashboard">'
replacement = '''<nav class="sidebar-nav">
        <div class="nav-section-title">My Books</div>
        <a href="#/" class="nav-link" id="nav-book-picker">
          <span>📚</span> All Books
        </a>
        <a href="#/book/sreedhar" class="nav-link" id="nav-sreedhar">
          <span>📘</span> Sreedhar Book
        </a>
        <a href="#/book/daksh" class="nav-link" id="nav-daksh">
          <span>📗</span> Daksh Book
        </a>

        <div class="nav-section-title">Navigation</div>
        <a href="#/book/sreedhar" class="nav-link" id="nav-dashboard">'''

if re.search(pattern, html):
    html = re.sub(pattern, replacement, html, count=1)
    with open('d:/bp/index.html', 'w', encoding='utf-8') as f:
        f.write(html)
    print('index.html updated successfully!')
else:
    print('Pattern not matched in index.html (already updated or different structure)')
