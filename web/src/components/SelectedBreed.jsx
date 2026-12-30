import { useEffect, useRef } from 'react'
import useApiRequest from '../hooks/useApiRequest.js'
import { endpoints } from '../api/horseApi.js'
import BreedDetails from './BreedDetails.jsx'
import Spinner from './Spinner.jsx'
import ErrorMessage from './ErrorMessage.jsx'

// Fetches and shows one breed. Give it key={slug} so each breed starts fresh.
export default function SelectedBreed({ slug, onClose }) {
  const { loading, result, error } = useApiRequest(endpoints.breed(slug))
  const ref = useRef(null)

  useEffect(() => {
    ref.current?.scrollIntoView({ block: 'nearest' })
  }, [loading])

  function renderContent() {
    if (loading) return <Spinner label="Fetching breed..." />
    if (error) return <ErrorMessage message={error} />
    if (!result.ok) return <ErrorMessage message={result.body?.error?.message} />
    return <BreedDetails breed={result.body} onClose={onClose} />
  }

  return (
    <div ref={ref} aria-live="polite">
      {renderContent()}
    </div>
  )
}
