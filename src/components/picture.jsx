// Shows an image object from the API at the right size for the screen. For phones, `sizes` names about
// two thirds of the real width: their screens are finer than the eye, and the picture arrives sooner.
export function Picture({ image, sizes, priority = false, fit = 'cover', className = '', style }) {
  return (
    <img
      src={image.src}
      srcSet={image.srcset}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      style={style}
      className={`${fit === 'contain' ? 'object-contain' : 'object-cover'} ${className}`}
    />
  )
}
