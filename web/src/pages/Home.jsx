import { useEffect } from 'react'
import useApiRequest from '../hooks/useApiRequest.js'
import { endpoints } from '../api/horseApi.js'

export default function Home() {
  const { loading, result, error, run } = useApiRequest(endpoints.randomHorse)

  // Temporary: lets you see the full result in the browser console while we build
  useEffect(() => {
    if (result) console.log(result)
  }, [result])

  return (
    <>
      <h1>Horse API</h1>
      <p>A free JSON API of horses and horse breeds.</p>

      <button
        type="button"
        className="button"
        onClick={() => run(endpoints.randomHorse)}
        disabled={loading}
      >
        {loading ? 'Loading...' : 'Get another horse'}
      </button>

      {error && <p role="alert">Something went wrong: {error}</p>}
      {result && <pre>{JSON.stringify(result.body, null, 2)}</pre>}
    </>
  )
}
