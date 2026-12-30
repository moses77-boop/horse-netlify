import { useEffect, useState } from 'react'
import { ROUTES } from '../routes.js'

function readRoute() {
  const hash = window.location.hash || '#/'
  const match = ROUTES.find((route) => route.hash === hash)
  return match ? match.key : 'home'
}

export default function useHashRoute() {
  const [route, setRoute] = useState(readRoute)

  useEffect(() => {
    const onHashChange = () => setRoute(readRoute())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return route
}
