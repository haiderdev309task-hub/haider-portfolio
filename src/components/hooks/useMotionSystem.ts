import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'
gsap.registerPlugin(ScrollTrigger, SplitText)
export function useMotionSystem() {
  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({ anchors: true })
      lenis.on('scroll', ScrollTrigger.update)
      const tick = (t: number) => lenis.raf(t * 1000)
      gsap.ticker.add(tick)
      const split = new SplitText('.split', { type: 'chars' })
      gsap.timeline({ delay: 0.9 })
        .from(split.chars, { yPercent: 60, opacity: 0, rotateX: -80, stagger: 0.06, duration: 0.9, ease: 'back.out(1.6)' })
        .from('.intro', { opacity: 0, y: 18, stagger: 0.09 }, '-=0.6')
        .from('.bar', { scaleX: 0, transformOrigin: 'left', stagger: 0.08, ease: 'expo.out' }, '<')
      gsap.to('.portrait', { yPercent: 14, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } })
      gsap.utils.toArray<HTMLElement>('.mask').forEach((el) => gsap.from(el, { clipPath: 'inset(0 100% 0 0)', x: -30, duration: 1.1, ease: 'power4.inOut', scrollTrigger: { trigger: el, start: 'top 85%', once: true } }))
      const words = new SplitText('.scrub', { type: 'words' })
      gsap.from(words.words, { opacity: 0.18, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '.scrub', start: 'top 85%', end: 'bottom 50%', scrub: true } })
      gsap.utils.toArray<HTMLElement>('.stone').forEach((el) => ScrollTrigger.create({ trigger: el, start: 'top 70%', toggleClass: 'lit', end: 'max' }))
      const inner = gsap.matchMedia()
      ScrollTrigger.config({ ignoreMobileResize: true })
      inner.add('(min-height: 560px)', () => {
        const track = document.querySelector<HTMLElement>('.track')!, clip = track.parentElement!
        track.classList.add('row')
        const dist = () => track.scrollWidth - clip.clientWidth + 80
        const tween = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.hpin', pin: true, anticipatePin: 1, scrub: true, end: () => `+=${dist()}`, invalidateOnRefresh: true, refreshPriority: 1 } })
        const focus = (e: FocusEvent) => { const c = (e.target as HTMLElement).closest<HTMLElement>('.card'); if (c && (e.target as HTMLElement).matches(':focus-visible')) lenis.scrollTo(tween.scrollTrigger!.start + Math.min(c.offsetLeft, dist())) }
        track.addEventListener('focusin', focus)
        return () => { track.removeEventListener('focusin', focus); track.classList.remove('row') }
      })
      const fine = matchMedia('(pointer: fine)').matches, cursor = document.querySelector<HTMLElement>('.cursor')!
      const cx = gsap.quickTo(cursor, 'x', { duration: 0.25 }), cy = gsap.quickTo(cursor, 'y', { duration: 0.25 })
      let last: HTMLElement | null = null
      const move = (e: PointerEvent) => {
        const t = e.target as HTMLElement, el = t.closest<HTMLElement>('.tilt, .magnet')
        cx(e.clientX); cy(e.clientY); cursor.classList.toggle('big', !!t.closest('a, button, summary'))
        if (last && last !== el) gsap.to(last, { x: 0, y: 0, rotateX: 0, rotateY: 0 })
        last = el
        if (!el) return
        const r = el.getBoundingClientRect(), dx = (e.clientX - r.left) / r.width - 0.5, dy = (e.clientY - r.top) / r.height - 0.5
        el.style.setProperty('--mx', `${e.clientX - r.left}px`); el.style.setProperty('--my', `${e.clientY - r.top}px`)
        gsap.to(el, el.classList.contains('magnet') ? { x: dx * 18, y: dy * 14 } : { rotateY: dx * 8, rotateX: -dy * 8, transformPerspective: 800 })
      }
      if (fine) addEventListener('pointermove', move)
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) =>
        gsap.from(el.children, { opacity: 0, y: 28, duration: 0.8, stagger: 0.07, ease: 'power3.out', scrollTrigger: { trigger: el, start: el.tagName === 'FOOTER' ? 'top bottom' : 'top 90%', once: true } }))
      gsap.from('footer > *', { opacity: 0, y: 16, stagger: 0.1, scrollTrigger: { trigger: '#contact', start: 'bottom bottom', once: true } })
      gsap.from('.rail', { scaleY: 0, transformOrigin: 'top', ease: 'none', scrollTrigger: { trigger: '.journey', start: 'top 70%', end: 'bottom 70%', scrub: true } })
      document.fonts.ready.then(() => ScrollTrigger.refresh())
      return () => { inner.revert(); removeEventListener('pointermove', move); gsap.ticker.remove(tick); lenis.destroy() }
    })
    return () => mm.revert()
  }, [])
}
