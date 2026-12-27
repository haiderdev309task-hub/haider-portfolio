import { useEffect, useRef } from 'react'
// Real photo from public/portrait.png (transparent background), dissolving into particles on its left edge.
export default function Portrait() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current!, ctx = cv.getContext('2d')!, img = new Image()
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const mouse = { x: -999, y: -999 }
    let raf = 0, seen = true, W = 0, H = 0, ox = 0, oy = 0, dw = 0, dh = 0
    let face: HTMLCanvasElement, ps: { x: number; y: number; hx: number; hy: number; s: number; f: number; c: string }[] = []
    const build = () => {
      const r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio, 2)
      W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const k = Math.min(W / img.width, H / img.height); dw = img.width * k; dh = img.height * k; ox = (W - dw) / 2; oy = H - dh
      face = document.createElement('canvas'); face.width = img.width; face.height = img.height
      const g = face.getContext('2d')!; g.drawImage(img, 0, 0); g.globalCompositeOperation = 'destination-out'
      const fade = (x0: number, y0: number, x1: number, y1: number) => { const l = g.createLinearGradient(x0, y0, x1, y1); l.addColorStop(0, '#000'); l.addColorStop(1, '#0000'); g.fillStyle = l; g.fillRect(0, 0, img.width, img.height) }
      fade(0, 0, img.width * 0.34, 0); fade(0, img.height, 0, img.height * 0.72)
      const n = innerWidth < 768 ? 700 : 1600
      ps = Array.from({ length: n }, (_, i) => {
        const y = 0.06 + Math.random() * 0.9, spread = Math.random() ** 1.6
        const hx = ox + dw * (0.34 - spread * 0.5), hy = oy + dh * y
        return { x: hx, y: hy, hx, hy, s: Math.random() < 0.03 ? 3 : 1.3, f: Math.random() * 6, c: i % 3 ? '#fff' : '#a855f7' }
      })
    }
    const draw = (t: number) => {
      ctx.clearRect(0, 0, W, H); ctx.globalAlpha = 1; ctx.drawImage(face, ox, oy, dw, dh)
      for (const p of ps) {
        if (!still) {
          p.x += (p.hx + Math.sin(t / 1100 + p.f) * 9 - p.x) * 0.05; p.y += (p.hy + Math.cos(t / 1300 + p.f) * 7 - p.y) * 0.05
          const dx = p.x - mouse.x, dy = p.y - mouse.y, q = dx * dx + dy * dy
          if (q < 4900) { p.x += dx * 0.12; p.y += dy * 0.12 }
        }
        ctx.globalAlpha = 0.25 + (p.f % 1) * 0.6; ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, p.s, p.s)
      }
      if (!still && seen) raf = requestAnimationFrame(draw)
    }
    const run = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw) }
    img.onload = () => { build(); run() }; img.src = './portrait.png'
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && face) run(); else cancelAnimationFrame(raf) })
    io.observe(cv)
    let w = innerWidth
    const resize = () => { if (innerWidth !== w && face) { w = innerWidth; build(); run() } }
    const move = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top }
    addEventListener('resize', resize); addEventListener('pointermove', move)
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', resize); removeEventListener('pointermove', move) }
  }, [])
  return <canvas ref={ref} role="img" aria-label="Portrait of Haider Ali" className="h-full w-full" />
}
