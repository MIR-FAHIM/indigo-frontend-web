import { TextField } from './text-field.jsx'

// Who is writing, and the number to call back.
export function PersonFields({ person, onChange, errors }) {
  const change = (key) => (text) => onChange({ ...person, [key]: text })
  return (
    <div className="grid gap-x-5 gap-y-7 sm:grid-cols-2">
      <TextField
        label="Your name"
        name="name"
        autoComplete="name"
        maxLength={80}
        value={person.name}
        onChange={change('name')}
        error={errors.name}
      />
      <TextField
        label="Your phone number"
        name="phone"
        type="tel"
        autoComplete="tel"
        maxLength={20}
        value={person.phone}
        onChange={change('phone')}
        error={errors.phone}
      />
    </div>
  )
}
