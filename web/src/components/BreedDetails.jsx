export default function BreedDetails({ breed, onClose }) {
  return (
    <section className="panel breed-details" aria-label={breed.name}>
      <div className="panel-header">
        <h2>{breed.name}</h2>
        <span className="panel-spacer" />
        <button type="button" className="copy-button" onClick={onClose}>
          Close
        </button>
      </div>
      <div className="breed-body">
        <p>{breed.description}</p>
        <p>
          {breed.type} horse from {breed.origin}, {breed.heightHandsMin} to{' '}
          {breed.heightHandsMax} hands.
        </p>
        <p>Colours: {breed.colors.join(', ')}</p>
        <p>Uses: {breed.uses.join(', ')}</p>
        {breed.horses.length > 0 && (
          <p>Horses: {breed.horses.map((horse) => horse.name).join(', ')}</p>
        )}
        {breed.source?.startsWith('http') && (
          <a href={breed.source} target="_blank" rel="noopener noreferrer">
            Source
          </a>
        )}
      </div>
    </section>
  )
}
