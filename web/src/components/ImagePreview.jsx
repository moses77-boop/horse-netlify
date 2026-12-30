import { useState } from 'react'

const MAX_IMAGES = 6

function PreviewImage({ src, caption }) {
  const [failed, setFailed] = useState(false)

  return (
    <figure className="preview-figure">
      {failed ? (
        <div className="preview-fallback">Image could not be loaded</div>
      ) : (
        <img
          src={src}
          alt={`Photo of ${caption}`}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

export default function ImagePreview({ images }) {
  const shown = images.slice(0, MAX_IMAGES)
  const hiddenCount = images.length - shown.length

  return (
    <section className="panel" aria-label="Image preview">
      <div className="panel-header">
        <h3 className="panel-title">Image preview</h3>
      </div>
      <div className={shown.length === 1 ? 'preview-single' : 'preview-grid'}>
        {shown.map((image) => (
          <PreviewImage key={image.src} src={image.src} caption={image.caption} />
        ))}
      </div>
      {hiddenCount > 0 && <p className="preview-more">and {hiddenCount} more</p>}
    </section>
  )
}
