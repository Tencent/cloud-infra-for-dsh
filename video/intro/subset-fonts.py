"""Subset Noto Sans CJK SC to the characters index.html uses, so renders never depend on installed fonts.

Run after changing any text in index.html:  python3 video/intro/subset-fonts.py
"""
from pathlib import Path

from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTCollection

HERE = Path(__file__).parent
SOURCES = {'Regular': '/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc', 'Bold': '/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'}
OUT = HERE / 'assets' / 'fonts'

text = set((HERE / 'index.html').read_text(encoding='utf-8'))
text |= {chr(c) for c in range(0x20, 0x7F)} | set('…·×—‘’“”，。、：；？！（）')
OUT.mkdir(parents=True, exist_ok=True)

for weight, path in SOURCES.items():
    collection = TTCollection(path)
    font = next(f for f in collection.fonts if f['name'].getDebugName(1) == 'Noto Sans CJK SC')
    options = Options()
    options.flavor = 'woff2'
    options.layout_features = ['*']
    subsetter = Subsetter(options)
    subsetter.populate(text=''.join(sorted(text)))
    subsetter.subset(font)
    target = OUT / f'NotoSansSC-{weight}.woff2'
    font.flavor = 'woff2'
    font.save(target)
    print(f'{target.relative_to(HERE)}: {target.stat().st_size // 1024} KB')
