import { useState, useRef, useCallback } from 'react'
import './BeforeAfterSlider.css'

/**
 * Drag-to-reveal before/after comparison slider for a single image pair.
 */
export default function BeforeAfterSlider({ pair }) {
  const { label, before, after } = pair

  const [pos, setPos]           = useState(50)
  const [dragging, setDragging] = useState(false)
  const [touched, setTouched]   = useState(false)
  const containerRef            = useRef(null)

  const calcPos = useCallback((clientX) => {
    const rect = containerRef.current.getBoundingClientRect()
    return Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100))
  }, [])

  const handleMove = (clientX) => {
    setPos(calcPos(clientX))
    if (!touched) setTouched(true)
  }

  return (
    <div className="ba-slider-wrap">
      {label && <p className="ba-slider-wrap__label">{label}</p>}

      <div
        className={`ba-slider${dragging ? ' ba-slider--dragging' : ''}`}
        ref={containerRef}
        onMouseMove={(e) => { if (dragging) handleMove(e.clientX) }}
        onMouseUp={() => setDragging(false)}
        onMouseLeave={() => setDragging(false)}
        onTouchMove={(e) => { e.preventDefault(); handleMove(e.touches[0].clientX) }}
        onTouchEnd={() => setDragging(false)}
      >
        {/* BEFORE */}
        <div className="ba-slider__before">
          <img src={before.img} alt={before.caption || 'Before'} draggable={false} />
          <span className="ba-slider__badge ba-slider__badge--before">Before</span>
          {before.caption && (
            <span className="ba-slider__caption ba-slider__caption--left">{before.caption}</span>
          )}
        </div>

        {/* AFTER — clipped */}
        <div className="ba-slider__after" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <img src={after.img} alt={after.caption || 'After'} draggable={false} />
          <span className="ba-slider__badge ba-slider__badge--after">After</span>
          {after.caption && (
            <span className="ba-slider__caption ba-slider__caption--right">{after.caption}</span>
          )}
        </div>

        {/* Divider */}
        <div className="ba-slider__line" style={{ left: `${pos}%` }} />

        {/* Handle */}
        <div
          className="ba-slider__handle"
          style={{ left: `${pos}%` }}
          onMouseDown={() => setDragging(true)}
          onTouchStart={() => { setDragging(true); setTouched(true) }}
          role="slider"
          aria-label="Drag to compare before and after"
          aria-valuenow={Math.round(pos)}
          aria-valuemin={0}
          aria-valuemax={100}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft')  setPos((p) => Math.max(0,   p - 5))
            if (e.key === 'ArrowRight') setPos((p) => Math.min(100, p + 5))
          }}
        >
          <div className="ba-slider__handle-icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M7 4L2 10L7 16"  stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M13 4L18 10L13 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        {/* Hint */}
        {!touched && (
          <div className="ba-slider__hint">← Drag to compare →</div>
        )}
      </div>
    </div>
  )
}
