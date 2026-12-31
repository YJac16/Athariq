#!/usr/bin/env python3
"""Generate opaque Āthariq home-screen icons from the transparent vector mark."""

from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "public" / "athariq-logo-vector-no-background.png"
OUT = ROOT / "public"
BG = (0x1C, 0x1D, 0x1F, 255)
WHITE = (255, 255, 255)

# Comfortable padding for unmasked icons; maskable marks stay inside the 80% safe zone.
ANY_MARK_RATIO = 0.68
MASKABLE_MARK_RATIO = 0.56
ALPHA_TRIM = 12


def white_mark(src: Image.Image) -> Image.Image:
    rgba = src.convert("RGBA")
    pixels = rgba.load()
    width, height = rgba.size
    for y in range(height):
        for x in range(width):
            _r, _g, _b, alpha = pixels[x, y]
            pixels[x, y] = (*WHITE, alpha)
    bbox = rgba.getchannel("A").point(lambda a: 255 if a >= ALPHA_TRIM else 0).getbbox()
    if not bbox:
        raise SystemExit("Source mark has no visible pixels")
    return rgba.crop(bbox)


def render_icon(mark: Image.Image, size: int, mark_ratio: float) -> Image.Image:
    canvas = Image.new("RGBA", (size, size), BG)
    target_h = max(1, round(size * mark_ratio))
    scale = target_h / mark.height
    target_w = max(1, round(mark.width * scale))
    if target_w > round(size * mark_ratio):
        target_w = max(1, round(size * mark_ratio))
        scale = target_w / mark.width
        target_h = max(1, round(mark.height * scale))
    resized = mark.resize((target_w, target_h), Image.Resampling.LANCZOS)
    x = (size - target_w) // 2
    y = (size - target_h) // 2
    canvas.alpha_composite(resized, (x, y))
    return canvas.convert("RGB")


def main() -> None:
    mark = white_mark(Image.open(SOURCE))
    outputs = {
        "athariq_apple-touch-icon.png": (180, ANY_MARK_RATIO),
        "athariq_android-chrome-192x192.png": (192, ANY_MARK_RATIO),
        "athariq_android-chrome-512x512.png": (512, ANY_MARK_RATIO),
        "athariq_android-chrome-192x192-maskable.png": (192, MASKABLE_MARK_RATIO),
        "athariq_android-chrome-512x512-maskable.png": (512, MASKABLE_MARK_RATIO),
    }
    for name, (size, ratio) in outputs.items():
        icon = render_icon(mark, size, ratio)
        path = OUT / name
        icon.save(path, format="PNG", optimize=True)
        print(f"wrote {path.name} {icon.size} {icon.mode}")


if __name__ == "__main__":
    main()
