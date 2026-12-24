import { site } from '../config/site.js'

// Pins for <UttaraMap>.
export const officePoint = {
  id: 'office',
  label: 'Our office',
  lat: site.address.lat,
  lng: site.address.lng,
  office: true,
}

export const projectPoint = ({ slug, name, address }) => ({
  id: slug,
  label: name.replace('Indigo ', ''),
  lat: address.lat,
  lng: address.lng,
})
