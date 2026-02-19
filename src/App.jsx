import './index.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import CtaBanner from './sections/CtaBanner'
import Blog from './sections/Blog'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <CtaBanner />
        <Blog />
      </main>
      <Footer />
    </>
  )
}
