import { mapHeight, mapWidth, metroStations, toMap } from '../config/uttara-map.js'

const place = (point) => {
  const { x, y } = toMap(point)
  return { left: `${x * 100}%`, top: `${y * 100}%` }
}

// A pin shaped like the building in the logo.
function Pin({ point, active, office }) {
  return (
    <div className="absolute -translate-x-1/2 -translate-y-full" style={{ ...place(point), zIndex: active ? 2 : 1 }}>
      <svg
        viewBox="0 0 30 44"
        aria-hidden="true"
        className={`w-7 origin-bottom transition-transform duration-300 ease-settle sm:w-8 ${active ? 'scale-140' : ''}`}
      >
        <path
          d="M15 1 28 15V35H19L15 43 11 35H2V15Z"
          stroke="#fff"
          strokeWidth="2"
          strokeLinejoin="round"
          className={office ? 'fill-leaf' : 'fill-indigo'}
        />
        <path d="M13 14H17V28H13Z" className={office ? 'fill-night' : 'fill-white'} />
      </svg>
      <span
        className={`absolute top-1 left-full ml-1 rounded-sm px-1.5 pt-1 pb-0.5 text-sm leading-none font-semibold whitespace-nowrap transition-colors sm:text-base sm:leading-none ${active ? 'bg-indigo text-white' : 'bg-white text-ink'}`}
      >
        {point.label}
      </span>
    </div>
  )
}

// `points` is a list of { id, label, lat, lng, office? }.
export function UttaraMap({ points, activeId }) {
  return (
    <figure>
      <div className="relative overflow-hidden" style={{ aspectRatio: `${mapWidth} / ${mapHeight}` }}>
        <img
          src="/images/uttara-map.svg"
          alt="Map of Uttara, Dhaka, showing our office, our buildings and the metro line"
          width={mapWidth}
          height={mapHeight}
          loading="lazy"
          className="size-full"
        />
        {metroStations.map((station) => (
          <div key={station.name} className="absolute" style={place(station)}>
            <span className="block size-3.5 -translate-1/2 rounded-full border-3 border-indigo bg-white" />
            <span
              className={`absolute right-full mr-3 hidden pt-1 text-sm leading-none font-medium whitespace-nowrap text-indigo-dark sm:block ${station.labelAbove ? 'bottom-full mb-3' : 'top-0 -translate-y-1/2'}`}
            >
              {station.name}
            </span>
          </div>
        ))}
        {points.map((point) => (
          <Pin key={point.id} point={point} active={point.id === activeId} office={point.office} />
        ))}
      </div>
      <figcaption className="mt-3 flex px-5 sm:px-0 flex-wrap items-center justify-between gap-x-6 gap-y-1 text-base text-muted">
        <span className="flex items-center gap-2">
          <span className="-mt-1 size-3 rounded-full border-3 border-indigo bg-white" aria-hidden="true" />
          Metro station
        </span>
        <span>
          Map data ©{' '}
          <a
            href="https://www.openstreetmap.org/copyright"
            target="_blank"
            rel="noreferrer"
            className="inline-block py-1 underline underline-offset-2 hover:text-indigo"
          >
            OpenStreetMap
          </a>
        </span>
      </figcaption>
    </figure>
  )
}
