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

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const lenisRef = useRef()
  const contentRef = useRef(null)
  const [selectedStrain, setSelectedStrain] = useState('Farm-Bred Fancy Guppies')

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

      blocks.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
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
    <ReactLenis root ref={lenisRef} options={{ autoRaf: false, lerp: 0.1, duration: 1.05 }}>
      <div id="top" className="mfh-shell">
        <Navbar />
        <Hero />

        <main ref={contentRef}>
          <Showroom onInquire={handleInquire} />
          <Gallery />
          <Shipping />
          <Reviews />
          <Inquiry selectedStrain={selectedStrain} setSelectedStrain={setSelectedStrain} />
          <Footer />
        </main>
      </div>
    </ReactLenis>
  )
}
