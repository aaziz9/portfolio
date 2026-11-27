import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)
gsap.defaults({ ease: 'expo.out' })

export const MOTION_OK = '(prefers-reduced-motion: no-preference)'

export function startSmoothScroll() {
  if (!window.matchMedia(MOTION_OK).matches) return () => {}
  const header = document.querySelector('header')
  const lenis = new Lenis({ lerp: 0.11, anchors: { offset: -(header?.offsetHeight ?? 60) } })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (time) => lenis.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return () => {
    gsap.ticker.remove(tick)
    lenis.destroy()
  }
}

export { gsap, ScrollTrigger, SplitText, useGSAP }
