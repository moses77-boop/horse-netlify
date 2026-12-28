import { useEffect, useState } from 'react'

export default function CopyButton({ text, label = 'Copy', className = 'copy-button' }) {
  const [status, setStatus] = useState('idle') // 'idle', 'copied' or 'failed'

  // Go back to the normal label after a moment
  useEffect(() => {
    if (status === 'idle') return
    const timer = setTimeout(() => setStatus('idle'), 1800)
    return () => clearTimeout(timer)
  }, [status])

  async function handleClick() {
    try {
      await navigator.clipboard.writeText(text)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <>
      <button type="button" className={className} onClick={handleClick}>
        {status === 'copied' ? 'Copied!' : status === 'failed' ? 'Copy failed' : label}
      </button>
      <span className="sr-only" role="status">
        {status === 'copied' ? 'Copied to clipboard' : ''}
      </span>
    </>
  )
}
