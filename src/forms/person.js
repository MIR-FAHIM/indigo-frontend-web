export const blankPerson = { name: '', phone: '' }

export const introduce = ({ name }) => `Hello, I am ${name.trim() || '[your name]'}.`

// \p{Nd} also counts Bangla digits.
const countDigits = (text) => text.match(/\p{Nd}/gu)?.length ?? 0

export function checkPerson({ name, phone }) {
  const errors = {}
  if (!name.trim()) errors.name = 'Write your name, so we know who is asking.'
  if (!phone.trim()) errors.phone = 'Write your number, so we can call you.'
  else if (countDigits(phone) < 8) errors.phone = 'This number looks too short.'
  return errors
}
