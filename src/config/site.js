// Company facts used across the site. Change them here only.
export const site = {
  name: 'Indigo Landmark',
  legalName: 'Indigo Landmark Limited',
  established: 2019,
  url: import.meta.env.VITE_SITE_URL || 'https://indigolandmark.com',
  address: {
    lines: ['House 17, 2nd Floor, Road 14', 'Sector 13, Uttara', 'Dhaka 1230'],
    lat: 23.8738,
    lng: 90.3873,
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=House+17%2C+Road+14%2C+Sector+13%2C+Uttara%2C+Dhaka+1230',
  },
  phones: [
    { number: '+8801945004001', display: '01945 004001' },
    { number: '+8801945004002', display: '01945 004002' },
    { number: '+8801777408458', display: '01777 408458' },
  ],
  whatsapp: '8801945004002',
  // The old site prints "info@iindigolandmark.com" (double i). That domain does
  // not exist, so the correct spelling is used. TO CONFIRM: the mailbox is live.
  email: 'info@indigolandmark.com',
  // Only Friday is off, as the owner said. TO CONFIRM: 9 am to 5 pm, carried over from the old site.
  // `days` counts from Sunday as 0; `opens` and `closes` are hours of the day in Dhaka.
  hours: { text: 'Saturday to Thursday, 9 am to 5 pm', days: [0, 1, 2, 3, 4, 6], opens: 9, closes: 17 },
  facebook: 'https://www.facebook.com/indigolandmark/',
}

export const navigation = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/land-wanted', label: 'Land Wanted' },
  { to: '/media', label: 'Media' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export function whatsappLink(message) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
}
