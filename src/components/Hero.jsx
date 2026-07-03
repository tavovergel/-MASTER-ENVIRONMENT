import { brand } from '../data/content'

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__blob hero__blob--one" aria-hidden="true" />
      <div className="hero__blob hero__blob--two" aria-hidden="true" />
      <div className="hero__inner">
        <p className="hero__eyebrow">Portafolio de servicios</p>
        <h1 className="hero__quote">&ldquo;{brand.quote}&rdquo;</h1>
        <p className="hero__tagline">{brand.tagline}</p>
        <a href="#servicios" className="btn btn--outline-inverse">
          Ver portafolio
        </a>
      </div>
    </section>
  )
}

export default Hero
