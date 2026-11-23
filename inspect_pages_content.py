import re

with open('docs/ministry_official_assessments_unit1_unit2.md', 'r', encoding='utf-8') as f:
    text = f.read()

# Split by pages
pages = {}
for p in range(30, 48):
    marker = f"> 📄 *Source: Official Ministry Document — Page {p}*"
    pos = text.find(marker)
    pages[p] = pos

for p in range(30, 48):
    start = pages[p]
    end = pages[p+1] if p < 47 else len(text)
    chunk = text[start:end]
    print(f"==================== PAGE {p} ====================")
    lines = chunk.split('\n')
    for l in lines:
        ls = l.strip()
        if ls.startswith('#') or ls.startswith('**1.') or ls.startswith('**2.') or ls.startswith('**3.') or ls.startswith('**4.'):
            print(" ", ls)
        elif ls.startswith('- **A.') or ls.startswith('- **B.') or ls.startswith('- **C.') or ls.startswith('- **D.'):
            print("    ", ls[:60])
        elif len(ls) > 10 and not ls.startswith('>') and not ls.startswith('---') and not ls.startswith('*') and not ls.startswith('…'):
            print("   [TEXT]", ls[:80])
