with open('d:/bp/tools/patch_pyq_hub.js', 'r', encoding='utf-8') as f:
    text = f.read()

# Replace the cardTarget logic with inserting after card-subj-simp-approx
find_str = 'if (!content.includes(cardTarget)) {'
idx = text.find(find_str)
end_replace = text.find('// 3. Define renderPYQHub function', idx)

old_block = text[idx:end_replace]

new_block = '''const approxMarker = 'id="card-subj-simp-approx"';
const approxIdx = content.indexOf(approxMarker);
if (approxIdx === -1) {
  console.error("Failed to find card-subj-simp-approx in js/app.js");
  process.exit(1);
}
const endAnchor = content.indexOf('</a>', approxIdx) + 4;
content = content.substring(0, endAnchor) + nl + cardReplacement + content.substring(endAnchor);
'''

text = text[:idx] + new_block + text[end_replace:]

with open('d:/bp/tools/patch_pyq_hub_fixed.js', 'w', encoding='utf-8') as out:
    out.write(text)

print('Wrote patch_pyq_hub_fixed.js!')
