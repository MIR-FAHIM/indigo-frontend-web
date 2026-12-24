// Turns what a visitor typed, such as "০১৭০০ ০০০০০০" or "+880 1700-000000", into numbers a phone can use.
// `whatsapp` is null when the country is not clear.
export function phoneNumbers(typed) {
  const plain = typed.replace(/[০-৯]/g, (digit) => '০১২৩৪৫৬৭৮৯'.indexOf(digit))
  const digits = plain.replace(/\D/g, '')

  const mobile = digits.match(/^(?:00880|880)?0?(1[3-9]\d{8})$/)
  if (mobile) return { call: `+880${mobile[1]}`, whatsapp: `880${mobile[1]}` }
  if (plain.trim().startsWith('+')) return { call: `+${digits}`, whatsapp: digits }
  return { call: digits, whatsapp: null }
}
