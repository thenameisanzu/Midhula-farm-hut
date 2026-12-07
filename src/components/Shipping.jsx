'use client'

import React from 'react'

const Shipping = () => {
  return (
    <section id="shipping" className="mfh-section">
      <div className="mfh-split mfh-reveal">
        <div className="mfh-split-media">
          <img
            src="/images/live_fish_boxes.webp"
            alt="Midhula Farm Hut LIVE FISH labeled courier boxes ready for dispatch"
            loading="lazy"
          />
        </div>

        <div>
          <p className="mfh-label">02 · Live Delivery</p>
          <h2 className="mfh-h2">Packed &amp; Labeled for Safe Transit</h2>

          <ul className="mfh-list">
            <li className="mfh-list-item">
              <strong>Fresh Oxygen</strong>
              <p>
                Inside every box, each bag is filled with 20% clean farm water and 80% pure oxygen
                so your fish breathe easily on the way.
              </p>
            </li>
            <li className="mfh-list-item">
              <strong>Double Bags</strong>
              <p>
                We use thick double-layered bags with rounded corners so nothing leaks or gets
                stuck during courier handling.
              </p>
            </li>
            <li className="mfh-list-item">
              <strong>LIVE FISH Boxes</strong>
              <p>
                Clearly marked LIVE FISH cartons shipped across Kerala and India. Just take a
                quick unboxing video when your box arrives.
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Shipping
