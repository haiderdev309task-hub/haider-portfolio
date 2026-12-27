import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Code, Folder, House, Mail, Menu, User, X } from 'lucide-react'
import Socials, { ext } from './Socials'
import { nav, site } from '../data/site'
export default function Nav() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -54% 0px' })
    nav.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', esc)
    return () => { io.disconnect(); removeEventListener('keydown', esc) }
  }, [])
  const link = (id: string, i: number, mobile: boolean) => (
    <motion.a key={id} href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? 'true' : undefined}
      initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: (mobile ? 0.05 : 1.4) + i * 0.07 }}
      className={`relative block uppercase tracking-[0.18em] hover:text-white ${mobile ? 'py-3 text-3xl' : 'px-7 py-3 text-xs'} ${active === id ? 'text-accent' : 'text-mute'}`}>
      {id}{!mobile && active === id && <motion.span layoutId="mark" className="absolute inset-y-1 left-0 w-0.5 bg-accent" />}
    </motion.a>)
  return (
    <>
      <header className="fixed inset-y-0 left-0 z-30 hidden w-44 flex-col justify-between border-r border-white/10 bg-black py-8 lg:flex">
        <a href="#home" className="px-7 text-xl font-extrabold">HAIDER<span className="text-accent">.</span></a>
        <nav aria-label="Main">{nav.map((id, i) => link(id, i, false))}</nav>
        <div className="px-5 text-mute"><a href={site.whatsapp} {...ext(site.whatsapp)} className="btn magnet mb-3 w-full border border-accent text-sm text-white">Contact me</a><Socials /></div>
      </header>
      <header className="fixed inset-x-0 top-0 z-30 flex h-16 items-center justify-between bg-black/85 px-5 lg:hidden">
        <a href="#home" className="font-extrabold">HAIDER<span className="text-accent">.</span></a>
        <button className="rounded-lg border border-accent/60 p-2" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X /> : <Menu />}</button>
      </header>
      <nav aria-label="Sections" className="fixed inset-x-3 bottom-[max(.6rem,env(safe-area-inset-bottom))] z-30 grid grid-cols-5 rounded-2xl border border-white/10 bg-black/90 p-1 backdrop-blur lg:hidden">
        {([['home', House], ['about', User], ['skills', Code], ['projects', Folder], ['contact', Mail]] as const).map(([id, Icon]) =>
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? 'true' : undefined} className={`relative flex flex-col items-center gap-1 py-2 text-[11px] capitalize ${active === id ? 'text-accent' : 'text-white'}`}>
            <Icon size={20} />{id}{active === id && <motion.span layoutId="tab" className="absolute bottom-0 h-0.5 w-8 bg-accent" />}
          </a>)}
      </nav>
      <AnimatePresence>
        {open && <motion.nav id="menu" aria-label="Mobile" initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.45 }}
          className="fixed inset-0 z-20 flex flex-col justify-center bg-black px-8 lg:hidden">{nav.map((id, i) => link(id, i, true))}<div className="mt-8"><Socials labels /></div></motion.nav>}
      </AnimatePresence>
    </>)
}
