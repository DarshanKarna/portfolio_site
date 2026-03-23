'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)) }

const SCATTER_TRANSFORMS: Record<
  number,
  { x: string; y: string; rotate: number }
> = {
  1: { x: '-15%', y: '60%', rotate: 8 },
  2: { x: '-30%', y: '30%', rotate: 4 },
  3: { x: '-20%', y: '40%', rotate: -6 },
  4: { x: '0%', y: '8%', rotate: -8 },
  5: { x: '0%', y: '-20%', rotate: 5 },
  6: { x: '0%', y: '20%', rotate: -3 },
  7: { x: '0%', y: '-40%', rotate: -5 },
  8: { x: '0%', y: '15%', rotate: 10 },
  9: { x: '10%', y: '-10%', rotate: 5 },
  10: { x: '-10%', y: '10%', rotate: -5 },
  11: { x: '20%', y: '-20%', rotate: 8 },
  12: { x: '-20%', y: '20%', rotate: -8 },
  13: { x: '15%', y: '-15%', rotate: 6 },
  14: { x: '-15%', y: '15%', rotate: -6 },
}

interface FancyTextHoverProps {
  text: string
  className?: string
}

export default function FancyTextHover({
  text,
  className,
}: FancyTextHoverProps) {
  const containerRef = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      const onEnter = () => {
        const outers = containerRef.current?.querySelectorAll<HTMLElement>('.char-outer')
        const inners = containerRef.current?.querySelectorAll<HTMLElement>('.char-inner')

        let charIndex = 0;
        outers?.forEach((outer) => {
          gsap.killTweensOf(outer)
          charIndex++;
          const transform = SCATTER_TRANSFORMS[(charIndex % 14) + 1]
          if (transform) {
            gsap.to(outer, {
              xPercent: parseFloat(transform.x),
              yPercent: parseFloat(transform.y),
              rotation: transform.rotate,
              duration: 0.2,
              ease: 'power3.inOut',
            })
          }
        })

        inners?.forEach((inner) => {
          gsap.killTweensOf(inner)
          gsap.to(inner, {
            keyframes: [
              { yPercent: 0, duration: 0 },
              { yPercent: -3, duration: 2.5, ease: 'power3.inOut' },
              { yPercent: 0, duration: 2.5, ease: 'power3.inOut' },
            ],
            repeat: -1,
            delay: Math.random() * 0.5,
          })
        })
      }

      const onLeave = () => {
        const outers = containerRef.current?.querySelectorAll<HTMLElement>('.char-outer')
        const inners = containerRef.current?.querySelectorAll<HTMLElement>('.char-inner')

        outers?.forEach((outer) => {
          gsap.killTweensOf(outer)
          gsap.to(outer, { xPercent: 0, yPercent: 0, rotation: 0, duration: 0.35, ease: 'power3.inOut' })
        })

        inners?.forEach((inner) => {
          gsap.killTweensOf(inner)
          gsap.to(inner, { yPercent: 0, duration: 0.35, ease: 'power3.inOut' })
        })
      }

      containerRef.current?.addEventListener('mouseenter', onEnter)
      containerRef.current?.addEventListener('mouseleave', onLeave)

      return () => {
        containerRef.current?.removeEventListener('mouseenter', onEnter)
        containerRef.current?.removeEventListener('mouseleave', onLeave)
      }
    },
    { scope: containerRef }
  )

  return (
    <span ref={containerRef} className={cn('inline-block cursor-default', className)}>
      {text.split('').map((char, i) => {
        if (char === ' ') return <span key={i}>&nbsp;</span>
        if (char === '\n') return <br key={i} />
        
        return (
          <span key={i} className="char-outer inline-block transition-transform duration-300 ease-[cubic-bezier(0.76,0,0.24,1)]">
            <span className="char-inner inline-block">
              <span className={cn("inline-block", char === '.' && "text-accent drop-shadow-[0_0_10px_rgba(94,106,210,0.5)]")}>{char}</span>
            </span>
          </span>
        )
      })}
    </span>
  )
}
