'use client'

import { useRef } from 'react'

export default function HeroVideo() {
  const videoRef = useRef(null)

  const stopOnLastFrame = () => {
    const video = videoRef.current
    if (!video) return

    // Do not seek backward: compressed video can jump to an earlier keyframe.
    // Pausing at `ended` preserves the actual final decoded frame.
    video.pause()
  }

  return (
    <div className="video-layer" aria-hidden="true">
      {/* Replace /public/rira-hero.mp4 with your final colour-graded hero film. */}
      <video ref={videoRef} autoPlay muted playsInline preload="auto" onEnded={stopOnLastFrame}>
        <source src="/rira-hero.mp4" type="video/mp4" />
      </video>
      <div className="video-warmth" />
      <div className="video-vignette" />
    </div>
  )
}
