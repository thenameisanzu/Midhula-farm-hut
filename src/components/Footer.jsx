'use client'

import React from 'react'

const Footer = () => {
  const whatsappUrl =
    "https://wa.me/918129120437?text=Hi%20Midhula%20Farm%20Hut!%20I'd%20like%20to%20order%20ornamental%20fish."
  const instagramUrl = 'https://www.instagram.com/midhula_farm_hut/'
  const youtubeUrl = 'https://www.youtube.com/channel/UCUtYMR_G5RFADsxhUkESfoQ'
  const mapsUrl = 'https://maps.google.com/?q=Nootuvatty,Thrissur,Kerala'

  return (
    <footer className="mfh-footer">
      <div className="mfh-footer-grid">
        {/* Brand Column */}
        <div className="mfh-footer-brand">
          <div className="mfh-footer-brand-head">
            <img src="/images/mfh_logo.webp" alt="Midhula Farm Hut" className="mfh-footer-logo" />
            <div>
              <strong className="mfh-footer-title">Midhula Farm Hut</strong>
              <span className="mfh-footer-sub">Ornamental Fish Farm · Thrissur</span>
            </div>
          </div>
          <p className="mfh-footer-desc">
            Family-run hatchery in Nootuvatty, Thrissur, Kerala. Raised in sunlit outdoor tubs and
            safely oxygen-packed for delivery across India.
          </p>
          <p className="mfh-footer-founder">
            Founder: <strong>@t_a_l_l___b_u_d_d_y</strong>
          </p>
        </div>

        {/* Navigation Column */}
        <div className="mfh-footer-col">
          <h4>Explore</h4>
          <a href="#showroom">Our Collection</a>
          <a href="#shipping">Live Delivery</a>
          <a href="#reviews">Customer Reviews</a>
          <a href="#gallery">YouTube &amp; Instagram</a>
          <a href="#inquiry">Order &amp; Farm Visit</a>
        </div>

        {/* Species Column */}
        <div className="mfh-footer-col">
          <h4>Farm Stock</h4>
          <a href="#showroom">Half Black Red Guppy</a>
          <a href="#showroom">Metallic Blue Dragon Guppy</a>
          <a href="#showroom">Koi Tuxedo Platy</a>
          <a href="#showroom">Snow White Polar Parrot</a>
          <a href="#showroom">Electric Blue Crayfish &amp; Acara</a>
        </div>

        {/* Contact & Location Column */}
        <div className="mfh-footer-col">
          <h4>Contact &amp; Location</h4>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            WhatsApp: +91 81291 20437
          </a>
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
            Instagram: @midhula_farm_hut (28.8K+)
          </a>
          <a href={youtubeUrl} target="_blank" rel="noopener noreferrer">
            YouTube: Midhula Farm Hut (91.6K+)
          </a>
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
            Nootuvatty, Thrissur, Kerala
          </a>
          <span>Pan-India Live Fish Dispatch</span>
        </div>
      </div>

      <div className="mfh-footer-bottom">
        <p className="mfh-footer-copy">
          © 2026 Midhula Farm Hut · Nootuvatty, Thrissur, Kerala. All rights reserved.
        </p>
        <p className="mfh-footer-copy">Oxygen-Packed Live Arrival Care · All-India Delivery</p>
      </div>
    </footer>
  )
}

export default Footer
