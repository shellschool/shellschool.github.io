# The three stickers of the Resources menu, drawn like the track stickers: white edge, flat colour, dark lines, a name plate.
# Writes assets/resources/<name>.svg     python3 site-src/badges/res_stickers.py     SITE=<folder of the site> to write elsewhere
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from logos import text, width, ln, D, W
OUT = os.environ.get('SITE', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')) + '/assets/resources'; os.makedirs(OUT, exist_ok=True)
R = lambda x, y, w, h, r=0, f=None, ex='': f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}"' + (f' fill="{f}"' if f else '') + (f' {ex}' if ex else '') + '/>'
O = lambda x, y, r, f=None, ex='': f'<circle cx="{x}" cy="{y}" r="{r}"' + (f' fill="{f}"' if f else '') + (f' {ex}' if ex else '') + '/>'

def commands(c):
    # a terminal window: three lights in the bar, a prompt and a cursor on the screen
    sil = R(42, 36, 236, 190, 24)
    inn = O(72, 62, 8, D) + O(98, 62, 8, D) + O(124, 62, 8, D)
    inn += R(60, 84, 200, 124, 12, D)
    inn += ln('M86 118l30 28l-30 28', W, 12) + ln('M136 176h46', c, 12)
    inn += ln('M204 118h30', c, 8) + ln('M204 140h18', W, 8)
    return sil, inn

def checklists(c):
    # a clipboard: three lines, two of them ticked
    sil = R(64, 44, 192, 184, 20) + R(118, 22, 84, 52, 14)
    inn = R(84, 72, 152, 138, 8, W, f'stroke="{D}" stroke-width="6"') + R(128, 32, 64, 30, 9, D) + O(160, 47, 6, c)
    for i, y in enumerate((102, 141, 180)):
        inn += R(100, y - 12, 24, 24, 5, c if i < 2 else W, f'stroke="{D}" stroke-width="5"')
        if i < 2: inn += ln(f'M105 {y}l5 6l10 -12', D, 5)
        inn += ln(f'M140 {y}h{76 if i != 1 else 52}', D, 7)
    return sil, inn

def methodology(c):
    # a route with four stops and a flag at the end
    sil = '<path d="M160 22L262 77V187L160 242L58 187V77Z" stroke-linejoin="round"/>'
    pts = [(98, 176), (140, 120), (186, 158), (222, 96)]
    d = 'M' + 'L'.join(f'{x} {y}' for x, y in pts)
    inn = ln(d, D, 18) + ln(d, W, 8)
    for i, (x, y) in enumerate(pts[:-1]): inn += O(x, y, 16, D) + O(x, y, 7, W if i else c)
    x, y = pts[-1]
    inn += ln(f'M{x} {y}V52', D, 8) + f'<path d="M{x} 50H{x - 46}L{x - 34} 66L{x - 46} 82H{x}Z" fill="{W}" stroke="{D}" stroke-width="7" stroke-linejoin="round"/>' + O(x, y, 16, D) + O(x, y, 7, W)
    return sil, inn

for name, c, f in (('commands', '#34E27A', commands), ('checklists', '#4FC3F7', checklists), ('methodology', '#C792FF', methodology)):
    s, i = f(c); t = name.upper(); w = width('# ' + t, 26) + 34; x = 160 - w / 2
    p = f'<rect x="{x:.1f}" y="248" width="{w:.1f}" height="46" rx="10"/>'; a, nx = text('# ', x + 17, 280, 26, c); b, _ = text(t, nx, 280, 26, W)
    open(f'{OUT}/{name}.svg', 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320"><g fill="{W}" stroke="{W}" stroke-width="18" stroke-linejoin="round">{s}{p}</g><g fill="{c}">{s}</g>{i}<g fill="{D}">{p}</g>{a}{b}</svg>')
    print(name, round(w))
