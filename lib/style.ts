import type { CSSProperties } from 'react'

/** Độ trễ animation (biến --d dùng bởi .hero-rise, .fade-in...). */
export const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties
