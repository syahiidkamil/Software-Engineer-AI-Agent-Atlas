# Dev: redraws misc/images/swe-atlas.png, the README banner, from the same lines bin/install.js prints.
# Needs Pillow and the Menlo font (macOS). Usage: python3 scripts/banner.py misc/images/swe-atlas.png
# When the banner in bin/install.js changes, change ART and TEXT here and run it again.
import sys
from PIL import Image, ImageDraw, ImageFont
out = sys.argv[1]
ART = [
 ("#f5b53f", "███████╗██╗    ██╗███████╗       █████╗ ████████╗██╗      █████╗ ███████╗"),
 ("#f5b53f", "██╔════╝██║    ██║██╔════╝      ██╔══██╗╚══██╔══╝██║     ██╔══██╗██╔════╝"),
 ("#f08a33", "███████╗██║ █╗ ██║█████╗  █████╗███████║   ██║   ██║     ███████║███████╗"),
 ("#f08a33", "╚════██║██║███╗██║██╔══╝  ╚════╝██╔══██║   ██║   ██║     ██╔══██║╚════██║"),
 ("#c8622a", "███████║╚███╔███╔╝███████╗      ██║  ██║   ██║   ███████╗██║  ██║███████║"),
 ("#c8622a", "╚══════╝ ╚══╝╚══╝ ╚══════╝      ╚═╝  ╚═╝   ╚═╝   ╚══════╝╚═╝  ╚═╝╚══════╝"),
]
TEXT = [
 None,
 ("#ececec", "Software Engineer — AI Agent"),
 ("#8f8f8f", "Adaptive Technical Learning & Architecture System"),
 None,
 ("#ececec", "Runs many projects on its own. Ships fast. Remembers every one."),
 ("#8f8f8f", "Claude Code · OpenAI Codex · Google Antigravity"),
]
SIZE = 34
font = ImageFont.truetype("/System/Library/Fonts/Menlo.ttc", SIZE, index=0)
asc, desc = font.getmetrics()
cw = font.getlength("M")
ch = asc + desc
pad_x, pad_y = 66, 46
cols = max(len(l) for _, l in ART)
W = int(pad_x * 2 + cols * cw)
H = int(pad_y * 2 + (len(ART) + len(TEXT)) * ch)
img = Image.new("RGB", (W, H), "#1b1b1b")
d = ImageDraw.Draw(img)
y = pad_y
for color, line in ART:
    for i, c in enumerate(line):
        if c != " ":
            d.text((pad_x + i * cw, y), c, font=font, fill=color)
    y += ch
for row in TEXT:
    if row:
        d.text((pad_x, y), row[1], font=font, fill=row[0])
    y += ch
img.save(out, optimize=True)
print(W, H)
