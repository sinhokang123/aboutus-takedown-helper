#!/usr/bin/env python3
"""
확장 아이콘(extension/icons/icon16.png, icon32.png, icon48.png, icon128.png)을 그린다. Pillow 가 필요하다.
스토어에 올릴 그림 넉 장은 scripts/store-images.mjs 가 실제 확장 창을 찍어서 만든다.
"""
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
ICON_DIR = ROOT / "extension" / "icons"
ICON_DIR.mkdir(parents=True, exist_ok=True)


def draw_icon(size: int) -> Image.Image:
    # Supersample 4x for razor-sharp antialiasing
    S = max(size * 4, 256)
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    pad = int(S * 0.06)
    radius = int(S * 0.22)
    # Deep ink rounded square background
    d.rounded_rectangle([pad, pad, S - pad, S - pad], radius=radius, fill=(15, 23, 42, 255))
    # Subtle cobalt rim
    rim = max(2, int(S * 0.025))
    d.rounded_rectangle(
        [pad, pad, S - pad, S - pad],
        radius=radius,
        outline=(59, 130, 246, 255),
        width=rim,
    )

    # Shield silhouette in cobalt blue
    cx = S // 2
    top = int(S * 0.19)
    mid_y = int(S * 0.54)
    bot = int(S * 0.83)
    w = int(S * 0.30)
    shield = [
        (cx, top),
        (cx + w, top + int(S * 0.08)),
        (cx + int(w * 0.90), mid_y),
        (cx, bot),
        (cx - int(w * 0.90), mid_y),
        (cx - w, top + int(S * 0.08)),
    ]
    d.polygon(shield, fill=(29, 78, 216, 255))

    # Crisp white checkmark inside shield
    lw = max(4, int(S * 0.075))
    p1 = (cx - int(S * 0.13), int(S * 0.50))
    p2 = (cx - int(S * 0.03), int(S * 0.61))
    p3 = (cx + int(S * 0.15), int(S * 0.39))
    d.line([p1, p2, p3], fill=(255, 255, 255, 255), width=lw, joint="curve")

    return img.resize((size, size), Image.Resampling.LANCZOS)


def main():
    for sz in (16, 32, 48, 128):
        draw_icon(sz).save(ICON_DIR / f"icon{sz}.png")
    print("아이콘 넉 장을 그렸습니다.")


if __name__ == "__main__":
    main()
