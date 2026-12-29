import EndpointDoc from '../components/EndpointDoc.jsx'
import { API_DOCS } from '../data/apiDocs.js'
import '../styles/docs.css'

const ERROR_EXAMPLE = `{
  "error": { "code": "not_found", "message": "No horse with id 99" }
}`

export default function Documentation() {
  const fetchExample = `fetch('${window.location.origin}/api/horses/random')
  .then((response) => response.json())
  .then((horse) => console.log(horse))`

  return (
    <>
      <h1>Documentation</h1>
      <p>A free JSON API. No API key is needed, and CORS is enabled.</p>

      <h2>Endpoints</h2>
      <ul className="endpoint-list">
        {API_DOCS.map((doc) => (
          <EndpointDoc key={doc.path} {...doc} />
        ))}
      </ul>

      <h2>Errors</h2>
      <p>An unknown horse id or breed slug returns status 404.</p>
      <pre>{ERROR_EXAMPLE}</pre>

      <h2>Example</h2>
      <pre>{fetchExample}</pre>
    </>
  )
}
