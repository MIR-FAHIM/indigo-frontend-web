import { Link, replace, useSearchParams } from 'react-router'
import { adminGet, adminMeta, adminSave } from '../../admin/client.js'
import { MessageDetail } from '../../admin/message-detail.jsx'
import { messageStatuses, summary } from '../../admin/message-words.js'
import { when } from '../../admin/times.js'

export const meta = adminMeta('Messages')

// The address holds the whole state: ?show=called&before=57&open=61
const filters = [...messageStatuses, { key: 'all', label: 'All' }]

function readAddress(params) {
  const number = (key) => params.get(key)?.match(/^\d{1,15}$/)?.[0]
  const show = filters.some(({ key }) => key === params.get('show')) ? params.get('show') : 'new'
  return { show, before: number('before'), open: number('open') }
}

function toAddress({ show, before, open }) {
  const known = Object.entries({ show: show === 'new' ? undefined : show, before, open }).filter(([, value]) => value)
  return `/admin/messages${known.length ? `?${new URLSearchParams(known)}` : ''}`
}

export async function clientLoader({ request }) {
  const { show, before, open } = readAddress(new URL(request.url).searchParams)
  const query = new URLSearchParams({ ...(show !== 'all' && { status: show }), ...(before && { before }) })
  const [list, message] = await Promise.all([
    adminGet(request, `/messages?${query}`),
    open ? adminGet(request, `/messages/${open}`) : null,
  ])
  return { ...list, message }
}

export async function clientAction({ request }) {
  const { id, backTo, ...change } = await request.json()
  if (request.method === 'DELETE') {
    const answer = await adminSave('DELETE', `/messages/${id}`)
    return answer.problem === null ? replace(backTo) : answer
  }
  return adminSave('PATCH', `/messages/${id}`, change)
}

const empty = {
  new: 'No new messages.',
  called: 'Nobody is waiting after a call.',
  done: 'Nothing is marked as done yet.',
  all: 'Messages from the Land Wanted and Contact forms will come here.',
}

function Filters({ show, counts }) {
  const total = { ...counts, all: counts.new + counts.called + counts.done }
  return (
    <nav aria-label="Show">
      <ul className="grid grid-cols-4 gap-1.5 sm:flex sm:gap-2">
        {filters.map(({ key, label }) => (
          <li key={key}>
            <Link
              to={toAddress({ show: key })}
              aria-current={key === show ? 'true' : undefined}
              className="flex min-h-12 items-center justify-center gap-1.5 rounded-sm border border-muted/50 px-1 pt-0.5 font-semibold transition-colors hover:border-indigo aria-[current]:border-indigo aria-[current]:bg-indigo aria-[current]:text-white sm:px-4"
            >
              {label}
              <span className="font-normal">{total[key]}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function MessageList({ messages, older, address }) {
  const { show, before, open } = address
  return (
    <>
      <ul className="mt-5 border-t border-line">
        {messages.map((message) => (
          <li key={message.id} className="border-b border-line">
            <Link
              to={toAddress({ ...address, open: message.id })}
              aria-current={String(message.id) === open ? 'true' : undefined}
              className="block border-l-4 border-transparent py-3.5 pl-3 transition-colors hover:bg-sky aria-[current]:border-l-leaf aria-[current]:bg-sky"
            >
              <span className="flex items-baseline justify-between gap-3">
                <span className="truncate text-lg leading-snug font-semibold">{message.name}</span>
                {show === 'all' && (
                  <span className="shrink-0 pr-2 text-base text-muted">
                    {messageStatuses.find(({ key }) => key === message.status).label}
                  </span>
                )}
              </span>
              <span className="block truncate leading-snug">{summary(message)}</span>
              {message.note && <span className="block truncate leading-snug text-muted">Note: {message.note}</span>}
              <span className="block text-base leading-snug text-muted">{when(message.sent_at)}</span>
            </Link>
          </li>
        ))}
      </ul>
      {messages.length === 0 && <p className="mt-5 text-lg text-muted">{empty[show]}</p>}
      <p className="mt-4 flex gap-6 font-semibold text-indigo">
        {before && (
          <Link to={toAddress({ show })} className="py-2 underline underline-offset-4">
            Newest
          </Link>
        )}
        {older && (
          <Link to={toAddress({ show, before: older })} className="py-2 underline underline-offset-4">
            Older messages
          </Link>
        )}
      </p>
    </>
  )
}

export default function Messages({ loaderData }) {
  const [params] = useSearchParams()
  const address = readAddress(params)
  const { messages, older, counts, message } = loaderData
  const { open } = address
  const backTo = toAddress({ ...address, open: undefined })

  return (
    <div className="grid grid-cols-1 gap-x-14 lg:grid-cols-12">
      <div className={`lg:col-span-5 lg:block ${open ? 'hidden' : ''}`}>
        <h1 className="display text-4xl text-indigo lg:text-5xl">Messages</h1>
        <div className="mt-5 lg:mt-8">
          <Filters show={address.show} counts={counts} />
        </div>
        <MessageList messages={messages} older={older} address={address} />
      </div>
      <div className={`lg:col-span-7 lg:block lg:border-l lg:border-line lg:pl-14 ${open ? '' : 'hidden'}`}>
        <div className="lg:sticky lg:top-32">
          {message && <MessageDetail key={message.id} message={message} backTo={backTo} />}
          {!message && open && (
            <p className="text-lg">
              This message is not there any more.
              <Link to={backTo} className="block py-3 font-semibold text-indigo underline underline-offset-4">
                See all messages
              </Link>
            </p>
          )}
          {!open && messages.length > 0 && <p className="text-lg text-muted">Pick a message to read it here.</p>}
        </div>
      </div>
    </div>
  )
}
