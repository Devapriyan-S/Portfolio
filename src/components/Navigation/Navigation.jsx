import React, { useState, useEffect } from 'react'
import styles from './Navigation.module.css'

const NAV_ITEMS = [
  { href: '#hero',       label: 'Hero',       icon: '⚔️'  },
  { href: '#skills',     label: 'Skills',     icon: '🛡️'  },
  { href: '#experience', label: 'Journey',    icon: '🗺️'  },
  { href: '#projects',   label: 'Quests',     icon: '📜'  },
  { href: '#contact',    label: 'Contact',    icon: '🏰'  },
]

function Navigation() {
  const [active, setActive] = useState('hero')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 60)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function handleNav(e, id) {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setActive(id)
    setMenuOpen(false)
  }

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`} data-testid="navigation">
      <div className={styles.logo}>
        <span className={styles.logoIcon}>⚔️</span>
        <span className={styles.logoText}>DEVAPRIYAN</span>
      </div>

      <button
        className={styles.menuToggle}
        onClick={() => setMenuOpen(o => !o)}
        aria-label="Toggle menu"
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      <ul className={`${styles.navList} ${menuOpen ? styles.open : ''}`}>
        {NAV_ITEMS.map(item => {
          const id = item.href.replace('#', '')
          return (
            <li key={id}>
              <a
                href={item.href}
                className={`${styles.navLink} ${active === id ? styles.activeLink : ''}`}
                onClick={e => handleNav(e, id)}
              >
                <span className={styles.navIcon}>{item.icon}</span>
                <span>{item.label}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export default Navigation
