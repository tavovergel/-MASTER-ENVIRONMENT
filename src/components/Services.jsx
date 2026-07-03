import { services, servicesClosing } from '../data/content'

function Services() {
  return (
    <section id="servicios" className="section section--cream">
      <div className="section__inner">
        <p className="section__eyebrow">Lo que hacemos</p>
        <h2 className="section__title section__title--dark">Portafolio de servicios</h2>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <span className="service-card__number">{service.number}</span>
              <h3>{service.title}</h3>
              <ul>
                {service.items.map((item) => (
                  <li key={item.slice(0, 24)}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="services-closing">{servicesClosing}</p>
      </div>
    </section>
  )
}

export default Services
