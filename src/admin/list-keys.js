// Lists on the website have no ids of their own, so each item gets a key while it is being edited.
let lastKey = 0
export const withKeys = (items) => items.map((item) => ({ ...item, key: ++lastKey }))

export const withoutKeys = (items) =>
  items.map((item) => {
    const plain = { ...item }
    delete plain.key
    return plain
  })
