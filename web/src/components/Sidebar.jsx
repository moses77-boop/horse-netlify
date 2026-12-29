import Logo from './Logo.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import { ROUTES } from '../routes.js'

export default function Sidebar({ isOpen, onClose, currentRoute, theme, onToggleTheme }) {
  return (
    <>
      <aside id="site-sidebar" className={`sidebar${isOpen ? ' open' : ''}`}>
        <div className="sidebar-head">
          <a className="brand" href="#/" onClick={onClose}>
            <Logo />
            <span>Horse API</span>
          </a>
          <div className="sidebar-toggle">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </div>
        </div>

        <nav aria-label="Main">
          <ul className="nav-list">
            {ROUTES.map((route) => (
              <li key={route.key}>
                <a
                  className="nav-link"
                  href={route.hash}
                  aria-current={route.key === currentRoute ? 'page' : undefined}
                  onClick={onClose}
                >
                  {route.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          className="sidebar-foot"
          href="https://github.com/moses77-boop/horse-netlify"
          target="_blank"
          rel="noopener noreferrer"
        >
          View on GitHub
        </a>
      </aside>

      {isOpen && <div className="backdrop" onClick={onClose} aria-hidden="true" />}
    </>
  )
}
