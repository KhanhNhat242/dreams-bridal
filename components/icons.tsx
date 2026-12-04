import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>

const base: SVGProps<SVGSVGElement> = {
  width: '1em',
  height: '1em',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export const ArrowRight = (p: P) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
)

export const ArrowUpRight = (p: P) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
)

export const PhoneIcon = (p: P) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z" />
  </svg>
)

export const MenuIcon = (p: P) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M3 8h18M3 16h18" />
  </svg>
)

export const CloseIcon = (p: P) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M5 5l14 14M19 5 5 19" />
  </svg>
)

export const ExpandIcon = (p: P) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
  </svg>
)

/* ---- Icon dịch vụ (khối Giới thiệu) ---- */
export const CameraIcon = (p: P) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M3 8.5A1.5 1.5 0 0 1 4.5 7h2.6l1.6-2.2h6.6L16.9 7h2.6A1.5 1.5 0 0 1 21 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5v-9Z" />
    <circle cx="12" cy="12.8" r="3.6" />
  </svg>
)

export const ArchIcon = (p: P) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M5 21V10a7 7 0 0 1 14 0v11" />
    <path d="M8.5 21v-9.5a3.5 3.5 0 0 1 7 0V21M3 21h18" />
  </svg>
)

export const DressIcon = (p: P) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M9.5 3v3.5L8 10h8l-1.5-3.5V3" />
    <path d="M8 10c-.5 3.5-2.5 7.5-4 11h16c-1.5-3.5-3.5-7.5-4-11" />
  </svg>
)

export const BrushIcon = (p: P) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M14.5 3.5 20.5 9.5l-7 7-6-6 7-7Z" />
    <path d="M7.5 10.5 4 14a2.8 2.8 0 0 0 0 4l2 2a2.8 2.8 0 0 0 4 0l3.5-3.5" />
  </svg>
)
