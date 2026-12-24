import { ButtonLink } from '../components/button.jsx'
import { PageHeader } from '../components/page-header.jsx'
import { longDate } from '../config/dates.js'
import { pageMeta } from '../config/meta.js'
import { site, whatsappLink } from '../config/site.js'

// Everything here has to stay true. If a form asks for more, or the site starts to use a cookie,
// a visitor counter or another service, change the text and this date.
const changedOn = '2026-12-24'

export const meta = () =>
  pageMeta({
    title: 'Privacy',
    description: `What ${site.name} does with the name and phone number you send us, and how to have them deleted.`,
    path: '/privacy',
  })

function Part({ title, children }) {
  return (
    <section className="grid gap-x-16 gap-y-3 border-t border-line py-9 lg:grid-cols-12 lg:py-12">
      <h2 className="display text-3xl text-indigo lg:col-span-4">{title}</h2>
      <div className="grid max-w-2xl gap-4 text-lg leading-relaxed lg:col-span-8">{children}</div>
    </section>
  )
}

export default function Privacy() {
  const [phone] = site.phones
  return (
    <>
      <PageHeader title="What we do with your details">
        <p>We only have your name and phone number if you send them to us. Here is what happens to them.</p>
      </PageHeader>

      <div className="wrap pt-6 pb-10 lg:pt-12 lg:pb-16">
        <div className="[&>:first-child]:border-t-0">
          <Part title="When you write to us">
            <p>
              The forms on the Contact and Land Wanted pages send us your name, your phone number and what you write. That
              can be the building you like, a day for a visit, or the size and place of your land.
            </p>
            <p>
              We save a copy when you press “Send on WhatsApp”, even if you do not send the message in WhatsApp
              afterwards.
            </p>
          </Part>
          <Part title="What we use it for">
            <p>To answer you, call you back and arrange a visit. We do not use it for anything else.</p>
          </Part>
          <Part title="Who sees it">
            <p>
              The people at {site.name} who answer messages. They need a password to see the list, and it is kept on the
              server of our web hosting company.
            </p>
            <p>We do not sell your details, and we do not pass them on to anybody else.</p>
            <p>What you send in WhatsApp also goes through WhatsApp, which has its own privacy rules.</p>
          </Part>
          <Part title="How long we keep it">
            <p>Until we delete it. You can ask us to do that at any time.</p>
          </Part>
          <Part title="When you only look around">
            <p>You do not need to tell us who you are. We set no cookies, and there are no adverts or visitor counters.</p>
            <p>
              Like almost every website, our server notes each visit: the time, the page, and the internet address of your
              phone or computer. This helps to keep the website safe and working.
            </p>
            <p>
              Videos come from YouTube, which only hears from you when you press play. Google Maps, Facebook and WhatsApp
              only open when you press a link to them.
            </p>
          </Part>
        </div>
      </div>

      <section className="bg-sky">
        <div className="wrap grid gap-x-16 gap-y-5 py-14 lg:grid-cols-12 lg:py-20">
          <h2 className="display text-4xl text-indigo lg:col-span-4">See it or have it deleted</h2>
          <div className="max-w-2xl lg:col-span-8">
            <p className="text-lg leading-relaxed">
              Call us, or write from the phone number you gave us, so we know it is you. We tell you what we have, and
              delete it if you want.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={`tel:${phone.number}`} icon="phone">
                Call {phone.display}
              </ButtonLink>
              <ButtonLink
                href={whatsappLink('Hello, I wrote to you on your website. Please delete my message and my number.')}
                look="leaf"
                icon="chat"
              >
                Ask on WhatsApp
              </ButtonLink>
            </div>
            <p className="mt-8 text-muted">
              {site.legalName}, {site.address.lines.join(', ')}. Last changed on {longDate(changedOn)}.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
