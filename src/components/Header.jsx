import { useEffect, useState } from 'react'
import { brand, nav } from '../data/content'

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = () => setOpen(false)

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="site-header__inner">
        <a href="#top" className="brand" aria-label={`${brand.name} ${brand.suffix}`}>
          <span className="brand__mark" aria-hidden="true">ME</span>
          <span className="brand__text">
            <strong>{brand.name}</strong>
            <small>{brand.suffix}</small>
          </span>
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-label="Abrir menú de navegación"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`site-nav${open ? ' is-open' : ''}`}>
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={handleNavClick}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contacto" className="btn btn--primary nav-cta" onClick={handleNavClick}>
            Contáctanos
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Header
