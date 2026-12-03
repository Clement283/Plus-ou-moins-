"""Annote une capture d'écran pour le résumé d'audit : bandeau en haut (écran, problème, correction) et cadre rouge.

  python3 annoter.py <capture.png> <sortie.png> "<Écran n>" "<problème>" "<correction>" [x,y,l,h ...]

La capture est réduite à 390 × 664 ; les cadres x,y,l,h sont en pixels de cette taille (0,0 en haut à gauche).
"""
import sys
from PIL import Image, ImageDraw, ImageFont

FONTS = ['/usr/share/fonts/opentype/inter/Inter-Bold.otf', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf']
FONTS_R = ['/usr/share/fonts/opentype/inter/Inter-Regular.otf', '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf']


def font(paths, size):
    for p in paths:
        try:
            return ImageFont.truetype(p, size)
        except OSError:
            pass
    return ImageFont.load_default()


def wrap(draw, text, f, width):
    lines, cur = [], ''
    for w in text.split():
        t = (cur + ' ' + w).strip()
        if draw.textlength(t, font=f) <= width:
            cur = t
        else:
            lines.append(cur)
            cur = w
    return lines + [cur] if cur else lines


def main():
    src, out, titre, probleme, correction, *boxes = sys.argv[1:]
    shot = Image.open(src).convert('RGB').resize((390, 664))
    d = ImageDraw.Draw(shot)
    for b in boxes:
        x, y, w, h = (int(v) for v in b.split(','))
        d.rounded_rectangle([x, y, x + w, y + h], radius=8, outline=(220, 38, 38), width=4)
    fb, fr = font(FONTS, 17), font(FONTS_R, 15)
    tmp = ImageDraw.Draw(Image.new('RGB', (1, 1)))
    l1 = wrap(tmp, probleme, fr, 366)
    l2 = wrap(tmp, '→ ' + correction, fr, 366)
    h = 14 + 24 + 20 * len(l1) + 6 + 20 * len(l2) + 12
    img = Image.new('RGB', (390, h + 664), (255, 255, 255))
    d = ImageDraw.Draw(img)
    d.rectangle([0, 0, 390, h], fill=(254, 242, 242))
    d.rectangle([0, h - 3, 390, h], fill=(220, 38, 38))
    d.text((12, 12), titre, font=fb, fill=(185, 28, 28))
    y = 40
    for l in l1:
        d.text((12, y), l, font=fr, fill=(30, 30, 30))
        y += 20
    y += 6
    for l in l2:
        d.text((12, y), l, font=fr, fill=(21, 128, 61))
        y += 20
    img.paste(shot, (0, h))
    img.save(out, optimize=True)


main()
