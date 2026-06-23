import { useState } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ContactSection from './components/ContactSection'

import AboutSection from './components/AboutSection'

import DiningSection from './components/DiningSection'

import RoomsSection from './components/RoomsSection'

import BanquetSection from './components/BanquetSection'

import MenuSection from './components/MenuSection'

import GallerySection from './components/GallerySection'
import TestimonialsSection from './components/TestimonialsSection'
import Footer from './components/Footer'

import LoadingScreen from './components/LoadingScreen'

function App() {
  return (
    <>
      <LoadingScreen />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <DiningSection />
        <RoomsSection />
        <BanquetSection />
        <MenuSection />
        <GallerySection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}

export default App
