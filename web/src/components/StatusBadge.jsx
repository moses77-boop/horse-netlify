const STATUS_TEXT = {
  200: 'OK',
  400: 'Bad Request',
  404: 'Not Found',
  500: 'Server Error',
}

export default function StatusBadge({ status, durationMs }) {
  const ok = status >= 200 && status < 300
  const text = STATUS_TEXT[status]

  return (
    <>
      <span className={`badge ${ok ? 'badge-ok' : 'badge-error'}`}>
        {status}
        {text ? ` ${text}` : ''}
      </span>
      <span className="badge-time">{durationMs} ms</span>
    </>
  )
}
