'use client'

import React from 'react'
import { motion } from 'framer-motion'

const Gallery = () => {
  const youtubeUrl = 'https://www.youtube.com/channel/UCUtYMR_G5RFADsxhUkESfoQ'
  const instagramUrl = 'https://www.instagram.com/midhula_farm_hut/'

  const youtubeVideos = [
    {
      id: 'yt-1',
      title: 'GUPPY യെ വിറ്റ് GUPPY FARM ഉണ്ടാക്കി | New guppy farm from the guppy profits',
      meta: '3.5K views',
      duration: '10:25',
      thumbnail: '/images/yt_thumb_1.webp',
      href: 'https://www.youtube.com/watch?v=rVtX4Ns7N9Y',
    },
    {
      id: 'yt-2',
      title: 'JEWEL മുട്ട വിരിഞ്ഞു | Outdoor Pond with full of Babies #Red jewel fish',
      meta: '12K views',
      duration: '9:44',
      thumbnail: '/images/yt_thumb_2.webp',
      href: 'https://www.youtube.com/watch?v=bm1VHR-sdbs',
    },
    {
      id: 'yt-3',
      title: 'മടിയന്മാർക്കുള്ള മീൻ തീറ്റ | Best Food For Fishes...But......',
      meta: '7.8K views',
      duration: '12:59',
      thumbnail: '/images/yt_thumb_3.webp',
      href: 'https://www.youtube.com/watch?v=RFvvwpDLLN0',
    },
  ]

  const instagramReels = [
    {
      id: 'ig-1',
      tag: 'Reel · Koi Stock',
      title: 'Orange & Black Koi',
      likes: '1.8K',
      thumbnail: '/images/ig_reel_1.webp',
      href: instagramUrl,
    },
    {
      id: 'ig-2',
      tag: 'Reel · Crayfish',
      title: 'Electric Blue Crayfish',
      likes: '2.4K',
      thumbnail: '/images/ig_reel_2.webp',
      href: instagramUrl,
    },
    {
      id: 'ig-3',
      tag: 'Reel · Breeding',
      title: 'Snow White Cichlid & Fry',
      likes: '3.1K',
      thumbnail: '/images/ig_reel_3.webp',
      href: instagramUrl,
    },
    {
      id: 'ig-4',
      tag: 'Reel · Livebearers',
      title: 'Red Tuxedo Platies',
      likes: '1.5K',
      thumbnail: '/images/ig_reel_4.webp',
      href: instagramUrl,
    },
    {
      id: 'ig-5',
      tag: 'Reel · Farm Update',
      title: 'Berried Crayfish Eggs',
      likes: '2.9K',
      thumbnail: '/images/ig_reel_5.webp',
      href: instagramUrl,
    },
  ]

  return (
    <section id="gallery" className="mfh-section">
      <div className="mfh-section-top mfh-reveal">
        <div>
          <p className="mfh-label">04 · Watch &amp; Follow</p>
          <h2 className="mfh-h2">Instagram &amp; YouTube</h2>
        </div>
        <p className="mfh-lead">
          See how we raise our fish at our Nootuvatty farm and catch daily stock drops.
        </p>
      </div>

      <div className="mfh-platform-stack">
        {/* 1. Primary Spotlight: Instagram 5-Reel Expanding Showcase (untouched) */}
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
                  src="/images/mfh_logo.webp"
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

        {/* 2. Compact 3-Column YouTube Grid */}
        <motion.div
          className="mfh-platform-group"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mfh-yt-channel-bar">
            <div className="mfh-yt-channel-left">
              <img
                src="/images/mfh_logo.webp"
                alt="Midhula Farm Hut YouTube"
                className="mfh-yt-avatar"
              />
              <div>
                <h3 className="mfh-yt-channel-name">
                  <span>Midhula Farm Hut</span>
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="#94a3b8" aria-hidden="true">
                    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-1.9 14.7L6 12.6l1.4-1.4 2.7 2.7 6.5-6.5 1.4 1.4-7.9 7.9z" />
                  </svg>
                </h3>
                <div className="mfh-yt-channel-stats">
                  @midhula_farm_hut · 91.6K subscribers
                </div>
              </div>
            </div>

            <a
              href={youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mfh-yt-sub-btn"
            >
              <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
                <path
                  fill="#FF0000"
                  d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8z"
                />
                <path fill="#FFFFFF" d="M9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
              </svg>
              <span>YouTube Channel ↗</span>
            </a>
          </div>

          <div className="mfh-yt-compact-grid">
            {youtubeVideos.map((vid) => (
              <a
                key={vid.id}
                href={vid.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mfh-yt-compact-card"
              >
                <div className="mfh-yt-thumb">
                  <img src={vid.thumbnail} alt={vid.title} loading="lazy" />
                  <div className="mfh-yt-play-overlay">
                    <div className="mfh-yt-play-badge">
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="#FFFFFF">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                  <span className="mfh-yt-duration">{vid.duration}</span>
                </div>
                <div>
                  <div className="mfh-yt-title">{vid.title}</div>
                  <div className="mfh-yt-meta" style={{ marginTop: '4px' }}>
                    {vid.meta}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Gallery
