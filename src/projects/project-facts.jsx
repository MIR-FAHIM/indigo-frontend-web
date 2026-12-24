const amount = (value, unit) => (value ? `${value.toLocaleString('en')} ${unit}` : null)

export function ProjectFacts({ project }) {
  const facts = [
    ['Type', project.type],
    ['Homes', project.floors ? `${project.floors}, one on each floor` : null],
    ['Flat size', amount(project.flat_size_sqft, 'sq ft')],
    ['Plot size', amount(project.plot_size_katha, 'katha')],
    ['Car parking', project.car_parking],
    ['Facing', project.facing],
  ].filter(([, value]) => value)

  return (
    <section className="wrap py-10 lg:py-12" aria-label="Building facts">
      <dl className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 lg:flex lg:justify-between">
        {facts.map(([name, value]) => (
          <div key={name}>
            <dt className="text-base text-muted">{name}</dt>
            <dd className="text-xl leading-snug font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
