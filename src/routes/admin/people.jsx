import { Accounts } from '../../admin/accounts.jsx'
import { adminGet, adminMeta, saveForm } from '../../admin/client.js'
import { DirectorsForm } from '../../admin/directors-form.jsx'

export const meta = adminMeta('People')

// Null for staff.
export const clientLoader = async ({ request }) => ({ people: await adminGet(request, '/people') })

export async function clientAction({ request }) {
  const { method, path, body } = await request.json()
  return saveForm(method, path, body)
}

function Section({ title, intro, children }) {
  return (
    <section className="mt-10 lg:mt-14">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <p className="mt-1 mb-6 text-lg text-muted">{intro}</p>
      {children}
    </section>
  )
}

export default function People({ loaderData: { people } }) {
  return (
    <div className="max-w-3xl">
      <h1 className="display text-4xl text-indigo lg:text-5xl">People</h1>
      {people ? (
        <>
          <Section
            title="Who can sign in"
            intro="Staff change flats, pictures, photos, videos and news, and answer messages. An owner can do everything."
          >
            <Accounts accounts={people.accounts} />
          </Section>
          <Section title="Directors" intro="They are on the About page, in this order.">
            <DirectorsForm directors={people.directors} />
          </Section>
        </>
      ) : (
        <p className="mt-4 text-lg">Only the owner can see this.</p>
      )}
    </div>
  )
}
