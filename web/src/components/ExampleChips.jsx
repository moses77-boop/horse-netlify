export default function ExampleChips({ examples, onPick, disabled }) {
  return (
    <div className="chips" role="group" aria-label="Example endpoints">
      <span className="chips-label">Try an example:</span>
      {examples.map((example) => (
        <button
          key={example.endpoint}
          type="button"
          className="chip"
          title={example.endpoint}
          disabled={disabled}
          onClick={() => onPick(example.endpoint)}
        >
          {example.label}
        </button>
      ))}
    </div>
  )
}
