import React, { useEffect } from 'react'
import HeroSection from '../HeroSection/HeroSection'
import AboutUsSection from '../AboutUsSection/AboutUsSection'
import GallerySection from '../GallerySection/GallerySection'
import TestimonialsCarousel from '../TestmonialsCarousel/TestmonialsCarousel'
import VideoSection from '../VideoSection/VideoSection'

export default function Home() {
  
  return (
    <>
      <HeroSection />
      <AboutUsSection />
      <GallerySection />
      <VideoSection />
      <TestimonialsCarousel />
    </>
  )
}
