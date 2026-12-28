import CopyButton from './CopyButton.jsx'
import StatusBadge from './StatusBadge.jsx'
import JsonView from './JsonView.jsx'
import ImagePreview from './ImagePreview.jsx'
import { extractImages } from '../api/extractImages.js'

export default function ResponsePanel({ result }) {
  const jsonText = JSON.stringify(result.body, null, 2)
  const images = extractImages(result.body)

  return (
    <div className={`response-grid${images.length > 0 ? ' has-images' : ''}`}>
      <section className="panel" aria-label="Response">
        <div className="panel-header">
          <h3 className="panel-title">JSON</h3>
          <StatusBadge status={result.status} durationMs={result.durationMs} />
          <span className="panel-spacer" />
          <CopyButton text={jsonText} label="Copy JSON" />
        </div>
        <JsonView text={jsonText} />
      </section>

      {images.length > 0 && <ImagePreview images={images} />}
    </div>
  )
}
