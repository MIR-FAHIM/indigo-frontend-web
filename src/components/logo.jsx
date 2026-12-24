import { useId } from 'react'
import { markPaths, wordPaths } from './logo-paths.js'

const layouts = {
  // The original arrangement: building above the name.
  stacked: { viewBox: '104 98 604 566', word: undefined },
  // Building beside the name, for the header.
  inline: { viewBox: '112 98 1432 325', word: 'translate(595 -475) scale(1.34)' },
}

export function Logo({ layout = 'inline', tone = 'light', className }) {
  const id = useId()
  const { viewBox, word } = layouts[layout]
  const building = tone === 'night' ? '#ffffff' : '#38449c'

  return (
    <svg viewBox={viewBox} className={className} role="img" aria-label="Indigo Landmark" fillRule="evenodd">
      <defs>
        <linearGradient id={`${id}-leaf`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="255" y2="419">
          <stop stopColor="#6fa51c" />
          <stop offset="1" stopColor="#a4c800" />
        </linearGradient>
        <linearGradient id={`${id}-word`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="584" y2="660">
          <stop stopColor={tone === 'night' ? '#8fbf10' : '#5a9c00'} />
          <stop offset="1" stopColor="#a4c800" />
        </linearGradient>
      </defs>
      <path d={markPaths.building} fill={building} />
      <path d={markPaths.leafLeft + markPaths.leafRight} fill={`url(#${id}-leaf)`} />
      <g transform={word}>
        <path d={wordPaths.indigo} fill={building} />
        <path d={wordPaths.landmark} fill={`url(#${id}-word)`} />
      </g>
    </svg>
  )
}
