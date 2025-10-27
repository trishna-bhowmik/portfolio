import React from 'react'
import profilePic from '../assets/profile.webp' // add your image

const Header = () => {
  return (
    <header className="text-center py-12">
      <img src={profilePic} alt="Your Name" className="w-32 h-32 rounded-full mx-auto mb-6" />
      <h1 className="text-4xl font-bold">Trishna Bhowmik</h1>
      <p className="mt-4 text-lg text-gray-600">
        Aspiring Software Developer • Machine Learning Enthusiast • Mathematics
      </p>
      <nav className="mt-6 space-x-4">
        <a href="#about" className="text-blue-600 hover:underline">About</a>
        <a href="#projects" className="text-blue-600 hover:underline">Projects</a>
        <a href="#contact" className="text-blue-600 hover:underline">Contact</a>
      </nav>
    </header>
  )
}

export default Header
