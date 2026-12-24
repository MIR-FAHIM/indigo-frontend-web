// A building cut open: rooms on the left, the front on the right. Each part belongs to one
// service from src/config/company.js, and the active one is drawn in leaf green.
const ground = 400
const left = 110
const right = 290
const middle = 200
const floorTops = [102, 164, 226, 288] // floor 4 down to floor 1; the ground floor starts at 350
const levels = [...floorTops, 350]

const tree = (x, y, r) => (
  <g key={x}>
    <path d={`M${x} ${y}v${-r * 1.6}`} />
    <circle cx={x} cy={y - r * 2} r={r} fill="currentColor" fillOpacity="0.45" />
  </g>
)

const parts = {
  site: (
    <>
      <path d="M22 300A190 190 0 0 1 378 300" strokeDasharray="5 6" />
      <circle cx="330" cy="215" r="13" fill="currentColor" />
      <path d={`M14 ${ground}H386`} strokeWidth="3" />
      <path d={`M74 ${ground}v-26M326 ${ground}v-26M74 ${ground - 26}l13 5l-13 5M326 ${ground - 26}l13 5l-13 5`} />
      <path d="M74 446H326M74 440v12M110 440v12M290 440v12M326 440v12" />
    </>
  ),
  structure: (
    <g fill="currentColor" stroke="none">
      {[left, middle, right].map((x) => (
        <g key={x}>
          <rect x={x - 4} y="102" width="8" height="298" />
          <path d={`M${x - 15} ${ground + 4}h30v8h-30Z`} />
          <rect x={x - 11} y={ground + 12} width="4" height="22" />
          <rect x={x + 7} y={ground + 12} width="4" height="22" />
        </g>
      ))}
      {levels.map((y) => (
        <rect key={y} x={left - 4} y={y - 3} width={right - left + 8} height="6" />
      ))}
    </g>
  ),
  architecture: (
    <>
      <path d={`M${left} 98V58H${right}V98M${left + 10} 98V68H${right - 10}V98`} />
      {floorTops.map((y) => (
        <g key={y}>
          <path d={`M212 ${y + 12}h26v42h-26ZM225 ${y + 12}v42`} fill="currentColor" fillOpacity="0.2" />
          <path d={`M248 ${y + 12}h30v24h-30Z`} fill="currentColor" fillOpacity="0.2" />
          <path d={`M${right} ${y + 40}h22v16M${right + 7} ${y + 40}v16M${right + 14} ${y + 40}v16M${right} ${y + 57}h24`} />
        </g>
      ))}
      <path d="M216 400v-34h58v34M226 366v34M236 366v34M246 366v34M256 366v34M266 366v34" />
    </>
  ),
  construction: (
    <>
      <path d="M44 400V34M56 400V34M44 34l6-16l6 16M20 34H214M50 18L20 34M50 18L200 34" />
      <path d={`M44 400${Array.from({ length: 15 }, (_, index) => `L${index % 2 ? 44 : 56} ${376 - index * 24}`).join('')}`} />
      <path d="M176 34v20M164 66l12-12l12 12" />
      <path d="M156 66h40v7h-40Z" fill="currentColor" />
      <path d="M18 34v14h12v-14" fill="currentColor" />
    </>
  ),
  interior: (
    <>
      {/* Desk and shelf */}
      <path d="M124 158v-18h34v18M168 158v-40h20v40M168 131h20M168 145h20M134 140v-9h12v9" />
      {/* Bed under a lamp */}
      <path d="M122 220v-22M122 212h62v8M126 212v-7h16v7M186 220v-20h8v20M190 200v-6l-5-7h10l-5 7" />
      {/* Table for the family */}
      <path d="M156 167v16M146 190l5-7h10l5 7ZM132 262h50M138 262v20M176 262v20M124 282v-28M124 270h9v12M190 282v-28M190 270h-9v12" />
      <path d="M156 229v12M147 248l5-7h9l5 7Z" />
      {/* Sofa */}
      <path d="M122 344v-20h8v8h36v-8h8v20ZM130 332v-14h36v14M184 344v-32M177 312l3-9h8l3 9Z" />
    </>
  ),
  landscape: (
    <>
      {tree(140, 98, 9)}
      {tree(166, 98, 6)}
      {tree(252, 98, 7)}
      {floorTops.map((y) => (
        <g key={y} fill="currentColor" stroke="none">
          <circle cx={right + 5} cy={y + 37} r="5" />
          <circle cx={right + 13} cy={y + 35} r="6" />
          <circle cx={right + 21} cy={y + 39} r="5" />
          <circle cx={right + 23} cy={y + 47} r="3.5" />
        </g>
      ))}
      {tree(358, 400, 14)}
      {tree(90, 400, 9)}
    </>
  ),
}

export function ServiceDrawing({ active, label, className = '' }) {
  // The active part is drawn last, so nothing covers it.
  const order = Object.keys(parts).sort((a, b) => (a === active) - (b === active))
  return (
    <svg
      viewBox="0 0 400 460"
      role="img"
      aria-label={label}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`max-w-full ${className}`}
    >
      {order.map((key) => (
        <g key={key} className={`transition-colors duration-300 ${key === active ? 'text-leaf' : 'text-mist/35'}`}>
          {parts[key]}
        </g>
      ))}
    </svg>
  )
}
