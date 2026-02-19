// App.jsx - modal state lives here, passed down as props
import { useState } from 'react'
import './index.css'
import './responsive.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Modal from './components/Modal'
import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import CtaBanner from './sections/CtaBanner'
import Blog from './sections/Blog'

export default function App() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <Navbar setModalOpen={setModalOpen} />
      <main>
        <Hero setModalOpen={setModalOpen} />
        <About />
        <Projects />
        <CtaBanner setModalOpen={setModalOpen} />
        <Blog />
      </main>
      <Footer />
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}