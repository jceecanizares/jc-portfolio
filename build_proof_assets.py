"""Build agency-grade bubble-before-after-proof.jpg for jc-portfolio (0 paid credits)."""

from __future__ import annotations

import os
from PIL import Image, ImageDraw, ImageFont, ImageOps

PHOTOS = r"C:\Users\jceec\workspaces\jc-portfolio\photos"


def load_font(size: int, bold: bool = True) -> ImageFont.ImageFont:
    candidates = (
        [r"C:\Windows\Fonts\segoeuib.ttf", r"C:\Windows\Fonts\arialbd.ttf"]
        if bold
        else [r"C:\Windows\Fonts\segoeui.ttf", r"C:\Windows\Fonts\arial.ttf"]
    )
    for fp in candidates:
        if os.path.exists(fp):
            return ImageFont.truetype(fp, size)
    return ImageFont.load_default()


def build_bubble_card() -> None:
    p1 = os.path.join(PHOTOS, "bubble-01.jpg")
    p2 = os.path.join(PHOTOS, "bubble-02.jpg")
    out = os.path.join(PHOTOS, "bubble-before-after-proof.jpg")

    W, H = 1280, 760
    canvas = Image.new("RGBA", (W, H), (7, 11, 20, 255))

    from PIL import ImageFilter
    # Subtle soft-blurred ambient radial glows (ElevenLabs obsidian-cyan + executive gold)
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse([-180, -180, 560, 480], fill=(56, 189, 248, 52))
    gd.ellipse([740, 140, 1480, 820], fill=(212, 175, 55, 42))
    glow = glow.filter(ImageFilter.GaussianBlur(95))
    canvas = Image.alpha_composite(canvas, glow)
    draw = ImageDraw.Draw(canvas)

    f_title = load_font(28, True)
    f_sub = load_font(17, False)
    f_pill = load_font(14, True)
    f_chip = load_font(15, True)

    # Top header
    draw.text((42, 26), "AI PRODUCT CREATIVE  •  CASE STUDY", fill=(248, 250, 252), font=f_title)
    draw.text((42, 64), "Studio-grade visuals & 9:16 video ads produced without renting a studio or reshoots", fill=(148, 163, 184), font=f_sub)

    # Top-right LIVE AD DELIVERABLE pill (dark obsidian fill + crisp emerald text)
    draw.rounded_rectangle([995, 34, 1238, 74], radius=20, fill=(10, 32, 28, 255), outline=(52, 211, 153, 255), width=2)
    draw.ellipse([1014, 48, 1026, 60], fill=(52, 211, 153, 255))
    draw.text((1036, 44), "LIVE AD DELIVERABLE", fill=(52, 211, 153), font=f_pill)

    # Main cards
    card_w, card_h, top_y = 556, 540, 118
    im1 = ImageOps.fit(Image.open(p1).convert("RGB"), (card_w, card_h), centering=(0.5, 0.5))
    im2 = ImageOps.fit(Image.open(p2).convert("RGB"), (card_w, card_h), centering=(0.5, 0.5))

    canvas.paste(im1, (42, top_y))
    canvas.paste(im2, (682, top_y))

    # Crisp glass borders
    draw.rectangle([42, top_y, 42 + card_w, top_y + card_h], outline=(56, 189, 248, 220), width=2)
    draw.rectangle([682, top_y, 682 + card_w, top_y + card_h], outline=(212, 175, 55, 220), width=2)

    # Story labels (top-left of each image)
    draw.rounded_rectangle([60, top_y + 18, 288, top_y + 56], radius=19, fill=(7, 11, 20, 228), outline=(56, 189, 248, 220), width=2)
    draw.text((78, top_y + 28), "01  •  FLAT LAY (SOCIAL)", fill=(125, 211, 252), font=f_pill)

    draw.rounded_rectangle([700, top_y + 18, 976, top_y + 56], radius=19, fill=(7, 11, 20, 228), outline=(251, 191, 36, 220), width=2)
    draw.text((718, top_y + 28), "02  •  HERO ANGLE + 9:16 AD", fill=(251, 191, 36), font=f_pill)

    # Center glowing arrow badge between both cards
    cx, cy = W // 2, top_y + card_h // 2
    draw.ellipse([cx - 28, cy - 28, cx + 28, cy + 28], fill=(13, 20, 36, 255), outline=(251, 191, 36, 220), width=2)
    draw.polygon([(cx - 8, cy - 10), (cx + 12, cy), (cx - 8, cy + 10)], fill=(251, 191, 36, 255))

    # Bottom frosted-glass value chips bar
    bar_y = 682
    chips = [
        ("100% LABEL ACCURACY", (56, 189, 248)),
        ("ZERO STUDIO SHOOT", (251, 191, 36)),
        ("META & TIKTOK READY", (52, 211, 153)),
        ("FAST TURNAROUND", (248, 250, 252)),
    ]
    x = 42
    for label, col in chips:
        tw = draw.textlength(label, font=f_chip)
        pw = int(tw + 44)
        draw.rounded_rectangle([x, bar_y, x + pw, bar_y + 44], radius=12, fill=(13, 20, 36, 235), outline=(col[0], col[1], col[2], 145), width=2)
        draw.ellipse([x + 14, bar_y + 17, x + 24, bar_y + 27], fill=(col[0], col[1], col[2], 255))
        draw.text((x + 32, bar_y + 12), label, fill=col, font=f_chip)
        x += pw + 18

    canvas.convert("RGB").save(out, quality=90, optimize=True)
    print("UPGRADED:", out, os.path.getsize(out))


if __name__ == "__main__":
    build_bubble_card()
