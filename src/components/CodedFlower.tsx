import { useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'

const FLOWER_CONFIG = {
  mobileBreakpoint: 768,
  maxDpr: 2,
  introDurationSec: 2.2,
  swaySpeed: 0.65,
  swayAmount: 0.030,
  yawSpeed: 0.26,
  maxYawDeg: 13,
  breatheSpeed: 1.1,
  breatheAmount: 0.024,
  parallaxAmount: 0.038,
  // wispy lines are very subtle — they accent petal edges, not dominate
  wispyLineOpacity: 0.13,
  // larger glowing dots so they look like paint daubs / particles
  pointSizeDesktop: 5.8,
  pointSizeMobile: 3.6,
  colors: {
    stemDark: '#245c30',
    stemLight: '#56b55e',
    budGreen: '#8ecf52',
    // chartreuse-gold throat (vivid yellow-green centre)
    throatYellow: '#e8ef5a',
    throatInner: '#c8da2a',
    // rich magenta / deep crimson petals
    petalDeep: '#b5062c',
    petalCore: '#e0144c',
    petalMid: '#f0286e',
    petalBright: '#ff5090',
    petalTip: '#ff8cb8',
    petalRim: '#ffd6e8',
    // dark maroon speckles in the throat region
    spotDark: '#3a0010',
    spotMid: '#7a0028',
    // stamens: chartreuse filaments with orange-burnt anthers
    stamenGreen: '#b8e040',
    antherOrange: '#e86820',
    antherTip: '#ff9048',
    // gossamer silk lines (barely visible)
    wispyWhite: '#ffe8f4',
  },
  desktop: {
    stemPoints: 600,
    leafCount: 6,
    leafPoints: 220,
    blooms: [
      { t: 0.13, scale: 0.26, petals: 6, pointsPerPetal: 150, offsetX: 0.075, offsetZ: 0.04, tiltX: 0.28, tiltY: -0.35, tiltZ: -0.3 },
      { t: 0.32, scale: 0.34, petals: 6, pointsPerPetal: 180, offsetX: 0.02, offsetZ: 0.06, tiltX: 0.22, tiltY: -0.28, tiltZ: -0.18 },
      { t: 0.51, scale: 0.29, petals: 6, pointsPerPetal: 165, offsetX: 0.085, offsetZ: 0.045, tiltX: 0.3, tiltY: -0.22, tiltZ: -0.1 },
      { t: 0.69, scale: 0.31, petals: 6, pointsPerPetal: 175, offsetX: 0.02, offsetZ: 0.055, tiltX: 0.32, tiltY: -0.16, tiltZ: -0.15 },
      { t: 0.86, scale: 0.25, petals: 6, pointsPerPetal: 145, offsetX: 0.05, offsetZ: 0.035, tiltX: 0.38, tiltY: -0.1, tiltZ: 0.1 },
    ],
    buds: [
      { t: 0.78, scale: 0.16, points: 170, offsetX: 0.075 },
      { t: 0.96, scale: 0.18, points: 190, offsetX: -0.015 },
    ],
  },
  mobile: {
    stemPoints: 420,
    leafCount: 5,
    leafPoints: 140,
    blooms: [
      { t: 0.13, scale: 0.19, petals: 6, pointsPerPetal: 120, offsetX: 0.055, offsetZ: 0.035, tiltX: 0.28, tiltY: -0.35, tiltZ: -0.3 },
      { t: 0.32, scale: 0.25, petals: 6, pointsPerPetal: 140, offsetX: 0.015, offsetZ: 0.05, tiltX: 0.22, tiltY: -0.28, tiltZ: -0.18 },
      { t: 0.51, scale: 0.21, petals: 6, pointsPerPetal: 130, offsetX: 0.06, offsetZ: 0.04, tiltX: 0.3, tiltY: -0.22, tiltZ: -0.1 },
      { t: 0.69, scale: 0.22, petals: 6, pointsPerPetal: 135, offsetX: 0.015, offsetZ: 0.045, tiltX: 0.32, tiltY: -0.16, tiltZ: -0.15 },
      { t: 0.86, scale: 0.18, petals: 6, pointsPerPetal: 120, offsetX: 0.035, offsetZ: 0.03, tiltX: 0.38, tiltY: -0.1, tiltZ: 0.1 },
    ],
    buds: [
      { t: 0.78, scale: 0.13, points: 120, offsetX: 0.05 },
      { t: 0.96, scale: 0.14, points: 130, offsetX: -0.012 },
    ],
  },
} as const

interface CodedFlowerProps {
  anchorRef: RefObject<HTMLElement | null>
  containerRef: RefObject<HTMLElement | null>
  variant?: 'arch' | 'corner'
}

function createSoftDotTexture(): HTMLCanvasElement {
  // Larger canvas = crisper dot at higher DPR; soft bloom falloff for additive glow
  const size = 64
  const c = document.createElement('canvas')
  c.width = size
  c.height = size
  const ctx = c.getContext('2d')
  if (ctx) {
    const half = size / 2
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half)
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)')
    grad.addColorStop(0.28, 'rgba(255, 255, 255, 0.95)')
    grad.addColorStop(0.55, 'rgba(255, 255, 255, 0.60)')
    grad.addColorStop(0.80, 'rgba(255, 255, 255, 0.18)')
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, size, size)
  }
  return c
}

// Deterministic pseudo-random helper so renders are consistent and jitter-free
function hash(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123
  return s - Math.floor(s)
}

/** Painterly 3D point-and-wispy-line Stargazer lily vine. */
export function CodedFlower({ anchorRef, containerRef, variant = 'arch' }: CodedFlowerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < FLOWER_CONFIG.mobileBreakpoint : false,
  )

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${FLOWER_CONFIG.mobileBreakpoint - 1}px)`)
    const update = () => setIsMobile(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    const anchor = anchorRef.current
    if (!canvas || !container || !anchor) return

    let disposed = false
    let cleanupFn: (() => void) | null = null

    void (async () => {
      const THREE = await import('three')
      if (disposed) return

      let renderer: InstanceType<typeof THREE.WebGLRenderer>
      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
        })
      } catch {
        canvas.style.display = 'none'
        return
      }

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
      const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
      const preset = isMobile ? FLOWER_CONFIG.mobile : FLOWER_CONFIG.desktop

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 50)
      camera.position.set(0, 0, 5.2)
      renderer.setClearColor(0x000000, 0)

      const cStemDark = new THREE.Color(FLOWER_CONFIG.colors.stemDark)
      const cStemLight = new THREE.Color(FLOWER_CONFIG.colors.stemLight)
      const cBudGreen = new THREE.Color(FLOWER_CONFIG.colors.budGreen)
      const cThroat = new THREE.Color(FLOWER_CONFIG.colors.throatYellow)
      const cThroatInner = new THREE.Color(FLOWER_CONFIG.colors.throatInner)
      const cPetalDeep = new THREE.Color(FLOWER_CONFIG.colors.petalDeep)
      const cPetalCore = new THREE.Color(FLOWER_CONFIG.colors.petalCore)
      const cPetalMid = new THREE.Color(FLOWER_CONFIG.colors.petalMid)
      const cPetalBright = new THREE.Color(FLOWER_CONFIG.colors.petalBright)
      const cPetalTip = new THREE.Color(FLOWER_CONFIG.colors.petalTip)
      const cPetalRim = new THREE.Color(FLOWER_CONFIG.colors.petalRim)
      const cSpot = new THREE.Color(FLOWER_CONFIG.colors.spotDark)
      const cSpotMid = new THREE.Color(FLOWER_CONFIG.colors.spotMid)
      const cStamen = new THREE.Color(FLOWER_CONFIG.colors.stamenGreen)
      const cAnther = new THREE.Color(FLOWER_CONFIG.colors.antherOrange)
      const cAntherTip = new THREE.Color(FLOWER_CONFIG.colors.antherTip)
      const cWispy = new THREE.Color(FLOWER_CONFIG.colors.wispyWhite)

      const targetPositions: number[] = []
      const scatterPositions: number[] = []
      const bloomCenters: number[] = []
      const colors: number[] = []
      const heights: number[] = []
      const partTypes: number[] = [] // 0 = stem/leaf, 1 = petal/stamen
      const wispPositions: number[] = []
      const wispCenters: number[] = []
      const wispColors: number[] = []
      const wispHeights: number[] = []

      const pushPoint = (
        x: number,
        y: number,
        z: number,
        color: InstanceType<typeof THREE.Color>,
        h: number,
        partType: number,
        cx = x,
        cy = y,
        cz = z,
      ) => {
        const idx = targetPositions.length / 3
        targetPositions.push(x, y, z)
        bloomCenters.push(cx, cy, cz)
        const angle = (idx * 2.39996) % (Math.PI * 2)
        const radius = 0.25 + hash(idx * 3.1) * 0.45
        scatterPositions.push(
          x + Math.cos(angle) * radius * 0.7,
          y - 0.22 + Math.sin(angle) * radius * 0.5,
          z + (hash(idx * 7.7) - 0.5) * 0.6,
        )
        colors.push(color.r, color.g, color.b)
        heights.push(h)
        partTypes.push(partType)
      }

      const pushWisp = (
        x1: number,
        y1: number,
        z1: number,
        x2: number,
        y2: number,
        z2: number,
        col: InstanceType<typeof THREE.Color>,
        h: number,
        cx = x1,
        cy = y1,
        cz = z1,
      ) => {
        wispPositions.push(x1, y1, z1, x2, y2, z2)
        wispCenters.push(cx, cy, cz, cx, cy, cz)
        wispColors.push(col.r, col.g, col.b, col.r, col.g, col.b)
        wispHeights.push(h, h)
      }

      // Stem curve: 'arch' follows the 4:5 arch outline; 'corner' places 2 diagonally staggered blooms facing outward
      const stemPointAt = (t: number) => {
        if (variant === 'corner') {
          return {
            x: (t - 0.5) * 0.66,
            y: (0.5 - t) * 0.44,
            z: 0,
          }
        }
        const archStart = 0.6
        if (t <= archStart) {
          const k = t / archStart
          return { x: Math.sin(k * Math.PI) * 0.008, y: k * archStart, z: Math.sin(k * Math.PI) * 0.012 }
        }
        const k = (t - archStart) / (1 - archStart)
        const theta = k * (isMobile ? 0.92 : 0.94)
        const r = 0.4
        return {
          x: -(1 - Math.cos(theta)) * r,
          y: archStart + Math.sin(theta) * r,
          z: Math.sin(k * Math.PI) * 0.02,
        }
      }

      // 1. Dense stippled stem (arch variant only)
      if (variant !== 'corner') {
        for (let i = 0; i < preset.stemPoints; i++) {
          const t = i / (preset.stemPoints - 1)
          const p = stemPointAt(t)
          const jitterA = hash(i * 1.7) * Math.PI * 2
          const jitterR = hash(i * 2.9) * 0.009
          const col = cStemDark.clone().lerp(cStemLight, hash(i * 5.3) * 0.7 + t * 0.3)
          pushPoint(p.x + Math.cos(jitterA) * jitterR, p.y, p.z + Math.sin(jitterA) * jitterR, col, t, 0)
        }

        // 2. Dense stippled leaves + wispy edge strokes
        for (let l = 0; l < preset.leafCount; l++) {
          const t = 0.18 + (l / Math.max(1, preset.leafCount)) * 0.54
          const base = stemPointAt(t)
          const dir = l % 2 === 0 ? 1 : -0.75
          const leafLen = isMobile ? 0.14 : 0.19
          const leafWidth = isMobile ? 0.048 : 0.062

          for (let i = 0; i < preset.leafPoints; i++) {
            const u = hash(l * 1000 + i * 3.7)
            const v = (hash(l * 1000 + i * 7.1) - 0.5) * 2
            const env = Math.sin(u * Math.PI) * (1 - u * 0.25)
            const lx = base.x + dir * u * leafLen
            const ly = base.y + u * leafLen * 0.58 + v * leafWidth * 0.5 * env
            const lz = base.z + Math.sin(u * Math.PI) * 0.03 + v * 0.015
            const col = cStemDark.clone().lerp(cStemLight, 0.25 + u * 0.65)
            pushPoint(lx, ly, lz, col, t, 0)

            if (i % 16 === 0 && Math.abs(v) > 0.55) {
              pushWisp(lx, ly, lz, lx + (hash(i) - 0.5) * 0.05, ly + 0.006, lz, cWispy, t)
            }
          }
        }
      }

      // 3. Painterly Stargazer Lily blooms (recurved petals, chartreuse throat, dark speckles, golden stamens, wispy silk lines)
      const buildLily = (
        t: number,
        scale: number,
        petalCount: number,
        pointsPerPetal: number,
        offsetX: number,
        offsetZ: number,
        tiltX: number,
        tiltY: number,
        tiltZ: number,
      ) => {
        const anchorPt = stemPointAt(t)
        const cx = anchorPt.x + offsetX
        const cy = anchorPt.y + 0.01
        const cz = anchorPt.z + offsetZ

        const rotatePt = (px: number, py: number, pz: number, baseAngle: number) => {
          const cosA = Math.cos(baseAngle)
          const sinA = Math.sin(baseAngle)
          const rx = px * cosA - py * sinA
          const ry = px * sinA + py * cosA
          const rz = pz

          // Apply bloom tiltZ, tiltX, tiltY
          const zx = rx * Math.cos(tiltZ) - ry * Math.sin(tiltZ)
          const zy = rx * Math.sin(tiltZ) + ry * Math.cos(tiltZ)
          const ty = zy * Math.cos(tiltX) - rz * Math.sin(tiltX)
          const tz = zy * Math.sin(tiltX) + rz * Math.cos(tiltX)
          const fx = zx * Math.cos(tiltY) + tz * Math.sin(tiltY)
          const fz = -zx * Math.sin(tiltY) + tz * Math.cos(tiltY)
          return { x: cx + fx, y: cy + ty, z: cz + fz }
        }

        for (let p = 0; p < petalCount; p++) {
          const isInner = p % 2 === 0
          const baseAngle = (p / petalCount) * Math.PI * 2 + 0.25
          const petalLen = (isInner ? 0.37 : 0.34) * scale
          const petalWidth = (isInner ? 0.215 : 0.185) * scale

          for (let i = 0; i < pointsPerPetal; i++) {
            const seed = p * 997 + i * 13.3 + t * 100
            // Even painterly fill with slight edge/midrib definition
            const u = Math.pow(hash(seed), 0.9)
            const rawV = hash(seed + 4.1) * 2 - 1
            const v = Math.sign(rawV) * Math.pow(Math.abs(rawV), 0.82)

            const widthEnv = Math.sin(Math.pow(u, 0.72) * Math.PI) * (1 - u * 0.12)
            const ruffle = Math.sin(u * 9 + v * 3) * 0.014 * scale * Math.abs(v)
            // Recurved trumpet profile: cups forward first, then curls gracefully back
            const zCurve = Math.sin(u * Math.PI * 0.85) * 0.12 * scale - u * u * 0.14 * scale

            const px = u * petalLen
            const py = v * petalWidth * 0.5 * widthEnv
            const pz = zCurve + ruffle + (v * v) * 0.025 * scale + (isInner ? 0.015 * scale : 0)

            const world = rotatePt(px, py, pz, baseAngle)

            // Velvety Stargazer gradient: chartreuse midrib, dark maroon speckles, rich crimson-magenta body, white-pink fuzzy edge
            let col: InstanceType<typeof THREE.Color>
            const isEdge = Math.abs(v) > 0.80 || u > 0.90
            const isMidrib = u < 0.58 && Math.abs(v) < 0.18 * (1 - u * 0.55)
            const isSpeckle = u > 0.12 && u < 0.65 && Math.abs(v) < 0.55 && hash(seed + 9.7) > 0.82

            if (isSpeckle) {
              col = hash(seed + 22.3) > 0.45 ? cSpot.clone() : cSpotMid.clone()
            } else if (u < 0.15 || isMidrib) {
              const ribMix = isMidrib ? Math.min(1, u / 0.58) * 0.45 : u / 0.15 * 0.25
              col = cThroatInner.clone().lerp(cThroat, 0.5).lerp(cPetalDeep, ribMix)
            } else if (isEdge) {
              const edgeT = hash(seed + 2.2)
              col = cPetalTip.clone().lerp(cPetalRim, 0.35 + edgeT * 0.65)
            } else {
              const m = (u - 0.15) / 0.85
              if (m < 0.45) {
                col = cPetalDeep.clone().lerp(cPetalCore, m / 0.45)
              } else if (m < 0.78) {
                col = cPetalCore.clone().lerp(cPetalMid, (m - 0.45) / 0.33)
              } else {
                col = cPetalMid.clone().lerp(cPetalBright, (m - 0.78) / 0.22)
              }
            }

            pushPoint(world.x, world.y, world.z, col, t, 1, cx, cy, cz)

            // Ethereal horizontal silky gossamer threads along petal edges
            if (isEdge && i % 3 === 0) {
              const dir = hash(seed + 11.1) > 0.5 ? 1 : -1
              const len = (0.05 + hash(seed + 14.3) * 0.14) * scale
              pushWisp(
                world.x,
                world.y,
                world.z,
                world.x + dir * len,
                world.y + (hash(seed + 19.7) - 0.5) * 0.018 * scale,
                world.z,
                cWispy,
                t,
                cx,
                cy,
                cz,
              )
            }
          }
        }

        // 6 protruding stamens + burnt-orange pollen anthers
        for (let s = 0; s < 6; s++) {
          const stAngle = (s / 6) * Math.PI * 2 + 0.15
          const stLen = 0.24 * scale
          for (let j = 0; j < 16; j++) {
            const u = j / 15
            const px = u * stLen * 0.55
            const py = Math.sin(u * 0.5) * 0.022 * scale
            const pz = 0.045 * scale + u * stLen * 0.78
            const w = rotatePt(px, py, pz, stAngle)
            // tip → anther orange/tip; shaft → chartreuse green
            const col = u > 0.80 ? (u > 0.90 ? cAntherTip : cAnther) : cStamen
            pushPoint(w.x, w.y, w.z, col, t, 1, cx, cy, cz)
          }
          // Anther tip cluster — bright orange pollen
          for (let a = 0; a < 14; a++) {
            const px = stLen * 0.55 + (hash(s * 30 + a) - 0.5) * 0.028 * scale
            const py = (hash(s * 30 + a + 3) - 0.5) * 0.028 * scale
            const pz = 0.045 * scale + stLen * 0.78 + (hash(s * 30 + a + 7) - 0.5) * 0.022 * scale
            const w = rotatePt(px, py, pz, stAngle)
            pushPoint(w.x, w.y, w.z, cAntherTip, t, 1, cx, cy, cz)
          }
        }
      }

      if (variant === 'corner') {
        // 3 graceful curved lily leaves fanning softly outward behind the cluster (not an X)
        const cornerLeaves = [
          { ox: -0.12, oy: -0.04, ang: -2.55, len: 0.36, curve: 0.05 },
          { ox: 0.10, oy: 0.04, ang: 0.38, len: 0.38, curve: -0.05 },
          { ox: -0.02, oy: -0.10, ang: -1.15, len: 0.30, curve: 0.04 },
        ]
        const cornerLeafPts = isMobile ? 110 : 170
        for (let l = 0; l < cornerLeaves.length; l++) {
          const lf = cornerLeaves[l]!
          const cosA = Math.cos(lf.ang)
          const sinA = Math.sin(lf.ang)
          const leafLen = isMobile ? lf.len * 0.85 : lf.len
          const leafWidth = isMobile ? 0.10 : 0.125
          for (let i = 0; i < cornerLeafPts; i++) {
            const u = hash(l * 700 + i * 3.7)
            const v = (hash(l * 700 + i * 7.1) - 0.5) * 2
            const env = Math.sin(u * Math.PI) * (1 - u * 0.22)
            const localX = u * leafLen
            const localY = v * leafWidth * 0.5 * env + Math.sin(u * Math.PI) * lf.curve
            const lx = lf.ox + localX * cosA - localY * sinA
            const ly = lf.oy + localX * sinA + localY * cosA
            const lz = -0.05 + Math.sin(u * Math.PI) * 0.025
            const col = cStemDark.clone().lerp(cStemLight, 0.25 + u * 0.65)
            pushPoint(lx, ly, lz, col, 0.5, 0)
          }
        }

        // 1 chartreuse-green lily bud peeking up between the two blooms
        const budPts = isMobile ? 110 : 160
        for (let i = 0; i < budPts; i++) {
          const u = hash(i * 4.3 + 77)
          const angle = hash(i * 8.1 + 19) * Math.PI * 2
          const r = Math.sin(u * Math.PI) * 0.038
          const bx = 0.04 + Math.cos(angle) * r + u * 0.02
          const by = 0.14 + u * 0.16
          const bz = -0.02 + Math.sin(angle) * r
          const col = cStemLight.clone().lerp(cBudGreen, u)
          pushPoint(bx, by, bz, col, 0.5, 1)
        }

        const cornerBlooms = isMobile
          ? [
              { t: 0.08, scale: 0.78, petals: 6, pointsPerPetal: 240, offsetX: -0.02, offsetZ: 0.04, tiltX: -0.10, tiltY: -0.24, tiltZ: 0.18 },
              { t: 0.92, scale: 0.72, petals: 6, pointsPerPetal: 220, offsetX: 0.02, offsetZ: 0.03, tiltX: 0.18, tiltY: 0.24, tiltZ: -0.20 },
            ]
          : [
              { t: 0.06, scale: 0.96, petals: 6, pointsPerPetal: 430, offsetX: -0.02, offsetZ: 0.05, tiltX: -0.10, tiltY: -0.24, tiltZ: 0.18 },
              { t: 0.94, scale: 0.88, petals: 6, pointsPerPetal: 400, offsetX: 0.02, offsetZ: 0.04, tiltX: 0.18, tiltY: 0.24, tiltZ: -0.20 },
            ]
        for (const b of cornerBlooms) {
          buildLily(b.t, b.scale, b.petals, b.pointsPerPetal, b.offsetX, b.offsetZ, b.tiltX, b.tiltY, b.tiltZ)
        }
      } else {
        for (const b of preset.blooms) {
          buildLily(b.t, b.scale, b.petals, b.pointsPerPetal, b.offsetX, b.offsetZ, b.tiltX, b.tiltY, b.tiltZ)
        }

        // 4. Closed green/chartreuse lily buds along the upper arch
        for (const bud of preset.buds) {
          const budBase = stemPointAt(bud.t)
          for (let i = 0; i < bud.points; i++) {
            const u = hash(i * 4.3 + bud.t * 100)
            const angle = hash(i * 8.1 + 19) * Math.PI * 2
            const r = Math.sin(u * Math.PI) * 0.032 * (bud.scale / 0.18)
            const bx = budBase.x + Math.cos(angle) * r + bud.offsetX * u
            const by = budBase.y + u * 0.11 * (bud.scale / 0.18)
            const bz = budBase.z + Math.sin(angle) * r
            const col = cStemLight.clone().lerp(cBudGreen, u)
            pushPoint(bx, by, bz, col, bud.t, 1)
          }
        }
      }

      const pointCount = targetPositions.length / 3
      const currentPositions = new Float32Array(targetPositions.length)
      const targetArray = new Float32Array(targetPositions)
      const scatterArray = new Float32Array(scatterPositions)
      const centerArray = new Float32Array(bloomCenters)
      const colorArray = new Float32Array(colors)
      const heightArray = new Float32Array(heights)
      const partArray = new Uint8Array(partTypes)

      currentPositions.set(reducedMotion.matches ? targetArray : scatterArray)

      // ── Shared geometry with ALL points (stem+leaves+petals+stamens) ──────
      // We draw it twice with two materials so we can blend differently:
      //   • stemMat  → NormalBlending  (solid opaque greens)
      //   • petalMat → AdditiveBlending (vivid glowing pinks/yellows)
      // Three.js Points renders per-vertex color so both Objects share the same
      // BufferGeometry; the depthWrite=false order is: stem behind, petals in front.
      const sharedGeo = new THREE.BufferGeometry()
      const posAttr = new THREE.BufferAttribute(currentPositions, 3)
      posAttr.setUsage(THREE.DynamicDrawUsage)
      sharedGeo.setAttribute('position', posAttr)
      sharedGeo.setAttribute('color', new THREE.BufferAttribute(colorArray, 3))

      const dotTex = new THREE.CanvasTexture(createSoftDotTexture())
      const ptSize = isMobile ? FLOWER_CONFIG.pointSizeMobile : FLOWER_CONFIG.pointSizeDesktop

      // Stem / leaf layer — solid, NormalBlending so the green shows clearly
      const stemMat = new THREE.PointsMaterial({
        size: ptSize * 0.88,
        sizeAttenuation: false,
        map: dotTex,
        vertexColors: true,
        transparent: true,
        opacity: 0.0, // start invisible; we render only via the petal layer trick
        blending: THREE.NormalBlending,
        depthWrite: false,
      })

      // Petal / stamen / bud layer — AdditiveBlending so colors GLOW and stack
      const petalMat = new THREE.PointsMaterial({
        size: ptSize,
        sizeAttenuation: false,
        map: dotTex,
        vertexColors: true,
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })

      // We build TWO separate geometries — one for each part type —
      // so the blending modes genuinely apply to the right points.

      // Partition indices
      const stemIdxs: number[] = []
      const petalIdxs: number[] = []
      for (let i = 0; i < pointCount; i++) {
        if (partArray[i] === 0) stemIdxs.push(i)
        else petalIdxs.push(i)
      }

      const buildSubGeo = (idxs: number[]) => {
        const pos = new Float32Array(idxs.length * 3)
        const col = new Float32Array(idxs.length * 3)
        for (let j = 0; j < idxs.length; j++) {
          const src = idxs[j]! * 3
          pos[j * 3] = currentPositions[src]!
          pos[j * 3 + 1] = currentPositions[src + 1]!
          pos[j * 3 + 2] = currentPositions[src + 2]!
          col[j * 3] = colorArray[src]!
          col[j * 3 + 1] = colorArray[src + 1]!
          col[j * 3 + 2] = colorArray[src + 2]!
        }
        const geo = new THREE.BufferGeometry()
        const pa = new THREE.BufferAttribute(pos, 3)
        pa.setUsage(THREE.DynamicDrawUsage)
        geo.setAttribute('position', pa)
        geo.setAttribute('color', new THREE.BufferAttribute(col, 3))
        return { geo, posArr: pos, posAttr: pa }
      }

      const stemSub = buildSubGeo(stemIdxs)
      const petalSub = buildSubGeo(petalIdxs)

      // Stem mat — NormalBlending, slightly smaller dots, fully opaque
      const stemMatFinal = new THREE.PointsMaterial({
        size: ptSize * 0.80,
        sizeAttenuation: false,
        map: dotTex,
        vertexColors: true,
        transparent: false,
        blending: THREE.NormalBlending,
        depthWrite: false,
      })
      // Petal mat — NormalBlending so crimson, chartreuse midrib, and dark maroon speckles stay rich & velvety
      const petalMatFinal = new THREE.PointsMaterial({
        size: ptSize,
        sizeAttenuation: false,
        map: dotTex,
        vertexColors: true,
        transparent: true,
        opacity: 0.94,
        blending: THREE.NormalBlending,
        depthWrite: false,
      })

      stemMat.dispose()
      petalMat.dispose()
      sharedGeo.dispose()

      const stemObj = new THREE.Points(stemSub.geo, stemMatFinal)
      const petalObj = new THREE.Points(petalSub.geo, petalMatFinal)

      // Ethereal wispy silk lines
      const wispTargetArr = new Float32Array(wispPositions)
      const wispCurrArr = new Float32Array(wispPositions)
      const wispCenterArr = new Float32Array(wispCenters)
      const wispColorArr = new Float32Array(wispColors)
      const wispHeightArr = new Float32Array(wispHeights)

      const wispGeo = new THREE.BufferGeometry()
      const wispPosAttr = new THREE.BufferAttribute(wispCurrArr, 3)
      wispPosAttr.setUsage(THREE.DynamicDrawUsage)
      wispGeo.setAttribute('position', wispPosAttr)
      wispGeo.setAttribute('color', new THREE.BufferAttribute(wispColorArr, 3))

      const wispMat = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: FLOWER_CONFIG.wispyLineOpacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
      const wispObj = new THREE.LineSegments(wispGeo, wispMat)

      const rootGroup = new THREE.Group()
      rootGroup.add(wispObj, stemObj, petalObj)
      scene.add(rootGroup)

      const syncAnchor = () => {
        const cRect = canvas.getBoundingClientRect()
        const aRect = anchor.getBoundingClientRect()
        const width = Math.max(1, cRect.width)
        const height = Math.max(1, cRect.height)
        const compact = window.innerWidth < FLOWER_CONFIG.mobileBreakpoint

        camera.aspect = width / height
        camera.updateProjectionMatrix()
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, FLOWER_CONFIG.maxDpr))
        renderer.setSize(width, height, false)
        const ptSz = compact ? FLOWER_CONFIG.pointSizeMobile : FLOWER_CONFIG.pointSizeDesktop
        stemMatFinal.size = ptSz * 0.80
        petalMatFinal.size = ptSz

        const vFov = (camera.fov * Math.PI) / 180
        const visibleHeight = 2 * Math.tan(vFov / 2) * camera.position.z
        const visibleWidth = visibleHeight * camera.aspect

        if (variant === 'corner') {
          rootGroup.position.set(0, 0, 0)
          rootGroup.scale.setScalar(visibleHeight * 1.05)
          return
        }

        const outlineRightPx = aRect.right + 10
        const outlineBottomPx = aRect.bottom - 10
        const relRight = outlineRightPx - cRect.left
        const relBottom = outlineBottomPx - cRect.top

        const worldX = (relRight / width - 0.5) * visibleWidth
        const worldY = (0.5 - relBottom / height) * visibleHeight

        rootGroup.position.set(worldX, worldY, 0)
        const archWorldHeight = (aRect.height / height) * visibleHeight
        rootGroup.scale.setScalar(archWorldHeight * (compact ? 0.94 : 1))
      }

      syncAnchor()
      const resizeObserver = new ResizeObserver(syncAnchor)
      resizeObserver.observe(container)
      resizeObserver.observe(anchor)
      window.addEventListener('resize', syncAnchor)
      void document.fonts?.ready.then(() => {
        if (!disposed) syncAnchor()
      })
      const archImg = anchor.querySelector('img')
      if (archImg && !archImg.complete) {
        archImg.addEventListener('load', syncAnchor, { once: true })
      }

      let isVisible = true
      const visibilityObserver = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry?.isIntersecting ?? true
        },
        { threshold: 0.01 },
      )
      visibilityObserver.observe(container)

      const pointerTarget = { x: 0, y: 0 }
      const pointerCurrent = { x: 0, y: 0 }
      const onPointerMove = (e: PointerEvent) => {
        if (isMobile || reducedMotion.matches || !finePointer.matches || e.pointerType !== 'mouse') return
        pointerTarget.x = (e.clientX / window.innerWidth - 0.5) * 2
        pointerTarget.y = (e.clientY / window.innerHeight - 0.5) * 2
      }
      window.addEventListener('pointermove', onPointerMove, { passive: true })

      const maxYawRad = (FLOWER_CONFIG.maxYawDeg * Math.PI) / 180
      const startTime = performance.now()
      let rafId = 0

      const updateVertices = (elapsedSec: number) => {
        const introNorm = Math.min(1, elapsedSec / FLOWER_CONFIG.introDurationSec)

        // Counters for writing into the split sub-geometry arrays
        let si = 0 // stem sub-index
        let pi = 0 // petal sub-index

        for (let i = 0; i < pointCount; i++) {
          const i3 = i * 3
          const h = heightArray[i]!
          const isPetal = partArray[i] === 1
          const tx = targetArray[i3]!
          const ty = targetArray[i3 + 1]!
          const tz = targetArray[i3 + 2]!

          let x = tx
          let y = ty
          let z = tz

          if (introNorm < 1 && !reducedMotion.matches) {
            const delay = isPetal ? 0.22 + h * 0.35 : h * 0.35
            const localT = Math.min(1, Math.max(0, (introNorm - delay) / (1 - delay)))
            const ease = 1 - Math.pow(1 - localT, 3)
            const sx = scatterArray[i3]!
            const sy = scatterArray[i3 + 1]!
            const sz = scatterArray[i3 + 2]!
            x = sx + (tx - sx) * ease
            y = sy + (ty - sy) * ease
            z = sz + (tz - sz) * ease
          }

          if (!reducedMotion.matches) {
            if (variant === 'corner') {
              if (isPetal) {
                const cx = centerArray[i3]!
                const cy = centerArray[i3 + 1]!
                const cz = centerArray[i3 + 2]!
                const dx = x - cx
                const dy = y - cy
                const dz = z - cz
                const r = Math.hypot(dx, dy)
                // True 3D petal-unfurling bloom (petals cup inward & forward, then unfurl open — no zoom pop)
                const fold = (1 - Math.cos(elapsedSec * Math.PI * 1.35 + h * 1.4)) * 0.5
                const radialPull = 1 - fold * 0.42
                x = cx + dx * radialPull
                y = cy + dy * radialPull
                z = cz + dz + r * fold * 1.45
              }
            } else {
              const sway = Math.sin(elapsedSec * FLOWER_CONFIG.swaySpeed + h * 1.4) * FLOWER_CONFIG.swayAmount * h * h
              x += sway
              if (isPetal) {
                const breathe = 1 + Math.sin(elapsedSec * FLOWER_CONFIG.breatheSpeed + h * 3) * FLOWER_CONFIG.breatheAmount
                x *= breathe
                z *= breathe
              }
            }
          }

          // Write to the right sub-geometry
          if (!isPetal) {
            stemSub.posArr[si * 3] = x
            stemSub.posArr[si * 3 + 1] = y
            stemSub.posArr[si * 3 + 2] = z
            si++
          } else {
            petalSub.posArr[pi * 3] = x
            petalSub.posArr[pi * 3 + 1] = y
            petalSub.posArr[pi * 3 + 2] = z
            pi++
          }
        }
        stemSub.posAttr.needsUpdate = true
        petalSub.posAttr.needsUpdate = true

        // Sync wispy silk lines with intro fade & sway / continuous bloom
        wispMat.opacity = reducedMotion.matches ? FLOWER_CONFIG.wispyLineOpacity : FLOWER_CONFIG.wispyLineOpacity * Math.max(0, (introNorm - 0.35) / 0.65)
        if (!reducedMotion.matches) {
          for (let i = 0; i < wispHeightArr.length; i++) {
            const i3 = i * 3
            const h = wispHeightArr[i]!
            if (variant === 'corner') {
              const cx = wispCenterArr[i3]!
              const cy = wispCenterArr[i3 + 1]!
              const cz = wispCenterArr[i3 + 2]!
              const dx = wispTargetArr[i3]! - cx
              const dy = wispTargetArr[i3 + 1]! - cy
              const dz = wispTargetArr[i3 + 2]! - cz
              const r = Math.hypot(dx, dy)
              const fold = (1 - Math.cos(elapsedSec * Math.PI * 1.35 + h * 1.4)) * 0.5
              const radialPull = 1 - fold * 0.42
              wispCurrArr[i3] = cx + dx * radialPull
              wispCurrArr[i3 + 1] = cy + dy * radialPull
              wispCurrArr[i3 + 2] = cz + dz + r * fold * 1.45
            } else {
              const sway = Math.sin(elapsedSec * FLOWER_CONFIG.swaySpeed + h * 1.4) * FLOWER_CONFIG.swayAmount * h * h
              wispCurrArr[i3] = wispTargetArr[i3]! + sway
              wispCurrArr[i3 + 1] = wispTargetArr[i3 + 1]!
              wispCurrArr[i3 + 2] = wispTargetArr[i3 + 2]!
            }
          }
          wispPosAttr.needsUpdate = true
        }
      }

      const renderFrame = (now: number) => {
        const elapsedSec = (now - startTime) / 1000
        updateVertices(elapsedSec)

        if (!reducedMotion.matches) {
          pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.05
          pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.05
          rootGroup.rotation.y =
            Math.sin(elapsedSec * FLOWER_CONFIG.yawSpeed) * maxYawRad +
            pointerCurrent.x * FLOWER_CONFIG.parallaxAmount
          rootGroup.rotation.x = -pointerCurrent.y * FLOWER_CONFIG.parallaxAmount * 0.6
        } else {
          rootGroup.rotation.set(0, 0, 0)
        }

        renderer.render(scene, camera)
      }

      const tick = (now: number) => {
        if (disposed) return
        if (isVisible && !document.hidden) renderFrame(now)
        if (!reducedMotion.matches) rafId = window.requestAnimationFrame(tick)
      }

      renderFrame(startTime)
      if (!reducedMotion.matches) rafId = window.requestAnimationFrame(tick)

      const onMotionChange = () => {
        window.cancelAnimationFrame(rafId)
        if (reducedMotion.matches) renderFrame(startTime + FLOWER_CONFIG.introDurationSec * 1000)
        else rafId = window.requestAnimationFrame(tick)
      }
      reducedMotion.addEventListener('change', onMotionChange)

      cleanupFn = () => {
        window.cancelAnimationFrame(rafId)
        resizeObserver.disconnect()
        visibilityObserver.disconnect()
        window.removeEventListener('resize', syncAnchor)
        window.removeEventListener('pointermove', onPointerMove)
        reducedMotion.removeEventListener('change', onMotionChange)
        stemSub.geo.dispose()
        petalSub.geo.dispose()
        stemMatFinal.dispose()
        petalMatFinal.dispose()
        wispGeo.dispose()
        wispMat.dispose()
        dotTex.dispose()
        renderer.dispose()
      }
    })()

    return () => {
      disposed = true
      cleanupFn?.()
    }
  }, [anchorRef, containerRef, isMobile, variant])

  return (
    <canvas
      ref={canvasRef}
      className={`coded-flower-canvas${variant === 'corner' ? ' coded-flower-corner' : ''}`}
      aria-hidden="true"
    />
  )
}
