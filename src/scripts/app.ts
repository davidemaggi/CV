// Progressive enhancement: without JS every section is visible and links are plain anchors.
const root = document.documentElement
root.classList.add('js')

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
const TABS = ['conversation', 'commits', 'checks', 'files'] as const
type Tab = (typeof TABS)[number]

// ---------- tabs ----------
function showTab(tab: Tab, opts: { scroll?: boolean } = {}) {
  document.querySelectorAll<HTMLElement>('[data-panel]').forEach((p) => {
    p.hidden = p.dataset.panel !== tab
  })
  document.querySelectorAll<HTMLAnchorElement>('[data-tab]').forEach((t) => {
    const active = t.dataset.tab === tab
    t.setAttribute('aria-selected', String(active))
    t.classList.toggle('is-active', active)
    const row = t.parentElement
    if (active && row) row.scrollLeft = t.offsetLeft - row.offsetLeft - 16
  })
  if (opts.scroll) {
    const tabs = document.querySelector('.tabs')
    if (tabs && tabs.getBoundingClientRect().top < 0) tabs.scrollIntoView({ block: 'start' })
  }
}

function tabFromHash(): Tab {
  const h = location.hash.slice(1)
  if (h === 'merge') return 'conversation'
  return (TABS as readonly string[]).includes(h) ? (h as Tab) : 'conversation'
}

document.querySelectorAll<HTMLAnchorElement>('[data-tab]').forEach((t) => {
  t.addEventListener('click', (e) => {
    e.preventDefault()
    const tab = t.dataset.tab as Tab
    history.replaceState(null, '', `#${tab}`)
    showTab(tab, { scroll: true })
  })
})
addEventListener('hashchange', () => showTab(tabFromHash()))
showTab(tabFromHash())

// ---------- merge ----------
let merged = false
let merging = false

async function runMerge() {
  if (merged) {
    document.querySelector<HTMLElement>('[data-merged-panel]')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' })
    return
  }
  if (merging) return
  merging = true

  showTab('conversation')
  history.replaceState(null, '', '#merge')
  const box = document.getElementById('merge')
  box?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' })

  const main = document.querySelector<HTMLElement>('[data-merge-main]')
  const labels = document.querySelectorAll<HTMLElement>('[data-merge-label]')
  labels.forEach((l) => (l.textContent = main?.dataset.textMerging ?? ''))
  root.dataset.state = 'merging'

  const counter = document.querySelector<HTMLElement>('[data-check-count]')
  const total = Number(counter?.dataset.total ?? 0)
  if (counter && !reduceMotion) {
    const start = performance.now()
    const dur = 1400
    await new Promise<void>((resolve) => {
      const tick = (t: number) => {
        const k = Math.min(1, (t - start) / dur)
        counter.textContent = String(Math.round(total * (1 - Math.pow(1 - k, 3))))
        k < 1 ? requestAnimationFrame(tick) : resolve()
      }
      requestAnimationFrame(tick)
    })
  }

  merged = true
  merging = false
  root.dataset.state = 'merged'
  labels.forEach((l) => (l.textContent = main?.dataset.textMerged ?? ''))

  if (!reduceMotion && main) confetti(main.getBoundingClientRect())
  const panel = document.querySelector<HTMLElement>('[data-merged-panel]')
  panel?.focus({ preventScroll: true })
}

document.querySelectorAll<HTMLElement>('[data-merge]').forEach((b) =>
  b.addEventListener('click', (e) => {
    e.preventDefault()
    void runMerge()
  }),
)

// ---------- copy email ----------
document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((b) => {
  b.addEventListener('click', async () => {
    const label = b.querySelector('span')
    const before = label?.textContent
    try {
      await navigator.clipboard.writeText(b.dataset.copy ?? '')
      if (label) label.textContent = b.dataset.copied ?? 'Copied'
    } catch {
      location.href = `mailto:${b.dataset.copy}`
    }
    setTimeout(() => label && before && (label.textContent = before), 1800)
  })
})

// ---------- confetti made of "+" ----------
function confetti(from: DOMRect) {
  const canvas = document.createElement('canvas')
  canvas.className = 'confetti'
  const dpr = Math.min(2, devicePixelRatio || 1)
  canvas.width = innerWidth * dpr
  canvas.height = innerHeight * dpr
  document.body.append(canvas)
  const ctx = canvas.getContext('2d')!
  ctx.scale(dpr, dpr)
  const colors = ['#1f9d55', '#5b33e6', '#3a17b0', '#7ee2a8', '#b9a8ff']
  const cx = from.left + from.width / 2
  const cy = from.top + from.height / 2
  const parts = Array.from({ length: 140 }, () => {
    const a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.1
    const v = 7 + Math.random() * 9
    return {
      x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v,
      r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3,
      s: 12 + Math.random() * 14, c: colors[(Math.random() * colors.length) | 0],
    }
  })
  const t0 = performance.now()
  const frame = (t: number) => {
    const life = (t - t0) / 2600
    ctx.clearRect(0, 0, innerWidth, innerHeight)
    for (const p of parts) {
      p.vy += 0.32; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.r += p.vr
      ctx.save()
      ctx.globalAlpha = Math.max(0, 1 - life)
      ctx.translate(p.x, p.y); ctx.rotate(p.r)
      ctx.fillStyle = p.c
      ctx.font = `700 ${p.s}px "Geist Mono Variable", monospace`
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
      ctx.fillText('+', 0, 0)
      ctx.restore()
    }
    life < 1 ? requestAnimationFrame(frame) : canvas.remove()
  }
  requestAnimationFrame(frame)
}

// ---------- easter egg: g then l opens git log ----------
const gitlog = document.querySelector<HTMLDialogElement>('[data-gitlog]')
let lastKey = ''
let lastAt = 0
addEventListener('keydown', (e) => {
  const target = e.target as HTMLElement
  if (e.metaKey || e.ctrlKey || e.altKey || target.closest('input, textarea, [contenteditable]')) return
  const now = Date.now()
  if (lastKey === 'g' && e.key === 'l' && now - lastAt < 900) gitlog?.showModal()
  lastKey = e.key
  lastAt = now
})
gitlog?.addEventListener('click', (e) => {
  if (e.target === gitlog) gitlog.close()
})

console.log('%c+ davidemaggi', 'color:#1f9d55;font:700 16px monospace', '\nPress g then l on the page. Or just hit Merge.')
