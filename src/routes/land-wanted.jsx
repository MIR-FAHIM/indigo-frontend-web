import { latest } from '../api/client.js'
import { getRealProjects } from '../api/projects.js'
import { ButtonLink } from '../components/button.jsx'
import { SampleTag } from '../components/notes.jsx'
import { PageHeader } from '../components/page-header.jsx'
import { plotSizes } from '../config/land-options.js'
import { pageMeta } from '../config/meta.js'
import { site } from '../config/site.js'
import { LandForm } from '../forms/land-form.jsx'
import { OtherProjects } from '../projects/other-projects.jsx'

export const meta = () =>
  pageMeta({
    title: 'Land Wanted',
    description: 'Do you own a plot in Uttara or nearby? Talk to Indigo Landmark about building on it together.',
    path: '/land-wanted',
  })

async function load() {
  const projects = await getRealProjects()
  return { projects: projects.filter((project) => project.cover_image && project.plot_size_katha), katha: null }
}
export const loader = () => load()

// Home links here with the size set on its slider, as in /land-wanted?katha=5.
export async function clientLoader({ request, serverLoader }) {
  const katha = Number(new URL(request.url).searchParams.get('katha'))
  const isOnSlider = katha >= plotSizes.min && katha <= plotSizes.max && katha % plotSizes.step === 0
  return { ...(await latest(load, serverLoader)), katha: isOnSlider ? katha : null }
}
clientLoader.hydrate = true

// SAMPLE: the owner still has to confirm these steps.
const steps = [
  ['You send your plot', 'The form above goes to our WhatsApp, with everything we need for a first look.'],
  ['We call you', 'We ask about the papers, the road and what you would like for yourself in the building.'],
  ['We visit together', 'We stand on the plot with you and look at the light, the road and the neighbours.'],
  ['We bring an offer', 'You get a first drawing and our terms on paper, to read with your family.'],
]

export default function LandWanted({ loaderData }) {
  const { projects, katha } = loaderData
  const [phone] = site.phones
  return (
    <>
      <PageHeader title="Do you own land in Uttara?">
        <p>We are looking for plots to build on with their owners. Tell us about yours and we will call you.</p>
        <ButtonLink href={`tel:${phone.number}`} look="outline" icon="phone" className="mt-6">
          Call {phone.display}
        </ButtonLink>
      </PageHeader>
      <LandForm startingKatha={katha} />
      <section className="bg-leaf text-night">
        <div className="wrap py-16 lg:py-24">
          <h2 className="display text-4xl lg:text-5xl">What happens next</h2>
          <SampleTag tone="leaf" className="mt-4">
            Sample steps
          </SampleTag>
          <ol className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([title, text], index) => (
              <li key={title} className="border-t-2 border-night pt-4">
                <span className="display block text-5xl" aria-hidden="true">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-2xl leading-tight font-semibold">{title}</h3>
                <p className="mt-2 text-lg leading-normal">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <OtherProjects
        projects={projects}
        title="What a plot can become"
        describe={({ floors, plot_size_katha: size }) => `${floors} homes on ${size} katha`}
      />
    </>
  )
}
