export default function BreedCard({ breed, selected, onPick }) {
  return (
    <li className="breed-card">
      <button
        type="button"
        id={`breed-${breed.slug}`}
        aria-pressed={selected} onClick={() => onPick(breed.slug)}>
        {breed.image ? (
          <img src={breed.image} alt="" loading="lazy" />
        ) : (
          <span className="preview-fallback">No photo yet</span>
        )}
        <strong>{breed.name}</strong>
        <span>{breed.origin}</span>
      </button>
      {breed.imageCredit && <small>Photo: {breed.imageCredit}</small>}
    </li>
  )
}
