'use client'

import React, { useState } from 'react'

const Showroom = ({ onInquire }) => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [quickViewItem, setQuickViewItem] = useState(null)

  const categories = ['All', 'Guppies', 'Bettas', 'Shrimp', 'Crayfish', 'Platies']

  const items = [
    {
      id: 'guppy-line',
      category: 'Guppies',
      name: 'Farm-Bred Fancy Guppies',
      tag: 'Breeding Pairs',
      strain: 'Dumbo Ear, Mosaic & Gold Koi',
      image: '/images/guppy_show.jpg',
      note: 'Raised in outdoor Thrissur tubs. Active, healthy pairs ready for your tank.',
      price: '₹180 / pair',
      origin: 'Outdoor Tub Raised',
      shipping: 'Ships across India',
    },
    {
      id: 'betta-red',
      category: 'Bettas',
      name: 'Super Red Halfmoon Betta',
      tag: 'Show Grade',
      strain: '180° Full Spread · Deep Red',
      image: '/images/full_red_ohm.png',
      note: 'Bright red full-spread tail. Kept in individual jars and fed well.',
      price: '₹650',
      origin: 'Individual Jar Raised',
      shipping: 'Video sent before packing',
    },
    {
      id: 'shrimp-line',
      category: 'Shrimp',
      name: 'Neocaridina Dwarf Shrimp',
      tag: 'Colony Stock',
      strain: 'Red Cherry, Blue Velvet & Yellow',
      image: '/images/shrimp_colony.jpg',
      note: 'Great tank cleaners for planted aquariums and moss setups.',
      price: 'From ₹30',
      origin: 'Planted Tub Raised',
      shipping: 'Packed with moss',
    },
    {
      id: 'crayfish-line',
      category: 'Crayfish',
      name: 'Electric Blue & Red Crayfish',
      tag: 'Young Stock',
      strain: 'Bright Blue & Red Colors',
      image: '/images/crayfish_blue.jpg',
      note: 'Healthy young crayfish with bright shells and good eating habits.',
      price: '₹450',
      origin: 'Clean Tank Raised',
      shipping: 'Packed separately',
    },
    {
      id: 'platy-line',
      category: 'Platies',
      name: 'Coral & Tuxedo Platies',
      tag: 'Easy Care',
      strain: 'Bright Community Fish',
      image: '/images/platy_red.jpg',
      note: 'Peaceful, colorful fish that are very easy to keep for beginners.',
      price: '₹90 / pair',
      origin: 'Outdoor Tub Raised',
      shipping: 'Ships across India',
    },
    {
      id: 'betta-blue',
      category: 'Bettas',
      name: 'Royal Blue & White Dumbo',
      tag: 'Limited Stock',
      strain: 'Metallic Blue · Big White Fins',
      image: '/images/royal_blue_ohm.png',
      note: 'Deep metallic blue with big white ear fins. Ask for a tank video on WhatsApp.',
      price: '₹750',
      origin: 'Individual Jar Raised',
      shipping: 'Video sent before packing',
    },
  ]

  const filteredItems =
    activeCategory === 'All' ? items : items.filter((item) => item.category === activeCategory)

  const getWhatsAppUrl = (itemName) =>
    `https://wa.me/918129120437?text=${encodeURIComponent(
      `Hi Midhula Farm Hut! Is ${itemName} available right now?`
    )}`

  return (
    <section id="showroom" className="mfh-section">
      <div className="mfh-section-top mfh-reveal">
        <div>
          <p className="mfh-label">01 · Our Collection</p>
          <h2 className="mfh-h2">Fish Ready to Ship</h2>
        </div>
        <p className="mfh-lead">
          All our fish are raised right here at our Nootuvatty farm. Tap any photo for details or
          message us on WhatsApp.
        </p>
      </div>

      <div className="mfh-tabs mfh-reveal" role="tablist" aria-label="Filter stock by category">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={activeCategory === cat}
            onClick={() => setActiveCategory(cat)}
            className={`mfh-tab ${activeCategory === cat ? 'is-active' : ''}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mfh-grid">
        {filteredItems.map((item) => (
          <article key={item.id} className="mfh-card mfh-reveal">
            <div
              className="mfh-card-media"
              onClick={() => setQuickViewItem(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') setQuickViewItem(item)
              }}
            >
              <img src={item.image} alt={item.name} loading="lazy" />
              <span className="mfh-stock-badge">
                <span className="mfh-stock-dot" />
                In Stock
              </span>
              <span className="mfh-card-price">{item.price}</span>
            </div>
            <div className="mfh-card-body">
              <div className="mfh-card-top">
                <h3 className="mfh-card-title">{item.name}</h3>
                <span className="mfh-card-tag">{item.tag}</span>
              </div>
              <p className="mfh-card-strain">{item.strain}</p>
              <p className="mfh-card-note">{item.note}</p>
              <div className="mfh-card-actions">
                <button
                  type="button"
                  onClick={() => setQuickViewItem(item)}
                  className="mfh-card-btn"
                >
                  Quick View
                </button>
                <a
                  href={getWhatsAppUrl(item.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mfh-card-wa"
                  style={{ gap: '6px' }}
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
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {quickViewItem && (
        <div
          className="mfh-modal-backdrop"
          onClick={() => setQuickViewItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={quickViewItem.name}
        >
          <div className="mfh-modal mfh-glass" onClick={(e) => e.stopPropagation()}>
            <div className="mfh-modal-media">
              <img src={quickViewItem.image} alt={quickViewItem.name} />
            </div>
            <div className="mfh-modal-body">
              <div>
                <p className="mfh-label" style={{ marginBottom: '6px' }}>
                  {quickViewItem.category} · {quickViewItem.price}
                </p>
                <h3 style={{ margin: '0 0 6px', fontSize: '1.3rem' }}>{quickViewItem.name}</h3>
                <p style={{ margin: '0 0 14px', color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                  {quickViewItem.strain}
                </p>
                <p style={{ margin: '0 0 18px', color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.55 }}>
                  {quickViewItem.note}
                </p>

                <div style={{ display: 'grid', gap: '8px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <div>
                    <strong style={{ color: 'var(--text-primary)' }}>Raised in:</strong>{' '}
                    {quickViewItem.origin}
                  </div>
                  <div>
                    <strong style={{ color: 'var(--text-primary)' }}>Delivery:</strong>{' '}
                    {quickViewItem.shipping}
                  </div>
                </div>
              </div>

              <div className="mfh-card-actions">
                <button
                  type="button"
                  className="mfh-card-btn"
                  onClick={() => {
                    const name = quickViewItem.name
                    setQuickViewItem(null)
                    onInquire(name)
                  }}
                >
                  Order via Form
                </button>
                <a
                  href={getWhatsAppUrl(quickViewItem.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mfh-card-wa"
                  style={{ gap: '6px' }}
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
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            <button
              type="button"
              className="mfh-modal-close"
              onClick={() => setQuickViewItem(null)}
              aria-label="Close details"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

export default Showroom
