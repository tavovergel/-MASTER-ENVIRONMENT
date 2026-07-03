import { sectors } from '../data/content'

function Sectors() {
  return (
    <section id="sectores" className="section section--green">
      <div className="section__inner">
        <h2 className="section__title">{sectors.title}</h2>
        <p className="sectors__intro">{sectors.intro}</p>

        <ul className="sectors-grid">
          {sectors.items.map((item) => (
            <li key={item} className="sectors-grid__tile">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Sectors
