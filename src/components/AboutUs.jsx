import { about } from '../data/content'

function AboutUs() {
  return (
    <section id="quienes-somos" className="section section--green">
      <div className="section__blob" aria-hidden="true" />
      <div className="section__inner about">
        <h2 className="section__title">{about.title}</h2>
        <div className="about__body">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AboutUs
