import sys
from PIL import Image, ImageDraw, ImageFont
out = sys.argv[1]
for s in (192, 512):
    im = Image.new("RGB", (s, s), "#1f2a44"); d = ImageDraw.Draw(im)
    try: f = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf", int(s * 0.42))
    except Exception: f = ImageFont.load_default()
    b = d.textbbox((0, 0), "CG", font=f); w, h = b[2] - b[0], b[3] - b[1]
    d.text(((s - w) / 2 - b[0], (s - h) / 2 - b[1]), "CG", font=f, fill="#e8b04b")
    im.save(f"{out}/icon-{s}.png")
