import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const links = [
    { path: '/', label: 'Home' },
    { path: '/services', label: 'Services' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
    { path: '/plans', label: 'Our Plans' },

  ]

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>

        {/* LOGO */}
        <Link to="/" style={styles.logo}>
          <span style={styles.logoBlue}>HIRGAL</span>
          <span style={styles.logoRed}> BUSINESS</span>
        </Link>

        {/* DESKTOP LINKS */}
        <ul style={styles.desktopLinks}>
          {links.map(link => (
            <li key={link.path}>
              <Link
                to={link.path}
                style={{
                  ...styles.link,
                  ...(location.pathname === link.path ? styles.activeLink : {})
                }}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/contact" style={styles.ctaButton}>Get a Quote</Link>
          </li>
        </ul>

        {/* HAMBURGER */}
        <button
          style={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span style={styles.bar}></span>
          <span style={styles.bar}></span>
          <span style={styles.bar}></span>
        </button>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div style={styles.mobileMenu}>
          {links.map(link => (
            <Link
              key={link.path}
              to={link.path}
              style={styles.mobileLink}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contact"
            style={styles.mobileCta}
            onClick={() => setMenuOpen(false)}
          >
            Get a Quote
          </Link>
        </div>
      )}
    </nav>
  )
}

const styles = {
  nav: {
    backgroundColor: '#ffffff',
    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 24px',
    height: '70px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    fontSize: '20px',
    fontWeight: '900',
    letterSpacing: '1px',
  },
  logoBlue: {
    color: '#0057B8',
  },
  logoRed: {
    color: '#D72638',
  },
  desktopLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '32px',
    listStyle: 'none',
  },
  link: {
    color: '#111827',
    fontWeight: '500',
    fontSize: '15px',
    transition: 'color 0.2s',
    paddingBottom: '4px',
    borderBottom: '2px solid transparent',
  },
  activeLink: {
    color: '#0057B8',
    borderBottom: '2px solid #0057B8',
  },
  ctaButton: {
    backgroundColor: '#D72638',
    color: '#ffffff',
    padding: '10px 22px',
    borderRadius: '6px',
    fontWeight: '700',
    fontSize: '14px',
  },
  hamburger: {
    display: 'none',
    flexDirection: 'column',
    gap: '5px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '4px',
  },
  bar: {
    display: 'block',
    width: '25px',
    height: '3px',
    backgroundColor: '#111827',
    borderRadius: '2px',
  },
  mobileMenu: {
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#ffffff',
    padding: '16px 24px 24px',
    borderTop: '1px solid #f0f0f0',
    gap: '4px',
  },
  mobileLink: {
    padding: '12px 0',
    fontSize: '16px',
    fontWeight: '500',
    color: '#111827',
    borderBottom: '1px solid #f5f5f5',
  },
  mobileCta: {
    marginTop: '12px',
    backgroundColor: '#D72638',
    color: '#ffffff',
    padding: '12px',
    borderRadius: '6px',
    fontWeight: '700',
    textAlign: 'center',
  },
}

export default Navbar