import type { SVGProps } from 'react'

import type { ProductIcon } from '@/lib/productIcons'

type IconProps = SVGProps<SVGSVGElement>

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  viewBox: '0 0 24 24',
  'aria-hidden': true,
}

export const ArrowRight = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)
export const ArrowUpRight = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
)
export const Check = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="m5 12 5 5L20 7" />
  </svg>
)
export const Menu = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
)
export const Close = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)
export const Phone = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
  </svg>
)
export const Mail = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
)
export const MapPin = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
)
export const Clock = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
)
export const Globe = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
  </svg>
)
export const Building = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M3 21h18M5 21V8l7-4 7 4v13M9 21v-5h6v5M9 10h.01M15 10h.01M9 13h.01M15 13h.01" />
  </svg>
)
export const Store = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M4 10v10h16V10M3 6l2-3h14l2 3v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0V6ZM10 20v-5h4v5" />
  </svg>
)
export const WhatsApp = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.95L2 22l5.2-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.08.88.9-3-.2-.31a8.2 8.2 0 1 1 6.88 3.76Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.17-.29.19-.53.07a6.7 6.7 0 0 1-3.34-2.92c-.25-.43.25-.4.72-1.34.08-.16.04-.3-.02-.42-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.7 2.7 0 0 0-.85 2.02 4.7 4.7 0 0 0 .99 2.5 10.8 10.8 0 0 0 4.14 3.66c1.54.66 2.14.72 2.91.6.47-.07 1.46-.6 1.66-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
  </svg>
)

/* ------------------------------------------------------------------ */
/* Line illustrations for product categories (used when no photo yet) */
/* ------------------------------------------------------------------ */

const illo = {
  viewBox: '0 0 160 120',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}
// Dark containers can set --illo-accent to a lighter blue for contrast.
const A = 'var(--illo-accent, var(--color-accent))'

/** Front view of a locker bank: vents near the top of each door, lock on the right. */
function lockerGrid(cols: number, rows: number, x: number, y: number, w: number, h: number) {
  const dw = w / cols
  const dh = h / rows
  const doors = []
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const x0 = x + c * dw
      const y0 = y + r * dh
      doors.push(
        <g key={`${c}-${r}`}>
          <path
            d={[0.16, 0.26, 0.36].map((f) => `M${x0 + 3.5} ${y0 + dh * f}h${dw - 7}`).join('')}
            strokeOpacity=".45"
          />
          <rect x={x0 + dw - 5.5} y={y0 + dh * 0.55} width="2.5" height={Math.min(7, dh * 0.22)} stroke={A} />
        </g>,
      )
    }
  }
  const lines = [
    ...Array.from({ length: cols - 1 }, (_, i) => `M${x + (i + 1) * dw} ${y}v${h}`),
    ...Array.from({ length: rows - 1 }, (_, i) => `M${x} ${y + (i + 1) * dh}h${w}`),
  ].join('')
  return (
    <>
      <rect x={x} y={y} width={w} height={h} />
      <path d={lines} />
      {doors}
      <path d={`M${x + 4} ${y + h}v4M${x + w - 4} ${y + h}v4M${x - 14} ${y + h + 4}h${w + 28}`} strokeOpacity=".5" />
    </>
  )
}

const illustrations: Record<ProductIcon, React.ReactNode> = {
  racking: (
    <>
      <path d="M22 108V14M30 108V14M130 108V14M138 108V14" />
      <path d="M22 24h8M22 44h8M22 64h8M22 84h8M130 24h8M130 44h8M130 64h8M130 84h8" strokeOpacity=".5" />
      <path d="M30 40h100M30 72h100M30 104h100" strokeWidth="3" stroke={A} />
      <path d="M38 40v-4h36v4M86 40v-4h36v4M38 72v-4h36v4M86 72v-4h36v4" />
      <rect x="40" y="18" width="32" height="18" />
      <rect x="88" y="22" width="32" height="14" />
      <rect x="42" y="50" width="28" height="18" />
      <rect x="88" y="46" width="32" height="22" />
      <path d="M56 18v18M104 22v14M56 50v18M104 46v22" strokeOpacity=".4" />
      <path d="M14 108h132" />
    </>
  ),
  shelving: (
    <>
      <path d="M40 108V12M120 108V12" />
      <path d="M40 12h80M40 38h80M40 64h80M40 90h80" strokeWidth="2.5" />
      <path d="M40 38l-6 4M120 38l6 4" strokeOpacity=".4" />
      <g fill={A} stroke="none">
        {[12, 38, 64, 90].flatMap((y) => [
          <circle key={`l${y}`} cx="44" cy={y + 4} r="1.6" />,
          <circle key={`r${y}`} cx="116" cy={y + 4} r="1.6" />,
        ])}
      </g>
      <rect x="50" y="24" width="18" height="14" />
      <rect x="72" y="28" width="14" height="10" />
      <rect x="54" y="48" width="30" height="16" />
      <rect x="92" y="76" width="20" height="14" />
      <path d="M32 108h96" />
    </>
  ),
  // 2 columns × 3 doors, taller than wide (6-door staff locker)
  locker: lockerGrid(2, 3, 58, 6, 44, 104),
  // 3 columns × 4 doors, taller than wide (12-door locker)
  locker12: lockerGrid(3, 4, 54, 6, 52, 104),
  cashier: (
    <>
      <path d="M16 56h128v50H16z" />
      <path d="M16 56l8-10h112l8 10" />
      <path d="M16 72h128" strokeOpacity=".4" />
      <rect x="92" y="22" width="34" height="22" />
      <path d="M100 44v2M118 44v2M96 28h26" strokeOpacity=".5" />
      <rect x="100" y="30" width="18" height="8" stroke={A} />
      <path d="M30 82h36v18H30zM74 82h36v18H74z" />
      <path d="M44 91h8M88 91h8" stroke={A} strokeWidth="2.5" />
      <path d="M8 106h144" />
    </>
  ),
  workbench: (
    <>
      <path d="M14 58h132" strokeWidth="4" stroke={A} />
      <path d="M22 60v48M138 60v48M22 94h116" />
      <rect x="98" y="62" width="32" height="14" />
      <path d="M108 69h12" />
      <rect x="30" y="12" width="100" height="40" strokeOpacity=".6" />
      <g fill="currentColor" stroke="none" opacity=".35">
        {Array.from({ length: 8 }).flatMap((_, i) =>
          Array.from({ length: 3 }).map((__, j) => (
            <circle key={`${i}-${j}`} cx={40 + i * 11.5} cy={22 + j * 10} r="1.2" />
          )),
        )}
      </g>
      <path d="M50 22v14M46 36h8M80 22c6 0 6 12 0 12" />
    </>
  ),
  cabinet: (
    <>
      <rect x="40" y="10" width="80" height="96" />
      <path d="M80 10v96" />
      <path d="M74 50v14M86 50v14" stroke={A} strokeWidth="3" />
      <path d="M48 20h24M48 24h24M48 28h24M88 20h24M88 24h24M88 28h24" strokeOpacity=".45" />
      <path d="M44 106v4M116 106v4M30 110h100" />
    </>
  ),
  // Wide multi-drawer cabinet; one drawer is pulled out toward the viewer.
  drawers: (
    <>
      <path d="M34 12h92v92H34M34 12v23.4M34 53.8V104" />
      <path d="M80 12v92" />
      <path d="M34 30.4h92M74 48.8h52M34 67.2h92M34 85.6h92" />
      {/* pulled-out drawer: front shifted forward, sides back to the opening */}
      <rect x="28" y="35.4" width="46" height="18.4" />
      <path d="M28 35.4l6-5M74 35.4l6-5" strokeOpacity=".6" />
      <path d="M44 46.6h14" stroke={A} strokeWidth="2.5" />
      <rect x="46" y="38.6" width="10" height="4" strokeOpacity=".5" />
      {[
        [57, 12],
        [103, 12],
        [103, 30.4],
        [57, 48.8],
        [103, 48.8],
        [57, 67.2],
        [103, 67.2],
        [57, 85.6],
        [103, 85.6],
      ].map(([cx, top]) => (
        <g key={`${cx}-${top}`}>
          <rect x={cx - 5} y={top + 3.4} width="10" height="4" strokeOpacity=".5" />
          <path d={`M${cx - 7} ${top + 11.6}h14`} stroke={A} strokeWidth="2.5" />
        </g>
      ))}
      <path d="M38 104v4M122 104v4M26 108h108" strokeOpacity=".5" />
    </>
  ),
  // Tall 4-drawer filing cabinet; the second drawer is pulled out.
  filing: (
    <>
      <path d="M56 10h48v96H56M56 10v29M56 63v43" />
      <path d="M56 34h48M98 58h6M56 82h48" />
      <rect x="50" y="39" width="48" height="24" />
      <path d="M50 39l6-5M98 39l6-5" strokeOpacity=".6" />
      <rect x="68" y="44" width="12" height="5" strokeOpacity=".5" />
      <path d="M66 54h16" stroke={A} strokeWidth="2.5" />
      {[10, 58, 82].map((top) => (
        <g key={top}>
          <rect x="74" y={top + 6} width="12" height="5" strokeOpacity=".5" />
          <path d={`M72 ${top + 15}h16`} stroke={A} strokeWidth="2.5" />
        </g>
      ))}
      <path d="M60 106v4M100 106v4M44 110h72" strokeOpacity=".5" />
    </>
  ),
  trolley: (
    <>
      <path d="M36 30h88M36 58h88M36 86h88" strokeWidth="2.5" />
      <path d="M40 30v56M120 30v56" />
      <path d="M120 30l12-16h8" stroke={A} strokeWidth="2.5" />
      <rect x="50" y="40" width="26" height="18" />
      <rect x="82" y="68" width="30" height="18" />
      <circle cx="46" cy="100" r="7" />
      <circle cx="114" cy="100" r="7" />
      <path d="M46 86v7M114 86v7" />
      <path d="M20 107h120" strokeOpacity=".4" />
    </>
  ),
  custom: (
    <>
      <path d="M40 90V40h30l20 20h30v30z" />
      <circle cx="58" cy="72" r="6" stroke={A} />
      <circle cx="104" cy="76" r="4" stroke={A} />
      <path d="M40 104h80M40 100v8M120 100v8" strokeOpacity=".6" />
      <path d="M46 104l-4-2v4zM114 104l4-2v4z" fill="currentColor" strokeOpacity=".6" />
      <path d="M26 40v50M22 40h8M22 90h8" strokeOpacity=".6" />
      <path d="M70 40l6-24M76 16h40" strokeOpacity=".4" strokeDasharray="3 3" />
      <text x="80" y="13" fontSize="8" fill="currentColor" stroke="none" fontFamily="monospace">
        R 20
      </text>
    </>
  ),
}

export function ProductIllustration({
  icon,
  className,
}: {
  icon?: ProductIcon | null
  className?: string
}) {
  return (
    <svg {...illo} className={className}>
      {illustrations[icon ?? 'custom'] ?? illustrations.custom}
    </svg>
  )
}
