import { brand, contact } from '../data/content'

function Contact() {
  return (
    <section id="contacto" className="section section--cream">
      <div className="section__inner contact">
        <h2 className="section__title section__title--dark">Contacto</h2>

        <div className="contact__grid">
          <div className="contact__item">
            <span className="contact__label">Dirección</span>
            <p>{contact.address}</p>
          </div>

          <div className="contact__item">
            <span className="contact__label">Teléfonos</span>
            <p>
              {contact.phones.map((phone, index) => (
                <span key={phone}>
                  <a href={`tel:+57${phone}`}>{phone}</a>
                  {index < contact.phones.length - 1 ? ' · ' : ''}
                </span>
              ))}
            </p>
          </div>

          <div className="contact__item">
            <span className="contact__label">Correo</span>
            <p>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </p>
          </div>
        </div>

        <a href={`mailto:${contact.email}`} className="btn btn--primary contact__cta">
          Escríbenos
        </a>
      </div>

      <footer className="site-footer">
        <p>
          © {new Date().getFullYear()} {brand.name} {brand.suffix}. Todos los derechos reservados.
        </p>
        <p className="site-footer__tagline">{brand.tagline}</p>
      </footer>
    </section>
  )
}

export default Contact
