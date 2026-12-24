import { Link } from 'react-router'
import { adminGet, adminMeta } from '../../admin/client.js'
import { StatusLabel, UndoButton } from '../../admin/flat-change.jsx'
import { summary } from '../../admin/message-words.js'
import { phoneNumbers } from '../../admin/phone.js'
import { todayInWords, when } from '../../admin/times.js'
import { useFlatChange } from '../../admin/use-flat-change.js'
import { useIsOwner } from '../../admin/use-is-owner.js'
import { FloorStack } from '../../components/floor-stack.jsx'
import { Icon } from '../../components/icon.jsx'
import { countAvailable, flatStatuses } from '../../config/project-status.js'

export const meta = adminMeta('Today')

export const clientLoader = ({ request }) => adminGet(request, '/today')

const textLink = 'font-semibold text-indigo underline underline-offset-4'

function Section({ title, children }) {
  return (
    <section className="mt-10 first:mt-0 lg:mt-14">
      <h2 className="text-2xl font-semibold">{title}</h2>
      {children}
    </section>
  )
}

function NewMessages({ count, waiting }) {
  if (count === 0) {
    return (
      <Section title="New messages">
        <p className="mt-3 text-lg text-muted">Every message has been answered.</p>
      </Section>
    )
  }
  return (
    <Section title={count === 1 ? '1 new message' : `${count} new messages`}>
      <ul className="mt-4 border-t border-line">
        {waiting.map((message) => (
          <li key={message.id} className="flex items-center gap-3 border-b border-line">
            <Link
              to={`/admin/messages?open=${message.id}`}
              className="min-w-0 flex-1 py-3.5 transition-colors hover:text-indigo"
            >
              <span className="block truncate text-lg leading-snug font-semibold">{message.name}</span>
              <span className="block truncate leading-snug">{summary(message)}</span>
              <span className="block text-base leading-snug text-muted">{when(message.sent_at)}</span>
            </Link>
            <a
              href={`tel:${phoneNumbers(message.phone).call}`}
              aria-label={`Call ${message.name}`}
              className="grid size-12 shrink-0 place-items-center rounded-sm bg-leaf text-night transition-colors hover:bg-[#abd016]"
            >
              <Icon name="phone" />
            </a>
          </li>
        ))}
      </ul>
      {count > waiting.length && (
        <Link to="/admin/messages" className={`${textLink} mt-3 inline-block py-2`}>
          See all {count}
        </Link>
      )}
    </Section>
  )
}

function ForSale({ buildings }) {
  return (
    <Section title="Flats for sale">
      <ul className="mt-4 grid grid-cols-3 gap-2">
        {buildings.map(({ slug, name, flats }) => (
          <li key={slug}>
            <Link
              to={`/admin/flats?building=${slug}`}
              className="flex h-full flex-col gap-3 rounded-sm bg-sky p-3 transition-colors hover:bg-line/60 sm:p-4"
            >
              <FloorStack flats={flats} className="h-24 w-10" />
              <span className="leading-tight">
                <span className="block font-semibold">{name.replace('Indigo ', '')}</span>
                <span className="block text-base">
                  {countAvailable(flats)} of {flats.length}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  )
}

function Changes({ changes }) {
  const { change, saving, result } = useFlatChange('today')
  if (changes.length === 0) return null
  return (
    <Section title="Last changes">
      <ul className="mt-4 border-t border-line">
        {changes.map(({ id, flat, building, from, to, by, at, can_undo: canUndo }) => (
          <li key={id} className="flex items-center justify-between gap-3 border-b border-line py-3">
            <div className="leading-snug">
              <Link
                to={`/admin/flats?building=${building.slug}&floor=${flat.floor}`}
                className="font-semibold underline-offset-4 hover:text-indigo hover:underline"
              >
                {flat.name} of {building.name}
              </Link>
              <p>
                <StatusLabel status={to} />, was {flatStatuses[from].label.toLowerCase()}
              </p>
              <p className="text-base text-muted">
                {by}. {when(at)}
              </p>
            </div>
            {canUndo && <UndoButton disabled={Boolean(saving)} onClick={() => change(flat.id, to, from)} />}
          </li>
        ))}
      </ul>
      <p role="alert" className="mt-3 font-semibold text-brick empty:hidden">
        {result?.problem}
      </p>
    </Section>
  )
}

const amount = (count, one, many) => `${count} ${count === 1 ? one : many}`

// Everything the website still marks "Sample", with the place to change it.
function Samples({ samples }) {
  const { flats, construction_progress: progress, site_photos: photos, videos, stories, buildings } = samples
  const isOwner = useIsOwner()
  // Staff can only look at these two.
  const project = (slug, part) =>
    isOwner && `/admin/project?${new URLSearchParams({ building: slug, ...(part && { part }) })}`
  const rows = [
    ...flats.map(({ slug, name }) => [`Flats of ${name}`, `/admin/flats?building=${slug}`]),
    ...progress.map(({ slug, name }) => [`Progress of ${name}`, project(slug, 'progress')]),
    ...buildings.map(({ slug, name }) => [`${name}, an invented project`, project(slug)]),
    photos > 0 && [amount(photos, 'place for a site photo', 'places for site photos'), '/admin/media'],
    videos > 0 && [amount(videos, 'place for a video', 'places for videos'), '/admin/media?show=videos'],
    stories > 0 && [amount(stories, 'news story', 'news stories'), '/admin/news'],
  ].filter(Boolean)
  if (rows.length === 0) return null

  return (
    <Section title="Still samples on the website">
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {rows.map(([text, to]) => (
          <li key={text} className="flex min-h-14 items-center justify-between gap-3 py-2">
            <span className="leading-snug">{text}</span>
            {to && (
              <Link to={to} aria-label={`Look at: ${text}`} className={`${textLink} shrink-0 py-2`}>
                Look
              </Link>
            )}
          </li>
        ))}
      </ul>
    </Section>
  )
}

export default function Today({ loaderData }) {
  const { new_messages: messages, buildings, changes, samples } = loaderData
  return (
    <>
      <h1 className="display text-4xl text-indigo lg:text-5xl">Today</h1>
      <p className="mt-2 text-lg text-muted">{todayInWords()}</p>
      <div className="mt-9 grid grid-cols-1 gap-x-16 gap-y-10 lg:mt-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <NewMessages {...messages} />
          <Changes changes={changes} />
        </div>
        <div className="lg:col-span-5">
          <ForSale buildings={buildings} />
          <Samples samples={samples} />
        </div>
      </div>
    </>
  )
}
