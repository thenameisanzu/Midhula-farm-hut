'use client'

import React, { useEffect, useRef } from 'react'

const WaterClickEffect = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let rafId = null
    const ripples = []

    // Subtle cursor glow state (only for fine pointer / desktop mouse)
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    const cursor = { x: -200, y: -200, targetX: -200, targetY: -200, active: false, alpha: 0 }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const startLoop = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(render)
      }
    }

    const spawnRipple = (x, y) => {
      ripples.push({
        x,
        y,
        age: 0,
        duration: 28, // ~450ms quick, crisp ripple
        maxRadius: 34,
      })
      startLoop()
    }

    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)

      // 1. Very subtle neutral cursor ambient glow (desktop)
      if (isFinePointer) {
        cursor.x += (cursor.targetX - cursor.x) * 0.16
        cursor.y += (cursor.targetY - cursor.y) * 0.16
        const targetAlpha = cursor.active ? 1 : 0
        cursor.alpha += (targetAlpha - cursor.alpha) * 0.12

        if (cursor.alpha > 0.01) {
          const glow = ctx.createRadialGradient(cursor.x, cursor.y, 0, cursor.x, cursor.y, 130)
          glow.addColorStop(0, `rgba(255, 255, 255, ${0.055 * cursor.alpha})`)
          glow.addColorStop(0.5, `rgba(255, 255, 255, ${0.02 * cursor.alpha})`)
          glow.addColorStop(1, 'rgba(255, 255, 255, 0)')

          ctx.beginPath()
          ctx.arc(cursor.x, cursor.y, 130, 0, Math.PI * 2)
          ctx.fillStyle = glow
          ctx.fill()
        }
      }

      // 2. Single quick, transparent, ultra-subtle click ripple
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i]
        r.age += 1
        const t = r.age / r.duration
        if (t >= 1) {
          ripples.splice(i, 1)
          continue
        }

        const ease = 1 - Math.pow(1 - t, 3)
        const fade = Math.pow(1 - t, 1.8)
        const radius = 5 + r.maxRadius * ease

        const waveGrad = ctx.createRadialGradient(
          r.x,
          r.y,
          Math.max(0, radius - 7),
          r.x,
          r.y,
          radius + 2
        )
        waveGrad.addColorStop(0, 'rgba(255, 255, 255, 0)')
        waveGrad.addColorStop(0.65, `rgba(255, 255, 255, ${0.14 * fade})`)
        waveGrad.addColorStop(1, 'rgba(255, 255, 255, 0)')

        ctx.beginPath()
        ctx.arc(r.x, r.y, radius + 2, 0, Math.PI * 2)
        ctx.fillStyle = waveGrad
        ctx.fill()
      }

      const cursorMoving =
        isFinePointer &&
        (cursor.alpha > 0.01 ||
          Math.abs(cursor.targetX - cursor.x) > 0.5 ||
          Math.abs(cursor.targetY - cursor.y) > 0.5)

      if (ripples.length > 0 || cursorMoving) {
        rafId = requestAnimationFrame(render)
      } else {
        rafId = null
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      }
    }

    const onPointerDown = (e) => {
      spawnRipple(e.clientX, e.clientY)
    }

    const onPointerMove = (e) => {
      if (!isFinePointer || e.pointerType !== 'mouse') return
      cursor.targetX = e.clientX
      cursor.targetY = e.clientY
      cursor.active = true
      startLoop()
    }

    const onPointerLeave = () => {
      cursor.active = false
    }

    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('mouseleave', onPointerLeave)

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('mouseleave', onPointerLeave)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 9999,
      }}
    />
  )
}

export default WaterClickEffect
