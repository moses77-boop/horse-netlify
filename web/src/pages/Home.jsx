import { useState } from 'react'
import useApiRequest from '../hooks/useApiRequest.js'
import { cleanEndpoint, endpoints, examples } from '../api/horseApi.js'
import EndpointBar from '../components/EndpointBar.jsx'
import ExampleChips from '../components/ExampleChips.jsx'
import Spinner from '../components/Spinner.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import ResponsePanel from '../components/ResponsePanel.jsx'

const DEFAULT_ENDPOINT = endpoints.randomHorse

export default function Home() {
  const [endpoint, setEndpoint] = useState(DEFAULT_ENDPOINT)
  const { loading, result, error, run } = useApiRequest(DEFAULT_ENDPOINT)

  // Tidy the text, show the tidied version in the box, then send the request
  function fetchEndpoint(text) {
    const cleaned = cleanEndpoint(text)
    setEndpoint(cleaned)
    run(cleaned)
  }

  return (
    <>
      <h1>Horse API</h1>
      <p>
        A free JSON API of horses and horse breeds. Type an endpoint below, or pick an
        example, then press Fetch.
      </p>

      <section aria-labelledby="try-heading">
        <h2 id="try-heading">Try it</h2>

        <EndpointBar
          value={endpoint}
          onChange={setEndpoint}
          onSubmit={() => fetchEndpoint(endpoint)}
          loading={loading}
        />
        <ExampleChips examples={examples} onPick={fetchEndpoint} disabled={loading} />

        <div className="results" aria-busy={loading}>
          {loading && <Spinner />}

          {!loading && error && <ErrorMessage title="Request failed" message={error} />}

          {!loading && result && (
            <>
              {!result.ok && (
                <ErrorMessage
                  title={`The API replied with status ${result.status}`}
                  message={result.body?.error?.message ?? 'No details were given.'}
                />
              )}
              <ResponsePanel result={result} />
            </>
          )}
        </div>
      </section>
    </>
  )
}
