import { AppWindow, ArrowUpRight, Braces, Code, FileCheck, FileCode, FolderGit2, GitBranch, Link, Palette, Radar, ScrollText, Shield, SquareCode, Terminal } from 'lucide-react'
const icons = [Code, FileCode, Palette, Braces, Radar, ScrollText, Link, FileCheck, Shield, GitBranch, FolderGit2, Terminal, AppWindow, SquareCode]
const python = ['Password Generator', 'File Hash Generator', 'IP Address Analyzer']
import Socials, { contacts, ext } from '../components/Socials'
import { journey, projects, site, skills, websites } from '../data/site'
export function About() {
  return (
    <section id="about" className="sec wrap">
      <h2 className="h2 mask">Beyond the Code.</h2>
      <p className="scrub mt-12 max-w-4xl text-2xl leading-snug md:text-4xl">I build practical projects to understand how systems work, how they can be automated and how they can be protected.</p>
      <div data-reveal className="mt-14 grid gap-px bg-white/10 md:grid-cols-3">
        {[['Goals', 'Grow into a professional role working with Python and cybersecurity.'], ['How I learn', 'Study a concept, build a small tool with it, then improve the tool. Security testing only with permission.'], ['Interests', 'Python, automation, networking, Linux and frontend development.']].map(([t, d]) => <div key={t} className="glow bg-ink p-7"><h3 className="text-accent">{t}</h3><p className="mt-3 text-mute">{d}</p></div>)}
      </div>
    </section>)
}
export function Skills() {
  let n = 0
  return (
    <section id="skills" className="sec wrap">
      <h2 className="h2 mask">Skills and tools.</h2>
      {Object.entries(skills).map(([group, list]) => (
        <div key={group} className="mt-10">
          <h3 className="mb-4 text-mute">{group}</h3>
          <ul data-reveal className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-5">
            {list.map((s) => { const Icon = icons[n++]; return <li key={s} className="tilt glow border border-white/10 bg-ink p-5"><Icon className="mb-6 text-accent" aria-hidden />{s}</li> })}
          </ul>
        </div>))}
    </section>)
}
function Card({ p, kind, i }: { p: (typeof projects)[number]; kind: string; i: number }) {
  return (
    <article className="card tilt glow border border-white/10 bg-ink p-4">
      <div aria-hidden className={`art art-${i % 4}`}><span>{p.mark}</span></div>
      <p className="mt-4 text-xs text-sky">{kind}</p>
      <h4 className="mt-1 text-xl font-semibold">{p.title}</h4>
      <details className="mt-2 text-mute"><summary className="cursor-pointer py-1 text-sm">Details</summary><p className="pt-2">{p.text}</p></details>
      <p className="mt-3 flex flex-wrap gap-2 text-xs">{p.tags.map((t) => <span key={t} className="border border-white/15 px-2 py-1">{t}</span>)}</p>
      <a className="mt-4 inline-flex items-center gap-1 py-2 hover:text-accent" href={p.repo || site.github} target="_blank" rel="noreferrer" aria-label={`${p.repo ? 'View code' : 'GitHub profile'}: ${p.title}`}>{p.repo ? 'View code' : 'GitHub profile'}<ArrowUpRight size={16} /></a>
    </article>)
}
export function Projects() {
  return (
    <section id="projects">
      <div className="wrap pt-28">
        <h2 className="h2 mask">Projects.</h2>
        <h3 className="mt-12 mb-5 text-2xl">Web Development</h3>
        <div data-reveal className="grid grid-cols-2 gap-3 md:gap-6">
          {websites.map((w) => (
            <article key={w.name} className="web tilt glow border border-accent/40 bg-ink">
              <div aria-hidden className="border-b border-white/10">
                <p className="truncate px-4 py-2 font-mono text-xs text-mute">● ● ●  {w.url}</p>
                <div className="shot grid h-40 place-items-center overflow-hidden md:h-72">{w.shot ? <img src={w.shot} alt="" loading="lazy" className="h-full w-full object-cover object-top" /> : <span>{w.name}</span>}</div>
              </div>
              <div className="p-6">
                <h4 className="text-3xl font-bold">{w.name}</h4>
                <p className="mt-2 text-mute">{w.text}</p>
                <p className="mt-4 flex flex-wrap gap-2 text-xs">{w.tags.map((t) => <span key={t} className="border border-white/15 px-2 py-1">{t}</span>)}</p>
                <a className="btn magnet mt-6 items-center gap-2 bg-accent text-black" href={w.url} target="_blank" rel="noreferrer" aria-label={`Visit live website: ${w.name}`}>VISIT LIVE WEBSITE<ArrowUpRight size={16} /></a>
              </div>
            </article>))}
        </div>
        <h3 className="mt-20 mb-5 text-2xl">Python Development</h3>
        <div data-reveal className="pygrid grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">{projects.filter((p) => python.includes(p.title)).map((p, i) => <Card key={p.title} p={p} i={i} kind="Python" />)}</div>
      </div>
      <div className="hpin flex min-h-svh flex-col justify-center py-20">
        <h3 className="wrap text-2xl">Cybersecurity</h3>
        <div className="hclip mt-6 px-5 md:px-10">
          <div className="track grid gap-5 md:grid-cols-2">{projects.filter((p) => !python.includes(p.title)).map((p, i) => <Card key={p.title} p={p} i={i} kind={p.title.includes('Brute') ? 'Defensive demonstration' : 'Cybersecurity'} />)}</div>
        </div>
      </div>
    </section>)
}
export function Journey() {
  return (
    <section id="journey" className="sec wrap">
      <div data-reveal><h2 className="h2">Learning journey.</h2></div>
      <div className="journey relative mt-14 md:ml-[25%]">
        <div aria-hidden className="rail absolute inset-y-0 left-0 w-px bg-white/40" />
        <ol data-reveal className="space-y-12 pl-8">
          {journey.map(([t, d]) => <li key={t} className="stone relative"><span aria-hidden className="dot" /><h3 className="text-2xl tracking-tight">{t}</h3><p className="mt-2 max-w-lg text-mute">{d}</p></li>)}
        </ol>
      </div>
    </section>)
}
export function Contact() {
  return (
    <>
      <section id="contact" className="sec wrap grid-bg flex min-h-svh flex-col justify-center">
        <h2 className="mask max-w-4xl text-4xl font-extrabold uppercase leading-none md:text-7xl">Let’s build something extraordinary.</h2>
        <p className="mt-6 text-lg text-mute">Have an idea, project, or opportunity? Let’s connect.</p>
        <div data-reveal className="mt-12 grid gap-4 lg:grid-cols-3">
          {contacts.map(({ name, value, href, Icon }) => (
            <a key={name} href={href} {...ext(href)} className="contact tilt glow min-w-0 border border-white/10 bg-ink p-7 hover:border-accent">
              <Icon size={32} className="text-accent" aria-hidden />
              <span className="mt-10 block text-sm text-mute">{name}</span>
              <span className="mt-1 block break-all text-lg">{value}</span>
            </a>))}
        </div>
      </section>
      <footer className="wrap space-y-2 border-t border-white/15 py-10 text-sm text-mute">
        <p className="text-2xl font-extrabold text-white">HAIDER ALI<span className="text-accent">.</span></p>
        <p>Python Developer | Ethical Cybersecurity Learner</p>
        <Socials labels />
        <p>Designed &amp; Built by Haider Ali.</p>
      </footer>
    </>)
}
