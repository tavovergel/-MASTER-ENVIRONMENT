import { missionVision } from '../data/content'

function MissionVision() {
  return (
    <section id="mision-vision" className="section section--navy">
      <div className="section__inner mv">
        {missionVision.map((block) => (
          <div className="mv__card" key={block.title}>
            <h2 className="section__title">{block.title}</h2>
            <p>{block.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default MissionVision
