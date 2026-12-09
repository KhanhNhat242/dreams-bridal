"""Chuẩn bị ảnh cho website từ kho public/images/library (ảnh gốc của khách).

Chạy lại: python scripts/prepare-images.py
- Logo: tách nền trắng -> PNG trong suốt (bản đen & trắng), tách riêng biểu tượng chim.
- Ảnh: crop theo yêu cầu thiết kế, resize cạnh dài <= 2000px, nén JPEG q=82.
"""
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent / "public" / "images"
LIB = ROOT / "library"

def lib(prefix: str) -> Path:
    return next(LIB.glob(prefix + "_*.jpg"))

def save_jpg(im: Image.Image, dest: str, max_side: int = 2000) -> None:
    out = ROOT / dest
    out.parent.mkdir(parents=True, exist_ok=True)
    im = im.convert("RGB")
    im.thumbnail((max_side, max_side), Image.LANCZOS)
    im.save(out, "JPEG", quality=82, optimize=True, progressive=True)
    print(dest, im.size)

def photo(prefix: str, dest: str, box=None, max_side: int = 2000) -> None:
    im = ImageOps.exif_transpose(Image.open(lib(prefix)))
    if box:
        im = im.crop(box)
    save_jpg(im, dest, max_side)

# ---------- Logo ----------
def logo() -> None:
    src = Image.open(ROOT / "main-logo.jpg").convert("L")
    # alpha = độ đậm của nét (nền trắng -> trong suốt)
    alpha = ImageOps.invert(src).point(lambda v: 0 if v < 24 else min(255, int(v * 1.08)))
    bbox = alpha.getbbox()
    def export(region, name):
        a = alpha.crop(region)
        a = a.crop(a.getbbox())
        for color, suffix in (((17, 17, 17), "dark"), ((255, 255, 255), "light")):
            im = Image.new("RGBA", a.size, color + (0,))
            im.putalpha(a)
            dest = ROOT / "brand" / f"{name}-{suffix}.png"
            dest.parent.mkdir(parents=True, exist_ok=True)
            im.save(dest, optimize=True)
            print(dest.name, im.size)
    export(bbox, "logo")                     # logo đầy đủ
    export((330, 200, 560, 430), "logo-mark")  # biểu tượng chim
    export((90, 430, 760, 550), "logo-wordmark")  # chữ DREAMS BRIDAL + slogan
    export((90, 430, 760, 503), "logo-name")  # chỉ chữ DREAMS BRIDAL (header)
    # Favicon: biểu tượng chim trên nền trắng
    mark = alpha.crop((330, 200, 560, 430)); mark = mark.crop(mark.getbbox())
    side = int(max(mark.size) * 1.3)
    icon = Image.new("RGB", (side, side), "white")
    ink = Image.new("RGB", mark.size, (17, 17, 17))
    icon.paste(ink, ((side - mark.size[0]) // 2, (side - mark.size[1]) // 2), mark)
    icon.resize((512, 512), Image.LANCZOS).save(ROOT.parent.parent / "app" / "icon.png", optimize=True)

logo()

# ---------- Trang chủ ----------
# Hero (bố cục 3 cột: chữ | ảnh tròn | chữ) — ảnh do chủ dự án cung cấp.
# Ảnh nền: váy cưới xoè trên sàn (public/images/hero-background-vay-cuoi.png, 1728×576). Cắt bỏ mép phải (x > 1575)
# chứa dấu nhận diện ảnh AI (ngôi sao Gemini, góc dưới phải).
_bg = Image.open(ROOT / "hero-background-vay-cuoi.png").convert("RGB")
save_jpg(_bg.crop((0, 0, 1575, _bg.height)), "home/hero-nen-vay-cuoi.jpg", max_side=1728)
# Ảnh tròn: crop vuông lấy cô dâu & chú rể làm tâm (gương mặt ở 1/3 trên, giữ trọn váy và giày).
_circle = ImageOps.exif_transpose(Image.open(ROOT / "hero-circle.jpg"))
save_jpg(_circle.crop((154, 478, 1314, 1638)), "home/hero-cap-doi-tron.jpg", max_side=1160)
# Khối giới thiệu (bố cục ảnh lớn + ảnh khung polaroid xoay nghiêng), giữ nguyên tông màu gốc.
# Cả 2 ảnh có logo DREAMS BRIDAL ở mép dưới (y > ~1900) → crop bỏ để không lặp logo.
# Ảnh lớn 3:4 – cặp đôi nâng ly bên tháp champagne, rèm đỏ; ảnh polaroid 4:5 – cô dâu ôm chú rể tạo hình trái tim.
photo("932457562", "home/intro-thap-champagne.jpg", (0, 40, 1365, 1860))
photo("932457530", "home/intro-trai-tim.jpg", (0, 150, 1365, 1856), max_side=1200)
photo("932201154", "home/s1-tiec-toi-rem-do-1.jpg")
photo("932228296", "home/s1-tiec-toi-rem-do-2.jpg")
photo("932200699", "home/s1-ao-dai-hoa-sen.jpg")
# S2: bỏ dòng chữ "BEHIND THE SCENCE" phía trên + mép softbox bên trái
photo("825273339", "home/s2-phim-truong.jpg", (90, 160, 1140, 1440))
# S3: cận thân váy đính pha lê (bản độ phân giải cao của cùng thiết kế) + dáng váy mặt sau
photo("592934957", "home/s3-vay-luxury-mat-truoc.jpg", (0, 120, 1366, 1828))
photo("592832007", "home/s3-vay-luxury-mat-sau.jpg")
# S4: crop cận gương mặt cô dâu
photo("808431227", "home/s4-makeup-co-dau.jpg", (600, 100, 1300, 975))
photo("834275542", "home/cta-co-dau-phong-den.jpg")


# ---------- Cẩm nang ----------
photo("592904792", "blog/chon-dang-vay-cuoi.jpg")
photo("847462130", "blog/chuan-bi-chup-pre-wedding.jpg")
photo("928081278", "blog/concept-studio-toi-gian.jpg")

# ---------- Gallery theo concept ----------
GALLERY = {
    "studio-han-quoc": ["928445443", "929523518", "930019725", "932329343", "929595489", "933307756"],
    "phim-truong": ["847792881", "846911177", "848047402", "932058006", "932457625", "932485319"],
    "ao-dai-truyen-thong": ["932135155", "932172029", "932969715", "932200699"],
}
for concept, ids in GALLERY.items():
    for i, pid in enumerate(ids, 1):
        photo(pid, f"gallery/{concept}/anh-{i:02d}.jpg")
