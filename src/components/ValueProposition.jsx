import { valueProposition } from '../data/content'

function ValueProposition() {
  return (
    <section id="valor-agregado" className="section section--navy">
      <div className="section__blob" aria-hidden="true" />
      <div className="section__inner">
        <h2 className="section__title">{valueProposition.title}</h2>
        <p className="section__subtitle">{valueProposition.subtitle}</p>

        <ul className="value-list">
          {valueProposition.items.map((item) => (
            <li key={item.lead}>
              <strong>{item.lead}</strong> {item.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default ValueProposition
