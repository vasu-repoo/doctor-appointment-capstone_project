import { useState } from 'react'
import { FiActivity, FiLogIn, FiMenu, FiUser, FiX } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const user = useSelector((state) => state.auth.user)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" to="/" aria-label="CarePulse home" onClick={closeMenu}>
          <span className="brand-mark"><FiActivity aria-hidden="true" /></span>
          CarePulse
        </Link>
        <nav className={`main-nav${menuOpen ? ' open' : ''}`} aria-label="Main navigation">
          <Link to="/book-appointment" onClick={closeMenu}>Book an Appointment</Link>
          <Link to="/appointments" onClick={closeMenu}>My Appointments</Link>
          <Link to="/services" onClick={closeMenu}>Services</Link>
          {user && <Link to="/profile" onClick={closeMenu}>Profile</Link>}
          {!user && (
            <>
              <Link to="/login" onClick={closeMenu}>Login</Link>
              <Link to="/signup" onClick={closeMenu}>Signup</Link>
            </>
          )}
        </nav>
        <div className="header-actions">
          {!user && (
            <Link className="button button-primary" to="/signup">
              <FiLogIn aria-hidden="true" /> Get started
            </Link>
          )}
          {user && (
            <Link className="button button-soft" to="/profile" aria-label="Open profile">
              <FiUser aria-hidden="true" /> <span className="hidden sm:inline">My account</span>
            </Link>
          )}
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </header>
  )
}
