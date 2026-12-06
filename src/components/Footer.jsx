'use client'

import React from 'react'

const Footer = () => {
  const whatsappUrl =
    "https://wa.me/918129120437?text=Hi%20Midhula%20Farm%20Hut!%20I'd%20like%20to%20order%20ornamental%20fish."
  const instagramUrl = 'https://www.instagram.com/midhula_farm_hut/'
  const youtubeUrl = 'https://www.youtube.com/channel/UCUtYMR_G5RFADsxhUkESfoQ'

  return (
    <footer className="mfh-footer">
      <div className="mfh-footer-inner">
        <p className="mfh-footer-copy">
          © 2026 Midhula Farm Hut · Nootuvatty, Thrissur, Kerala · @t_a_l_l___b_u_d_d_y
        </p>

        <div className="mfh-footer-links">
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href={youtubeUrl} target="_blank" rel="noopener noreferrer">
            YouTube
          </a>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            WhatsApp (+91 81291 20437)
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
