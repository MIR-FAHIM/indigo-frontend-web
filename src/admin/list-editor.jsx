import { useRef, useState } from 'react'
import { Button } from '../components/button.jsx'
import { Icon } from '../components/icon.jsx'
import { withKeys } from './list-keys.js'

function RowButton({ icon, label, disabled, onClick }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid size-11 place-items-center rounded-sm text-indigo transition-colors enabled:hover:bg-sky disabled:opacity-30"
    >
      <Icon name={icon} />
    </button>
  )
}

// Add, change, sort and remove the items of a list. `children` draws the fields of one item:
// (item, change) => ... `noun` is what one item is called, such as "milestone".
export function ListEditor({ items, onChange, blank, noun, max = 30, empty, children }) {
  const [removed, setRemoved] = useState(null)
  const list = useRef(null)

  const change = (index) => (fields) =>
    onChange(items.map((item, place) => (place === index ? { ...item, ...fields } : item)))

  function move(index, step) {
    const next = [...items]
    next.splice(index + step, 0, ...next.splice(index, 1))
    onChange(next)
  }

  function remove(index) {
    setRemoved({ item: items[index], index })
    onChange(items.filter((_, place) => place !== index))
  }

  function putBack() {
    onChange(items.toSpliced(removed.index, 0, removed.item))
    setRemoved(null)
  }

  function add() {
    onChange([...items, ...withKeys([blank])])
    requestAnimationFrame(() => list.current.lastElementChild?.querySelector('input, textarea')?.focus())
  }

  return (
    <div>
      <ol ref={list} className="grid gap-5">
        {items.map((item, index) => (
          <li key={item.key} className="rounded-sm border border-line">
            <div className="flex items-center justify-between border-b border-line bg-sky/60 pr-1 pl-4">
              <p className="pt-0.5 font-semibold text-indigo first-letter:uppercase">
                {noun} {index + 1}
              </p>
              <div className="flex">
                <RowButton icon="up" label={`Move ${noun} ${index + 1} up`} disabled={index === 0} onClick={() => move(index, -1)} />
                <RowButton
                  icon="down"
                  label={`Move ${noun} ${index + 1} down`}
                  disabled={index === items.length - 1}
                  onClick={() => move(index, 1)}
                />
                <RowButton icon="close" label={`Remove ${noun} ${index + 1}`} onClick={() => remove(index)} />
              </div>
            </div>
            <div className="grid gap-5 p-4 pb-5">{children(item, change(index))}</div>
          </li>
        ))}
      </ol>
      {items.length === 0 && <p className="text-lg text-muted">{empty}</p>}
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
        {items.length < max && (
          <Button type="button" look="outline" icon="plus" onClick={add}>
            Add a {noun}
          </Button>
        )}
        {removed && (
          <button type="button" onClick={putBack} className="min-h-12 font-semibold text-indigo underline underline-offset-4">
            Put the removed {noun} back
          </button>
        )}
      </div>
    </div>
  )
}
