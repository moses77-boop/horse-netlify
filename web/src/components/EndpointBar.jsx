import CopyButton from './CopyButton.jsx'

export default function EndpointBar({ value, onChange, onSubmit, loading }) {
  function handleSubmit(event) {
    event.preventDefault() // stop the browser from reloading the page
    onSubmit()
  }

  return (
    <form className="endpoint-bar" onSubmit={handleSubmit}>
      <label htmlFor="endpoint-input" className="sr-only">
        API endpoint
      </label>
      <span className="endpoint-origin" aria-hidden="true">
        {window.location.origin}
      </span>
      <input
        id="endpoint-input"
        className="endpoint-input"
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="/api/horses/random"
        spellCheck="false"
        autoComplete="off"
        autoCapitalize="off"
      />
      <CopyButton text={`${window.location.origin}${value}`} label="Copy" />
      <button type="submit" className="button" disabled={loading}>
        {loading ? 'Fetching...' : 'Fetch!'}
      </button>
    </form>
  )
}
