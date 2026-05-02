import { useId } from 'react'

/** Scroll-scrub visuals for governance pillar (decor only; paired text lives in section). */

type VisualProps = { progress: number; reducedMotion: boolean }

function clamp01(n: number) {
  return Math.min(1, Math.max(0, n))
}

function eased(p: number) {
  const t = clamp01(p)
  return t * t * (3 - 2 * t)
}

export function BoundaryVisual({ progress, reducedMotion }: VisualProps) {
  const pRaw = clamp01(progress)
  const drive = reducedMotion ? 1 : eased(pRaw)

  const boundaryX = 200
  const rGreen = 11
  const rRed = 11
  /** Red centers stop flush before the dashed line */
  const redMaxCx = boundaryX - rRed - 1.5

  const greens = [
    { y: 58 },
    { y: 108 },
    { y: 158 },
  ] as const

  const reds = [
    { y: 82 },
    { y: 132 },
    { y: 182 },
  ] as const

  const stagger = reducedMotion ? 0 : 0.11

  function greenCx(_row: { readonly y: number }, index: number) {
    const t = clamp01((drive - index * stagger) / 0.62)
    const start = 46
    const finish = boundaryX + 110
    const cx = start + eased(t) * (finish - start)
    return cx
  }

  function redCx(_row: { readonly y: number }, index: number) {
    const t = clamp01((drive - index * stagger - 0.04) / 0.68)
    const start = 44
    return Math.min(redMaxCx, start + eased(t) * Math.max(redMaxCx - start, 0))
  }

  return (
    <svg
      viewBox="0 0 400 226"
      className="h-auto w-full max-w-[min(100%,28rem)]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="presentation"
      aria-hidden="true"
    >
      <text x={118} y={22} textAnchor="middle" className="fill-slate-500 text-[10px] font-medium dark:fill-slate-400">
        source
      </text>
      <text x={290} y={22} textAnchor="middle" className="fill-slate-600 text-[10px] font-medium dark:text-slate-400">
        allowed path
      </text>

      <line
        x1={boundaryX}
        y1={36}
        x2={boundaryX}
        y2={204}
        className="stroke-slate-400 dark:stroke-slate-500"
        strokeWidth="3"
        strokeDasharray="7 11"
      />

      {greens.map((row, index) => {
        const cx = greenCx(row, index)
        return (
          <g key={`g_${row.y}`}>
            <circle
              cx={cx}
              cy={row.y}
              r={rGreen}
              className="fill-emerald-500 stroke-emerald-700/95 dark:fill-emerald-400 dark:stroke-emerald-950/65"
              strokeWidth="1"
            />
          </g>
        )
      })}

      {reds.map((row, index) => {
        const cx = redCx(row, index)
        return (
          <g key={`r_${row.y}`}>
            <circle
              cx={cx}
              cy={row.y}
              r={rRed}
              className="fill-red-500 stroke-red-800/92 dark:fill-red-400 dark:stroke-red-950/70"
              strokeWidth="1"
            />
          </g>
        )
      })}

      <text x={boundaryX} y={218} textAnchor="middle" className="fill-slate-500 text-[10px] font-medium dark:fill-slate-400">
        policy boundary (dashed)
      </text>
    </svg>
  )
}

/** --- Audit path: cubics between green hubs, steering clear of non-green balls --- */

const AUDIT_R = 10.5
/** Min distance from path samples to accent centers (ball + stroke + margin). */
const AUDIT_CLEAR_ACCENT = AUDIT_R + 5.5
/** Min distance from interior samples to other green hubs (avoid cutting through). */
const AUDIT_CLEAR_GREEN = AUDIT_R + 4

const AUDIT_GREENS: readonly [number, number][] = [
  [72, 128],
  [118, 78],
  [162, 152],
  [208, 86],
  [252, 140],
  [296, 100],
  [338, 128],
]

const AUDIT_ACCENTS: readonly { x: number; y: number; fill: string }[] = [
  { x: 98, y: 108, fill: '#c084fc' },
  { x: 332, y: 72, fill: '#fcd34d' },
  { x: 284, y: 168, fill: '#38bdf8' },
  { x: 146, y: 58, fill: '#fb7185' },
  { x: 234, y: 58, fill: '#a78bfa' },
  { x: 58, y: 188, fill: '#f472b6' },
  { x: 372, y: 186, fill: '#fbbf24' },
  { x: 188, y: 120, fill: '#22d3ee' },
  { x: 128, y: 188, fill: '#818cf8' },
  { x: 266, y: 120, fill: '#8b5cf6' },
  { x: 110, y: 52, fill: '#f97316' },
  { x: 320, y: 52, fill: '#e879f9' },
  { x: 84, y: 74, fill: '#2dd4bf' },
  { x: 350, y: 158, fill: '#fb923c' },
  { x: 220, y: 176, fill: '#94a3b8' },
]

type AuditPt = readonly [number, number]

function cubicPt(
  a: AuditPt,
  c1: AuditPt,
  c2: AuditPt,
  b: AuditPt,
  t: number,
): [number, number] {
  const u = 1 - t
  const u2 = u * u
  const t2 = t * t
  const x = u2 * u * a[0] + 3 * u2 * t * c1[0] + 3 * u * t2 * c2[0] + t2 * t * b[0]
  const y = u2 * u * a[1] + 3 * u2 * t * c1[1] + 3 * u * t2 * c2[1] + t2 * t * b[1]
  return [x, y]
}

type CubicSeg = { a: AuditPt; c1: AuditPt; c2: AuditPt; b: AuditPt }

function cubicViolates(
  a: AuditPt,
  c1: AuditPt,
  c2: AuditPt,
  b: AuditPt,
  ia: number,
  ib: number,
): boolean {
  for (let s = 1; s < 52; s++) {
    const t = s / 52
    /** Skip rims so the curve can terminate on green hubs. */
    if (t <= 0.04 || t >= 0.96) continue

    const p = cubicPt(a, c1, c2, b, t)
    for (const ac of AUDIT_ACCENTS) {
      if (Math.hypot(p[0] - ac.x, p[1] - ac.y) < AUDIT_CLEAR_ACCENT) return true
    }
    for (let gi = 0; gi < AUDIT_GREENS.length; gi++) {
      if (gi === ia || gi === ib) continue
      const [gx, gy] = AUDIT_GREENS[gi]!
      if (Math.hypot(p[0] - gx, p[1] - gy) < AUDIT_CLEAR_GREEN) return true
    }
  }
  return false
}

function findCubicControls(a: AuditPt, b: AuditPt, ia: number, ib: number): CubicSeg {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const len = Math.hypot(dx, dy) || 1e-6
  const ux = dx / len
  const uy = dy / len
  const px = -uy
  const py = ux

  for (const sign of [1, -1] as const) {
    for (let mag = 0; mag <= 110; mag += 1.25) {
      const off = sign * mag
      const c1: AuditPt = [
        a[0] + ux * len * 0.26 + px * off,
        a[1] + uy * len * 0.26 + py * off,
      ]
      const c2: AuditPt = [
        a[0] + ux * len * 0.74 + px * off,
        a[1] + uy * len * 0.74 + py * off,
      ]
      if (!cubicViolates(a, c1, c2, b, ia, ib)) {
        return { a, c1, c2, b }
      }
    }
  }

  const c1: AuditPt = [a[0] + ux * len * 0.33, a[1] + uy * len * 0.33]
  const c2: AuditPt = [a[0] + ux * len * 0.67, a[1] + uy * len * 0.67]
  return { a, c1, c2, b }
}

function buildAuditSegments(): CubicSeg[] {
  const out: CubicSeg[] = []
  for (let i = 0; i < AUDIT_GREENS.length - 1; i++) {
    const a = AUDIT_GREENS[i]!
    const b = AUDIT_GREENS[i + 1]!
    out.push(findCubicControls(a, b, i, i + 1))
  }
  return out
}

function buildAuditPathD(segments: readonly CubicSeg[]): string {
  let d = ''
  for (let i = 0; i < segments.length; i++) {
    const s = segments[i]!
    if (i === 0) d += `M ${s.a[0]} ${s.a[1]} `
    d += `C ${s.c1[0]} ${s.c1[1]} ${s.c2[0]} ${s.c2[1]} ${s.b[0]} ${s.b[1]} `
  }
  return d.trim()
}

function auditSampledPath(stepsPerSeg = 72) {
  const segments = buildAuditSegments()
  const d = buildAuditPathD(segments)
  const pts: [number, number][] = []
  const cum: number[] = [0]
  let total = 0
  let prev: [number, number] = [segments[0]!.a[0], segments[0]!.a[1]]
  pts.push(prev)

  for (const seg of segments) {
    for (let i = 1; i <= stepsPerSeg; i++) {
      const t = i / stepsPerSeg
      const q = cubicPt(seg.a, seg.c1, seg.c2, seg.b, t)
      total += Math.hypot(q[0] - prev[0], q[1] - prev[1])
      pts.push(q)
      cum.push(total)
      prev = q
    }
  }

  return { d, total, pts, cum, segments }
}

const AUDIT_PATH = auditSampledPath()

function pointAlongAuditPath(along: number): { x: number; y: number; ang: number } {
  const { pts, cum } = AUDIT_PATH
  const maxD = cum[cum.length - 1] ?? 0
  const d = Math.min(Math.max(along, 0), maxD)
  if (pts.length < 2) return { x: pts[0]![0], y: pts[0]![1], ang: 0 }

  let j = cum.findIndex((c) => c >= d)
  if (j <= 0) j = 1
  const c0 = cum[j - 1]!
  const c1 = cum[j]!
  const p0 = pts[j - 1]!
  const p1 = pts[j]!
  const span = c1 - c0
  const u = span < 1e-9 ? 0 : (d - c0) / span
  const x = p0[0] + u * (p1[0] - p0[0])
  const y = p0[1] + u * (p1[1] - p0[1])
  const ang = Math.atan2(p1[1] - p0[1], p1[0] - p0[0])
  return { x, y, ang }
}

export function AuditVisual({ progress, reducedMotion }: VisualProps) {
  const drive = reducedMotion ? 1 : eased(progress)

  const ballStrokeClass =
    'stroke-slate-800/88 dark:stroke-slate-200/35'

  const pathD = AUDIT_PATH.d
  const totalLen = AUDIT_PATH.total
  const drawnLen = totalLen * clamp01(drive)
  const dashOffset = Math.max(0, totalLen - drawnLen)
  const tip = pointAlongAuditPath(drawnLen)
  const deg = (tip.ang * 180) / Math.PI

  return (
    <svg
      viewBox="0 0 400 230"
      className="h-auto w-full max-w-[min(100%,28rem)]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="presentation"
      aria-hidden="true"
    >
      <text
        x={56}
        y={30}
        className="fill-slate-600 text-[12px] font-semibold tracking-tight dark:fill-slate-300"
      >
        auditable path
      </text>

      {AUDIT_ACCENTS.map((c) => (
        <circle
          key={`${c.x}_${c.y}`}
          cx={c.x}
          cy={c.y}
          r={AUDIT_R}
          fill={c.fill}
          className={ballStrokeClass}
          strokeWidth={1.25}
        />
      ))}

      <path
        d={pathD}
        className="stroke-slate-300/85 dark:stroke-slate-600/90"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={`${totalLen}`}
        strokeDashoffset={0}
        opacity={0.35}
      />

      <path
        d={pathD}
        className="stroke-emerald-600 dark:stroke-emerald-400"
        strokeWidth="3.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={`${totalLen}`}
        strokeDashoffset={dashOffset}
      />

      {AUDIT_GREENS.map(([x, y], i) => (
        <circle
          key={`gw_${i}`}
          cx={x}
          cy={y}
          r={AUDIT_R}
          className={`fill-emerald-500 dark:fill-emerald-400 ${ballStrokeClass}`}
          strokeWidth={1.25}
        />
      ))}

      {drive > 0.02 ? (
        <g transform={`translate(${tip.x},${tip.y}) rotate(${deg})`}>
          <polygon
            points="0,0 -14,-7 -14,7"
            className="fill-emerald-700 stroke-emerald-900 dark:fill-emerald-300 dark:stroke-emerald-900"
            strokeWidth="1"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </g>
      ) : null}
    </svg>
  )
}

/** Rows on the processor record — width fractions imitate line lengths; pitch fits inside doc height. */
const EU_DOC_LINES: readonly { y: number; widthFrac: number }[] = [
  { y: 0, widthFrac: 0.42 },
  { y: 8, widthFrac: 0.92 },
  { y: 16, widthFrac: 0.68 },
  { y: 24, widthFrac: 0.88 },
  { y: 32, widthFrac: 0.55 },
  { y: 40, widthFrac: 0.95 },
  { y: 48, widthFrac: 0.72 },
  { y: 56, widthFrac: 0.38 },
  { y: 64, widthFrac: 0.82 },
  { y: 72, widthFrac: 0.64 },
  { y: 80, widthFrac: 0.9 },
  { y: 88, widthFrac: 0.52 },
]

export function EuPostureVisual({ progress, reducedMotion }: VisualProps) {
  const p = reducedMotion ? 1 : eased(progress)
  const docClipId = useId().replace(/:/g, '')

  const backX = 72
  const backY = 52
  const backW = 268
  const backH = 162

  const docX = 48
  const docY = 38
  const docW = 300
  const docH = 176
  const docRx = 11

  const marginLR = 30
  const contentLeft = docX + marginLR
  const contentTop = docY + 48
  const contentRight = docX + docW - marginLR
  const contentW = Math.max(20, contentRight - contentLeft)
  const footerTop = docY + docH - 22

  /** Inset clears stroke caps and keeps ink inside rounded card. */
  const clipInset = 3.5

  const lineStroke = 2.85
  const staggerSpan = EU_DOC_LINES.length + 3

  return (
    <svg
      viewBox="0 0 400 230"
      className="h-auto w-full max-w-[min(100%,28rem)]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="presentation"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={docClipId}>
          <rect
            x={docX + clipInset}
            y={docY + clipInset}
            width={docW - 2 * clipInset}
            height={docH - 2 * clipInset}
            rx={Math.max(docRx - clipInset, 2)}
            ry={Math.max(docRx - clipInset, 2)}
          />
        </clipPath>
      </defs>
      <rect
        x={backX}
        y={backY}
        width={backW}
        height={backH}
        rx={10}
        className="fill-slate-200/92 stroke-slate-300/92 dark:fill-slate-800/92 dark:stroke-slate-600/92"
        strokeWidth={1}
        opacity={0.94}
      />

      <rect
        x={docX}
        y={docY}
        width={docW}
        height={docH}
        rx={11}
        className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-600"
        strokeWidth={1.25}
      />
      <g clipPath={`url(#${docClipId})`}>
        <rect
          x={docX + 26}
          y={docY + 26}
          width={148}
          height={11}
          rx={4}
          className="fill-slate-100/98 dark:fill-slate-800/95"
        />
        <text
          x={docX + 32}
          y={docY + 34}
          className="fill-slate-500 text-[9px] font-semibold uppercase tracking-[0.18em] dark:fill-slate-400"
        >
          Processor record
        </text>

        <g strokeLinecap="round">
          {EU_DOC_LINES.map((row, i) => {
            const ink = clamp01(p * staggerSpan - i * 1.06)
            const padX = lineStroke * 0.55
            const maxW = contentW - 2 * padX
            const lineW = Math.min(maxW, maxW * row.widthFrac * eased(ink))
            const y = Math.min(contentTop + row.y, footerTop - lineStroke)
            const xl = contentLeft + padX
            return (
              <line
                key={`ink_${row.y}_${i}`}
                x1={xl}
                y1={y}
                x2={xl + Math.max(lineW, 0)}
                y2={y}
                className="stroke-neutral-950 dark:stroke-neutral-50"
                strokeWidth={lineStroke}
                opacity={ink < 0.02 ? 0 : 1}
              />
            )
          })}
        </g>

        <text
          x={docX + docW / 2}
          y={docY + docH - 12}
          textAnchor="middle"
          className="fill-teal-800/93 text-[9px] font-medium dark:fill-teal-400/95"
        >
          DPA-ready documentation
        </text>
      </g>
    </svg>
  )
}

export function DefenseVisual({ progress, reducedMotion }: VisualProps) {
  const p = reducedMotion ? 1 : eased(progress)
  const y = 48 + clamp01(progress * 1.06) * 148

  return (
    <svg
      viewBox="0 0 400 240"
      className="h-auto w-full max-w-[min(100%,28rem)]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="presentation"
      aria-hidden="true"
    >
      {[{ yb: 64 }, { yb: 110 }, { yb: 158 }].map((layer, idx) => {
        const pulse = clamp01(progress * 4 - idx * 0.6)
        return (
          <g key={`layer_${layer.yb}`}>
            <rect
              x={58}
              y={layer.yb}
              rx={9}
              width={296}
              height={14}
              className="fill-teal-800/92 dark:fill-teal-600/94"
              opacity={0.45 + pulse * 0.35}
            />
            <circle cx={70} cy={layer.yb + 7} r={3} className="fill-white/92" opacity={pulse} />
            <circle cx={92} cy={layer.yb + 7} r={3} className="fill-white/92" opacity={pulse * 0.85} />
            <circle cx={114} cy={layer.yb + 7} r={3} className="fill-white/92" opacity={pulse * 0.7} />
          </g>
        )
      })}
      {/* packet */}
      <g transform="translate(200, 0)" opacity={0.35 + p * 0.65}>
        <circle cx={0} cy={y} r={18} className="fill-emerald-500/95 dark:fill-emerald-400/92" />
        <text textAnchor="middle" y={y + 6} fontSize={11} className="fill-white font-semibold dark:fill-slate-950">
          Σ
        </text>
      </g>
      <path
        d={`M 200 ${48 + clamp01(progress * 1.06) * 148} q 62 -52 132 -118`}
        className="stroke-slate-500/75 dark:stroke-slate-500/82"
        strokeDasharray={`${60 * (1 - p)} ${60}`}
        strokeWidth="2.8"
      />
      <text x={70} y={222} className="fill-slate-600 text-[12px] font-medium dark:fill-slate-400">
        policy layers intercept before exposure
      </text>
      <circle cx={330} cy={58} r={24} opacity={clamp01(progress - 0.35)} className="fill-rose-500/93 dark:fill-rose-400/92" />
      <text x={330} y={64} textAnchor="middle" className="fill-white text-[10px] font-bold" opacity={clamp01(progress - 0.35)}>
        stop
      </text>
      <circle
        cx={200}
        cy={y}
        r={28}
        fill="transparent"
        stroke="currentColor"
        className="text-teal-500/90 dark:text-teal-400/90"
        strokeWidth={2}
        strokeDasharray={`${clamp01(progress - 0.72) * 176} ${176}`}
        opacity={clamp01(progress - 0.55)}
      />
    </svg>
  )
}
