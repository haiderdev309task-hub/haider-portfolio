import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import Nav from './components/Nav'
import Hero from './sections/Hero'
import { About, Contact, Journey, Projects, Skills } from './sections/Content'
import { useMotionSystem } from './hooks/useMotionSystem'
export default function App() {
  useMotionSystem()
  useEffect(() => { document.fonts.ready.then(() => location.hash && document.getElementById(location.hash.slice(1))?.scrollIntoView()) }, [])
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-30 focus:bg-white focus:p-3 focus:text-black">Skip to content</a>
      <div aria-hidden className="loader"><span>HAIDER<b className="text-accent">.</b></span></div>
      <div aria-hidden className="progress" /><div aria-hidden className="cursor" />
      <Nav />
      <main id="main" className="lg:pl-44"><Hero /><About /><Skills /><Projects /><Journey /><Contact /></main>
    </MotionConfig>)
}
