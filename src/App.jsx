import React from 'react'
import Header from './components/Header'
import About from './components/About'
import Projects from './components/Projects'
import CodingProfiles from './components/Codeplt'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat text-gray-900"
      style={{ backgroundImage: "url('/src/assets/bg.webp')" }}
    >
      <Header />
      <main className="px-4 sm:px-8 lg:px-16 py-12 backdrop-blur-sm bg-white/70 rounded-2xl shadow-lg">
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}


export default App
