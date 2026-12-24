import { Outlet, useRouteLoaderData } from 'react-router'
import { latest } from '../api/client.js'
import { getRealProjects } from '../api/projects.js'
import { SiteFrame } from '../layout/site-frame.jsx'

// The buildings in the footer.
async function load() {
  const projects = await getRealProjects()
  return { projects: projects.map(({ slug, name }) => ({ slug, name })) }
}
export const loader = () => load()
export const clientLoader = ({ serverLoader }) => latest(load, serverLoader)
clientLoader.hydrate = true
export const shouldRevalidate = () => false

export default function Site({ loaderData }) {
  return (
    <SiteFrame year={useRouteLoaderData('root')?.year} projects={loaderData.projects}>
      <Outlet />
    </SiteFrame>
  )
}
