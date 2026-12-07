'use client'

import React from 'react'

const Hero = () => {
  const whatsappUrl =
    "https://wa.me/918129120437?text=Hi%20Midhula%20Farm%20Hut!%20I'd%20like%20to%20see%20today's%20available%20stock."

  return (
    <section className="mfh-hero" aria-label="Midhula Farm Hut Hero">
      <div className="mfh-hero-video-wrap">
        <video
          src="/video/hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="mfh-hero-video"
          controls={false}
        />
      </div>
      <div className="mfh-hero-scrim" aria-hidden="true" />

      <div className="mfh-hero-inner">
        <div>
          <p className="mfh-hero-kicker">Nootuvatty, Thrissur · Kerala</p>
          <h1 className="mfh-hero-title">
            Healthy Fish,
            <br />
            Straight from Our Farm.
          </h1>
          <p className="mfh-hero-desc">
            We breed Fancy Guppies, Bettas, Shrimp, and Crayfish in sunlit outdoor tubs here in
            Thrissur. Safely oxygen-packed and delivered across India.
          </p>
          <div className="mfh-hero-actions">
            <a href="#showroom" className="mfh-btn-solid">
              See Our Fish
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mfh-btn-glass"
            >
              Message on WhatsApp
            </a>
          </div>
        </div>

        <div className="mfh-hero-meta" aria-label="Farm Highlights">
          <div className="mfh-meta-item">
            <div className="mfh-meta-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <defs>
                  <linearGradient id="heroIgGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#FD5949" />
                    <stop offset="50%" stopColor="#D6249F" />
                    <stop offset="100%" stopColor="#285AEB" />
                  </linearGradient>
                </defs>
                <rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#heroIgGrad)" />
                <circle cx="12" cy="12" r="4.2" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
                <circle cx="17.2" cy="6.8" r="1.2" fill="#FFFFFF" />
              </svg>
            </div>
            <div className="mfh-meta-text">
              <strong>28.8K+</strong>
              <span>Instagram followers</span>
            </div>
          </div>

          <div className="mfh-meta-item">
            <div className="mfh-meta-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path
                  fill="#FF0000"
                  d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8z"
                />
                <path fill="#FFFFFF" d="M9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
              </svg>
            </div>
            <div className="mfh-meta-text">
              <strong>91.6K+</strong>
              <span>YouTube subscribers</span>
            </div>
          </div>

          <div className="mfh-meta-item">
            <div className="mfh-meta-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2l7 3.5v6c0 4.8-3 8.9-7 10.5-4-1.6-7-5.7-7-10.5v-6L12 2z"
                  fill="rgba(34, 197, 94, 0.2)"
                  stroke="#22c55e"
                  strokeWidth="1.8"
                />
                <path
                  d="M8.5 12.2l2.3 2.3 4.7-4.8"
                  stroke="#22c55e"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="mfh-meta-text">
              <strong>100%</strong>
              <span>Live arrival care</span>
            </div>
          </div>

          <div className="mfh-meta-item">
            <div className="mfh-meta-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="4" width="15" height="12" rx="2" fill="rgba(56, 189, 248, 0.16)" />
                <path d="M16 8h4l3 3v5h-7V8z" fill="rgba(56, 189, 248, 0.16)" />
                <circle cx="5.5" cy="18.5" r="2" fill="#38bdf8" />
                <circle cx="18.5" cy="18.5" r="2" fill="#38bdf8" />
              </svg>
            </div>
            <div className="mfh-meta-text">
              <strong>All-India Delivery</strong>
              <span>Safe oxygen packing</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
