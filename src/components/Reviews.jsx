'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'

const Reviews = () => {
  const [zoomed, setZoomed] = useState(false)

  const chats = [
    {
      id: 1,
      message: 'All fishes safely reach brother 😊 Packing Vera level 🔥🔥',
      buyer: 'WhatsApp Buyer · Kerala',
      time: '3:35 PM',
    },
    {
      id: 2,
      message:
        'Thankuu keti... Meen ellam ok annu ❤️❤️❤️❤️ Thanku so much... Aquarium il ittit pic ayakkam.',
      buyer: 'WhatsApp Buyer · Thrissur',
      time: '7:07 PM',
    },
    {
      id: 3,
      message: 'Bro fish kitty ellam... Safe ahnuu. Good bro and also fishes good quality bro.',
      buyer: 'WhatsApp Buyer · Courier Order',
      time: '2:23 PM',
    },
  ]

  return (
    <section id="reviews" className="mfh-section">
      <div className="mfh-reviews-stage">
        {/* Seamlessly blended background collage */}
        <div className="mfh-reviews-bg" aria-hidden="true">
          <img
            src="/images/whatsapp_reviews.jpg"
            alt=""
            loading="lazy"
          />
          <div className="mfh-reviews-scrim" />
        </div>

        {/* Left Editorial Column */}
        <motion.div
          className="mfh-reviews-left"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
            <svg viewBox="0 0 32 32" width="22" height="22" fill="none" aria-hidden="true">
              <path
                fill="#25D366"
                d="M16 3C8.82 3 3 8.82 3 16c0 2.45.68 4.74 1.86 6.69L3.11 29.06l6.53-1.71C11.52 28.39 13.69 29 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3z"
              />
              <path
                fill="#FFFFFF"
                d="M21.81 18.77c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.32-.16-1.34-.49-2.56-1.58-.95-.84-1.59-1.88-1.77-2.2-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.36-.26-.62-.52-.53-.72-.54-.18-.01-.39-.01-.61-.01-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65s1.14 3.06 1.3 3.27c.16.22 2.25 3.43 5.44 4.81.76.33 1.35.53 1.81.67.76.24 1.46.21 2.01.13.61-.09 1.88-.77 2.14-1.51.27-.74.27-1.37.19-1.51-.08-.13-.32-.21-.64-.37z"
              />
            </svg>
            <p className="mfh-label" style={{ margin: 0 }}>
              04 · Happy Customers
            </p>
          </div>
          <h2 className="mfh-h2">Real WhatsApp Feedback</h2>
          <p className="mfh-lead">
            Straight from our customer chats after they unboxed their LIVE FISH cartons at home.
          </p>
          <button
            type="button"
            onClick={() => setZoomed(true)}
            className="mfh-reviews-zoom-btn"
          >
            <span>View Full Chat Screenshots</span>
            <span aria-hidden="true">↗</span>
          </button>
        </motion.div>

        {/* Right Floating Liquid Glass WhatsApp Bubbles */}
        <div className="mfh-chat-stack">
          {chats.map((chat, idx) => (
            <motion.div
              key={chat.id}
              className="mfh-chat-bubble"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -3, x: 4 }}
            >
              <p className="mfh-chat-text">“{chat.message}”</p>
              <div className="mfh-chat-meta">
                <span>{chat.buyer}</span>
                <span className="mfh-chat-ticks">
                  {chat.time} · ✓✓
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {zoomed && (
        <div
          className="mfh-lightbox"
          onClick={() => setZoomed(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Real WhatsApp Customer Chats"
        >
          <div className="mfh-lightbox-box" onClick={(e) => e.stopPropagation()}>
            <img
              src="/images/whatsapp_reviews.jpg"
              alt="Real WhatsApp customer feedback screenshots"
            />
            <button
              type="button"
              className="mfh-lightbox-close"
              onClick={() => setZoomed(false)}
              aria-label="Close preview"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

export default Reviews
