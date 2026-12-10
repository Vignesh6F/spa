import { useEffect, useRef, useState, memo } from 'react'

const ItemsLayerHost = memo(function ItemsLayerHost({ hostRef }) {
  return <div id="itemsLayer" ref={hostRef}></div>
})

const PRODUCTS = [
  {
    key: 'massage', name: 'Signature Massage', price: '£120', price90: '£165',
    eyebrow: 'Signature ritual', h: 520, offset: 0,
    img: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=900&h=1200&q=80',
    roomImg: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1600&q=80',
    pos: '50% 45%',
    alt: 'Luxury full-body massage in a peaceful spa treatment room',
    copy: 'A slow full-body massage tailored to release tension and restore balance. Warm oils, measured pressure, and calm hands bring the body back to ease in a quiet, elegantly lit treatment room.'
  },
  {
    key: 'bath', name: 'Thermal Bath', price: '£95', price90: '£135',
    eyebrow: 'Bathhouse ritual', h: 400, offset: 340,
    img: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=900&h=1200&q=80',
    roomImg: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1600&q=80',
    pos: '50% 52%',
    alt: 'Natural stone bathtub surrounded by subtle greenery and warm lighting',
    copy: 'A private thermal soak in a stone bath, infused with minerals and soft botanical notes. Warm water, dim light, and stillness create a deep pause that leaves the body softened and unhurried.'
  },
  {
    key: 'facial', name: 'Botanical Facial', price: '£140', price90: '£190',
    eyebrow: 'Treatment', h: 500, offset: 700,
    img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&h=1200&q=80',
    roomImg: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1600&q=80',
    pos: '50% 40%',
    alt: 'Professional facial treatment with natural botanical skincare',
    copy: 'A restorative facial using botanical extracts, gentle massage, and natural skincare. Each step is tuned to your skin and breath, leaving a calm glow that feels rested, fresh, and quietly luminous.'
  },
  {
    key: 'aroma', name: 'Aromatherapy', price: '£90', price90: '£130',
    eyebrow: 'Sensory ritual', h: 360, offset: 1060,
    img: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&h=1200&q=80',
    roomImg: 'https://images.unsplash.com/photo-1474557157379-8aa74a6ef541?auto=format&fit=crop&w=1600&q=80',
    pos: '50% 50%',
    alt: 'Premium amber essential oil bottles, herbs and botanical ingredients',
    copy: 'A sensory ritual blending essential oils, herbs, and slow massage. Notes of cedar, amber, and wild botanicals unfold gently, guiding the mind into stillness and the body into a softer rhythm.'
  },
  {
    key: 'retreat', name: 'Wellness Retreat', price: '£160', price90: '£220',
    eyebrow: 'Retreat experience', h: 460, offset: 1380,
    img: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&h=1200&q=80',
    roomImg: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&q=80',
    pos: '50% 50%',
    alt: 'Luxury sauna or forest wellness retreat with natural wood and greenery',
    copy: 'A full wellness escape combining heat, rest, and guided relaxation in a natural wood sanctuary. Move slowly between warmth and calm, and leave feeling grounded, clear, and deeply renewed.'
  }
]

const HERO_ITEM_LIMIT = 6
const WHATSAPP_PHONE = '919876543210'

function getWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`
}

export default function App() {
  const stageRef = useRef(null)
  const itemsLayerRef = useRef(null)
  const brandRef = useRef(null)
  const navRef = useRef(null)
  const roomWrapRef = useRef(null)
  const roomImgRef = useRef(null)
  const roomArchRef = useRef(null)
  const roomPlinthRef = useRef(null)
  const shadowRef = useRef(null)
  const titleWrapRef = useRef(null)
  const titleRef = useRef(null)
  const eyebrowRef = useRef(null)
  const copyRef = useRef(null)
  const priceRef = useRef(null)
  const cardRef = useRef(null)
  const closeRef = useRef(null)
  const pdpRef = useRef(null)

  const [active, setActive] = useState(null) // index or null
  const [glaze, setGlaze] = useState(0)
  const [reserved, setReserved] = useState(false)
  const [panel, setPanel] = useState(null) // 'about' | 'book' | 'membership' | 'account' | null
  const [form, setForm] = useState({ name: '', phone: '', service: 'Signature Massage', date: '', note: '' })
  const [sent, setSent] = useState(false)
  const [search, setSearch] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [openDrop, setOpenDrop] = useState(null)

  // keep latest UI state for animation callbacks
  const stateRef = useRef({ active: null, glaze: 0 })
  stateRef.current.active = active
  stateRef.current.glaze = glaze

  useEffect(() => {
    const onPanel = (e) => setPanel(e.detail || null)
    window.addEventListener('sebel:panel', onPanel)
    return () => window.removeEventListener('sebel:panel', onPanel)
  }, [])

  useEffect(() => {
    const onDoc = (e) => {
      if (!e.target.closest('.navItem')) setOpenDrop(null)
      if (!e.target.closest('.topNav')) { /* keep search state */ }
    }
    const onKey = (e) => { if (e.key === 'Escape') { setOpenDrop(null); setMobileOpen(false); setSearchOpen(false); } }
    document.addEventListener('click', onDoc)
    window.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('click', onDoc); window.removeEventListener('keydown', onKey); }
  }, [])

  useEffect(() => {
    const stage = stageRef.current
    const itemsLayer = itemsLayerRef.current
    const brand = brandRef.current
    const nav = navRef.current
    const roomWrap = roomWrapRef.current
    const roomImg = roomImgRef.current
    const roomArch = roomArchRef.current
    const roomPlinth = roomPlinthRef.current
    const shadow = shadowRef.current
    const titleWrap = titleWrapRef.current
    const pdpTitle = titleRef.current
    const pdpEyebrow = eyebrowRef.current
    const pdpCopy = copyRef.current
    const pdpPrice = priceRef.current
    const card = cardRef.current
    const closeBtn = closeRef.current
    const pdp = pdpRef.current

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const portraitMQ = window.matchMedia('(max-width:820px), (orientation:portrait)')

    let W = 0, H = 0, S = 1, SI = 1, BASE = 0
    const LOOP_PERIOD = 1760
    let scrollX = 0, targetScroll = 0, vel = 0
    let dragging = false, dragMoved = 0, dragLastX = 0, dragLastT = 0, dragLastMoveT = 0, pointerId = null
    let mode = 'row' // row | opening | open | closing
    let activeIndex = -1
    let activeCopy = null
    let flyFrom = null
    let tl = { t0: 0, from: 0, dir: 1 }
    let intro = { active: false, t0: 0, dur: 1000, done: false }
    let mouse = { tx: 0, ty: 0, x: 0, y: 0 }
    let raf = 0
    let last = performance.now()

    const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
    const lerp = (a, b, t) => a + (b - a) * t
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)
    const easeInOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
    const easeInOutSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2
    const isPortrait = () => portraitMQ.matches

    function measure() {
      W = window.innerWidth; H = window.innerHeight
      const portrait = isPortrait()
      S = Math.min(W / 1440, H / 900)
      SI = portrait ? Math.min((H / 900) * 0.74, W / 520) : S
      BASE = portrait ? (H - Math.max(56, H * 0.085)) : (H - 93 * S)
      items.forEach(it => {
        it.h = 420 * SI
        it.w = it.h * 0.72
      })
    }

    // Keep the carousel finite; edge copies only fill the empty viewport at either end.
    const items = PRODUCTS.slice(0, HERO_ITEM_LIMIT).map((p) => ({ p, w: 0, h: 0 }))
    const copies = []
    itemsLayer.innerHTML = ''
    items.forEach((it) => {
      for (const cycle of [-1, 0, 1]) {
        const el = document.createElement('div')
        el.className = 'item'
        el.innerHTML = `
          <div class="glow"></div>
          <div class="card3d">
            <div class="frame">
              <img alt="${it.p.alt}" draggable="false" style="object-position:${it.p.pos || '50% 50%'}" />
              <span class="label">${it.p.name}</span>
            </div>
          </div>
        </div>`
        itemsLayer.appendChild(el)
        copies.push({ it, cycle, el, card3d: el.querySelector('.card3d') })
      }
    })

    function clampScroll(value) {
      const firstCenter = (items[0].p.offset + 138) * SI
      const lastItem = items[items.length - 1]
      const lastCenter = (lastItem.p.offset + 138) * SI
      return clamp(value, W / 2 - lastCenter, W / 2 - firstCenter)
    }

    function getRoomRect() {
      const portrait = isPortrait()
      const sc = Math.max(W / 1024, H / 688) * 1.05
      const x = (W - 1024 * sc) * (portrait ? 0.61 : 0.5)
      const y = (H - 688 * sc) * 0.5
      return { sc, x, y }
    }

    function renderRow(introRaise) {
      const lift = (1 - introRaise) * 40 * SI
      copies.forEach(c => {
        const it = c.it
        const baseCenter = (it.p.offset + 138) * SI
        const x = baseCenter + scrollX + c.cycle * LOOP_PERIOD * SI
        const distanceFromCenter = Math.abs(x - W / 2)
        const proximity = 1 - clamp(distanceFromCenter / (340 * SI * 1.5), 0, 1)
        const scale = (0.82 + proximity * 0.32) * 1.2
        const focusOpacity = mode === 'row' ? 0.42 + proximity * 0.58 : 1
        const isActiveCopy = (activeCopy && c === activeCopy && mode !== 'row')
        if (!isActiveCopy) {
          c.el.style.width = it.w + 'px'
          c.el.style.height = it.h + 'px'
          c.el.style.left = (x - it.w / 2) + 'px'
          c.el.style.bottom = (H - BASE - lift) + 'px'
        }
        let op = 1
        if (mode === 'opening' || mode === 'open' || mode === 'closing') {
          if (activeIndex >= 0 && c.it === items[activeIndex]) op = isActiveCopy ? 1 : 0
          else op = 1 - uiFade()
        }
        c.el.style.opacity = String(op * focusOpacity)
        c.el.style.pointerEvents = (mode === 'row') ? 'auto' : 'none'
      c.el.style.zIndex = isActiveCopy ? 6 : 3 + Math.round(proximity * 3)
      if (!isActiveCopy) {
        c.el.style.transform = `scale(${scale})`
        c.card3d.style.transform = 'none'
      }
      const img = c.el.querySelector('img')
      if (img && !isActiveCopy) {
        const rectCenter = (parseFloat(c.el.style.left) || 0) + (c.it.w / 2)
        const dist = (rectCenter - W / 2) / Math.max(W, 1)
        const shift = clamp(dist * -22, -22, 22)
        img.style.transform = `scale(1.1) translateX(${shift}px)`
      }
      })
    }

    function tlNow() {
      if (mode === 'open') return 2.6
      if (mode === 'row') return 0
      const elapsed = (performance.now() - tl.t0) / 1000
      if (mode === 'opening') return reduce ? 2.6 : clamp(tl.from + elapsed * tl.dir, 0, 2.6)
      if (mode === 'closing') return reduce ? 0 : clamp(tl.from + elapsed * tl.dir, 0, 2.6)
      return 0
    }
    function uiFade() {
      if (mode === 'row') return 0
      return easeOutCubic(clamp((tlNow() - 0.8) / 0.4, 0, 1))
    }
    function roomOpacity() {
      if (mode === 'row') return 0
      return easeInOutSine(clamp((tlNow() - 1.0) / 0.55, 0, 1))
    }

    function copyFromPoint(x, y) {
      const els = document.elementsFromPoint(x, y)
      for (const el of els) {
        const itemEl = el.closest('.item')
        if (itemEl && itemsLayer.contains(itemEl)) return copies.find(c => c.el === itemEl) || null
      }
      return null
    }

    function getNearestCopyForItem(it) {
      let best = null, bestD = Infinity
      copies.forEach(c => {
        if (c.it !== it) return
        const r = c.el.getBoundingClientRect()
        const d = Math.abs((r.left + r.width / 2) - W / 2)
        if (d < bestD) { bestD = d; best = c }
      })
      return best
    }

    function openProduct(index, copyEl) {
      if (mode !== 'row') return
      activeIndex = index
      activeCopy = copyEl || getNearestCopyForItem(items[index])
      if (!activeCopy) return
      const r = activeCopy.el.getBoundingClientRect()
      flyFrom = { cx: r.left + r.width / 2, bottom: H - r.bottom, w: r.width, h: r.height }
      const p = items[index].p
      pdpEyebrow.textContent = p.eyebrow
      pdpTitle.textContent = p.name
      pdpCopy.textContent = p.copy
      pdpPrice.textContent = p.price
      if (roomImg && p.roomImg) {
        roomImg.src = p.roomImg
        roomImg.alt = p.alt
      }
      setActive(index)
      setGlaze(0)
      setReserved(false)

      stage.classList.add('open')
      pdp.setAttribute('aria-hidden', 'false')
      mode = 'opening'
      tl.t0 = performance.now()
      tl.from = 0
      tl.dir = 1
      if (reduce) { mode = 'open'; applyTimeline(2.6); closeBtn.focus({ preventScroll: true }) }
    }

    function closeProduct() {
      if (mode !== 'open' && mode !== 'opening') return
      const current = tlNow()
      const it = items[activeIndex]
      // compute return slot
      const baseCenter = (it.p.offset + 138) * SI
      const cx = activeCopy
        ? activeCopy.el.getBoundingClientRect().left + activeCopy.el.getBoundingClientRect().width / 2
        : baseCenter + scrollX
      flyFrom = { cx, bottom: H - BASE, w: it.w, h: it.h }
      mode = 'closing'
      tl.t0 = performance.now()
      tl.from = current
      tl.dir = -1.15
      if (reduce) { applyTimeline(0); finishClose() }
    }

    function finishClose() {
      mode = 'row'
      stage.classList.remove('open')
      pdp.setAttribute('aria-hidden', 'true')
      activeIndex = -1
      activeCopy = null
      shadow.style.opacity = 0
      roomWrap.style.opacity = 0
      titleWrap.style.opacity = 0
      titleWrap.style.transform = `translateY(calc(18 * var(--u)))`
      card.style.opacity = 0
      closeBtn.style.opacity = 0
      brand.style.opacity = 1
      nav.style.opacity = 1
      nav.style.pointerEvents = ''
      setActive(null)
      setReserved(false)
      copies.forEach(c => { c.el.style.opacity = 1; c.el.style.transform = 'none'; c.card3d.style.transform = 'none' })
    }

    function applyTimeline(t) {
      const it = activeIndex >= 0 ? items[activeIndex] : null
      const copy = activeCopy
      const uiP = easeOutCubic(clamp((t - 0.8) / 0.4, 0, 1))
      const roomP = easeInOutSine(clamp((t - 1.0) / 0.55, 0, 1))
      const flyP = easeInOutCubic(clamp((t - 1.05) / 0.75, 0, 1))
      const flyPx = easeInOutCubic(clamp((t - 1.05) / 0.70, 0, 1))
      const flyPy = easeInOutCubic(clamp((t - 1.05) / 0.75, 0, 1))
      const flyPs = easeInOutCubic(clamp((t - 1.09) / 0.71, 0, 1))
      const titleP = easeOutCubic(clamp((t - 1.8) / 0.4, 0, 1))
      const cardP = easeOutCubic(clamp((t - 2.05) / 0.55, 0, 1))

      brand.style.opacity = String(1 - uiP)
      nav.style.opacity = String(1 - uiP)
      nav.style.pointerEvents = uiP > 0.98 ? 'none' : ''
      const brandBase = isPortrait() ? '' : 'translateX(-50%)'
      brand.style.transform = uiP > 0.02 ? brandBase + ` translateY(${-20 * uiP}px)` : brandBase

      roomWrap.style.opacity = String(roomP)

      if (it && copy && flyFrom) {
        const roomRect = getRoomRect()
        const sc = roomRect.sc
        const plinthCx = roomRect.x + 627 * sc
        const plinthBottomY = roomRect.y + 496 * sc
        const targetH = 213 * sc * (it.p.h / 377)
        const targetW = targetH * 0.72
        const fromCx = flyFrom.cx
        const fromBottom = flyFrom.bottom
        const fromW = flyFrom.w
        const fromH = flyFrom.h
        const destBottom = H - plinthBottomY
        const arc = Math.pow(Math.sin(Math.PI * Math.pow(flyP, 0.8)), 1.4) * 62 * S
        const curCx = lerp(fromCx, plinthCx, flyPx)
        const curBottom = lerp(fromBottom, destBottom, flyPy) + arc
        const curW = lerp(fromW, targetW, flyPs)
        const curH = lerp(fromH, targetH, flyPs)

        copy.el.style.opacity = '1'
        copy.el.style.zIndex = '6'
        copy.el.style.width = curW + 'px'
        copy.el.style.height = curH + 'px'
        copy.el.style.left = (curCx - curW / 2) + 'px'
        copy.el.style.bottom = curBottom + 'px'
        copy.el.style.transform = 'none'

        let rotY = 0
        if (t <= 0.8) rotY = easeInOutSine(t / 0.8) * 360
        const tilt = (1 - flyP) * Math.sin(flyP * Math.PI) * -6
        copy.card3d.style.transform = `perspective(900px) rotateY(${rotY}deg) rotateX(${tilt}deg)`
        copy.card3d.style.transformOrigin = '50% 60%'

        copies.forEach(c => { if (c.it === it && c !== copy) c.el.style.opacity = '0' })

        const landed = clamp((t - 1.55) / 0.25, 0, 1)
        const shOp = roomP * landed * landed
        if (shOp > 0.01) {
          shadow.style.opacity = String(shOp * 0.9)
          shadow.style.width = (curW * 0.88) + 'px'
          shadow.style.height = (curW * 0.10) + 'px'
          shadow.style.left = curCx + 'px'
          shadow.style.top = (H - curBottom + (curW * 0.10) * 0.15) + 'px'
          const px = mouse.x * -0.040 * 0.12 * roomP
          const py = mouse.y * -0.028 * 0.12 * roomP
          copy.el.style.transform = `translate3d(${px}px, ${py}px, 0)`
          shadow.style.transform = `translate(-50%,-50%) translate3d(${px}px, ${py}px, 0)`
        } else {
          shadow.style.opacity = '0'
          shadow.style.transform = 'translate(-50%,-50%)'
        }
      }

      titleWrap.style.opacity = String(titleP)
      titleWrap.style.transform = `translateY(${(1 - titleP) * 18 * S}px)`
      card.style.opacity = String(cardP)
      closeBtn.style.opacity = String(cardP)
      const cardY = (1 - cardP) * 16
      card.style.transform = isPortrait() ? `translateY(${cardY}px)` : `translateY(calc(-50% + ${cardY}px))`
      copies.forEach(c => { if (activeIndex >= 0 && c.it === items[activeIndex]) return; c.el.style.opacity = String(1 - uiP) })
    }
    function applyParallax() {
      const sx = -mouse.x * 0.040
      const sy = -mouse.y * 0.028
      roomImg.style.transform = `translate3d(${sx * 0.55}px, ${sy * 0.55}px, 0) scale(1.02)`
      roomArch.style.transform = `translate3d(${sx * 1.0}px, ${sy * 1.0}px, 0)`
      roomPlinth.style.transform = `translate3d(${sx * 0.12}px, ${sy * 0.12}px, 0)`
    }

    function onPointerDown(e) {
      if (mode !== 'row' || e.button !== 0) return
      if (e.target.closest('#nav, .topNav, button, a, input, select, textarea, [role="button"], .panelOverlay, .carouselControls')) return
      dragging = true
      dragMoved = 0
      dragLastX = e.clientX
      dragLastT = performance.now()
      dragLastMoveT = dragLastT
      pointerId = e.pointerId
      stage.setPointerCapture(e.pointerId)
      stage.classList.add('grabbing')
      vel = 0
    }
    function onPointerMove(e) {
      if (e.pointerType === 'mouse') { mouse.tx = e.clientX - W / 2; mouse.ty = e.clientY - H / 2 }
      if (!dragging || e.pointerId !== pointerId) {
        if (mode === 'row') stage.classList.toggle('pointer', !!copyFromPoint(e.clientX, e.clientY))
        else stage.classList.remove('pointer')
        return
      }
      const dx = e.clientX - dragLastX
      const now = performance.now()
      const dtm = Math.max(1, now - dragLastT)
      dragMoved += Math.abs(dx)
      scrollX = clampScroll(scrollX + dx)
      targetScroll = scrollX
      const nextVelocity = vel * 0.6 + (dx / dtm * 1000) * 0.4
      vel = clampScroll(scrollX + nextVelocity * 0.05) === scrollX ? 0 : nextVelocity
      dragLastX = e.clientX
      dragLastT = now
      dragLastMoveT = now
    }
    function onPointerUp(e) {
      if (e.pointerId !== pointerId || !dragging) return
      dragging = false
      stage.classList.remove('grabbing')
      try { stage.releasePointerCapture(e.pointerId) } catch {}
      if (performance.now() - dragLastMoveT > 80) vel = 0
      if (dragMoved < 6) {
        const copy = copyFromPoint(e.clientX, e.clientY)
        if (copy && mode === 'row') openProduct(items.indexOf(copy.it), copy)
        vel = 0
      }
      pointerId = null
    }
    function onPointerCancel() { dragging = false; stage.classList.remove('grabbing'); pointerId = null }
    function onPointerLeave() { mouse.tx = 0; mouse.ty = 0 }
    function onWheel(e) {
      if (mode !== 'row') return
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
      let d = delta
      if (e.deltaMode === 1) d *= 32
      const nextScroll = clampScroll(targetScroll - d)
      if (nextScroll === targetScroll) {
        vel = 0
        if (Math.abs(scrollX - targetScroll) > 0.5) {
          e.preventDefault()
          return
        }
        return
      }
      e.preventDefault()
      targetScroll = nextScroll
      vel = 0
    }
    function onKey(e) {
      if (e.key === 'Escape') { if (mode === 'open' || mode === 'opening') { e.preventDefault(); closeProduct() } }
      if (mode === 'row') {
        if (e.key === 'ArrowLeft') { e.preventDefault(); targetScroll = clampScroll(targetScroll + 380 * SI); vel = 0 }
        if (e.key === 'ArrowRight') { e.preventDefault(); targetScroll = clampScroll(targetScroll - 380 * SI); vel = 0 }
        if (e.key === 'Enter') {
          let best = null, bestD = Infinity
          copies.forEach(c => { const r = c.el.getBoundingClientRect(); const d = Math.abs((r.left + r.width / 2) - W / 2); if (d < bestD) { bestD = d; best = c } })
          if (best) { e.preventDefault(); openProduct(items.indexOf(best.it), best) }
        }
      }
    }

    // preload
    let loaded = 0
    function oneLoaded() { loaded++; if (loaded >= items.length) startIntro() }
    function startIntro() {
      if (intro.done) return
      intro.done = true; intro.active = true; intro.t0 = performance.now()
      if (reduce) { intro.active = false; brand.style.opacity = 1; nav.style.opacity = 1 }
    }
    items.forEach(it => {
      const img = new Image()
      img.crossOrigin = 'anonymous'
      img.decoding = 'async'
      img.onload = oneLoaded
      img.onerror = oneLoaded
      img.src = it.p.img
      copies.forEach(c => { if (c.it === it) { const im = c.el.querySelector('img'); if (im) { im.crossOrigin = 'anonymous'; im.src = it.p.img } } })
    })
    setTimeout(() => { if (!intro.done) startIntro() }, 1800)

    // events
    stage.addEventListener('pointerdown', onPointerDown)
    stage.addEventListener('pointermove', onPointerMove)
    stage.addEventListener('pointerup', onPointerUp)
    stage.addEventListener('pointercancel', onPointerCancel)
    stage.addEventListener('pointerleave', onPointerLeave)
    stage.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKey)

    // expose for React buttons
    closeBtn._close = closeProduct
    closeBtn._open = (index) => openProduct(index, null)

    function onScrollEvent(e){
      if (mode !== 'row') return
      const dir = Number(e.detail) || 0
      targetScroll = clampScroll(targetScroll + dir * 340 * SI)
      vel = 0
    }
    window.addEventListener('sebel:scroll', onScrollEvent)

    function jumpToKey(key){
      if (mode !== 'row') return
      const idx = items.findIndex(it => it.p.key === key)
      if (idx < 0) return
      const it = items[idx]
      // center this item's base position
      const baseCenter = (it.p.offset + 138) * SI
      targetScroll = clampScroll((W / 2) - baseCenter)
      vel = 0
    }
    function onJump(e){ jumpToKey(e.detail) }
    function onSearch(e){
      const q = String(e.detail || '').toLowerCase().trim()
      if (!q) return
      const found = items.find(it => (it.p.name + ' ' + it.p.eyebrow + ' ' + it.p.key).toLowerCase().includes(q))
      if (found) jumpToKey(found.p.key)
    }
    window.addEventListener('sebel:jump', onJump)
    window.addEventListener('sebel:search', onSearch)

    function frame(now) {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      measure()

      let introRaise = 1
      if (!intro.done) { introRaise = 0 }
      else if (intro.active) {
        const p = clamp((now - intro.t0) / intro.dur, 0, 1)
        const e = easeOutCubic(p)
        introRaise = e
        brand.style.opacity = String(e)
        nav.style.opacity = String(e)
        if (p >= 1) { intro.active = false; introRaise = 1; brand.style.opacity = '1'; nav.style.opacity = '1' }
      }

      if (mode === 'row') {
        if (!dragging) {
          targetScroll = clampScroll(targetScroll)
          if (Math.abs(targetScroll - scrollX) > 0.5) scrollX += (targetScroll - scrollX) * (1 - Math.exp(-dt / 0.16))
          else scrollX = targetScroll
          scrollX = clampScroll(scrollX)
          if (Math.abs(vel) > 1) {
            const nextScroll = scrollX + vel * dt
            scrollX = clampScroll(nextScroll)
            if (scrollX !== nextScroll) vel = 0
            else vel *= Math.exp(-dt / 0.38)
            targetScroll = scrollX
            if (Math.abs(vel) < 1) vel = 0
          }
        } else {
          scrollX = clampScroll(scrollX)
          targetScroll = scrollX
        }
      }

      const smooth = 1 - Math.exp(-dt / 0.07)
      mouse.x += (mouse.tx - mouse.x) * smooth
      mouse.y += (mouse.ty - mouse.y) * smooth

      renderRow(introRaise)

      if (mode === 'opening') {
        const t = tlNow(); applyTimeline(t)
        if (t >= 2.6) { mode = 'open'; applyTimeline(2.6); closeBtn.focus({ preventScroll: true }) }
      } else if (mode === 'open') {
        applyTimeline(2.6)
      } else if (mode === 'closing') {
        const t = tlNow(); applyTimeline(t)
        if (t <= 0.8) { applyTimeline(0); finishClose() }
      } else {
        roomWrap.style.opacity = '0'
        shadow.style.opacity = '0'
        if (intro.done && !intro.active) { brand.style.opacity = '1'; nav.style.opacity = '1' }
      }

      applyParallax()
    }

    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      stage.removeEventListener('pointerdown', onPointerDown)
      stage.removeEventListener('pointermove', onPointerMove)
      stage.removeEventListener('pointerup', onPointerUp)
      stage.removeEventListener('pointercancel', onPointerCancel)
      stage.removeEventListener('pointerleave', onPointerLeave)
      stage.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('sebel:scroll', onScrollEvent)
      window.removeEventListener('sebel:jump', onJump)
      window.removeEventListener('sebel:search', onSearch)
      itemsLayer.innerHTML = ''
    }
  }, [])
  const activeProduct = active !== null ? PRODUCTS[active] : null
  const displayPrice = activeProduct ? (glaze === 1 ? activeProduct.price90 : activeProduct.price) : ''
  const whatsappContactUrl = getWhatsAppUrl('Hello Sebel Spa, I would like to know more about your treatments.')
  const whatsappBookingUrl = getWhatsAppUrl([
    'Hello Sebel Spa, I would like to request an appointment.',
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    `Service: ${form.service}`,
    `Preferred date: ${form.date || 'Flexible'}`,
    form.note ? `Note: ${form.note}` : '',
  ].filter(Boolean).join('\n'))

  const handleGlaze = (g) => {
    setGlaze(g)
    if (priceRef.current && activeProduct) {
      priceRef.current.textContent = g === 1 ? activeProduct.price90 : activeProduct.price
    }
  }

  const handleClose = () => {
    const fn = closeRef.current?._close
    if (fn) fn()
  }

  const handleReserve = () => {
    setReserved(true)
    setTimeout(() => setReserved(false), 1200)
  }

  return (
    <div className="spaPage">
    <div id="stage" ref={stageRef} aria-label="Sebel Spa gallery">
      <div className="heroBg" aria-hidden="true">
        <img src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1800&q=80" alt="" />
        <div className="heroBgOverlay"></div>
      </div>
      <div id="roomWrap" ref={roomWrapRef} aria-hidden="true">
        <img
          className="room-img"
          id="roomImg"
          ref={roomImgRef}
          alt=""
          crossOrigin="anonymous"
          src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&q=80"
        />
        <div className="room-arch" id="roomArch" ref={roomArchRef}></div>
        <div className="room-plinth" id="roomPlinth" ref={roomPlinthRef}>
          <div className="glow"></div>
          <div className="top"></div>
          <div className="body"></div>
        </div>
        <div className="room-vignette"></div>
      </div>
      <div id="shadow" ref={shadowRef}></div>
      <ItemsLayerHost hostRef={itemsLayerRef} />

      <h1 id="brand" ref={brandRef}><span className="sq c">Sebel.</span></h1>

      <header id="nav" ref={navRef} className={`topNav ${mobileOpen ? 'mobileOpen' : ''}`} aria-label="Primary navigation">
        <div className="navInner">
          <a className="brandMark" href="#" onClick={(e)=>{e.preventDefault(); setPanel(null); setMobileOpen(false); window.scrollTo({top:0,behavior:'smooth'})}}>
            <span className="sq">Sebel.</span>
          </a>

          <button className="mobileToggle" type="button" aria-label="Open menu" aria-expanded={mobileOpen} onClick={()=>setMobileOpen(v=>!v)}>
            <span></span><span></span>
          </button>

          <nav className={`mainLinks ${mobileOpen ? 'open' : ''}`} aria-label="Main menu">
            {[
              { label:'Rituals', key:'rituals', items:[{label:'Signature Massage', action:()=>window.dispatchEvent(new CustomEvent('sebel:jump',{detail:'massage'}))},{label:'Aromatherapy', action:()=>window.dispatchEvent(new CustomEvent('sebel:jump',{detail:'aroma'}))}]},
              { label:'Treatments', key:'treatments', items:[{label:'Botanical Facial', action:()=>window.dispatchEvent(new CustomEvent('sebel:jump',{detail:'facial'}))},{label:'Body Rituals', action:()=>window.dispatchEvent(new CustomEvent('sebel:jump',{detail:'massage'}))}]},
              { label:'Bathhouse', key:'bathhouse', items:[{label:'Thermal Bath', action:()=>window.dispatchEvent(new CustomEvent('sebel:jump',{detail:'bath'}))},{label:'Wellness Retreat', action:()=>window.dispatchEvent(new CustomEvent('sebel:jump',{detail:'retreat'}))}]},
              { label:'Membership', key:'membership', items:[{label:'Sebel Circle', action:()=>setPanel('membership')},{label:'Enquire', action:()=>setPanel('book')}]},
              { label:'Gifts', key:'gifts', items:[{label:'Gift a Ritual', action:()=>setPanel('book')},{label:'Aromatherapy', action:()=>window.dispatchEvent(new CustomEvent('sebel:jump',{detail:'aroma'}))}]},
              { label:'About Us', key:'about', items:null, action:()=>setPanel('about') },
            ].map((item) => (
              <div className={`navItem ${openDrop===item.key ? 'dropOpen' : ''}`} key={item.key}
                onMouseEnter={()=>item.items && setOpenDrop(item.key)}
                onMouseLeave={()=>item.items && setOpenDrop(null)}>
                <a href="#" className="navLink" onClick={(e)=>{e.preventDefault(); if(item.items){ setOpenDrop(openDrop===item.key?null:item.key); } else { item.action(); setMobileOpen(false);} }}>
                  {item.label}
                  {item.items && <svg className="caret" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>}
                </a>
                {item.items && (
                  <div className="dropMenu">
                    {item.items.map(sub => (
                      <button key={sub.label} type="button" className="dropLink" onClick={()=>{ sub.action(); setOpenDrop(null); setMobileOpen(false); }}>{sub.label}</button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="navActions">
            <button type="button" className="iconBtn" aria-label="Search" aria-expanded={searchOpen} onClick={()=>setSearchOpen(v=>!v)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16.2 16.2 21 21"/></svg>
            </button>
            <button type="button" className="iconBtn" aria-label="Account" onClick={()=>{ setPanel('account'); setMobileOpen(false); }}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="8" r="4"/></svg>
            </button>
            <button type="button" className="bookNowBtn" onClick={()=>{ setPanel('book'); setMobileOpen(false); }}>Book Now</button>
          </div>
        </div>

        <div className={`searchBar ${searchOpen ? 'open' : ''}`}>
          <input
            className="searchInputTop"
            type="text"
            value={search}
            onChange={(e)=>{ const v=e.target.value; setSearch(v); window.dispatchEvent(new CustomEvent('sebel:search',{detail:v})) }}
            placeholder="Search rituals, treatments..."
            aria-label="Search rituals"
          />
          {search && <button type="button" className="searchClear" onClick={()=>setSearch('')}>Clear</button>}
        </div>
      </header>

      <div className="carouselControls" aria-label="Carousel controls">
        <button type="button" className="carouselBtn" aria-label="Previous" onClick={() => window.dispatchEvent(new CustomEvent('sebel:scroll', { detail: 1 }))}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <button type="button" className="carouselBtn" aria-label="Next" onClick={() => window.dispatchEvent(new CustomEvent('sebel:scroll', { detail: -1 }))}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>
        </button>
      </div>

      <section id="pdp" ref={pdpRef} aria-live="polite" aria-hidden={active === null ? 'true' : 'false'}>
        <div className="titleWrap" id="titleWrap" ref={titleWrapRef}>
          <div className="eyebrow" id="pdpEyebrow" ref={eyebrowRef}>{activeProduct?.eyebrow || 'Signature ritual'}</div>
          <div className="title"><span className="sq" id="pdpTitle" ref={titleRef}>{activeProduct?.name || 'Stone Ritual'}</span></div>
        </div>
        <div id="card" ref={cardRef} role="dialog" aria-modal="false" aria-labelledby="pdpTitle">
          <p className="copy" id="pdpCopy" ref={copyRef}>{activeProduct?.copy || ''}</p>
          <div className="meta" id="glazeRow">
            <button type="button" className="glaze" aria-pressed={glaze === 0} onClick={() => handleGlaze(0)}>
              <span className="dot" style={{ background: '#d6a86a' }}></span>60 min
            </button>
            <button type="button" className="glaze" aria-pressed={glaze === 1} onClick={() => handleGlaze(1)}>
              <span className="dot" style={{ background: '#8a7f74' }}></span>90 min
            </button>
          </div>
          <div className="priceRow">
            <div className="price"><span className="sq" id="pdpPrice" ref={priceRef}>{displayPrice}</span></div>
            <button className="add" id="addBtn" type="button" onClick={handleReserve}>{reserved ? 'Reserved' : 'Reserve'}</button>
          </div>
        </div>
        <button id="close" ref={closeRef} className="can-close" type="button" aria-label="Close product view" onClick={handleClose}>Close</button>
      </section>

      <div className="sr-only" aria-label="Ritual list">
        {PRODUCTS.map((p, i) => (
          <button key={p.key} type="button" onClick={() => {
            const fn = closeRef.current?._open
            if (fn) fn(i)
          }}>{p.name}, {p.price}</button>
        ))}
      </div>
    </div>

    <main className="spaSections">
      <section className="introSection" id="about">
        <div className="sectionEyebrow">A quieter kind of wellness</div>
        <div className="introGrid">
          <h2>Come back<br />to yourself.</h2>
          <div className="introCopy">
            <p>Sebel is a private neighborhood spa shaped around slow treatments, natural materials, and unhurried time.</p>
            <p>Every ritual begins with a conversation and ends when your body feels settled again.</p>
            <button type="button" className="textLink" onClick={() => setPanel('about')}>Discover our approach <span aria-hidden="true">→</span></button>
          </div>
        </div>
      </section>

      <section className="ritualSection" id="rituals">
        <div className="sectionHeading">
          <div>
            <div className="sectionEyebrow">Signature experiences</div>
            <h2>Rituals for every pace.</h2>
          </div>
          <button type="button" className="outlineButton" onClick={() => setPanel('book')}>View appointments</button>
        </div>
        <div className="ritualGrid">
          {[
            { name:'Stone & Stillness', type:'Massage', detail:'Warm oil · 60 or 90 min', image:PRODUCTS[0].img },
            { name:'Mineral Reset', type:'Bathhouse', detail:'Thermal soak · 60 min', image:PRODUCTS[1].img },
            { name:'Botanical Glow', type:'Facial', detail:'Skin ritual · 60 or 90 min', image:PRODUCTS[2].img },
          ].map((ritual) => (
            <article className="ritualCard" key={ritual.name}>
              <div className="ritualImage">
                <img src={ritual.image} alt="" />
                <span>{ritual.type}</span>
              </div>
              <div className="ritualInfo">
                <h3>{ritual.name}</h3>
                <p>{ritual.detail}</p>
                <button type="button" onClick={() => setPanel('book')} aria-label={`Book ${ritual.name}`}>Reserve <span aria-hidden="true">↗</span></button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="quoteSection">
        <img src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1800&q=80" alt="Warm and peaceful spa interior" />
        <div className="quoteOverlay">
          <span className="quoteMark">“</span>
          <blockquote>Rest is not a reward.<br />It is where we begin again.</blockquote>
        </div>
      </section>

      <section className="membershipSection" id="membership">
        <div className="membershipContent">
          <div className="sectionEyebrow">Sebel Circle</div>
          <h2>Make ritual a part<br />of your rhythm.</h2>
          <p>Priority reservations, seasonal treatments, and quiet moments reserved for members throughout the year.</p>
        </div>
        <button type="button" className="membershipButton" onClick={() => setPanel('membership')}>Explore membership <span aria-hidden="true">→</span></button>
      </section>
    </main>

    <footer className="siteFooter" id="visit">
      <div className="footerBrand">
        <span className="sq">Sebel.</span>
        <p>A calm place for restorative treatments and considered wellness.</p>
      </div>
      <div className="footerColumn">
        <span>Visit</span>
        <p>12 Garden Lane<br />Colombo</p>
      </div>
      <div className="footerColumn">
        <span>Hours</span>
        <p>Mon – Sat<br />9:00 AM – 8:00 PM</p>
      </div>
      <div className="footerColumn">
        <span>Contact</span>
        <p>+94 11 234 5678<br />hello@sebelspa.com</p>
      </div>
      <button type="button" className="footerBook" onClick={() => setPanel('book')}>Book a visit</button>
      <div className="footerBottom"><p>© 2026 Sebel Spa</p><button type="button" onClick={() => window.scrollTo({ top:0, behavior:'smooth' })}>Back to top ↑</button></div>
    </footer>

    <a className="whatsappFloat" href={whatsappContactUrl} target="_blank" rel="noopener noreferrer" aria-label="Chat with Sebel Spa on WhatsApp">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L3 20l.9-4.7a8.5 8.5 0 1 1 16.6-3.7Z" />
        <path d="m8.4 8.2 1.2-.4c.4-.1.8.1 1 .5l1 2.1c.2.4.1.8-.2 1.1l-.8.7c.5 1 1.3 1.8 2.3 2.3l.7-.8c.3-.3.7-.4 1.1-.2l2.1 1c.4.2.6.6.5 1l-.4 1.2c-.2.5-.7.8-1.2.8-4.3-.4-8.2-4.3-8.6-8.6 0-.5.3-1 .8-1.2Z" />
      </svg>
    </a>

    {panel && (
        <div className="panelOverlay" role="dialog" aria-modal="true" aria-label={panel === 'about' ? 'About Sebel Spa' : panel === 'book' ? 'Book an appointment' : panel === 'membership' ? 'Membership' : 'Account'}>
          <div className="panelBackdrop" onClick={() => { setPanel(null); setSent(false) }} />
          <div className="panelSheet">
            <button className="panelClose can-close" type="button" onClick={() => { setPanel(null); setSent(false) }}>Close</button>
            {panel === 'about' ? (
              <div className="panelContent">
                <p className="panelEyebrow">About us</p>
                <h2 className="panelTitle"><span className="sq">Sebel Spa</span></h2>
                <p className="panelLead">A calm wellness center made for slow mornings, quiet evenings, and the space in between.</p>
                <p className="panelText">
                  Sebel Spa is a neighborhood spa and wellness center focused on simple rituals done beautifully. 
                  From warm stone massage to mineral baths and botanical facials, every treatment is designed to help 
                  you pause, breathe, and feel restored.
                </p>
                <div className="panelGrid">
                  <div><span className="panelLabel">Location</span><p>12 Garden Lane, Colombo</p></div>
                  <div><span className="panelLabel">Hours</span><p>Mon – Sat, 9:00 AM – 8:00 PM</p></div>
                  <div><span className="panelLabel">Phone</span><p>+94 11 234 5678</p></div>
                  <div><span className="panelLabel">Email</span><p>hello@sebelspa.com</p></div>
                </div>
              </div>
            ) : panel === 'membership' ? (
              <div className="panelContent">
                <p className="panelEyebrow">Membership</p>
                <h2 className="panelTitle"><span className="sq">Sebel Circle</span></h2>
                <p className="panelLead">A quiet privilege for regular guests.</p>
                <p className="panelText">Enjoy preferred booking, seasonal rituals, and member-only wellness offers. Membership enrollment is handled by our front desk — please call or send a booking request and we’ll set it up for you.</p>
                <div className="panelGrid">
                  <div><span className="panelLabel">Included</span><p>Priority booking & seasonal offers</p></div>
                  <div><span className="panelLabel">Enquire</span><p>hello@sebelspa.com</p></div>
                </div>
              </div>
            ) : panel === 'account' ? (
              <div className="panelContent">
                <p className="panelEyebrow">Account</p>
                <h2 className="panelTitle"><span className="sq">Your Account</span></h2>
                <p className="panelLead">Sign-in is coming soon.</p>
                <p className="panelText">Online account access is not connected yet. For bookings or account help, please contact us and we’ll assist you directly.</p>
                <div className="panelGrid">
                  <div><span className="panelLabel">Phone</span><p>+94 11 234 5678</p></div>
                  <div><span className="panelLabel">Email</span><p>hello@sebelspa.com</p></div>
                </div>
              </div>
            ) : (
              <div className="panelContent">
                <p className="panelEyebrow">Reservations</p>
                <h2 className="panelTitle"><span className="sq">Book a visit</span></h2>
                <p className="panelLead">Tell us what you need and we’ll confirm your appointment.</p>
                {sent ? (
                  <div className="formThanks">
                    <p className="thanksTitle">Continue in WhatsApp</p>
                    <p className="panelText">Your appointment details are ready. Open WhatsApp and send the message to request your booking.</p>
                    <a className="whatsappContinue" href={whatsappBookingUrl} target="_blank" rel="noopener noreferrer">Open WhatsApp <span aria-hidden="true">↗</span></a>
                  </div>
                ) : (
                  <form className="bookForm" onSubmit={(e) => { e.preventDefault(); window.open(whatsappBookingUrl, '_blank', 'noopener,noreferrer'); setSent(true) }}>
                    <label><span>Name</span><input required value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} placeholder="Your name" /></label>
                    <label><span>Phone</span><input required value={form.phone} onChange={(e)=>setForm({...form,phone:e.target.value})} placeholder="+94 ..." /></label>
                    <label><span>Service</span>
                      <select value={form.service} onChange={(e)=>setForm({...form,service:e.target.value})}>
                        {PRODUCTS.map(p => <option key={p.key} value={p.name}>{p.name}</option>)}
                      </select>
                    </label>
                    <label><span>Preferred date</span><input type="date" value={form.date} onChange={(e)=>setForm({...form,date:e.target.value})} /></label>
                    <label className="full"><span>Note</span><textarea rows="3" value={form.note} onChange={(e)=>setForm({...form,note:e.target.value})} placeholder="Anything we should know?" /></label>
                    <button className="submitBtn" type="submit">Send request</button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
