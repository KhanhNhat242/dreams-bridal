'use client'

import { useEffect, useRef, useSyncExternalStore, type ElementType } from 'react'

/**
 * Chữ "kính cong" — chuyển thể từ <WarpText /> của React Bits (reactbits.dev/text-animations/warp-text),
 * viết lại bằng WebGL2 thuần (không thêm thư viện `ogl`). Shader giữ nguyên thuật toán bản gốc:
 * gợn kính fbm, thấu kính bulge/pinch/swirl theo con trỏ (tự trôi khi con trỏ ở xa), gợn tròn trong thấu kính,
 * sóng xung kích khi bấm, khúc xạ nhiều lớp, hiện dần từ trạng thái gợn mạnh khi tải.
 * Khác bản gốc để hợp quy tắc dự án:
 * - Chữ thật vẫn nằm trong DOM (SEO, trình đọc màn hình, chọn chữ). Canvas vẽ lại ĐÚNG vị trí từng ký tự đã được
 *   trình duyệt dàn trang (font, weight, dấu tiếng Việt, ngắt dòng, quầng text-shadow lấy từ CSS) thay cho
 *   fontSize/fontWeight/letterSpacing riêng; chữ DOM chỉ ẩn (opacity 0) khi canvas đã vẽ xong.
 * - `chromatic`/`refraction`: tách lớp ĐƠN SẮC (các lớp mẫu cộng đều, không chia kênh R/G/B) → hiệu ứng kính
 *   nhưng không sinh viền màu (AGENTS 4.1).
 * - Độ lệch quy đổi theo chiều cao khối chữ (canvas có thêm vùng đệm cho quầng & gợn) → mạnh ngang bản gốc.
 * - Giảm chuyển động hoặc không có WebGL2 → chữ DOM tĩnh.
 * Ngoại lệ đã duyệt: docs/REQUIREMENTS.md mục 15.
 */

type Lens = 'bulge' | 'pinch' | 'swirl'

type Props = {
  children: string
  as?: ElementType
  className?: string
  warpStrength?: number
  warpScale?: number
  speed?: number
  lens?: Lens
  pointerInfluence?: number
  pointerStrength?: number
  refraction?: number
  chromatic?: number
  idleDrift?: number
  ripple?: boolean
  clickRipple?: boolean
  intro?: boolean
}

const LENS_MODES: Record<Lens, number> = { bulge: 0, pinch: 1, swirl: 2 }
const INTRO_MS = 1600
const RIPPLE_LIFE = 1.6
const MAX_CLICKS = 4
/** Bản gốc: khối chữ chiếm ~78% chiều cao khung */
const ORIGINAL_FILL = 0.78

const VERTEX = `#version 300 es
in vec2 aPosition;
out vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`

const FRAGMENT = `#version 300 es
precision highp float;

uniform sampler2D uText;
uniform vec2 uResolution;
uniform vec2 uPointer;
uniform float uPointerActive;
uniform float uTime;
uniform float uWarpStrength;
uniform float uWarpScale;
uniform float uSpeed;
uniform float uPointerInfluence;
uniform float uPointerStrength;
uniform float uRefraction;
uniform float uChromatic;
uniform float uRipple;
uniform float uLens;
uniform float uIntro;
uniform float uReveal;
uniform float uFit;
uniform vec4 uClicks[4];

in vec2 vUv;
out vec4 fragColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 4; i++) {
    value += amplitude * noise(p);
    p *= 2.02;
    amplitude *= 0.5;
  }
  return value;
}
vec4 sampleText(vec2 uv) {
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return vec4(0.0);
  return texture(uText, uv);
}

void main() {
  vec2 uv = vUv;
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  float time = uTime * uSpeed;
  float scale = max(uWarpScale, 0.001);
  // uFit: chiều cao khối chữ (theo bản gốc) / chiều cao canvas — mọi độ lệch, bán kính tính theo khối chữ
  float fit = max(uFit, 0.001);

  vec2 cell = vec2(uv.x * aspect, uv.y) / fit;
  vec2 drift = vec2(time * 0.055, -time * 0.045);
  float n1 = fbm(cell * scale * 1.1 + drift);
  float n2 = fbm((cell + 19.17) * scale * 1.2 - drift.yx);
  vec2 ambient = (vec2(n1, n2) - 0.5) * (uWarpStrength * 0.045 + uIntro * 0.18) * fit;
  ambient.x /= aspect;

  vec2 pointerDelta = uv - uPointer;
  vec2 aspectDelta = vec2(pointerDelta.x * aspect, pointerDelta.y);
  float dist = length(aspectDelta);
  float radius = max(uPointerInfluence * fit, 0.001);
  float t = clamp(dist / radius, 0.0, 1.0);
  float lens = smoothstep(radius, 0.0, dist) * uPointerActive;
  float bulge = t * (1.0 - t) * (1.0 - t) * 6.75 * uPointerActive;
  vec2 dir = dist > 0.0001 ? vec2(aspectDelta.x / aspect, aspectDelta.y) / dist : vec2(0.0);

  float rippleWave = sin(dist / fit * 28.0 - time * 4.2) * 0.5 + 0.5;
  float rippleRing = (rippleWave - 0.5) * uRipple;
  vec2 pointerWarp = dir * rippleRing * bulge * uPointerStrength * 0.016 * fit;

  if (uLens > 1.5) {
    float twist = (1.0 - t) * (1.0 - t) * uPointerActive * uPointerStrength * 2.4;
    float s = sin(twist);
    float c = cos(twist);
    vec2 turned = vec2(aspectDelta.x * c - aspectDelta.y * s, aspectDelta.x * s + aspectDelta.y * c);
    pointerWarp += vec2(turned.x / aspect, turned.y) - pointerDelta;
  } else {
    float side = uLens > 0.5 ? -1.0 : 1.0;
    pointerWarp -= dir * side * bulge * uPointerStrength * 0.045 * fit;
  }

  vec2 shock = vec2(0.0);
  float shockLight = 0.0;
  for (int i = 0; i < 4; i++) {
    vec4 click = uClicks[i];
    if (click.w <= 0.0) continue;
    vec2 clickDelta = uv - click.xy;
    vec2 clickAspect = vec2(clickDelta.x * aspect, clickDelta.y);
    float clickDist = length(clickAspect) / fit;
    float age = click.z;
    float offset = (clickDist - age * 0.9) / (0.06 + age * 0.06);
    float fade = 1.0 - smoothstep(0.0, 1.6, age);
    float energy = exp(-offset * offset) * fade * smoothstep(0.0, 0.08, age) * click.w;
    vec2 clickDir = clickDist > 0.0001 ? vec2(clickAspect.x / aspect, clickAspect.y) / (clickDist * fit) : vec2(0.0);
    shock -= clickDir * offset * energy * 0.09 * fit;
    shockLight += energy;
  }

  vec2 bend = pointerWarp + shock;
  vec2 rest = uv + ambient;
  vec2 splitDir = ambient + bend;
  float splitLen = length(splitDir);
  splitDir = splitLen > 0.00001 ? splitDir / splitLen : vec2(0.7071, 0.7071);
  vec2 split = splitDir * uRefraction * 0.16 * (0.35 + lens * 1.65 + uIntro * 3.0) * fit;
  float dispersion = uChromatic * 0.5;

  // Khúc xạ đơn sắc: 7 lớp mẫu lệch dần, cộng ĐỀU (bản gốc chia vào 3 kênh màu → viền đỏ/xanh)
  vec4 sum = vec4(0.0);
  for (int i = 0; i < 7; i++) {
    float k = 1.0 - float(i) / 3.0;
    sum += sampleText(rest + bend * (1.0 + dispersion * k) + split * k);
  }
  vec4 color = sum / 7.0;
  // thấu kính & sóng xung kích hắt sáng nhẹ (chỉ cộng trắng, không vượt độ phủ)
  color.rgb = min(color.rgb + (lens + shockLight * 0.5) * color.a * 0.055, vec3(color.a));
  fragColor = color * uReveal;
}`

const subscribeReduce = (cb: () => void) => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}
const getReduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

type Shadow = { color: string; x: number; y: number; blur: number }

/** text-shadow đã tính (vd. "rgb(255, 255, 255) 0px 0px 5.76px, ...") → danh sách bóng cho canvas */
function parseShadows(value: string): Shadow[] {
  if (!value || value === 'none') return []
  const re = /(rgba?\([^)]*\)|#[0-9a-f]{3,8})\s+(-?[\d.]+)px\s+(-?[\d.]+)px(?:\s+([\d.]+)px)?/gi
  const out: Shadow[] = []
  for (const m of value.matchAll(re)) {
    out.push({ color: m[1], x: parseFloat(m[2]), y: parseFloat(m[3]), blur: parseFloat(m[4] ?? '0') })
  }
  return out
}

export function WarpText({
  children,
  as: Tag = 'span',
  className = '',
  warpStrength = 0.08,
  warpScale = 1.7,
  speed = 0.55,
  lens = 'bulge',
  pointerInfluence = 0.42,
  pointerStrength = 0.38,
  refraction = 0.018,
  chromatic = 0,
  idleDrift = 0.2,
  ripple = true,
  clickRipple = true,
  intro = true,
}: Props) {
  const rootRef = useRef<HTMLElement>(null)
  const srcRef = useRef<HTMLSpanElement>(null)
  const reduce = useSyncExternalStore(subscribeReduce, getReduce, () => true)
  const settings = { warpStrength, warpScale, speed, lens, pointerInfluence, pointerStrength, refraction, chromatic, idleDrift, ripple, clickRipple, intro }
  const params = useRef(settings)
  useEffect(() => {
    params.current = settings
  })

  useEffect(() => {
    const root = rootRef.current
    const src = srcRef.current
    if (!root || !src || reduce) return

    const canvas = document.createElement('canvas')
    canvas.setAttribute('aria-hidden', 'true')
    canvas.className = 'warp-text__canvas'
    const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: true })
    if (!gl) return

    const compile = (type: number, code: string) => {
      const shader = gl.createShader(type)!
      gl.shaderSource(shader, code)
      gl.compileShader(shader)
      return shader
    }
    const program = gl.createProgram()!
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX))
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT))
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn('WarpText:', gl.getProgramInfoLog(program))
      return
    }
    gl.useProgram(program)

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(program, 'aPosition')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const texture = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
    gl.clearColor(0, 0, 0, 0)

    const u = (name: string) => gl.getUniformLocation(program, name)
    const uni = {
      resolution: u('uResolution'),
      pointer: u('uPointer'),
      active: u('uPointerActive'),
      time: u('uTime'),
      warp: u('uWarpStrength'),
      warpScale: u('uWarpScale'),
      speed: u('uSpeed'),
      influence: u('uPointerInfluence'),
      strength: u('uPointerStrength'),
      refraction: u('uRefraction'),
      chromatic: u('uChromatic'),
      ripple: u('uRipple'),
      lens: u('uLens'),
      intro: u('uIntro'),
      reveal: u('uReveal'),
      fit: u('uFit'),
      clicks: u('uClicks'),
    }
    gl.uniform1i(u('uText'), 0)

    root.appendChild(canvas)

    const raster = document.createElement('canvas')
    let ready = false
    let disposed = false
    let pad = 0
    let fit = 1
    let rasterVersion = 0

    /** Vẽ lại chữ đúng vị trí từng ký tự mà trình duyệt đã dàn trang */
    const rasterize = async () => {
      const version = ++rasterVersion
      await document.fonts.ready.catch(() => undefined)
      if (disposed || version !== rasterVersion) return
      const node = src.firstChild
      const box = root.getBoundingClientRect()
      if (!node || node.nodeType !== Node.TEXT_NODE || box.width <= 0 || box.height <= 0) return

      const style = getComputedStyle(src)
      const fontSize = parseFloat(style.fontSize)
      pad = Math.ceil(fontSize * 0.8) // chỗ cho gợn, thấu kính, dấu & quầng
      const width = box.width + pad * 2
      const height = box.height + pad * 2
      fit = box.height / ORIGINAL_FILL / height
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      raster.width = Math.max(1, Math.round(width * dpr))
      raster.height = Math.max(1, Math.round(height * dpr))
      const ctx = raster.getContext('2d')
      if (!ctx) return
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)
      ctx.font = `${style.fontStyle} ${style.fontWeight} ${fontSize}px ${style.fontFamily}`
      ctx.textBaseline = 'alphabetic'
      ctx.fillStyle = style.color

      const text = node.textContent ?? ''
      const range = document.createRange()
      const glyphs: { char: string; x: number; y: number }[] = []
      for (let i = 0; i < text.length; i++) {
        const code = text.charCodeAt(i)
        const len = code >= 0xd800 && code <= 0xdbff ? 2 : 1
        const char = text.slice(i, i + len)
        range.setStart(node, i)
        range.setEnd(node, i + len)
        i += len - 1
        if (!char.trim()) continue
        const rect = range.getClientRects()[0]
        if (!rect) continue
        const m = ctx.measureText(char)
        glyphs.push({ char, x: rect.left - box.left + pad, y: rect.top - box.top + pad + m.fontBoundingBoxAscent })
      }

      const draw = () => glyphs.forEach((g) => ctx.fillText(g.char, g.x, g.y))
      // Quầng text-shadow (vd. quầng trắng hero desktop): vẽ từng lớp bóng trước, chữ sau cùng
      for (const s of parseShadows(style.textShadow).reverse()) {
        ctx.save()
        ctx.shadowColor = s.color
        ctx.shadowBlur = s.blur * dpr
        ctx.shadowOffsetX = s.x * dpr
        ctx.shadowOffsetY = s.y * dpr
        draw()
        ctx.restore()
      }
      draw()

      // canvas là phần tử thay thế → không tự giãn theo inset, phải đặt kích thước
      canvas.style.left = `${-pad}px`
      canvas.style.top = `${-pad}px`
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      canvas.width = raster.width
      canvas.height = raster.height
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uni.resolution, canvas.width, canvas.height)
      gl.bindTexture(gl.TEXTURE_2D, texture)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, raster)
      if (!ready) {
        ready = true
        root.setAttribute('data-warp-ready', '')
      }
      wake()
    }

    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, active: 0, engaged: false }
    const clicks = new Float32Array(MAX_CLICKS * 4)
    let clickSlot = 0

    /** Toạ độ con trỏ trong khung canvas (0–1, y hướng lên); canvas không nhận sự kiện nên đọc từ window */
    const toLocal = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      if (rect.width <= 0) return null
      const x = (event.clientX - rect.left) / rect.width
      const y = 1 - (event.clientY - rect.top) / rect.height
      return x >= 0 && x <= 1 && y >= 0 && y <= 1 ? { x, y } : null
    }
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      const p = toLocal(event)
      pointer.engaged = !!p
      if (p) {
        pointer.tx = p.x
        pointer.ty = p.y
      }
    }
    const onDown = (event: PointerEvent) => {
      if (!params.current.clickRipple) return
      const p = toLocal(event)
      if (!p) return
      const o = clickSlot * 4
      clickSlot = (clickSlot + 1) % MAX_CLICKS
      clicks[o] = p.x
      clicks[o + 1] = p.y
      clicks[o + 2] = 0
      clicks[o + 3] = 1
    }

    let raf = 0
    let visible = true
    let last = 0
    let introStart = 0
    const start = performance.now()

    const loop = (now: number) => {
      raf = 0
      if (disposed || !visible || document.hidden) return
      const p = params.current
      const dt = last ? Math.min(now - last, 50) : 16
      last = now
      const elapsed = (now - start) / 1000
      if (ready && !introStart) introStart = now
      const introProgress = !p.intro ? 1 : ready ? Math.min(1, (now - introStart) / INTRO_MS) : 0
      const settle = 1 - introProgress

      const drift = Math.min(Math.max(p.idleDrift, 0), 1)
      const idleX = 0.5 + Math.sin(elapsed * 0.33) * (0.08 + drift * 0.2)
      const idleY = 0.5 + Math.cos(elapsed * 0.27) * (0.06 + drift * 0.2)
      const follow = 1 - Math.exp(-dt / (pointer.engaged ? 130 : 470))
      pointer.x += ((pointer.engaged ? pointer.tx : idleX) - pointer.x) * follow
      pointer.y += ((pointer.engaged ? pointer.ty : idleY) - pointer.y) * follow
      pointer.active += ((pointer.engaged ? 1 : drift) - pointer.active) * (1 - Math.exp(-dt / 270))

      for (let i = 0; i < MAX_CLICKS; i++) {
        const o = i * 4
        if (clicks[o + 3] <= 0) continue
        clicks[o + 2] += dt / 1000
        if (clicks[o + 2] > RIPPLE_LIFE) clicks[o + 3] = 0
      }

      const reveal = ready ? Math.min(1, introProgress / 0.45) : 0
      gl.uniform2f(uni.pointer, pointer.x, pointer.y)
      gl.uniform1f(uni.active, pointer.active)
      gl.uniform1f(uni.time, elapsed)
      gl.uniform1f(uni.warp, p.warpStrength)
      gl.uniform1f(uni.warpScale, p.warpScale)
      gl.uniform1f(uni.speed, p.speed)
      gl.uniform1f(uni.influence, p.pointerInfluence)
      gl.uniform1f(uni.strength, p.pointerStrength)
      gl.uniform1f(uni.refraction, p.refraction)
      gl.uniform1f(uni.chromatic, p.chromatic)
      gl.uniform1f(uni.ripple, p.ripple ? 1 : 0)
      gl.uniform1f(uni.lens, LENS_MODES[p.lens] ?? 0)
      gl.uniform1f(uni.intro, settle * settle * settle)
      gl.uniform1f(uni.reveal, reveal * reveal * (3 - 2 * reveal))
      gl.uniform1f(uni.fit, fit)
      gl.uniform4fv(uni.clicks, clicks)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      raf = requestAnimationFrame(loop)
    }
    const wake = () => {
      if (!raf && !disposed && visible && !document.hidden) {
        last = 0
        raf = requestAnimationFrame(loop)
      }
    }

    const ro = new ResizeObserver(() => rasterize())
    ro.observe(root)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      wake()
    })
    io.observe(root)
    // Breakpoint đổi màu chữ / quầng mà kích thước có thể không đổi → vẽ lại
    const mq = window.matchMedia('(min-width: 64rem)')
    const onBreakpoint = () => rasterize()
    mq.addEventListener('change', onBreakpoint)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    document.addEventListener('visibilitychange', wake)
    canvas.addEventListener('webglcontextlost', () => {
      disposed = true
      root.removeAttribute('data-warp-ready')
    })
    rasterize()

    return () => {
      disposed = true
      if (raf) cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      mq.removeEventListener('change', onBreakpoint)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      document.removeEventListener('visibilitychange', wake)
      root.removeAttribute('data-warp-ready')
      gl.deleteTexture(texture)
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
      canvas.remove()
    }
  }, [reduce])

  return (
    <Tag ref={rootRef} className={`warp-text ${className}`}>
      <span ref={srcRef} className="warp-text__src">
        {children}
      </span>
    </Tag>
  )
}
