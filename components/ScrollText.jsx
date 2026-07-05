'use client'

import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function ScrollText({ chapters }) {
  const root = useRef(null)

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const context = gsap.context(() => {
      const panels = gsap.utils.toArray('.story-panel')

      gsap.set(panels, { autoAlpha: 0, y: 55, filter: 'blur(8px)' })
      gsap.set(panels[0], { autoAlpha: 1, y: 0, filter: 'blur(0px)' })

      // One master timeline prevents separate chapter animations from overlapping
      // when the user scrolls quickly. Adjust each hold duration to change pacing.
      const story = gsap.timeline({
        scrollTrigger: {
          trigger: '.hero-scroll',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.65,
        },
      })

      panels.forEach((panel, index) => {
        story.to({}, { duration: index === 0 ? 0.8 : 1 })

        if (index < panels.length - 1) {
          story
            .to(panel, {
              autoAlpha: 0,
              y: -45,
              filter: 'blur(8px)',
              duration: 0.3,
              ease: 'power1.inOut',
            })
            .fromTo(
              panels[index + 1],
              { autoAlpha: 0, y: 55, filter: 'blur(8px)' },
              {
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                duration: 0.3,
                ease: 'power1.inOut',
                immediateRender: false,
              },
              '>',
            )
        }
      })

      gsap.to('.video-layer video', {
        scale: 1.1,
        yPercent: -2,
        ease: 'none',
        scrollTrigger: { trigger: '.hero-scroll', start: 'top top', end: 'bottom bottom', scrub: 1.5 },
      })
    }, root)

    return () => context.revert()
  }, [])

  return (
    <div className="story-stage" ref={root}>
      {chapters.map((chapter, index) => (
        <article className={`story-panel story-panel-${index + 1}`} key={chapter.title}>
          <p>{chapter.eyebrow}</p>
          <h1>{chapter.title}</h1>
          <div className="flourish"><span />✦<span /></div>
          <p className="story-copy">{chapter.copy}</p>
          {index === chapters.length - 1 && (
            <a className="button story-button" href="#contact">Begin your celebration</a>
          )}
        </article>
      ))}
    </div>
  )
}
