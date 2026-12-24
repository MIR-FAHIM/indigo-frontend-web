import { useRef, useState } from 'react'
import { saveMessage, savesMessages } from '../api/messages.js'
import { whatsappLink } from '../config/site.js'

// Checks a form, opens WhatsApp with the finished message and saves a copy of it.
// `message` is { kind, person, text, details }. `errors` maps field names to texts,
// in page order, so the first one can be focused.
export function useMessageForm({ message, errors }) {
  const { text } = message
  const [tried, setTried] = useState(false)
  const [opened, setOpened] = useState(null)
  const [saved, setSaved] = useState(null)
  const lastSent = useRef(null)

  // WhatsApp gets the message either way, so a failed save is no reason to stop the visitor.
  async function save() {
    if (!savesMessages || lastSent.current === text) return
    lastSent.current = text
    try {
      await saveMessage(message)
      setSaved(text)
    } catch {
      lastSent.current = null // so that pressing the button again tries again
    }
  }

  function onSubmit(event) {
    event.preventDefault()
    setTried(true)
    const [firstProblem] = Object.keys(errors)
    if (firstProblem) {
      event.currentTarget.elements[firstProblem].focus()
      return
    }
    save()
    window.open(whatsappLink(text), '_blank', 'noopener')
    setOpened(text)
  }

  return {
    formProps: { onSubmit, noValidate: true },
    errors: tried ? errors : {},
    isOpened: opened === text,
    isSaved: saved === text,
  }
}
