import { useEffect, useMemo, useState } from 'react'
import { Button } from '../components/button.jsx'
import { Choices } from '../forms/choices.jsx'
import { TextField } from '../forms/text-field.jsx'
import { dayKey } from './times.js'

export function DateField({ value, onChange }) {
  const [today] = useState(() => dayKey(new Date()))
  return <TextField label="Taken on" type="date" required max={today} value={value} onChange={onChange} />
}

export function BuildingChoice({ projects, value, onChange }) {
  return (
    <Choices
      name="project"
      legend="Building"
      options={projects.map(({ slug, name }) => ({ key: slug, label: name.replace('Indigo ', '') }))}
      value={value}
      onChange={onChange}
    />
  )
}

function Preview({ file }) {
  const url = useMemo(() => URL.createObjectURL(file), [file])
  useEffect(() => () => URL.revokeObjectURL(url), [url])
  return <img src={url} alt="" className="h-40 w-30 shrink-0 rounded-sm bg-sky object-cover" />
}

// The words for photos that were just picked. The phone knows the day each one was taken.
export function PhotoForm({ files, projects, onSend, onCancel }) {
  const [slug, setSlug] = useState(projects[0].slug)
  const [words, setWords] = useState(() =>
    files.map((file) => ({ file, title: '', taken_on: dayKey(new Date(file.lastModified)) })),
  )
  const change = (index, fields) =>
    setWords(words.map((photo, place) => (place === index ? { ...photo, ...fields } : photo)))

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        onSend(
          words.map(({ file, title, taken_on }) => ({
            file,
            path: '/media/photos',
            fields: { project: slug, title, taken_on },
          })),
        )
      }}
      className="grid gap-7 rounded-sm bg-sky/60 p-5 sm:p-7"
    >
      <BuildingChoice projects={projects} value={slug} onChange={setSlug} />
      <ul className="grid gap-6">
        {words.map(({ file, title, taken_on: day }, index) => (
          <li key={`${file.name} ${file.lastModified} ${file.size}`} className="flex gap-4 sm:gap-6">
            <Preview file={file} />
            <div className="grid min-w-0 flex-1 content-start gap-4">
              <TextField
                label="What do we see?"
                placeholder="Floor 4 slab"
                required
                maxLength={120}
                value={title}
                onChange={(text) => change(index, { title: text })}
              />
              <DateField value={day} onChange={(text) => change(index, { taken_on: text })} />
            </div>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-3">
        <Button type="submit">Put on the website</Button>
        <Button type="button" look="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  )
}
