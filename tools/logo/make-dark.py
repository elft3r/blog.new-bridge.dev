"""Make the dark-mode logo from the light one.

The logo is line art on a transparent background: near-black ink plus one
orange accent. This keeps every pixel's transparency and swaps the colours
for the theme's dark-mode ones (--ink and --accent in main.css).

Usage: python3 tools/logo/make-dark.py   (needs Pillow)
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "assets/images/logo.png"
DST = ROOT / "assets/images/logo-dark.png"
INK = (0xEB, 0xE7, 0xDE)
ACCENT = (0xFB, 0x92, 0x3C)

img = Image.open(SRC).convert("RGBA")
px = img.load()
for y in range(img.height):
    for x in range(img.width):
        r, g, b, a = px[x, y]
        if a == 0:
            continue
        # Reddish pixels belong to the accent, everything else is ink.
        px[x, y] = (*(ACCENT if r - b > 35 and r - g > 20 else INK), a)
img.save(DST)
print(f"wrote {DST.relative_to(ROOT)}")
