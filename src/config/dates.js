// "2027-01-12" becomes "12 January 2027". Empty when there is no date.
export function longDate(date) {
  if (!date) return ''
  return new Date(`${date}T00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}
