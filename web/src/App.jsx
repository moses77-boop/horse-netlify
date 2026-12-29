import { useEffect, useRef, useState } from 'react'
import useTheme from './hooks/useTheme.js'
import useHashRoute from './hooks/useHashRoute.js'
import { ROUTES } from './routes.js'
import Sidebar from './components/Sidebar.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import Home from './pages/Home.jsx'
import Documentation from './pages/Documentation.jsx'
import Breeds from './pages/Breeds.jsx'
import About from './pages/About.jsx'
import './styles/layout.css'

const PAGES = {
  home: Home,
  docs: Documentation,
  breeds: Breeds,
  about: About,
}

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const route = useHashRoute()
  const [menuOpen, setMenuOpen] = useState(false)

  const mainRef = useRef(null)

  const Page = PAGES[route]
  const current = ROUTES.find((item) => item.key === route)

  // Update the browser tab title and jump to the top when the page changes
  useEffect(() => {
    document.title = route === 'home' ? 'Horse API' : `${current.label} · Horse API`
    window.scrollTo(0, 0)
  }, [route, current])

  // Let the Escape key close the mobile menu
  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  return (
    <div className="app-shell">
      {/* A button, not a link: the address hash is used for page routing */}
      <button type="button" className="skip-button" onClick={() => mainRef.current.focus()}>
        Skip to content
      </button>
      <Sidebar
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        currentRoute={route}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <div className="main-area">
        <header className="mobile-bar">
          <button
            type="button"
            className="menu-button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="site-sidebar"
          >
            <span aria-hidden="true">☰</span>
          </button>
          <span className="mobile-brand">Horse API</span>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </header>

        <main className="content" ref={mainRef} tabIndex={-1}>
          <Page />
        </main>
      </div>
    </div>
  )
}
