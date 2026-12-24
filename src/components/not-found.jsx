import { ButtonLink } from './button.jsx'
import { PageHeader } from './page-header.jsx'

export function NotFound() {
  return (
    <PageHeader title="No building at this address">
      <title>Page not found | Indigo Landmark</title>
      <meta name="robots" content="noindex" />
      <p>The page you asked for has moved or never existed. You can still see every project we have.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <ButtonLink to="/projects">See projects</ButtonLink>
        <ButtonLink to="/" look="outline">
          Go to the home page
        </ButtonLink>
      </div>
    </PageHeader>
  )
}
