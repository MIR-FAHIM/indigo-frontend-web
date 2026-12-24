export function PageHeader({ title, children }) {
  return (
    <header className="bg-sky">
      <div className="wrap grid gap-x-12 gap-y-5 pt-14 pb-12 lg:grid-cols-12 lg:items-end lg:pt-24 lg:pb-16">
        <h1 className="display text-5xl text-indigo sm:text-6xl lg:col-span-7 lg:text-7xl">{title}</h1>
        {children && <div className="max-w-xl text-lg text-ink lg:col-span-5">{children}</div>}
      </div>
    </header>
  )
}
