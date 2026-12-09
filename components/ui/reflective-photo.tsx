'use client'

import { useEffect, useRef, type ReactNode } from 'react'

/**
 * Ảnh "kim loại phản chiếu" — chuyển thể từ <ReflectiveCard /> của React Bits (reactbits.dev).
 * Giữ: nghiêng theo con trỏ (lò xo), dải sáng quét khi nghiêng, vệt loá theo con trỏ, mép vát bắt sáng.
 * Bỏ: video/webcam phản chiếu, badge/ID/icon (không cần @hugeicons), bóng đổ (AGENTS 4.12), hiệu ứng hiện lần đầu
 * (ảnh đã dùng data-reveal). Lớp sáng vẽ bằng WebGL2, chồng lên ảnh bằng `mix-blend-mode: screen` → chỉ cộng
 * ánh sáng trắng, không đổi màu ảnh. Không có WebGL2 → chỉ hiện ảnh. Giảm chuyển động → không nghiêng.
 * Ngoại lệ đã duyệt: docs/REQUIREMENTS.md mục 15.
 */

const VIEW_DISTANCE = 900

const VERTEX = `#version 300 es
in vec2 aPosition;
out vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`

const PLATE = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;

uniform vec2 uSize;
uniform float uRadius;
uniform float uScale;
uniform mat3 uRotate;
uniform float uBlur;
uniform float uRough;
uniform float uWarp;
uniform float uWarpScale;
uniform float uShine;
uniform float uBevel;
uniform float uGlare;
uniform vec2 uPointer;

const float VIEW = ${VIEW_DISTANCE.toFixed(1)};

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 hash2(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.103, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy) * 2.0 - 1.0;
}

vec3 gradientNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  vec2 du = 30.0 * f * f * (f * (f - 2.0) + 1.0);
  vec2 ga = hash2(i);
  vec2 gb = hash2(i + vec2(1.0, 0.0));
  vec2 gc = hash2(i + vec2(0.0, 1.0));
  vec2 gd = hash2(i + vec2(1.0, 1.0));
  float va = dot(ga, f);
  float vb = dot(gb, f - vec2(1.0, 0.0));
  float vc = dot(gc, f - vec2(0.0, 1.0));
  float vd = dot(gd, f - vec2(1.0, 1.0));
  float k = va - vb - vc + vd;
  float value = va + u.x * (vb - va) + u.y * (vc - va) + u.x * u.y * k;
  vec2 slope = ga + u.x * (gb - ga) + u.y * (gc - ga) + u.x * u.y * (ga - gb - gc + gd) + du * (u.yx * k + vec2(vb, vc) - va);
  return vec3(value, slope);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float erf(float x) {
  float x2 = x * x;
  return sign(x) * sqrt(1.0 - exp(-x2 * (1.2732395 + 0.147 * x2) / (1.0 + 0.147 * x2)));
}

float band(float x, float halfWidth, float sigma) {
  float s = 1.4142136 * max(sigma, 0.0001);
  return 0.5 * (erf((x + halfWidth) / s) - erf((x - halfWidth) / s));
}

float strip(vec2 q, vec2 center, vec2 dir, float halfWidth, vec2 sigma) {
  vec2 normal = vec2(-dir.y, dir.x);
  return band(dot(q - center, normal), halfWidth, length(sigma * normal));
}

const vec2 SWEEP = vec2(0.5, 0.86);

float softbox(vec2 q, vec2 sigma) {
  float key = strip(q, vec2(-0.1, -0.16), normalize(SWEEP), 0.022, sigma + 0.018);
  float top = band(q.y + 0.6, 0.12, sigma.y + 0.05);
  float side = band(q.x - 0.46, 0.05, sigma.x + 0.05);
  return key + top * 0.8 + side * 0.35;
}

void main() {
  vec2 p = vec2(vUv.x - 0.5, 0.5 - vUv.y) * uSize;
  vec2 halfSize = uSize * 0.5;
  float r = min(uRadius, min(halfSize.x, halfSize.y));
  vec2 corner = abs(p) - halfSize + r;
  vec2 side = vec2(p.x >= 0.0 ? 1.0 : -1.0, p.y >= 0.0 ? 1.0 : -1.0);
  float d;
  vec2 outward;
  if (corner.x > 0.0 && corner.y > 0.0) {
    d = length(corner) - r;
    outward = normalize(corner) * side;
  } else if (corner.x > corner.y) {
    d = corner.x - r;
    outward = vec2(side.x, 0.0);
  } else {
    d = corner.y - r;
    outward = vec2(0.0, side.y);
  }
  float coverage = clamp(0.5 - d * uScale, 0.0, 1.0);

  float chamferWidth = uBevel;
  float chamfer = chamferWidth > 0.01 ? 1.0 - smoothstep(0.0, chamferWidth, -d) : 0.0;
  vec2 slope = outward * chamfer;

  vec2 wp = p / (220.0 * uWarpScale);
  vec3 w1 = gradientNoise(wp);
  vec3 w2 = gradientNoise(wp * 2.07 + 13.7);
  vec2 ripple = (w1.yz + w2.yz * 0.5) * uWarp;
  slope += ripple * 0.008;

  float grain = valueNoise(vec2(p.x * 0.008, p.y * 0.55)) * 0.45 + valueNoise(vec2(p.x * 0.019 + 3.7, p.y * 0.23)) * 0.35 + valueNoise(vec2(p.x * 0.004 + 9.2, p.y * 0.09)) * 0.2;
  float brush = uRough * uRough;
  slope.y += (grain - 0.5) * brush * 0.004;

  vec3 normal = uRotate * normalize(vec3(slope, 1.0));
  vec3 position = uRotate * vec3(p, 0.0);
  vec3 view = normalize(position - vec3(0.0, 0.0, VIEW));
  vec3 bounce = reflect(view, normal);
  vec2 q = bounce.xy / max(bounce.z, 0.2);

  vec2 footprint = fwidth(q);
  vec2 sigma = sqrt(vec2(uBlur / VIEW) * vec2(uBlur / VIEW) + footprint * footprint * 0.5);
  sigma += vec2(0.004, 0.05) * uRough;

  vec2 toPointer = (uPointer - p) / (120.0 + uBlur * 4.0);
  vec2 spread = toPointer * vec2(1.0, 1.0 / (1.0 + 2.5 * uRough));
  float reach = dot(spread, spread);
  float glint = max(1.0 + 3.0 * dot(slope, toPointer), 0.0);
  float glare = (exp(-reach * 1.6) + exp(-reach * 0.35) * 0.15) * glint * uGlare * (1.0 + 0.8 * (grain - 0.5) * brush);
  float highlight = softbox(q, sigma) * uShine + glare;

  // Chỉ phần ánh sáng (nền đen = không đổi ảnh khi hoà "screen").
  vec3 color = vec3(highlight * 0.36);
  color = min(color, 0.7) + 0.3 * (1.0 - exp(-max(color - 0.7, 0.0) / 0.3));
  color = pow(clamp(color, 0.0, 1.0), vec3(1.0 / 2.2));
  color = clamp(color + (hash(gl_FragCoord.xy) - 0.5) / 255.0, 0.0, 1.0);
  fragColor = vec4(color * coverage, coverage);
}`

type Uniforms = Record<string, WebGLUniformLocation | null>

type Settings = {
  radius: number
  roughness: number
  blurStrength: number
  warp: number
  warpScale: number
  shine: number
  bevel: number
  glare: number
  tiltStrength: number
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

function createRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
  })
  if (!gl) return null

  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX)
  const fragment = compile(gl, gl.FRAGMENT_SHADER, PLATE)
  const program = vertex && fragment ? gl.createProgram() : null
  if (!vertex || !fragment || !program) return null
  gl.attachShader(program, vertex)
  gl.attachShader(program, fragment)
  gl.bindAttribLocation(program, 0, 'aPosition')
  gl.linkProgram(program)
  gl.deleteShader(vertex)
  gl.deleteShader(fragment)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    return null
  }
  const u: Uniforms = {}
  const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS) as number
  for (let i = 0; i < count; i++) {
    const info = gl.getActiveUniform(program, i)
    if (info) u[info.name] = gl.getUniformLocation(program, info.name)
  }

  const vao = gl.createVertexArray()
  gl.bindVertexArray(vao)
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  const rotation = new Float32Array(9)

  const render = (o: {
    width: number
    height: number
    rotateX: number
    rotateY: number
    glare: number
    pointerX: number
    pointerY: number
    s: Settings
  }) => {
    const cx = Math.cos(o.rotateX)
    const sx = Math.sin(o.rotateX)
    const cy = Math.cos(o.rotateY)
    const sy = Math.sin(o.rotateY)
    rotation.set([cy, sx * sy, -cx * sy, 0, cx, sx, sy, -sx * cy, cx * cy])
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.useProgram(program)
    gl.uniform2f(u.uSize, o.width, o.height)
    gl.uniform1f(u.uRadius, o.s.radius)
    gl.uniform1f(u.uScale, canvas.width / Math.max(1, o.width))
    gl.uniformMatrix3fv(u.uRotate, false, rotation)
    gl.uniform1f(u.uBlur, o.s.blurStrength)
    gl.uniform1f(u.uRough, o.s.roughness)
    gl.uniform1f(u.uWarp, o.s.warp)
    gl.uniform1f(u.uWarpScale, o.s.warpScale)
    gl.uniform1f(u.uShine, o.s.shine)
    gl.uniform1f(u.uBevel, o.s.bevel)
    gl.uniform1f(u.uGlare, o.glare)
    gl.uniform2f(u.uPointer, o.pointerX, o.pointerY)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  const dispose = () => {
    if (gl.isContextLost()) return
    gl.deleteBuffer(buffer)
    gl.deleteVertexArray(vao)
    gl.deleteProgram(program)
  }

  return { render, dispose }
}

type Props = {
  children: ReactNode
  className?: string
  /** Bo góc, px (khớp `rounded-photo` = 3px). */
  radius?: number
  roughness?: number
  blurStrength?: number
  warp?: number
  warpScale?: number
  /** Độ sáng dải sáng quét qua khi nghiêng. */
  shine?: number
  /** Bề rộng mép vát bắt sáng, px. */
  bevel?: number
  /** Độ mạnh vệt loá theo con trỏ, 0–1. */
  glare?: number
  /** Góc nghiêng lớn nhất, độ. */
  tiltStrength?: number
}

export function ReflectivePhoto({
  children,
  className = '',
  radius = 3,
  roughness = 0.3,
  blurStrength = 6,
  warp = 0.6,
  warpScale = 1,
  shine = 0.45,
  bevel = 3,
  glare = 0.4,
  tiltStrength = 10,
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const settingsRef = useRef<Settings | null>(null)
  const wakeRef = useRef<(() => void) | null>(null)

  // Cập nhật thông số khi props đổi (chạy trước effect khởi tạo bên dưới), rồi vẽ lại.
  useEffect(() => {
    settingsRef.current = {
      radius: Math.max(0, radius),
      roughness: clamp(roughness, 0, 1),
      blurStrength: clamp(blurStrength, 0, 40),
      warp: clamp(warp, 0, 2),
      warpScale: clamp(warpScale, 0.2, 4),
      shine: clamp(shine, 0, 3),
      bevel: clamp(bevel, 0, 16),
      glare: clamp(glare, 0, 1),
      tiltStrength: clamp(tiltStrength, 0, 30),
    }
    wakeRef.current?.()
  })


  useEffect(() => {
    const root = rootRef.current
    const body = bodyRef.current
    const canvas = canvasRef.current
    if (!root || !body || !canvas) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const renderer = createRenderer(canvas)
    const x = { p: 0, v: 0, target: 0 }
    const y = { p: 0, v: 0, target: 0 }
    const light = { p: 0, target: 0 }
    const pointer = { x: 0, y: 0 }
    const size = { width: body.offsetWidth, height: body.offsetHeight }
    let touchId: number | null = null
    let raf = 0
    let last = 0
    let visible = true

    const write = () => {
      const angle = reduced ? 0 : settingsRef.current!.tiltStrength
      root.style.setProperty('--rp-rotate-x', `${(y.p * angle).toFixed(3)}deg`)
      root.style.setProperty('--rp-rotate-y', `${(-x.p * angle).toFixed(3)}deg`)
    }

    const resize = () => {
      size.width = body.offsetWidth
      size.height = body.offsetHeight
      const scale = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.round(size.width * scale))
      canvas.height = Math.max(1, Math.round(size.height * scale))
      wake()
    }

    const frame = (now: number) => {
      raf = 0
      const dt = Math.min(0.05, (now - last) / 1000 || 0)
      last = now
      const steps = Math.max(1, Math.ceil(dt / (1 / 120)))
      const h = dt / steps
      for (let i = 0; i < steps; i++) {
        for (const axis of [x, y]) {
          axis.v += (120 * (axis.target - axis.p) - 16 * axis.v) * h
          axis.p += axis.v * h
        }
      }
      const tau = light.target > light.p ? 0.18 : 0.45
      light.p += (light.target - light.p) * (1 - Math.exp(-dt / tau))

      const moving =
        Math.abs(x.target - x.p) > 0.0005 ||
        Math.abs(y.target - y.p) > 0.0005 ||
        Math.abs(x.v) > 0.0005 ||
        Math.abs(y.v) > 0.0005 ||
        Math.abs(light.target - light.p) > 0.002
      if (!moving) {
        x.p = x.target
        y.p = y.target
        x.v = 0
        y.v = 0
        light.p = light.target
      }
      write()

      const s = settingsRef.current!
      const angle = (reduced ? 0 : s.tiltStrength) * (Math.PI / 180)
      renderer?.render({
        width: size.width,
        height: size.height,
        rotateX: y.p * angle,
        rotateY: -x.p * angle,
        glare: s.glare * light.p,
        pointerX: pointer.x,
        pointerY: pointer.y,
        s,
      })

      if (moving && visible) raf = requestAnimationFrame(frame)
    }

    function wake() {
      if (raf || !visible) return
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }
    wakeRef.current = wake

    const aim = (nx: number, ny: number, on = true) => {
      x.target = clamp(nx, -1, 1)
      y.target = clamp(ny, -1, 1)
      light.target = on ? 1 : 0
      wake()
    }

    const aimAt = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1
      pointer.x = nx * size.width * 0.5
      pointer.y = ny * size.height * 0.5
      aim(nx, ny)
    }
    const release = () => aim(0, 0, false)

    const onEnter = (e: PointerEvent) => e.pointerType === 'mouse' && aimAt(e)
    const onMove = (e: PointerEvent) => (e.pointerType === 'mouse' || e.pointerId === touchId) && aimAt(e)
    const onLeave = (e: PointerEvent) => e.pointerType === 'mouse' && release()
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') return
      touchId = e.pointerId
      aimAt(e)
    }
    const onUp = (e: PointerEvent) => {
      if (e.pointerId !== touchId) return
      touchId = null
      release()
    }

    root.addEventListener('pointerenter', onEnter)
    root.addEventListener('pointermove', onMove)
    root.addEventListener('pointerleave', onLeave)
    root.addEventListener('pointerdown', onDown)
    root.addEventListener('pointerup', onUp)
    root.addEventListener('pointercancel', onUp)

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(body)
    const intersection = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting)
      wake()
    })
    intersection.observe(root)
    resize()

    return () => {
      cancelAnimationFrame(raf)
      wakeRef.current = null
      resizeObserver.disconnect()
      intersection.disconnect()
      root.removeEventListener('pointerenter', onEnter)
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerleave', onLeave)
      root.removeEventListener('pointerdown', onDown)
      root.removeEventListener('pointerup', onUp)
      root.removeEventListener('pointercancel', onUp)
      renderer?.dispose()
    }
  }, [])

  return (
    <div ref={rootRef} className={`touch-pan-y [perspective:900px] ${className}`}>
      <div
        ref={bodyRef}
        className="relative isolate size-full overflow-hidden rounded-photo [transform:rotateX(var(--rp-rotate-x,0deg))_rotateY(var(--rp-rotate-y,0deg))] will-change-transform"
      >
        {children}
        <canvas
          ref={canvasRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 block size-full mix-blend-screen"
        />
        {/* Viền mảnh bắt sáng (thay cho inset box-shadow của bản gốc — dự án không dùng shadow) */}
        <span aria-hidden className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] border border-white/10" />
      </div>
    </div>
  )
}
