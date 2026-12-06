'use client'

import React from 'react'
import { motion } from 'framer-motion'

const Gallery = () => {
  const youtubeUrl = 'https://www.youtube.com/channel/UCUtYMR_G5RFADsxhUkESfoQ'
  const instagramUrl = 'https://www.instagram.com/midhula_farm_hut/'
  const mapsUrl = 'https://maps.google.com/?q=Nootuvatty,Thrissur,Kerala'

  const youtubeVideos = [
    {
      id: 'yt-1',
      title: 'New Guppy Farm Setup from Profits',
      meta: 'Midhula Farm Hut · 3.5K views',
      duration: '10:25',
      thumbnail: '/images/yt_thumb_1.jpg',
      href: youtubeUrl,
    },
    {
      id: 'yt-2',
      title: 'Outdoor Pond Full of Red Jewel Babies',
      meta: 'Midhula Farm Hut · 12K views',
      duration: '9:44',
      thumbnail: '/images/yt_thumb_2.jpg',
      href: youtubeUrl,
    },
    {
      id: 'yt-3',
      title: 'Best Food For Fishes at Our Farm',
      meta: 'Midhula Farm Hut · 7.8K views',
      duration: '12:59',
      thumbnail: '/images/yt_thumb_3.jpg',
      href: youtubeUrl,
    },
  ]

  const instagramReels = [
    {
      id: 'ig-1',
      tag: 'Starting ₹30',
      title: 'Neocaridina Dwarf Shrimp Colony',
      likes: '1.4K',
      thumbnail: '/images/ig_thumb_1.jpg',
      href: instagramUrl,
    },
    {
      id: 'ig-2',
      tag: 'Fresh Stock',
      title: 'Koi Platies & Livebearers',
      likes: '980',
      thumbnail: '/images/ig_thumb_2.jpg',
      href: instagramUrl,
    },
    {
      id: 'ig-3',
      tag: 'Collector Pick',
      title: 'Electric Blue Crayfish Juveniles',
      likes: '2.1K',
      thumbnail: '/images/ig_thumb_3.jpg',
      href: instagramUrl,
    },
  ]

  return (
    <section id="gallery" className="mfh-section">
      <div className="mfh-section-top mfh-reveal">
        <div>
          <p className="mfh-label">02 · Follow &amp; Visit</p>
          <h2 className="mfh-h2">Watch Us on YouTube &amp; Instagram</h2>
        </div>
        <p className="mfh-lead">
          See how we raise our fish at our Nootuvatty farm, or drop by for a local pickup.
        </p>
      </div>

      <div className="mfh-platform-stack">
        {/* 1. Authentic YouTube Channel Layout */}
        <motion.div
          className="mfh-platform-group"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mfh-yt-channel-bar">
            <div className="mfh-yt-channel-left">
              <img
                src="/images/mfh_logo.png"
                alt="Midhula Farm Hut YouTube"
                className="mfh-yt-avatar"
              />
              <div>
                <h3 className="mfh-yt-channel-name">
                  <span>Midhula Farm Hut</span>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="#94a3b8" aria-hidden="true">
                    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-1.9 14.7L6 12.6l1.4-1.4 2.7 2.7 6.5-6.5 1.4 1.4-7.9 7.9z" />
                  </svg>
                </h3>
                <div className="mfh-yt-channel-stats">
                  @midhula_farm_hut · 91.6K subscribers · Farm Vlogs
                </div>
              </div>
            </div>

            <a
              href={youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mfh-yt-sub-btn"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path
                  fill="#FF0000"
                  d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8z"
                />
                <path fill="#FFFFFF" d="M9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
              </svg>
              <span>Watch on YouTube</span>
            </a>
          </div>

          <div className="mfh-yt-grid">
            {youtubeVideos.map((vid, idx) => (
              <motion.a
                key={vid.id}
                href={vid.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mfh-yt-card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
              >
                <div className="mfh-yt-thumb">
                  <img src={vid.thumbnail} alt={vid.title} loading="lazy" />
                  <div className="mfh-yt-play-overlay">
                    <div className="mfh-yt-play-badge">
                      <svg viewBox="0 0 24 24" width="22" height="22" fill="#FFFFFF">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                  <span className="mfh-yt-duration">{vid.duration}</span>
                  <div className="mfh-yt-progress" aria-hidden="true" />
                </div>

                <div className="mfh-yt-info">
                  <img
                    src="/images/mfh_logo.png"
                    alt=""
                    className="mfh-yt-mini-avatar"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="mfh-yt-title">{vid.title}</div>
                    <div className="mfh-yt-meta">{vid.meta}</div>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* 2. Authentic Instagram Profile & Reels Layout */}
        <motion.div
          className="mfh-platform-group"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mfh-ig-profile-bar">
            <div className="mfh-ig-profile-left">
              <div className="mfh-ig-story-ring">
                <img
                  src="/images/mfh_logo.png"
                  alt="@midhula_farm_hut"
                  className="mfh-ig-avatar"
                />
              </div>
              <div>
                <h3 className="mfh-ig-handle">
                  <span>midhula_farm_hut</span>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="#0095f6" aria-hidden="true">
                    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-1.9 14.7L6 12.6l1.4-1.4 2.7 2.7 6.5-6.5 1.4 1.4-7.9 7.9z" />
                  </svg>
                </h3>
                <div className="mfh-ig-stats">
                  <strong>1,578+</strong> posts · <strong>28.8K</strong> followers · Thrissur,
                  Kerala
                </div>
              </div>
            </div>

            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mfh-ig-follow-btn"
            >
              Follow on Instagram ↗
            </a>
          </div>

          <div className="mfh-ig-grid">
            {instagramReels.map((reel, idx) => (
              <motion.a
                key={reel.id}
                href={reel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mfh-ig-card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
              >
                <img src={reel.thumbnail} alt={reel.title} loading="lazy" />

                <div className="mfh-ig-reel-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#FFFFFF" strokeWidth="1.8">
                    <rect x="3" y="3" width="18" height="18" rx="4" />
                    <path d="M10 8l6 4-6 4V8z" fill="#FFFFFF" stroke="none" />
                  </svg>
                </div>

                <div className="mfh-ig-hover-stats" aria-hidden="true">
                  <span className="mfh-ig-stat-pill">♥ {reel.likes}</span>
                </div>

                <div className="mfh-ig-caption-bar">
                  <span>{reel.tag}</span>
                  <strong>{reel.title}</strong>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* 3. Seamless Google Maps Location Strip */}
        <motion.div
          className="mfh-map-strip"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mfh-map-info">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path
                  fill="#EA4335"
                  d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
                />
                <circle cx="12" cy="9" r="2.7" fill="#FFFFFF" />
              </svg>
              <span className="mfh-label" style={{ margin: 0 }}>
                Farm Location
              </span>
            </div>

            <h3 style={{ margin: 0, fontSize: '1.45rem', fontWeight: 700 }}>
              Nootuvatty, Thrissur
            </h3>

            <p className="mfh-map-address">
              Want to visit the farm or pick up fish in person? Just message us on WhatsApp before
              coming so we can keep your fish ready.
            </p>

            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="mfh-hub-link">
              Get Directions on Google Maps ↗
            </a>
          </div>

          <div className="mfh-map-embed">
            <iframe
              title="Midhula Farm Hut Location — Nootuvatty, Thrissur"
              src="https://maps.google.com/maps?q=Nootuvatty,Thrissur,Kerala&t=&z=14&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Gallery
