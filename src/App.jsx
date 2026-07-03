import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import AboutUs from './components/AboutUs'
import MissionVision from './components/MissionVision'
import Services from './components/Services'
import ValueProposition from './components/ValueProposition'
import Sectors from './components/Sectors'
import Contact from './components/Contact'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <AboutUs />
        <MissionVision />
        <Services />
        <ValueProposition />
        <Sectors />
        <Contact />
      </main>
    </>
  )
}

export default App
