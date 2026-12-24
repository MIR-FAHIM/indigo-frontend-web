import { useState } from 'react'
import { ButtonLink } from '../components/button.jsx'
import { contactTopics, visitTimes } from '../config/contact-options.js'
import { Choices } from './choices.jsx'
import { checkContact, contactMessage } from './contact-message.js'
import { PersonFields } from './person-fields.jsx'
import { blankPerson } from './person.js'
import { SendMessage } from './send-message.jsx'
import { TextField } from './text-field.jsx'
import { useMessageForm } from './use-message-form.js'

const blank = { time: 'any', text: '', person: blankPerson }

// Today where the visitor is, as 2026-12-31.
const today = () => new Date().toLocaleDateString('en-CA')

function Questions({ topic, buildings, start }) {
  const [answers, setAnswers] = useState(blank)
  const { building = start.building ?? '', day = start.day ?? '' } = answers
  const enquiry = { ...answers, building, day, topic }
  const change = (key) => (value) => setAnswers((current) => ({ ...current, [key]: value }))
  const message = contactMessage(enquiry)
  const { formProps, errors, isOpened, isSaved } = useMessageForm({ message, errors: checkContact(enquiry) })

  return (
    <form {...formProps} className="grid grid-cols-1 gap-10">
      {topic !== 'other' && (
        <Choices
          name="building"
          legend="Which building?"
          options={[...buildings.map((name) => ({ key: name, label: name })), { key: '', label: 'Not sure yet' }]}
          value={enquiry.building}
          onChange={change('building')}
        />
      )}
      {topic === 'visit' && (
        <>
          <TextField
            label="Which day?"
            optional
            name="day"
            type="date"
            min={today()}
            value={enquiry.day}
            onChange={change('day')}
            className="max-w-xs"
          />
          <Choices
            name="time"
            legend="What time suits you?"
            options={visitTimes}
            value={enquiry.time}
            onChange={change('time')}
          />
        </>
      )}
      <TextField
        label={topic === 'other' ? 'Your question' : 'Anything you want to ask?'}
        optional={topic !== 'other'}
        long
        name="text"
        maxLength={600}
        value={enquiry.text}
        onChange={change('text')}
        error={errors.text}
      />
      <PersonFields person={enquiry.person} onChange={change('person')} errors={errors} />
      <SendMessage text={message.text} isOpened={isOpened} isSaved={isSaved} />
    </form>
  )
}

// `start` holds the topic, building and day picked on the Home page. They count until changed here.
export function ContactForm({ buildings, start }) {
  const [chosenTopic, setTopic] = useState(null)
  const topic = chosenTopic ?? start.topic ?? 'flat'
  return (
    <div className="grid grid-cols-1 gap-10">
      <Choices name="topic" legend="What is it about?" options={contactTopics} value={topic} onChange={setTopic} />
      {topic === 'land' && (
        <div className="border-l-4 border-leaf pl-5">
          <p className="max-w-lg text-xl leading-normal">
            We have a form just for land. You draw your plot and it writes the message for you.
          </p>
          <ButtonLink to="/land-wanted#plot" className="mt-5">
            Draw my plot
          </ButtonLink>
        </div>
      )}
      {/* Kept on the page while hidden, so going back to it keeps what was typed. */}
      <div hidden={topic === 'land'}>
        <Questions topic={topic === 'land' ? 'flat' : topic} buildings={buildings} start={start} />
      </div>
    </div>
  )
}
