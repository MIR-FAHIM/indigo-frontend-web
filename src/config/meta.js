import { site } from './site.js'

const absolute = (path) => new URL(path, site.url).href

// Title, description and share-preview tags for one page. `image` is an image object from the API.
// `hidden` keeps the page out of Google. Laravel writes the same tags for the page of one project
// or story: resources/views/page-head.blade.php.
export function pageMeta({ title, description, path, image, type = 'website', hidden = false }) {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.legalName} | Apartments in Uttara, Dhaka`
  return [
    { title: fullTitle },
    { name: 'description', content: description },
    { tagName: 'link', rel: 'canonical', href: absolute(path) },
    ...(hidden ? [{ name: 'robots', content: 'noindex' }] : []),
    { property: 'og:type', content: type },
    { property: 'og:site_name', content: site.name },
    { property: 'og:title', content: fullTitle },
    { property: 'og:description', content: description },
    { property: 'og:url', content: absolute(path) },
    { property: 'og:image', content: absolute(image?.share ?? '/images/share.jpg') },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: image?.alt ?? site.name },
    { name: 'twitter:card', content: 'summary_large_image' },
  ]
}

// Tells Google who the company is. It can show this beside the search results.
export const companyFacts = {
  'script:ld+json': {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    '@id': absolute('/#company'),
    name: site.legalName,
    alternateName: site.name,
    url: absolute('/'),
    logo: absolute('/icon-512.png'),
    image: absolute('/images/share.jpg'),
    foundingDate: String(site.established),
    telephone: site.phones[0].number,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${site.address.lines[0]}, Sector 13, Uttara`,
      addressLocality: 'Dhaka',
      postalCode: '1230',
      addressCountry: 'BD',
    },
    areaServed: 'Uttara, Dhaka',
    sameAs: [site.facebook],
  },
}
