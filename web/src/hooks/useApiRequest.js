import { useCallback, useEffect, useRef, useState } from 'react'
import { sendRequest } from '../api/horseApi.js'

// Keeps track of one request at a time: loading, the result, or an error message.
// Pass an endpoint to load it straight away, or call run(endpoint) yourself later.
export default function useApiRequest(initialEndpoint = null) {
  const [state, setState] = useState({
    loading: Boolean(initialEndpoint),
    result: null,
    error: '',
  })
  const controllerRef = useRef(null)

  // Sends the request and stores what came back
  const start = useCallback((endpoint) => {
    // If an earlier request is still in flight, cancel it so it can't overwrite this one
    controllerRef.current?.abort()
    const controller = new AbortController()
    controllerRef.current = controller

    return sendRequest(endpoint, { signal: controller.signal })
      .then((result) => {
        setState({ loading: false, result, error: '' })
      })
      .catch((error) => {
        if (error.name === 'AbortError') return
        setState({ loading: false, result: null, error: error.message })
      })
  }, [])

  // What components call when a button is clicked
  const run = useCallback(
    (endpoint) => {
      setState((previous) => ({ ...previous, loading: true, error: '' }))
      return start(endpoint)
    },
    [start],
  )

  // Load the first endpoint when the component appears
  useEffect(() => {
    if (initialEndpoint) start(initialEndpoint)
    return () => controllerRef.current?.abort()
  }, [initialEndpoint, start])

  return { ...state, run }
}
