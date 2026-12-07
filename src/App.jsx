'use client'

import React, { useEffect, useRef, useState } from 'react'
import { ReactLenis } from 'lenis/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Hero from './components/Hero'
import Showroom from './components/Showroom'
import Navbar from './components/Navbar'
import Gallery from './components/Gallery'
import Shipping from './components/Shipping'
import Reviews from './components/Reviews'
import Inquiry from './components/Inquiry'
import Footer from './components/Footer'
import WaterClickEffect from './components/WaterClickEffect'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const lenisRef = useRef()
  const contentRef = useRef(null)
  const [selectedStrain, setSelectedStrain] = useState('Half Black Red Guppy')

  useEffect(() => {
    function update(time) {
      lenisRef.current?.lenis?.raf(time * 1000)
    }

    gsap.ticker.add(update)
    ScrollTrigger.refresh()

    return () => {
      gsap.ticker.remove(update)
    }
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const blocks = gsap.utils.toArray('.mfh-reveal')

      const isMobile = window.innerWidth < 768
      blocks.forEach((el) => {
        gsap.fromTo(
          el,
          {
            opacity: 0,
            y: isMobile ? 16 : 24,
            filter: isMobile ? 'blur(4px)' : 'blur(8px)',
            scale: 0.99,
          },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            scale: 1,
            duration: isMobile ? 0.38 : 0.48,
            ease: 'power3.out',
            clearProps: 'filter,transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              once: true,
            },
          }
        )
      })
    }, contentRef)

    return () => ctx.revert()
  }, [])

  const handleInquire = (strainName) => {
    setSelectedStrain(strainName)
    const element = document.getElementById('inquiry')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{ autoRaf: false, lerp: 0.14, duration: 0.95, touchMultiplier: 1.4 }}
    >
      <div id="top" className="mfh-shell">
        <WaterClickEffect />
        <Navbar />
        <Hero />

        <main ref={contentRef}>
          <Showroom onInquire={handleInquire} />
          <Shipping />
          <Reviews />
          <Gallery />
          <Inquiry selectedStrain={selectedStrain} setSelectedStrain={setSelectedStrain} />
          <Footer />
        </main>
      </div>
    </ReactLenis>
  )
}
