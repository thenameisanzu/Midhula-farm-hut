'use client'

import React, { useState } from 'react'
import { useLenis } from 'lenis/react'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeTab, setActiveTab] = useState('home')

  useLenis(({ scroll }) => {
    setIsScrolled(scroll > 40)

    const sections = [
      { id: 'inquiry', key: 'inquiry' },
      { id: 'gallery', key: 'gallery' },
      { id: 'reviews', key: 'reviews' },
      { id: 'shipping', key: 'shipping' },
      { id: 'showroom', key: 'showroom' },
    ]

    let current = 'home'
    for (const sec of sections) {
      const el = document.getElementById(sec.id)
      if (el && scroll >= el.offsetTop - 260) {
        current = sec.key
        break
      }
    }
    setActiveTab(current)
  })

  const whatsappUrl =
    "https://wa.me/918129120437?text=Hi%20Midhula%20Farm%20Hut!%20I'd%20like%20to%20order%20ornamental%20fish."

  const bottomItems = [
    {
      key: 'home',
      href: '#top',
      label: 'Home',
      color: '#38bdf8',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V9.5z" />
        </svg>
      ),
    },
    {
      key: 'showroom',
      href: '#showroom',
      label: 'Collection',
      color: '#f472b6',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="#f472b6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 12s4-6 10-6c4.5 0 8 3 10 6-2 3-5.5 6-10 6-6 0-10-6-10-6z" />
          <circle cx="15" cy="11" r="1.2" fill="#f472b6" />
          <path d="M2 12l-1-3m1 3l-1 3" />
        </svg>
      ),
    },
    {
      key: 'shipping',
      href: '#shipping',
      label: 'Shipping',
      color: '#60a5fa',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="#60a5fa" strokeLinecap="round" strokeLinejoin="round">
          <rect x="1" y="3" width="15" height="13" rx="2" />
          <path d="M16 8h4l3 3v5h-7V8z" />
          <circle cx="5.5" cy="18.5" r="2.5" />
          <circle cx="18.5" cy="18.5" r="2.5" />
        </svg>
      ),
    },
    {
      key: 'gallery',
      href: '#gallery',
      label: 'Channels',
      color: '#fb923c',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="#fb923c" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="4" />
          <circle cx="8.5" cy="8.5" r="1.5" fill="#fb923c" />
          <path d="M21 15l-5-5L5 21" />
        </svg>
      ),
    },
    {
      key: 'inquiry',
      href: '#inquiry',
      label: 'Order',
      color: '#25d366',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="#25d366" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      ),
    },
  ]

  return (
    <>
      <nav className={`mfh-top-nav ${isScrolled ? 'is-scrolled' : ''}`} aria-label="Primary Navigation">
        <a href="#top" className="mfh-brand" aria-label="Midhula Farm Hut Home">
          <img src="/images/mfh_logo.webp" alt="Midhula Farm Hut" className="mfh-brand-logo" />
          <span className="mfh-brand-name">Midhula Farm Hut</span>
        </a>

        <div className="mfh-nav-pill">
          <a href="#showroom" className={`mfh-nav-link ${activeTab === 'showroom' ? 'is-active' : ''}`}>
            Collection
          </a>
          <a href="#shipping" className={`mfh-nav-link ${activeTab === 'shipping' ? 'is-active' : ''}`}>
            Shipping
          </a>
          <a href="#reviews" className={`mfh-nav-link ${activeTab === 'reviews' ? 'is-active' : ''}`}>
            Reviews
          </a>
          <a href="#gallery" className={`mfh-nav-link ${activeTab === 'gallery' ? 'is-active' : ''}`}>
            Channels
          </a>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mfh-nav-cta"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}
        >
          <svg viewBox="0 0 32 32" width="16" height="16" fill="none" aria-hidden="true">
            <path
              fill="#25D366"
              d="M16 3C8.82 3 3 8.82 3 16c0 2.45.68 4.74 1.86 6.69L3.11 29.06l6.53-1.71C11.52 28.39 13.69 29 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3z"
            />
            <path
              fill="#FFFFFF"
              d="M21.81 18.77c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.32-.16-1.34-.49-2.56-1.58-.95-.84-1.59-1.88-1.77-2.2-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.36-.26-.62-.52-.53-.72-.54-.18-.01-.39-.01-.61-.01-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65s1.14 3.06 1.3 3.27c.16.22 2.25 3.43 5.44 4.81.76.33 1.35.53 1.81.67.76.24 1.46.21 2.01.13.61-.09 1.88-.77 2.14-1.51.27-.74.27-1.37.19-1.51-.08-.13-.32-.21-.64-.37z"
            />
          </svg>
          <span>Order on WhatsApp</span>
        </a>
      </nav>

      {/* Mobile Tactile Liquid Glass Bottom Navbar */}
      <nav className="mfh-bottom-dock" aria-label="Mobile Bottom Navigation">
        {bottomItems.map((item) => {
          const isActive = activeTab === item.key
          return (
            <a
              key={item.key}
              href={item.href}
              className={`mfh-dock-item ${isActive ? 'is-active' : ''}`}
              onClick={() => setActiveTab(item.key)}
            >
              {item.icon}
              <span>{item.label}</span>
            </a>
          )
        })}
      </nav>
    </>
  )
}

export default Navbar
