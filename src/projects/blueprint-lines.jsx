export const blueprintFilter = 'url(#blueprint-lines)'

// Turns any picture under it into a drawing: only the edges stay, as white lines. Put it on the page once.
export function BlueprintLines() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <filter id="blueprint-lines" colorInterpolationFilters="sRGB">
        <feColorMatrix type="saturate" values="0" />
        <feGaussianBlur stdDeviation="1" />
        <feConvolveMatrix order="3" kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1" preserveAlpha="true" />
        <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  7 0 0 0 -0.2" />
      </filter>
    </svg>
  )
}
