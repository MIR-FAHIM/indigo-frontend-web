// While somebody has unsaved work, the panel does not refresh itself, because that could close the page.
let unsaved = 0
export const hasUnsavedWork = () => unsaved > 0
export const countUnsaved = (change) => {
  unsaved += change
}
