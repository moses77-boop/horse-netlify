import EndpointDoc from '../components/EndpointDoc.jsx'
import { API_DOCS } from '../data/apiDocs.js'
import '../styles/docs.css'

const LIST_SHAPE = `{
  "data": [ ... ],
  "meta": { "total": 5 }
}`

const ERROR_EXAMPLE = `{
  "error": { "code": "not_found", "message": "No horse with id 99." }
}`

export default function Documentation() {
  const { origin } = window.location

  const horseExample = `{
  "id": 4,
  "name": "Willow",
  "breed": "Shire",
  "color": "Grey",
  "heightHands": 17,
  "age": 9.5,
  "temperament": "Gentle",
  "image": "${origin}/images/shire.jpg"
}`

  const fetchExample = `fetch('${origin}/api/horses/random')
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

      <h2>Responses</h2>
      <p>A single horse looks like this:</p>
      <pre>{horseExample}</pre>
      <p>Lists are wrapped in data, with the number of results in meta.total:</p>
      <pre>{LIST_SHAPE}</pre>

      <h2>Heights</h2>
      <p>
        Heights are written as hands and inches, not decimals. 14.3 means 14 hands and 3
        inches. A breed height can be null when it is not recorded.
      </p>

      <h2>Errors</h2>
      <p>An unknown horse id or breed slug returns status 404.</p>
      <pre>{ERROR_EXAMPLE}</pre>

      <h2>Example</h2>
      <pre>{fetchExample}</pre>
    </>
  )
}
