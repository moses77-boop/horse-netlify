import { useState } from 'react'
import useApiRequest from '../hooks/useApiRequest.js'
import { endpoints } from '../api/horseApi.js'
import { filterBreeds } from '../utils/filterBreeds.js'
import BreedCard from '../components/BreedCard.jsx'
import SelectedBreed from '../components/SelectedBreed.jsx'
import TypeFilter from '../components/TypeFilter.jsx'
import Spinner from '../components/Spinner.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import '../styles/breeds.css'

export default function Breeds() {
  const { loading, result, error } = useApiRequest(endpoints.allBreeds)
  const [search, setSearch] = useState('')
  const [type, setType] = useState('')
  const [selectedSlug, setSelectedSlug] = useState(null)

  const breeds = result?.ok ? result.body.data : []
  const types = [...new Set(breeds.map((breed) => breed.type))].sort()
  const matches = filterBreeds(breeds, search, type)
  const failed = Boolean(error) || result?.ok === false

  // Return focus to the card, so keyboard users keep their place
  function closeDetails() {
    document.getElementById(`breed-${selectedSlug}`)?.focus()
    setSelectedSlug(null)
  }

  return (
    <>
      <h1>Horse Breeds</h1>
      <p>Search by name or country of origin, then pick a breed to see more.</p>

      <input
        type="search"
        className="endpoint-input breed-search"
        aria-label="Search breeds"
        placeholder="Search breeds"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      {types.length > 0 && <TypeFilter types={types} selected={type} onSelect={setType} />}

      {selectedSlug && (
        <SelectedBreed
          key={selectedSlug}
          slug={selectedSlug}
          onClose={closeDetails}
        />
      )}

      {loading && <Spinner label="Fetching breeds..." />}
      {failed && <ErrorMessage message={error || 'The breed list could not be loaded.'} />}
      {result?.ok && matches.length === 0 && <p>No breeds match your search.</p>}

      <ul className="breed-grid">
        {matches.map((breed) => (
          <BreedCard
            key={breed.slug}
            breed={breed}
            selected={breed.slug === selectedSlug}
            onPick={setSelectedSlug}
          />
        ))}
      </ul>
    </>
  )
}
