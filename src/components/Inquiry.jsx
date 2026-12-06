'use client'

import React, { useRef, useState } from 'react'

const Inquiry = ({ selectedStrain, setSelectedStrain }) => {
  const [formData, setFormData] = useState({ name: '', location: '', message: '' })
  const [dragX, setDragX] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [isSent, setIsSent] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const trackRef = useRef(null)
  const startXRef = useRef(0)
  const maxDragRef = useRef(0)

  const whatsappDirectUrl = `https://wa.me/918129120437?text=${encodeURIComponent(
    `Hi Midhula Farm Hut! I'd like to order: ${selectedStrain}.${
      formData.name ? ` Name: ${formData.name}.` : ''
    }${formData.location ? ` Delivery City/Pin: ${formData.location}.` : ''}${
      formData.message ? ` Note: ${formData.message}` : ''
    }`
  )}`

  const triggerWhatsApp = () => {
    setIsSent(true)
    window.open(whatsappDirectUrl, '_blank', 'noopener,noreferrer')
    setTimeout(() => {
      setIsSent(false)
      setDragX(0)
    }, 2600)
  }

  const handlePointerDown = (e) => {
    if (isSent) return
    if (!formData.name.trim() || !formData.location.trim()) {
      setErrorMsg('Please enter your Name and City & Pincode before sliding.')
      return
    }
    setErrorMsg('')
    const track = trackRef.current
    if (!track) return
    maxDragRef.current = track.clientWidth - 56
    startXRef.current = e.clientX - dragX
    setIsDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e) => {
    if (!isDragging || isSent) return
    const nextX = Math.max(0, Math.min(e.clientX - startXRef.current, maxDragRef.current))
    setDragX(nextX)
  }

  const handlePointerUp = () => {
    if (!isDragging) return
    setIsDragging(false)
    if (maxDragRef.current > 0 && dragX >= maxDragRef.current * 0.82) {
      setDragX(maxDragRef.current)
      triggerWhatsApp()
    } else {
      setDragX(0)
    }
  }

  const progress = maxDragRef.current > 0 ? Math.min(1, dragX / maxDragRef.current) : 0

  return (
    <section id="inquiry" className="mfh-section">
      <div className="mfh-inquiry-grid mfh-reveal">
        <div className="mfh-inquiry-left">
          <div>
            <p className="mfh-label">05 · Order &amp; Visit</p>
            <h2 className="mfh-h2" style={{ marginBottom: '14px' }}>
              Order on WhatsApp or Visit Us
            </h2>
            <p className="mfh-lead">
              Fill in your details and slide the WhatsApp icon to send your order to{' '}
              <strong>+91 81291 20437</strong>, or visit our farm in Nootuvatty, Thrissur.
            </p>
          </div>

          <div className="mfh-visit-card">
            <div className="mfh-visit-head">
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path
                    fill="#EA4335"
                    d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
                  />
                  <circle cx="12" cy="9" r="2.7" fill="#FFFFFF" />
                </svg>
                <strong>Nootuvatty, Thrissur, Kerala</strong>
              </div>
              <a
                href="https://maps.google.com/?q=Nootuvatty,Thrissur,Kerala"
                target="_blank"
                rel="noopener noreferrer"
                className="mfh-visit-link"
              >
                Directions ↗
              </a>
            </div>
            <div className="mfh-map-embed" style={{ height: '190px' }}>
              <iframe
                title="Midhula Farm Hut Location — Nootuvatty, Thrissur"
                src="https://maps.google.com/maps?q=Nootuvatty,Thrissur,Kerala&t=&z=14&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        <form onSubmit={(e) => e.preventDefault()} className="mfh-form mfh-glass">
          <div className="mfh-field">
            <label htmlFor="mfh-name">Name</label>
            <input
              id="mfh-name"
              type="text"
              required
              placeholder="Arjun Nair"
              value={formData.name}
              onChange={(e) => {
                setFormData({ ...formData, name: e.target.value })
                if (errorMsg) setErrorMsg('')
              }}
              className="mfh-input"
            />
          </div>

          <div className="mfh-field">
            <label htmlFor="mfh-location">City &amp; Pincode</label>
            <input
              id="mfh-location"
              type="text"
              required
              placeholder="Thrissur, 680001"
              value={formData.location}
              onChange={(e) => {
                setFormData({ ...formData, location: e.target.value })
                if (errorMsg) setErrorMsg('')
              }}
              className="mfh-input"
            />
          </div>

          <div className="mfh-field mfh-form-full">
            <label htmlFor="mfh-strain">Which fish do you want?</label>
            <select
              id="mfh-strain"
              value={selectedStrain}
              onChange={(e) => setSelectedStrain(e.target.value)}
              className="mfh-select"
            >
              <option value="Half Black Red Guppy">Half Black Red Guppy (₹180 / pair)</option>
              <option value="Metallic Blue Dragon Guppy">
                Metallic Blue Dragon Guppy (₹220 / pair)
              </option>
              <option value="Koi Tuxedo Platy">Koi Tuxedo Platy (₹90 / pair)</option>
              <option value="Snow White Polar Parrot">
                Snow White Polar Parrot (₹250 / pair)
              </option>
              <option value="Electric Blue Crayfish">Electric Blue Crayfish (₹450)</option>
              <option value="Electric Blue Acara">Electric Blue Acara (₹350)</option>
              <option value="Custom Farm Combo / Wholesale">
                Custom Farm Combo / Wholesale Inquiry
              </option>
            </select>
          </div>

          <div className="mfh-field mfh-form-full">
            <label htmlFor="mfh-note">Quantity or questions (Optional)</label>
            <textarea
              id="mfh-note"
              rows="3"
              placeholder="How many pairs do you need, or want a tank video?"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="mfh-textarea"
            />
          </div>

          <div className="mfh-form-actions mfh-form-full">
            <div ref={trackRef} className="mfh-slide-track" aria-label="Slide to order on WhatsApp">
              <div
                className="mfh-slide-fill"
                style={{
                  width: dragX > 0 ? `${dragX + 52}px` : '0px',
                  transition: isDragging ? 'none' : 'width 0.25s ease',
                }}
              />
              <span
                className="mfh-slide-label"
                style={{ opacity: isSent ? 1 : Math.max(0.15, 1 - progress * 1.4) }}
              >
                {isSent ? 'Opening WhatsApp…' : 'Slide to send on WhatsApp →'}
              </span>
              <div
                role="slider"
                tabIndex={0}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(progress * 100)}
                aria-label="Slide WhatsApp icon to send order"
                className="mfh-slide-thumb"
                style={{
                  transform: `translateX(${dragX}px)`,
                  transition: isDragging ? 'none' : 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    if (!formData.name.trim() || !formData.location.trim()) {
                      setErrorMsg('Please enter your Name and City & Pincode before sliding.')
                      return
                    }
                    triggerWhatsApp()
                  }
                }}
              >
                {/* Official WhatsApp Vector Icon */}
                <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M16 3C8.82 3 3 8.82 3 16C3 18.45 3.68 20.74 4.86 22.69L3.11 29.06L9.64 27.35C11.52 28.39 13.69 29 16 29C23.18 29 29 23.18 29 16C29 8.82 23.18 3 16 3ZM16 26.6C13.94 26.6 12.02 26.01 10.39 24.99L9.99 24.75L6.11 25.77L7.15 21.99L6.88 21.57C5.76 19.86 5.15 17.85 5.15 15.75C5.15 9.91 9.91 5.15 15.75 5.15C21.59 5.15 26.35 9.91 26.35 15.75C26.35 21.59 21.84 26.6 16 26.6ZM21.81 18.77C21.49 18.61 19.93 17.84 19.64 17.74C19.35 17.63 19.14 17.58 18.93 17.9C18.72 18.22 18.11 18.93 17.93 19.14C17.74 19.35 17.56 19.38 17.24 19.22C16.92 19.06 15.9 18.73 14.68 17.64C13.73 16.8 13.09 15.76 12.91 15.44C12.72 15.12 12.89 14.95 13.05 14.79C13.19 14.65 13.37 14.42 13.53 14.23C13.69 14.05 13.74 13.91 13.85 13.7C13.95 13.49 13.9 13.3 13.82 13.14C13.74 12.98 13.11 11.42 12.84 10.78C12.58 10.16 12.32 10.25 12.12 10.24C11.94 10.23 11.73 10.23 11.51 10.23C11.3 10.23 10.96 10.31 10.67 10.63C10.38 10.95 9.56 11.72 9.56 13.28C9.56 14.84 10.7 16.34 10.86 16.55C11.02 16.77 13.11 19.98 16.3 21.36C17.06 21.69 17.65 21.89 18.11 22.03C18.87 22.27 19.57 22.24 20.12 22.16C20.73 22.07 22 21.39 22.26 20.65C22.53 19.91 22.53 19.28 22.45 19.14C22.37 19.01 22.13 18.93 21.81 18.77Z"
                    fill="#FFFFFF"
                  />
                </svg>
              </div>
            </div>
            {errorMsg && <p className="mfh-slide-error">{errorMsg}</p>}
          </div>
        </form>
      </div>
    </section>
  )
}

export default Inquiry
