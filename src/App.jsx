import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import HeroSlider from './components/HeroSlider'
import About from './components/About'
import Causes from './components/Causes'
import MemberStories from './components/MemberStories'
import Impact from './components/Impact'
import Events from './components/Events'
import Join from './components/Join'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <HeroSlider />
              <About />
              <Causes />
              <MemberStories />
              <Impact />
              <Events />
              <Join />
              <Contact />
            </>
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/causes" element={<Causes />} />
        <Route path="/members" element={<MemberStories />} />
        <Route path="/impact" element={<Impact />} />
        <Route path="/events" element={<Events />} />
        <Route path="/join" element={<Join />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  )
}
