import Image from 'next/image'

import { ButtonLink } from '@/components/ui/button-link'
import { Container } from '@/components/ui/container'
import { PointerShift } from '@/components/ui/pointer-shift'
import { WarpText } from '@/components/ui/warp-text'
import { hero } from '@/content/home'
import { delay } from '@/lib/style'
import { keepTogether } from '@/lib/typography'

/**
 * Section 1 – Hero (FR-01) · bố cục banner 3 cột trên ảnh nền váy cưới phủ toàn khung (giữ rõ nét, không làm mờ):
 * trái: tiêu đề lớn + dòng phụ + đoạn ngắn · giữa: ảnh tròn cô dâu chú rể, dòng chữ nghiêng vắt ngang ·
 * phải: S1 Pre-wedding (sản phẩm chủ lực) + CTA.
 * Mobile/tablet: ảnh nền + ảnh tròn ở trên, chữ trên nền trắng bên dưới (không đè chữ lên ảnh).
 * Luôn vừa đúng 1 màn hình: section kéo lên nằm dưới header trong suốt (ảnh nền phủ cả vùng header), phần nội dung = 100svh − header.
 * Mobile/tablet: đúng 1 màn hình theo chiều dọc (tối thiểu 36rem + header). Chiều cao PHẢI xác định (height, không
 *   dùng min-height): ảnh tròn đo theo chiều cao khối ảnh (cqh, container-type: size) — chiều cao không xác định → cqh = 0,
 *   ảnh tròn biến mất.
 * Desktop màn ngang: trần chiều cao = header + 62.5rem (= đúng 1 màn 16:9; rem phóng theo chiều rộng ở ≥ 1920px) → màn cao hơn
 *   tỉ lệ đó (16:10, 4K, màn dọc) không bị kéo dài chiều cao, hero co giãn theo chiều rộng như các section khác.
 */
/**
 * Màu chữ 2 cột trên ảnh nền (desktop) — chỉ đổi màu chữ, KHÔNG xử lý vùng ảnh quanh chữ:
 * ảnh nền váy cưới sáng màu trên toàn khung → cả 2 cột chữ `ink`, quầng trắng mảnh bám nét chữ
 * cho chỗ đè lên nếp vải / bóng đổ.
 * Quầng là text-shadow theo đường nét chữ (không thành dải/khối nền), màu lấy từ token.
 */
const onLight =
  'lg:text-ink lg:[text-shadow:0_0_0.08em_var(--color-white),0_0_0.25em_var(--color-white),0_0_0.7em_var(--color-white)]'

/** Cấu hình WarpText theo chủ dự án (React Bits); chữ/font/màu lấy từ CSS của chính dòng chữ */
const warp = {
  warpStrength: 0.08,
  warpScale: 1.7,
  speed: 0.55,
  lens: 'bulge',
  pointerInfluence: 0.42,
  pointerStrength: 0.38,
  refraction: 0.018,
  chromatic: 0.35,
  idleDrift: 0.2,
  ripple: true,
  clickRipple: true,
  intro: true,
} as const

export function Hero() {
  return (
    <section
      id="trang-chu"
      aria-label="Giới thiệu Dreams Bridal"
      className="relative isolate -mt-(--header-h) flex h-[max(100svh,calc(36rem+var(--header-h)))] flex-col overflow-hidden border-b border-line bg-white pt-(--header-h) lg:h-svh lg:min-h-[calc(38rem+var(--header-h))] [@media(min-width:64rem)_and_(orientation:landscape)]:max-h-[calc(62.5rem+var(--header-h))]"
    >
      <Container className="flex flex-1 flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-center lg:gap-6 xl:gap-[clamp(2.5rem,3.5vw,5rem)]">
        {/* ---------- Cột giữa: ảnh tròn ----------
            Mobile: khối trên tràn lề (bù padding của Container), ảnh nền nằm trong khối này.
            Desktop: khối `static` → ảnh nền định vị theo <section>, phủ toàn khung. */}
        <div className="relative -mx-5 flex min-h-[13rem] flex-1 items-center justify-center py-6 [container-type:size] md:-mx-10 md:py-8 lg:static lg:col-start-2 lg:row-start-1 lg:mx-0 lg:py-0 lg:[container-type:normal]">
          <div aria-hidden className="absolute inset-x-0 -top-(--header-h) bottom-0 -z-10 overflow-hidden lg:top-0">
            <Image
              src={hero.background.src}
              alt={hero.background.alt}
              fill
              loading="eager"
              placeholder="blur"
              sizes="100vw"
              className="hero-settle object-cover object-center"
            />
          </div>

          <div
            className="hero-rise @container relative z-10 aspect-square w-[min(84cqw,86cqh)] lg:w-[min(38rem,64svh,26vw)] xl:w-[min(40rem,66svh,33vw)]"
            style={delay(80)}
          >
            {/* Vòng kẻ mảnh bao ngoài ảnh tròn */}
            <span aria-hidden className="absolute -inset-[3.5%] rounded-full border border-ink/25" />
            {/* Khung tròn đứng yên; chỉ ảnh bên trong trôi nhẹ theo con trỏ trong hero (PointerShift) */}
            <div className="relative size-full overflow-hidden rounded-full">
              <PointerShift>
                <Image
                  src={hero.photo.src}
                  alt={hero.photo.alt}
                  fill
                  preload
                  placeholder="blur"
                  sizes="(min-width: 1280px) 37vw, (min-width: 1024px) 33vw, 92vw"
                  className="object-cover"
                />
              </PointerShift>
            </div>
            {/* Dòng chữ nghiêng nằm trọn trong ảnh tròn, trên phần váy & sàn (vùng sáng), tránh gương mặt cặp đôi */}
            <p
              aria-hidden
              className="absolute bottom-[12%] left-[8%] font-serif text-[12cqw] leading-[0.95] font-medium whitespace-nowrap text-ink italic lg:text-[11cqw]"
            >
              <span className="block">{hero.circleCaption[0]}</span>
              <span className="block pl-[1.3em]">{hero.circleCaption[1]}</span>
            </p>
          </div>
        </div>

        {/* ---------- Cột trái: tiêu đề ---------- */}
        <div
          className={`hero-slide pt-6 text-center md:pt-8 lg:col-start-1 lg:row-start-1 lg:text-left ${onLight}`}
          style={delay(180)}
        >
          <p className="hidden text-xs font-semibold tracking-[0.2em] whitespace-nowrap uppercase lg:block">
            <span className="inline-flex items-center gap-3">
              <span aria-hidden className="h-px w-10 bg-ink" />
              {hero.label}
            </span>
          </p>
          <h1 className="font-serif font-normal text-ink lg:mt-[min(1.25rem,2.2svh)] lg:font-medium">
            <WarpText {...warp} className="block text-[2.25rem] leading-[1.05] md:text-[3.25rem] lg:text-[min(4.5rem,8svh,4.4vw)] lg:leading-[1.12] xl:text-[min(4.5rem,8svh,3.6vw)]">
              {keepTogether(hero.title)}
            </WarpText>
            <span className="mt-1 block text-[1.5rem] leading-snug text-gray-700 italic md:text-[2rem] lg:mt-2 lg:text-[min(2.5rem,4.5svh,2.5vw)] lg:text-ink">
              {keepTogether(hero.subtitle)}
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-[26rem] text-base leading-relaxed text-gray-700 lg:mx-0 lg:mt-[min(1.5rem,2.6svh)] lg:leading-[1.85] lg:font-semibold lg:text-ink">
            {keepTogether(hero.lead)}
          </p>
        </div>

        {/* ---------- Cột phải: S1 Pre-wedding + CTA (mobile chỉ hiện CTA) ---------- */}
        <div
          className="hero-slide pt-5 pb-8 md:pt-6 md:pb-12 lg:col-start-3 lg:row-start-1 lg:py-0"
          style={delay(300)}
        >
          <div className={`hidden lg:block ${onLight}`}>
            <p className="font-serif text-[min(1.75rem,3.2svh,2vw)] leading-snug font-medium italic">
              {keepTogether(hero.featured.kicker)}
            </p>
            <WarpText
              {...warp}
              as="p"
              className="mt-1 font-serif text-[min(4.5rem,8svh,4.1vw)] leading-[1.12] font-medium whitespace-nowrap xl:text-[min(4.5rem,8svh,3.4vw)]"
            >
              {keepTogether(hero.featured.name)}
            </WarpText>
            <p className="mt-[min(1.5rem,2.6svh)] max-w-[24rem] text-base leading-[1.85] font-semibold">
              {keepTogether(hero.featured.body)}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 lg:mt-[min(2rem,3.5svh)] lg:justify-start">
            <ButtonLink href={hero.primaryCta.href}>{hero.primaryCta.label}</ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  )
}
