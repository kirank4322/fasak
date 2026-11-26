# tools/parse_pdf_streams.py
import re, json

def extract_strings_from_stream(stream_file):
    with open(stream_file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # In PDF stream, text is drawn inside BT ... ET blocks
    # We want to extract sequences of text in order
    bt_blocks = re.findall(r'BT\s*(.*?)\s*ET', content, re.DOTALL)
    extracted_lines = []
    
    for block in bt_blocks:
        # Match (escaped_text) Tj or TJ
        # Handle \( and \) inside string
        parts = []
        # Find all ( ... ) strings
        # A simple scanner for parentheses
        i = 0
        while i < len(block):
            if block[i] == '(':
                # find matching )
                j = i + 1
                s = ''
                while j < len(block):
                    if block[j] == '\\':
                        if j + 1 < len(block):
                            s += block[j:j+2]
                            j += 2
                            continue
                    elif block[j] == ')':
                        break
                    else:
                        s += block[j]
                    j += 1
                # clean s
                s = s.replace(r'\(', '(').replace(r'\)', ')').replace(r'\177', '•').replace(r'\\', '\\')
                parts.append(s)
                i = j
            i += 1
        if parts:
            extracted_lines.append(' '.join(parts).strip())
            
    return extracted_lines

perm_lines = extract_strings_from_stream('d:/bp/tools/perm_raw_stream.txt')
prob_lines = extract_strings_from_stream('d:/bp/tools/prob_raw_stream.txt')

print(f"Permutations lines: {len(perm_lines)}")
print(f"Probability lines: {len(prob_lines)}")

with open('d:/bp/tools/perm_lines.txt', 'w', encoding='utf-8') as f:
    f.write('\n'.join(perm_lines))

with open('d:/bp/tools/prob_lines.txt', 'w', encoding='utf-8') as f:
    f.write('\n'.join(prob_lines))

print("Dumped extracted lines.")
