import { useState } from 'react'
import { ArrowRight, ArrowUpRight, ChevronDown, Code, Folder, Network, Shield, SquareTerminal, Terminal, FileCode } from 'lucide-react'
import Portrait from '../components/Portrait'
import { contacts, ext } from '../components/Socials'
import { projects, site, skills, websites } from '../data/site'
const focus = [['Python', Code], ['Web Development', FileCode], ['Cybersecurity', Shield], ['Networking', Network], ['Linux', Terminal], ['Automation', SquareTerminal]] as const
const stats = [[projects.length + websites.length, 'Projects', Folder], [Object.values(skills).flat().length, 'Skills', Code], ['∞', 'Learning', null]] as const

export default function Hero() {
  const [i, setI] = useState(0)
  const w = websites[i]
  return (
    <section id="home" className="grid-bg relative overflow-hidden pt-16 lg:pt-0">
      <div className="relative px-5 pb-10 lg:grid lg:min-h-[max(40rem,72svh)] lg:grid-cols-[1fr_1.1fr] lg:items-center lg:px-10 xl:grid-cols-[1.05fr_1fr_.8fr]">
        <p className="intro absolute left-10 top-8 hidden font-mono text-sm text-mute lg:block">&lt; HAIDER_ALI.DEV /&gt;</p>
        <div className="portrait pointer-events-none absolute -right-14 top-12 h-[22rem] w-[72%] opacity-80 lg:static lg:order-2 lg:right-0 lg:h-[66svh] lg:min-h-[36rem] lg:w-full lg:self-end lg:opacity-100"><Portrait /></div>
        <div className="relative z-10 pt-10 lg:order-1 lg:pt-6">
          {site.available && <p className="intro mb-5 inline-block border border-white/15 px-4 py-2 text-xs">● AVAILABLE FOR WORK</p>}
          <p className="intro text-xl text-accent lg:text-sm">Hello, I’m</p>
          <h1 aria-label="Haider Ali" className="whitespace-nowrap font-[Arial,Helvetica,sans-serif] text-[clamp(3.4rem,17vw,6rem)] font-extrabold uppercase leading-[0.95] tracking-tight lg:text-[clamp(4.5rem,6.6vw,7.5rem)]">
            <span aria-hidden className="split lg:outline-type block">Haider</span>
            <span aria-hidden className="block text-accent lg:text-white"><span className="split inline-block">Ali</span><span className="intro lg:text-accent">.</span></span>
          </h1>
          <p className="intro mt-4 text-lg font-semibold lg:font-normal lg:uppercase lg:tracking-[0.2em]"><span className="text-accent lg:text-white">Python</span> Developer<br />Ethical <span className="text-accent">Cybersecurity</span> Learner</p>
          <p className="intro mt-4 max-w-[16rem] text-sm text-mute lg:max-w-sm lg:text-base">I build practical projects, explore technology, and learn cybersecurity to create a safer digital world.</p>
          <div className="intro mt-6"><a className="btn magnet items-center gap-6 border border-accent uppercase" href="#projects">Explore My Work <ArrowRight size={18} className="text-accent" /></a></div>
          <div className="intro mt-4 flex gap-3 lg:hidden">
            {contacts.map(({ name, href, Icon }) => <a key={name} href={href} {...ext(href)} className="flex h-20 w-20 flex-col items-center justify-center gap-2 rounded-xl border border-white/15 bg-black/70 text-xs"><Icon className={name === 'WhatsApp' ? 'text-green-500' : ''} />{name}</a>)}
          </div>
        </div>
        <aside className="intro relative z-10 mt-8 space-y-4 lg:order-3 lg:mt-0 lg:hidden lg:space-y-6 xl:block">
          <dl className="panel grid grid-cols-3 divide-x divide-white/10 py-5 text-center">
            {stats.map(([n, l, Icon]) => <div key={l} className="flex flex-col items-center gap-1">{Icon ? <Icon className="text-accent lg:hidden" /> : <span aria-hidden className="h-6 text-2xl leading-6 text-accent lg:hidden">∞</span>}<dt className="text-2xl font-bold lg:text-3xl lg:font-normal">{n}</dt><dd className="text-xs text-mute">{l}</dd></div>)}
          </dl>
          <div className="panel p-5 lg:!border-0 lg:!bg-transparent lg:p-0">
            <h2 className="mb-4 text-sm uppercase text-accent lg:text-mute">What I work with</h2>
            <ul className="grid grid-cols-3 gap-4 text-center text-xs lg:grid-cols-1 lg:text-left lg:text-sm">
              {focus.map(([f, Icon]) => <li key={f} className="flex flex-col items-center gap-2 lg:flex-row lg:gap-4"><Icon className="shrink-0 text-accent lg:text-white" size={22} /><span className="lg:flex-1">{f}<span className="bar mt-2 hidden h-px bg-accent lg:block" /></span></li>)}
            </ul>
          </div>
          <p className="glow hidden border border-white/10 p-5 font-mono text-sm text-accent lg:block">Building practical tools,<br />learning to secure them.</p>
        </aside>
        <a href="#about" className="intro mt-8 flex flex-col items-center text-sm text-accent lg:absolute lg:bottom-3 lg:left-1/2 lg:mt-0 lg:-translate-x-1/2 lg:text-xs lg:text-mute">Scroll Down<ChevronDown className="bob" /></a>
      </div>
      <div className="hidden divide-x divide-white/10 border-t border-white/10 lg:grid lg:grid-cols-3">
        <div className="p-7">
          <h2 className="mb-5"><span className="text-accent">01.</span> ABOUT ME</h2>
          <div className="flex gap-5 text-sm text-mute"><img src="./portrait.png" alt="" loading="lazy" className="h-36 w-28 shrink-0 bg-ink object-cover object-top" /><div><p>I’m Haider Ali, a learner focused on Python development and ethical cybersecurity. I enjoy building practical projects and understanding how systems work.</p><a href="#about" className="mt-3 inline-block py-2 text-white">READ MORE <span className="text-accent">●</span></a></div></div>
        </div>
        <div className="p-7">
          <h2 className="mb-5"><span className="text-accent">02.</span> SKILLS</h2>
          {[skills.Programming, skills.Tools].map((list) => <ul key={list[0]} className="mb-3 flex flex-wrap gap-2 text-xs">{list.map((s) => <li key={s} className="glow border border-white/15 px-3 py-4">{s}</li>)}</ul>)}
        </div>
        <div className="p-7">
          <div className="mb-5 flex justify-between"><h2><span className="text-accent">03.</span> FEATURED PROJECT</h2><button aria-label="Next featured project" className="px-3 hover:text-accent" onClick={() => setI((i + 1) % websites.length)}><ArrowRight size={18} /></button></div>
          <div aria-live="polite" className="glow border border-white/10 bg-ink p-5"><h3 className="text-lg font-semibold">{w.name}</h3><p className="mt-2 text-sm text-mute">{w.text}</p><a href={w.url} {...ext(w.url)} className="mt-3 inline-flex gap-1 py-2 text-sm hover:text-accent">VIEW PROJECT <ArrowUpRight size={16} /></a></div>
        </div>
      </div>
    </section>)
}
