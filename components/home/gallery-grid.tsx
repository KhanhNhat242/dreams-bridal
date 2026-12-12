'use client'

import { Image as AntImage } from 'antd'
import Image from 'next/image'
import { useMemo, useState } from 'react'

import { ExpandIcon } from '@/components/icons'
import { BounceCards } from '@/components/ui/bounce-cards'
import { Button } from '@/components/ui/button-link'
import type { ConceptKey, Photo } from '@/content/home'
import { delay } from '@/lib/style'
import { keepTogether } from '@/lib/typography'
import { useScrollLock } from '@/lib/use-scroll-lock'

type GalleryPhoto = Photo & { concept: ConceptKey }

type Props = {
  allLabel: string
  collageWords: string[]
  concepts: { key: ConceptKey; label: string }[]
  featured: GalleryPhoto[]
  photos: GalleryPhoto[]
  /** Nút mở cửa sổ xem trọn bộ ảnh của mọi concept */
  viewAllLabel: string
}

type Filter = 'all' | ConceptKey

/**
 * Mảng ghép tab "Tất cả" (desktop ≥ 1024px) trên lưới 12 cột × 10 hàng.
 * Vị trí từng ô lấy theo bố cục tạp chí mẫu: ô lớn/nhỏ so le, khối màu đặc làm điểm ngắt,
 * chữ lớn góc dưới trái. Thứ tự ô = thứ tự ảnh trong `gallery.featured`.
 */
const COLLAGE_SLOTS = [
  'col-start-1 col-span-3 row-start-4 row-span-3',
  'col-start-4 col-span-3 row-start-3 row-span-3',
  'col-start-7 col-span-2 row-start-2 row-span-4',
  'col-start-9 col-span-2 row-start-1 row-span-3',
  'col-start-9 col-span-2 row-start-4 row-span-2',
  'col-start-11 col-span-2 row-start-3 row-span-3',
  'col-start-4 col-span-2 row-start-6 row-span-4',
  'col-start-6 col-span-3 row-start-6 row-span-3',
  'col-start-9 col-span-2 row-start-6 row-span-3',
]

/** Khối màu đặc (thay cho các khối nâu vàng của mẫu) */
const COLLAGE_BLOCKS = [
  'col-start-3 col-span-1 row-start-3 row-span-1 bg-line',
  'col-start-11 col-span-1 row-start-1 row-span-2 bg-ink',
  'col-start-11 col-span-2 row-start-6 row-span-2 bg-line',
]

/** FR-02 (trích): tab lọc concept + lưới ảnh so le + xem ảnh lớn (antd Image preview). */
export function GalleryGrid({ allLabel, collageWords, concepts, featured, photos, viewAllLabel }: Props) {
  const [filter, setFilter] = useState<Filter>('all')
  // all = true: cửa sổ xem lướt toàn bộ ảnh (nút "Xem trọn bộ sưu tập"), ngược lại chỉ ảnh đang hiển thị
  const [preview, setPreview] = useState({ open: false, current: 0, all: false })
  // Đang xem ảnh lớn → khoá cuộn trang phía sau (cần cho mobile)
  useScrollLock(preview.open)

  const list = useMemo(
    () => (filter === 'all' ? featured : photos.filter((p) => p.concept === filter)),
    [filter, featured, photos],
  )
  const tabs: { key: Filter; label: string }[] = [{ key: 'all', label: allLabel }, ...concepts]
  const conceptLabel = Object.fromEntries(concepts.map((c) => [c.key, c.label])) as Record<ConceptKey, string>
  // Tên rút gọn (cùng thứ tự với concepts) cho ô hẹp trong mảng ghép ở màn < 1280px
  const conceptShort = Object.fromEntries(concepts.map((c, i) => [c.key, collageWords[i] ?? c.label])) as Record<
    ConceptKey,
    string
  >

  return (
    <>
      {/* Minimalist Monochrome: tab đang chọn đảo nền đen chữ trắng; vùng chạm ≥ 44px.
          Mobile: hàng tab cuộn ngang (tràn sát mép màn, ẩn thanh cuộn), mỗi tab một ô viền riêng.
          Tablet trở lên: dải tab liền, căn giữa. */}
      <div className="-mx-5 mb-9 overflow-x-auto overscroll-x-contain px-5 [scrollbar-width:none] md:mx-0 md:overflow-visible md:px-0 lg:mb-14 [&::-webkit-scrollbar]:hidden">
        <div
          role="tablist"
          aria-label="Lọc theo concept"
          className="flex w-max gap-2 md:mx-auto md:gap-0 md:border-t md:border-l md:border-ink"
        >
          {tabs.map((tab) => {
            const active = tab.key === filter
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={(event) => {
                  setFilter(tab.key)
                  // mobile: đưa tab vừa chọn vào khung nhìn của hàng cuộn
                  event.currentTarget.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: 'smooth' })
                }}
                className={`min-h-11 shrink-0 border border-ink px-4 py-2 text-center text-xs leading-snug font-medium whitespace-nowrap uppercase tracking-[0.12em] transition-colors duration-300 active:transition-none md:border-0 md:border-r md:border-b md:px-6 md:tracking-[0.16em] ${
                  active ? 'bg-ink text-white' : 'bg-transparent text-ink hover:bg-ink hover:text-white'
                }`}
              >
                {keepTogether(tab.label)}
              </button>
            )
          })}
        </div>
      </div>

      {/* ---------- Mảng ghép kiểu tạp chí: chỉ tab "Tất cả", chỉ desktop ---------- */}
      {filter === 'all' && (
        <div className="relative isolate hidden aspect-[16/10] grid-cols-12 grid-rows-10 gap-2.5 lg:grid xl:gap-3">
          {/* Đường kẻ chéo mảnh nối các cụm ảnh (trang trí) */}
          <svg
            aria-hidden
            viewBox="0 0 1200 750"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 -z-10 h-full w-full text-gray-400"
          >
            <polyline
              points="0,330 300,225 600,120 960,0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <polyline
              points="230,750 700,600 1200,430"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {COLLAGE_BLOCKS.map((cls) => (
            <span key={cls} aria-hidden className={`rounded-photo ${cls}`} />
          ))}

          {list.slice(0, COLLAGE_SLOTS.length).map((photo, i) => (
            <button
              key={photo.src.src}
              type="button"
              onClick={() => setPreview({ open: true, current: i, all: false })}
              aria-label={`Xem ảnh lớn: ${photo.alt}`}
              style={delay(i * 60)}
              className={`fade-in group relative overflow-hidden rounded-photo bg-line ${COLLAGE_SLOTS[i]}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 25vw, 1px"
                className="object-cover object-[50%_30%] transition-transform duration-[1.1s] ease-editorial group-hover:scale-[1.04]"
              />
              {/* Nhãn concept góc trên trái, trên dải tối mờ để luôn đọc được */}
              <span className="absolute inset-x-0 top-0 h-14 bg-linear-to-b from-ink/60 to-ink/0" />
              <span className="absolute top-2.5 right-3 left-3 flex items-center gap-1.5 text-left text-[0.75rem] font-medium tracking-[0.08em] text-white">
                <svg aria-hidden viewBox="0 0 10 10" className="size-2.5 shrink-0">
                  <path
                    d="M2 1.5 8 5 2 8.5Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="truncate xl:hidden">{conceptShort[photo.concept]}</span>
                <span className="hidden truncate xl:inline">{conceptLabel[photo.concept]}</span>
              </span>
            </button>
          ))}

          {/* Chữ lớn góc dưới trái, chồng nhẹ lên mảng ảnh như bản mẫu */}
          <p
            aria-hidden
            className="pointer-events-none relative z-10 col-span-4 col-start-1 row-span-3 row-start-8 self-end font-serif text-[clamp(2.25rem,3.4vw,4rem)] leading-[0.98] font-medium text-ink uppercase"
          >
            {collageWords.map((w) => (
              <span key={w} className="block whitespace-nowrap">
                {w}
              </span>
            ))}
          </p>
        </div>
      )}

      {/* Tab concept: xấp ảnh xoè "nảy" (BounceCards) ở mọi kích thước màn hình */}
      {filter !== 'all' && (
        <BounceCards
          key={filter}
          images={list}
          onCardClick={(i) => setPreview({ open: true, current: i, all: false })}
          className="mx-auto mb-8 lg:mb-14"
        />
      )}

      {/* Tab "Tất cả" (mobile/tablet): lưới so le — cột lệch xuống, các hàng luôn đều nhau.
          Trên desktop dùng mảng ghép phía trên thay cho lưới này. */}
      {filter === 'all' && (
        <div key={filter} className="grid grid-cols-2 gap-x-5 gap-y-5 pb-8 md:gap-x-6 md:gap-y-6 lg:hidden">
          {list.map((photo, i) => {
            const staggerMobile = i % 2 === 1 ? 'translate-y-8' : ''
            // số ảnh lẻ: ẩn ảnh cuối trên mobile để hàng cuối không bị trống một nửa
            const hideOnMobile = list.length % 2 === 1 && i === list.length - 1 ? 'hidden' : ''
            return (
              <figure key={photo.src.src} className={`${staggerMobile} ${hideOnMobile}`}>
                <button
                  type="button"
                  onClick={() => setPreview({ open: true, current: i, all: false })}
                  aria-label={`Xem ảnh lớn: ${photo.alt}`}
                  style={delay(i * 70)}
                  className="fade-in group relative block aspect-[4/5] w-full overflow-hidden rounded-photo bg-line"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    placeholder="blur"
                    sizes="50vw"
                    className="object-cover transition-transform duration-[1.1s] ease-editorial group-hover:scale-[1.04]"
                  />
                  <span className="absolute inset-0 flex items-end justify-end bg-ink/0 p-3 transition-colors duration-500 group-hover:bg-ink/20 md:p-4">
                    <span className="flex size-11 translate-y-2 items-center justify-center bg-white text-lg text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                      <ExpandIcon />
                    </span>
                  </span>
                </button>
                {/* Ảnh trộn lẫn nhiều concept → ghi tên concept */}
                <figcaption className="mt-3 text-xs font-medium uppercase tracking-[0.14em] text-gray-700">
                  {keepTogether(conceptLabel[photo.concept])}
                </figcaption>
              </figure>
            )
          })}
        </div>
      )}

      <div className="mt-6 flex justify-center md:mt-8 lg:mt-6">
        <Button variant="outline" onClick={() => setPreview({ open: true, current: 0, all: true })}>
          {viewAllLabel}
        </Button>
      </div>

      <AntImage.PreviewGroup
        items={(preview.all ? photos : list).map((p) => ({ src: p.src.src, alt: p.alt }))}
        styles={{
          popup: {
            mask: {
              backgroundColor: 'rgba(17, 17, 17, 0.96)',
              backdropFilter: 'none',
            },
          },
        }}
        preview={{
          open: preview.open,
          current: preview.current,
          onOpenChange: (open) => setPreview((s) => ({ ...s, open })),
          onChange: (current) => setPreview((s) => ({ ...s, current })),
        }}
      />
    </>
  )
}
