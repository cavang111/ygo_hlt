"""Tạo icon app và màn hình chờ từ MỘT ảnh gốc: resources/icon.jpg (hoặc icon.png).

GitHub tự chạy file này mỗi lần build. Muốn đổi icon: chỉ cần thay ảnh trong
thư mục resources/ (ảnh vuông, tối thiểu 512x512), rồi commit.
"""
import os
from PIL import Image, ImageDraw, ImageStat

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
RES = os.path.join(ROOT, 'android', 'app', 'src', 'main', 'res')
WEB = os.path.join(ROOT, 'www', 'icons')
SPLASH_BG = (13, 18, 32)


def load_source():
    for name in ('icon.jpg', 'icon.png', 'icon.jpeg', 'icon.webp'):
        p = os.path.join(ROOT, 'resources', name)
        if os.path.exists(p):
            im = Image.open(p).convert('RGB')
            s = min(im.size)                       # cắt giữa cho vuông
            l, t = (im.width - s) // 2, (im.height - s) // 2
            return im.crop((l, t, l + s, t + s))
    raise SystemExit('Không thấy resources/icon.jpg')


def edge_color(im):
    w, h = im.size
    strips = [im.crop((0, 0, w, 8)), im.crop((0, h - 8, w, h)), im.crop((0, 0, 8, h)), im.crop((w - 8, 0, w, h))]
    cols = [ImageStat.Stat(s).mean for s in strips]
    return tuple(int(sum(c[i] for c in cols) / 4) for i in range(3))


def masked(src, size, shape):
    S = 4
    big = src.resize((size * S, size * S), Image.LANCZOS).convert('RGBA')
    mask = Image.new('L', big.size, 0)
    d = ImageDraw.Draw(mask)
    if shape == 'circle':
        d.ellipse([0, 0, big.width - 1, big.height - 1], fill=255)
    else:
        d.rounded_rectangle([0, 0, big.width - 1, big.height - 1], radius=int(big.width * 0.2), fill=255)
    big.putalpha(mask)
    return big.resize((size, size), Image.LANCZOS)


def foreground(src, size, scale=0.78):
    # Lớp trước của icon thích ứng (Android 8+): ảnh nằm giữa, chừa lề để máy cắt tròn/bo góc không mất nội dung
    canvas = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    inner = int(size * scale)
    canvas.paste(src.resize((inner, inner), Image.LANCZOS), ((size - inner) // 2,) * 2)
    return canvas


def splash(src, w, h):
    im = Image.new('RGB', (w, h), SPLASH_BG)
    side = int(min(w, h) * 0.5)
    icon = masked(src, side, 'rounded')
    im.paste(icon, ((w - side) // 2, (h - side) // 2), icon)
    return im


def main():
    src = load_source()
    bg = edge_color(src)
    os.makedirs(WEB, exist_ok=True)
    src.resize((180, 180), Image.LANCZOS).save(os.path.join(WEB, 'apple-touch-icon.png'))   # iPhone
    masked(src, 192, 'rounded').save(os.path.join(WEB, 'icon-192.png'))
    masked(src, 512, 'rounded').save(os.path.join(WEB, 'icon-512.png'))
    full = Image.new('RGB', (512, 512), bg)
    fg = foreground(src, 512, 0.8)
    full.paste(fg, (0, 0), fg)
    full.save(os.path.join(WEB, 'maskable-512.png'))

    if os.path.isdir(RES):
        for dens, px in {'mdpi': 48, 'hdpi': 72, 'xhdpi': 96, 'xxhdpi': 144, 'xxxhdpi': 192}.items():
            d = os.path.join(RES, f'mipmap-{dens}')
            os.makedirs(d, exist_ok=True)
            masked(src, px, 'rounded').save(os.path.join(d, 'ic_launcher.png'))
            masked(src, px, 'circle').save(os.path.join(d, 'ic_launcher_round.png'))
            foreground(src, int(px * 2.25)).save(os.path.join(d, 'ic_launcher_foreground.png'))
        with open(os.path.join(RES, 'values', 'ic_launcher_background.xml'), 'w', encoding='utf-8') as f:
            f.write('<?xml version="1.0" encoding="utf-8"?>\n<resources>\n'
                    f'    <color name="ic_launcher_background">#{bg[0]:02X}{bg[1]:02X}{bg[2]:02X}</color>\n</resources>\n')
        for dirpath, _, files in os.walk(RES):
            if 'splash.png' in files:
                p = os.path.join(dirpath, 'splash.png')
                w, h = Image.open(p).size
                splash(src, w, h).save(p)
    print('Đã tạo icon và màn hình chờ, màu nền icon:', bg)


if __name__ == '__main__':
    main()
