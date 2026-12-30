import '../styles/typeFilter.css'

export default function TypeFilter({ types, selected, onSelect }) {
  const options = [{ value: '', label: 'All types' }]
  types.forEach((type) => options.push({ value: type, label: type }))

  return (
    <div className="chips type-filter" role="group" aria-label="Filter by type">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className="chip"
          aria-pressed={option.value === selected}
          onClick={() => onSelect(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
