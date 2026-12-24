const shapes = {
  arrow: <path d="M4 12h15M13 6l6 6-6 6" />,
  back: <path d="M20 12H5M11 6l-6 6 6 6" />,
  up: <path d="M12 19V5M6 11l6-6 6 6" />,
  down: <path d="M12 5v14M6 13l6 6 6-6" />,
  phone: (
    <path d="M6.5 3.5h3l1.6 4.2-2.1 1.6a12 12 0 0 0 5.7 5.7l1.6-2.1 4.2 1.6v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.700a2 2 0 0 1 2-2.200Z" />
  ),
  chat: <path d="M4 20.500l1.300-4.200A8.500 8.500 0 1 1 8.300 19.200ZM9 10.500h6.500M9 13.500h4" />,
  play: <path d="M8 5.500v13l10.500-6.500Z" />,
  menu: <path d="M3 7h18M3 12h18M3 17h18" />,
  today: <path d="M4 6.500h16v13.500H4ZM4 11h16M8.500 3.500v5M15.500 3.500v5" />,
  floors: <path d="M6 4h12v16H6ZM6 9.300h12M6 14.600h12M3 20h18" />,
  building: <path d="M5 20V8.500L12 4l7 4.500V20M3 20h18M10 20v-5h4v5M9 11h.010M15 11h.010" />,
  picture: <path d="M3.500 5h17v14h-17ZM3.500 16l5-5 4 4 3-3 5 5M15.500 8.700h.010" />,
  minus: <path d="M5 12h14" />,
  plus: <path d="M12 5v14M5 12h14" />,
  person: <path d="M12 11.500a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.500 20.500c.600-4 3.700-6 7.500-6s6.900 2 7.500 6" />,
  undo: <path d="M8.500 5L4 9.500 8.500 14M4.500 9.500H14a5.500 5.500 0 0 1 0 11h-3.500" />,
  turnLeft: <path d="M4 4.500v5.500h5.500M4.300 10a8.300 8.300 0 1 1-.300 4" />,
  turnRight: <path d="M20 4.500v5.500h-5.500M19.700 10a8.300 8.300 0 1 0 .300 4" />,
  close: <path d="M5 5l14 14M19 5L5 19" />,
}

export function Icon({ name, className = 'size-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {shapes[name]}
    </svg>
  )
}
