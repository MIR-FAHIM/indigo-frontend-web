// The sizes of a building in the 3D model, in the pixels of the map.
export const side = 78
export const floorHeight = 18
export const frameHeight = 16

export const modelHeight = (floors) => (floors + 1) * floorHeight + frameHeight
