import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { latest } from '../api/client.js'
import { getMedia, getNews } from '../api/media.js'
import { getRealProjects } from '../api/projects.js'
import { ButtonLink } from '../components/button.jsx'
import { Gallery } from '../components/gallery.jsx'
import { JumpLinks } from '../components/jump-links.jsx'
import { PageHeader } from '../components/page-header.jsx'
import { pageMeta } from '../config/meta.js'
import { site } from '../config/site.js'
import { Choices } from '../forms/choices.jsx'
import { DayToEvening } from '../media/day-to-evening.jsx'
import { NewsList } from '../media/news-list.jsx'
import { SitePhotos } from '../media/site-photos.jsx'
import { Videos } from '../media/videos.jsx'

export const meta = ({ loaderData }) =>
  pageMeta({
    title: 'Media',
    description: 'Pictures, site photos, videos and news from Indigo Landmark buildings in Uttara, Dhaka.',
    path: '/media',
    image: loaderData?.projects[0]?.cover_image,
  })

async function load() {
  const [projects, media, news] = await Promise.all([getRealProjects(), getMedia(), getNews()])
  return {
    media,
    news,
    projects: projects.map(({ slug, name, floors, address, cover_image, images }) => ({
      slug,
      name,
      floors,
      address,
      cover_image,
      images,
    })),
  }
}
export const loader = () => load()
export const clientLoader = ({ serverLoader }) => latest(load, serverLoader)
clientLoader.hydrate = true

// One picture of each building in turn, so no building fills the top of the page.
function takeTurns(lists) {
  const longest = Math.max(0, ...lists.map((list) => list.length))
  return Array.from({ length: longest }, (_, turn) => lists.map((list) => list[turn])).flat().filter(Boolean)
}

const everyBuilding = 'all'

export default function Media({ loaderData }) {
  const { projects, media, news } = loaderData
  const [building, setBuilding] = useState(everyBuilding)
  const bar = useRef(null)
  const sections = useRef(null)

  const chosen = projects.filter(({ slug }) => building === everyBuilding || slug === building)
  const place = projects.find(({ slug }) => slug === building)?.name ?? 'our buildings'
  // Adds each item's project, and leaves out the ones the visitor filtered away.
  const withProject = (items) =>
    items
      .map((item) => ({ ...item, project: projects.find(({ slug }) => slug === item.project_slug) }))
      .filter(({ project }) => (project ? chosen.includes(project) : building === everyBuilding))
  const ofKind = (kind) => withProject(media.filter((item) => item.kind === kind && item.project_slug))

  const evening = media.find(({ kind }) => kind === 'evening')
  const eveningProject = projects.find(({ slug }) => slug === evening?.project_slug)

  const groups = [
    {
      id: 'pictures',
      title: '3D pictures',
      intro: 'How the finished buildings will look. Tap one to see it full screen.',
      items: takeTurns(chosen.map(({ cover_image: cover, images }) => [cover, ...images])),
      show: (items) => <Gallery images={items} />,
    },
    {
      id: 'site-photos',
      title: 'From the site',
      intro: 'Real photos while we build, from the empty plot upwards.',
      items: ofKind('site_photo'),
      show: (items) => <SitePhotos items={items} />,
    },
    {
      id: 'videos',
      title: 'Videos',
      intro: 'Short films from our sites and finished homes.',
      items: ofKind('video'),
      show: (items) => <Videos items={items} />,
    },
    {
      id: 'news',
      title: 'News',
      intro: 'What happened, and what comes next.',
      items: withProject(news),
      show: (items) => <NewsList items={items} />,
    },
  ]

  function chooseBuilding(slug) {
    // A shorter list would move the page under the reader, so go to the start of their section.
    const edge = bar.current.getBoundingClientRect().bottom
    const reading = [...sections.current.children].findLast((section) => section.getBoundingClientRect().top < edge + 2)
    const update = () => {
      flushSync(() => setBuilding(slug))
      if (reading) window.scrollBy({ top: reading.getBoundingClientRect().top - edge, behavior: 'instant' })
    }
    const isCalm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!document.startViewTransition || isCalm) return update()
    // A quick second choice skips the first animation, which is fine.
    document.startViewTransition(update).ready.catch(() => {})
  }

  return (
    <>
      <PageHeader title="Pictures, videos and news">
        <JumpLinks links={groups.map(({ id, title, items }) => ({ id, label: title, count: items.length }))} />
      </PageHeader>
      {evening && eveningProject && <DayToEvening item={evening} project={eveningProject} />}

      <div
        ref={bar}
        className="sticky top-18 z-10 border-b border-line bg-white py-3 [view-transition-name:building-filter] lg:top-20"
      >
        <div className="wrap">
          <Choices
            name="building"
            legend="Show media of"
            options={[
              { key: everyBuilding, label: 'All' },
              ...projects.map(({ slug, name }) => ({ key: slug, label: name.replace('Indigo ', '') })),
            ]}
            value={building}
            onChange={chooseBuilding}
            inOneLine
          />
        </div>
      </div>

      <div ref={sections} className="wrap pb-16 lg:pb-24">
        {groups.map(({ id, title, intro, items, show }) => (
          <section key={id} id={id} className="scroll-mt-18 pt-14 lg:pt-20">
            <h2 className="display text-4xl text-indigo lg:text-5xl">{title}</h2>
            <p className="mt-2 mb-8 text-lg text-muted">
              {items.length > 0 ? intro : `Nothing here for ${place} yet.`}
            </p>
            {items.length > 0 && show(items)}
          </section>
        ))}
        <ButtonLink href={site.facebook} look="outline" className="mt-12">
          Follow us on Facebook
        </ButtonLink>
      </div>
    </>
  )
}
