// The haze of the city behind the building: [width, height] of each block, in percent.
const city = [
  [7, 34], [5, 52], [8, 41], [4, 63], [9, 47], [6, 30], [7, 58], [5, 44],
  [8, 36], [6, 55], [9, 39], [4, 61], [7, 46], [6, 33], [9, 50],
]

const fade = 'absolute inset-0 transition-opacity duration-500'

// The sky over the whole opening. `across` is how far the sun is on its way from sunrise (0) to
// sunset (1). The sun stays away from the words: right of them on a computer, below them on a phone.
export function Sky({ light, across, children }) {
  const isUp = across > -0.05 && across < 1.05
  const climb = Math.sin(Math.PI * Math.min(1.05, Math.max(-0.05, across)))
  return (
    <div className="absolute inset-0 overflow-hidden bg-night" aria-hidden="true">
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#0c1136_0%,#151b45_45%,#2c3682_100%)]" />
      <div className={`${fade} stars`} style={{ opacity: light.night }} />
      <div
        className={`${fade} bg-[linear-gradient(to_bottom,#24378f_0%,#304ba8_45%,#3f5db9_68%,#7a9be0_88%,#b9cdf4_100%)]`}
        style={{ opacity: light.day }}
      />
      <div
        className={`${fade} bg-[linear-gradient(to_bottom,#272c78_0%,#423d8c_45%,#7d4f8d_68%,#c97a80_84%,#f0a274_96%)]`}
        style={{ opacity: light.glow }}
      />
      {/* The sun rides on a sheet as large as the sky. Moving the sheet costs nothing; moving the sun itself would
          count as a jump of the page. */}
      <div
        className="absolute inset-0 transition-[transform,opacity] duration-500 [--climb:38%] lg:[--climb:72%]"
        style={{
          transform: `translate(${54 + across * 42}%, calc(88% - var(--climb) * ${climb}))`,
          opacity: isUp ? 1 : 0,
        }}
      >
        <div className="absolute size-20 -translate-1/2 rounded-full bg-lamp shadow-[0_0_5rem_2.5rem_rgb(246_233_174/0.45),0_0_14rem_7rem_rgb(246_233_174/0.22)] lg:size-24" />
      </div>
      <div className="absolute inset-x-0 bottom-[5.5%] flex h-3/5 items-end opacity-10 [mask-image:linear-gradient(to_right,transparent,#000_60%)]">
        {city.map(([width, height], index) => (
          <span key={index} className="shrink-0 bg-white" style={{ width: `${width}%`, height: `${height}%` }} />
        ))}
      </div>
      {children}
    </div>
  )
}
