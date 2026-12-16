import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import SEOHead from '../components/SEOHead'
import './DinoGame.css'

const DinoGame = ({ is404 = false }) => {
  const canvasRef = useRef(null)
  const gameRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || gameRef.current) return

    /* ---------- config ---------- */
    const W = 600, H = 150, GROUND = 130, S = 2, DX = 30
    const START = 360, MAX = 780, ACC = 6
    const GRAV = 2300, JUMP = 620
    const BIRD_FROM_SCORE = 150

    const ctx = canvas.getContext('2d')
    const dpr = Math.max(1, window.devicePixelRatio || 1)
    canvas.width = Math.round(W * dpr)
    canvas.height = Math.round(H * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.imageSmoothingEnabled = false

    let COLOR = '#1A1A1A'
    const readColor = () => {
      COLOR = getComputedStyle(document.documentElement).getPropertyValue('--text-primary').trim() || '#1A1A1A'
    }
    readColor()

    const rx = Math.round

    /* ---------- full-color pixel sprites ---------- */
    const DINO_PALETTE = {
      '.': null,
      'G': '#22C55E', // Vibrant T-Rex Green
      'D': '#15803D', // Dark Forest Green (Ridge, outline, shadows)
      'L': '#86EFAC', // Light Green Belly Patch
      'W': '#FFFFFF', // White Sclera
      'P': '#0F172A', // Dark Pupil
      'R': '#F43F5E', // Rose-Red Mouth Interior
      'Y': '#FEF08A', // Pale Yellow Claws / Teeth
      'X': '#EF4444', // Red Dead Eye X
    }

    const DINO_COLOR_TOP = [
      "............DDGGGGGG..", // 0: top of skull
      "............DGGGGGGGD.", // 1: top of skull
      "...........DDWPGGGGGD.", // 2: white eye with pupil
      "...........DGGGGGGGGD.", // 3: solid head
      "...........DGGGGGGGGD.", // 4: solid head
      "...........DGGGGGGGGD.", // 5: solid head
      "...........DGGGGGRRR..", // 6: open mouth cutout with pink/red interior!
      "..D.......DGGGGGGGY...", // 7: upright tail (col 2), lower jaw with tooth Y
      "..D......DGGGGLL......", // 8: tail, neck, chest highlight
      "..DD....DDGGGGLLDD....", // 9: tail, shoulder
      "..DD....DDGGGGLLDD....", // 10: tail, shoulder
      "..DDGGGGGGGGLLLL.Y....", // 11: body, light belly, tiny T-Rex hand (col 17)
      "..DDGGGGGGGGLLLL......", // 12: body
      "...DDGGGGGGGLLLL......", // 13: lower body
      "....DDGGGGGGGGLL......", // 14: hip
      ".....DDGGGGGGGGG......", // 15: thighs
      "......DDGGGGGGGG......", // 16: pelvis
    ]

    const LEGS_STAND = [
      ".......DDD.DD.........", // 17
      ".......DG...G.........", // 18
      ".......D....G.........", // 19
      ".......YY..YYY........", // 20: feet with claw tips
    ]

    const LEGS_RUN_A = [
      ".......DDD.DD.........", // 17
      ".......DG...DDD.......", // 18: right leg lifted back
      ".......D.....YY.......", // 19
      ".......YY.............", // 20: left foot down
    ]

    const LEGS_RUN_B = [
      ".......DDD.DD.........", // 17
      ".....DDD....G.........", // 18: left leg lifted forward
      "......YY....G.........", // 19
      "...........YYY........", // 20: right foot down
    ]

    const DINO_DEAD = [
      "............DDGGGGGG..", // 0
      "............D.XX.GGGD.", // 1: top of X
      "...........DD.XX.GGGD.", // 2: center of X
      "...........D..XX.GGGD.", // 3: bottom of X
      "...........DGGGGGGGGD.", // 4
      "...........DGGGGGGGGD.", // 5
      "...........DGGGGGRRR..", // 6
      "..D.......DGGGGGGGY...", // 7
      "..D......DGGGGLL......", // 8
      "..DD....DDGGGGLLDD....", // 9
      "..DD....DDGGGGLLDD....", // 10
      "..DDGGGGGGGGLLLL.Y....", // 11
      "..DDGGGGGGGGLLLL......", // 12
      "...DDGGGGGGGLLLL......", // 13
      "....DDGGGGGGGGLL......", // 14
      ".....DDGGGGGGGGG......", // 15
      "......DDGGGGGGGG......", // 16
      ...LEGS_STAND,
    ]

    const DINO_STAND = [...DINO_COLOR_TOP, ...LEGS_STAND]
    const DINO_RUN_A = [...DINO_COLOR_TOP, ...LEGS_RUN_A]
    const DINO_RUN_B = [...DINO_COLOR_TOP, ...LEGS_RUN_B]

    const DUCK_COLOR_BODY = [
      "...................DDGGGGGG..", // 0
      "...................DGGGGGGGD.", // 1
      "..................DDWPGGGGGD.", // 2: eye
      "..................DGGGGGGGGD.", // 3
      "..................DGGGGGGGGD.", // 4
      "..................DGGGGGRRR..", // 5: mouth
      "..D..............DGGGGGGGY...", // 6
      "..D.............DGGGGLL......", // 7
      "..DD...........DDGGGGLL......", // 8
      "..DDGGGGGGGGGGGGGGGGLLLL.Y...", // 9
      "..DDGGGGGGGGGGGGGGGGLLLL.....", // 10
      "...DDGGGGGGGGGGGGGGGLLLL.....", // 11
      ".....DDGGGGGGGGGGGGGLLL......", // 12
    ]

    const DUCK_RUN_A = [
      ...DUCK_COLOR_BODY,
      ".......DDD...DD..............", // 13
      ".......DG.....DDD............", // 14
      ".......D.......YY............", // 15
      ".......YY....................", // 16
    ]

    const DUCK_RUN_B = [
      ...DUCK_COLOR_BODY,
      ".......DDD...DD..............", // 13
      ".....DDD......G..............", // 14
      "......YY......G..............", // 15
      ".............YYY.............", // 16
    ]

    function drawSprite(rows, x, y) {
      x = Math.round(x)
      y = Math.round(y)
      for (let r = 0; r < rows.length; r++) {
        const row = rows[r]
        let c = 0
        while (c < row.length) {
          const ch = row[c]
          const color = DINO_PALETTE[ch]
          if (color) {
            let e = c
            while (e < row.length && row[e] === ch) e++
            ctx.fillStyle = color
            ctx.fillRect(x + c * S, y + r * S, (e - c) * S, S)
            c = e
          } else {
            c++
          }
        }
      }
    }

    function drawCactus(x, h, t) {
      x = rx(x)
      const gy = GROUND, tx = x + 7
      // 1. Cactus trunk: shadow base
      ctx.fillStyle = '#15803D'
      ctx.fillRect(tx, gy - h, t, h)
      // 2. Trunk main fill: vibrant emerald
      ctx.fillStyle = '#16A34A'
      ctx.fillRect(tx + 1, gy - h, t - 2, h)
      // 3. Trunk highlight stripe on the left edge
      ctx.fillStyle = '#4ADE80'
      ctx.fillRect(tx + 1, gy - h, Math.max(1, (t * 0.28) | 0), h)

      // 4. Left arm
      const ah = rx(h * .32), ay = gy - rx(h * .62)
      ctx.fillStyle = '#15803D'
      ctx.fillRect(x, ay, 7, 4)
      ctx.fillRect(x, ay - ah, 4, ah + 4)
      ctx.fillStyle = '#16A34A'
      ctx.fillRect(x + 1, ay + 1, 5, 2)
      ctx.fillRect(x + 1, ay - ah + 1, 2, ah + 2)
      ctx.fillStyle = '#4ADE80'
      ctx.fillRect(x + 1, ay - ah + 1, 1, ah + 2)

      // 5. Right arm
      const ah2 = rx(h * .25), ay2 = gy - rx(h * .45)
      ctx.fillStyle = '#15803D'
      ctx.fillRect(tx + t, ay2, 7, 4)
      ctx.fillRect(tx + t + 3, ay2 - ah2, 4, ah2 + 4)
      ctx.fillStyle = '#16A34A'
      ctx.fillRect(tx + t + 1, ay2 + 1, 5, 2)
      ctx.fillRect(tx + t + 4, ay2 - ah2 + 1, 2, ah2 + 2)
      ctx.fillStyle = '#4ADE80'
      ctx.fillRect(tx + t + 4, ay2 - ah2 + 1, 1, ah2 + 2)

      // 6. Desert flower blossom on top
      ctx.fillStyle = '#F43F5E'
      ctx.fillRect(tx + (t / 2 | 0) - 2, gy - h - 3, 4, 3)
      ctx.fillStyle = '#FDE047'
      ctx.fillRect(tx + (t / 2 | 0) - 1, gy - h - 2, 2, 2)
    }

    function drawBird(o) {
      const x = rx(o.x), y = rx(o.y)
      // Body & head (terracotta orange-red)
      ctx.fillStyle = '#C2410C'
      ctx.fillRect(x + 6, y + 8, 18, 4)
      ctx.fillStyle = '#EA580C'
      ctx.fillRect(x + 22, y + 6, 5, 4)
      // Beak (golden amber)
      ctx.fillStyle = '#FBBF24'
      ctx.fillRect(x + 27, y + 8, 4, 2)
      // Tail feathers
      ctx.fillStyle = '#9A3412'
      ctx.fillRect(x, y + 9, 6, 2)
      // Eye (white + black pupil)
      ctx.fillStyle = '#FFFFFF'
      ctx.fillRect(x + 23, y + 7, 2, 2)
      ctx.fillStyle = '#0F172A'
      ctx.fillRect(x + 24, y + 7, 1, 1)

      // Animated wings (flapping)
      const up = Math.floor(o.t / 0.15) % 2 === 0
      ctx.beginPath()
      if (up) {
        ctx.moveTo(x + 9, y + 8)
        ctx.lineTo(x + 15, y)
        ctx.lineTo(x + 21, y + 8)
      } else {
        ctx.moveTo(x + 9, y + 12)
        ctx.lineTo(x + 15, y + 21)
        ctx.lineTo(x + 21, y + 12)
      }
      ctx.closePath()
      ctx.fillStyle = '#F97316'
      ctx.fill()
      ctx.lineWidth = 1
      ctx.strokeStyle = '#C2410C'
      ctx.stroke()
    }

    function drawCloud(c) {
      ctx.save()
      const x = rx(c.x), y = rx(c.y)
      // Cloud underside soft blue shadow
      ctx.fillStyle = 'rgba(186, 230, 253, 0.7)'
      ctx.fillRect(x + 14, y + 1, 14, 3)
      ctx.fillRect(x + 6, y + 4, 32, 3)
      ctx.fillRect(x, y + 7, 46, 4)
      // Pure white cloud puff
      ctx.fillStyle = '#FFFFFF'
      ctx.fillRect(x + 14, y, 14, 3)
      ctx.fillRect(x + 6, y + 3, 32, 3)
      ctx.fillRect(x, y + 6, 46, 3)
      ctx.restore()
    }

    /* ---------- sound ---------- */
    let ac = null, muted = false
    function beep(f, d, type = 'square', vol = .05, delay = 0, f2) {
      if (muted) return
      try {
        ac = ac || new (window.AudioContext || window.webkitAudioContext)()
        const t = ac.currentTime + delay, o = ac.createOscillator(), g = ac.createGain()
        o.type = type; o.frequency.setValueAtTime(f, t)
        if (f2) o.frequency.linearRampToValueAtTime(f2, t + d)
        g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + d)
        o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d)
      } catch (e) {}
    }
    const sound = {
      jump:  () => beep(520, .13, 'square', .05, 0, 780),
      point: () => { beep(880, .07); beep(1170, .12, 'square', .05, .09) },
      die:   () => { beep(260, .12, 'sawtooth', .06); beep(160, .3, 'sawtooth', .06, .12, 90) }
    }

    /* expose mute toggle to button */
    gameRef.current = {
      toggleMute: () => { muted = !muted; return muted }
    }

    /* ---------- state ---------- */
    let state = 'idle'
    let speed, distance, score, runTime, lastHundred, flash, overAt = 0
    let hi = 0
    try { hi = parseInt(localStorage.getItem('dinoHi') || '0', 10) || 0 } catch (e) {}
    const keys = { down: false }
    const dino = { dy: 0, vy: 0, jumping: false, ducking: false, t: 0 }
    let obstacles = [], bumps = [], clouds = []

    function initScenery() {
      bumps = Array.from({ length: 70 }, () => ({
        x: Math.random() * W,
        w: 1 + (Math.random() * 4 | 0),
        y: GROUND + 3 + (Math.random() * 8 | 0)
      }))
      clouds = Array.from({ length: 3 }, (_, i) => ({
        x: 120 + i * 220 + Math.random() * 80,
        y: 20 + Math.random() * 45
      }))
    }

    function reset() {
      speed = START; distance = 0; score = 0; runTime = 0; lastHundred = 0; flash = 0
      obstacles = []
      Object.assign(dino, { dy: 0, vy: 0, jumping: false, ducking: false, t: 0 })
    }
    reset(); initScenery()

    /* ---------- actions ---------- */
    function jump() {
      if (dino.jumping) return
      dino.jumping = true; dino.vy = JUMP; sound.jump()
    }
    function press() {
      if (state === 'over') {
        if (performance.now() - overAt > 500) { reset(); state = 'running'; jump() }
        return
      }
      if (state === 'idle') { reset(); state = 'running'; jump(); return }
      jump()
    }
    function releaseJump() { if (dino.jumping && dino.vy > 350) dino.vy = 350 }

    /* ---------- spawning ---------- */
    function spawn() {
      let o
      if (score >= BIRD_FROM_SCORE && Math.random() < .28) {
        const ys = [100, 84, 52]
        o = { bird: true, x: W, y: ys[(Math.random() * 3) | 0], w: 30, h: 20, t: 0 }
      } else {
        const large = Math.random() < .45, n = 1 + ((Math.random() * (large ? 2 : 3)) | 0)
        const h = large ? 50 : 34, t = large ? 12 : 8, cw = t + 14
        o = { bird: false, x: W, h, t, cw, n, w: n * cw + (n - 1) * 3, y: GROUND - h }
      }
      const g = Math.round(o.w * (speed / 60) + 72)
      o.gap = g + Math.random() * g * .5
      obstacles.push(o)
    }

    /* ---------- collision ---------- */
    const hit = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y
    function dinoBoxes() {
      if (dino.ducking) {
        const top = GROUND - 17 * S
        return [
          { x: DX + 18 * S, y: top, w: 10 * S, h: 8 * S },
          { x: DX + 2 * S, y: top + 6 * S, w: 20 * S, h: 11 * S },
        ]
      }
      const top = GROUND - 21 * S - dino.dy
      return [
        { x: DX + 11 * S, y: top, w: 11 * S, h: 8 * S },
        { x: DX + 2 * S, y: top + 7 * S, w: 16 * S, h: 14 * S },
      ]
    }
    const obsBox = o => o.bird
      ? { x: o.x + 4, y: o.y + 3, w: o.w - 10, h: o.h - 8 }
      : { x: o.x + 3, y: o.y + 2, w: o.w - 6, h: o.h - 2 }

    /* ---------- update ---------- */
    function update(dt) {
      if (state !== 'running') return
      runTime += dt
      speed = Math.min(MAX, speed + ACC * dt)
      distance += speed * dt
      score = Math.floor(distance * 0.025)

      const hundred = Math.floor(score / 100)
      if (hundred > lastHundred) { lastHundred = hundred; flash = 1; sound.point() }
      if (flash > 0) flash -= dt

      if (dino.jumping) {
        dino.vy -= GRAV * (keys.down ? 3 : 1) * dt
        dino.dy += dino.vy * dt
        if (dino.dy <= 0) { dino.dy = 0; dino.vy = 0; dino.jumping = false }
      }
      dino.ducking = keys.down && !dino.jumping
      dino.t += dt

      for (const b of bumps) {
        b.x -= speed * dt
        if (b.x < -6) { b.x += W + 12; b.w = 1 + (Math.random() * 4 | 0); b.y = GROUND + 3 + (Math.random() * 8 | 0) }
      }
      for (const c of clouds) {
        c.x -= speed * .2 * dt
        if (c.x < -50) { c.x = W + Math.random() * 120; c.y = 20 + Math.random() * 45 }
      }

      for (const o of obstacles) { o.x -= (speed + (o.bird ? 50 : 0)) * dt; if (o.bird) o.t += dt }
      obstacles = obstacles.filter(o => o.x + o.w > -10)
      const last = obstacles[obstacles.length - 1]
      if (runTime > 1 && (!last || last.x + last.w + last.gap < W)) spawn()

      const boxes = dinoBoxes()
      for (const o of obstacles) {
        const ob = obsBox(o)
        if (boxes.some(b => hit(b, ob))) { gameOver(); break }
      }
    }

    function gameOver() {
      state = 'over'; overAt = performance.now(); sound.die()
      if (score > hi) {
        hi = score
        try { localStorage.setItem('dinoHi', String(hi)) } catch (e) {}
      }
    }

    /* ---------- draw ---------- */
    const pad = n => String(n).padStart(5, '0')
    function draw() {
      ctx.clearRect(0, 0, W, H)

      // ── 1. SKY GRADIENT ───────────────────────────────────
      const sky = ctx.createLinearGradient(0, 0, 0, GROUND)
      sky.addColorStop(0, '#BEE3F8')    // Sky blue
      sky.addColorStop(0.7, '#EBF8FF')  // Soft light horizon
      sky.addColorStop(1, '#FEF9C3')    // Warm desert glow
      ctx.fillStyle = sky
      ctx.fillRect(0, 0, W, GROUND)

      // ── 2. GOLDEN DESERT SUN ──────────────────────────────
      ctx.save()
      const sunX = 490, sunY = 32
      const sunGlow = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, 22)
      sunGlow.addColorStop(0, 'rgba(253, 224, 71, 0.85)')
      sunGlow.addColorStop(0.5, 'rgba(250, 204, 21, 0.35)')
      sunGlow.addColorStop(1, 'rgba(250, 204, 21, 0)')
      ctx.fillStyle = sunGlow
      ctx.beginPath()
      ctx.arc(sunX, sunY, 22, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#FDE047'
      ctx.beginPath()
      ctx.arc(sunX, sunY, 12, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()

      // ── 3. DISTANT DUNES ──────────────────────────────────
      ctx.save()
      ctx.fillStyle = 'rgba(253, 186, 116, 0.32)'
      ctx.beginPath()
      ctx.moveTo(0, GROUND)
      ctx.quadraticCurveTo(120, GROUND - 14, 240, GROUND)
      ctx.quadraticCurveTo(360, GROUND - 18, 480, GROUND)
      ctx.quadraticCurveTo(540, GROUND - 10, 600, GROUND)
      ctx.lineTo(600, GROUND)
      ctx.lineTo(0, GROUND)
      ctx.closePath()
      ctx.fill()
      ctx.restore()

      // ── 4. CLOUDS ─────────────────────────────────────────
      clouds.forEach(drawCloud)

      // ── 5. DESERT GROUND FILL & TEXTURE ───────────────────
      const groundGrad = ctx.createLinearGradient(0, GROUND, 0, H)
      groundGrad.addColorStop(0, '#E8C59A') // Warm desert sand
      groundGrad.addColorStop(1, '#D9A774') // Deeper sand tone
      ctx.fillStyle = groundGrad
      ctx.fillRect(0, GROUND, W, H - GROUND)

      // Ground ridge line
      ctx.fillStyle = '#B47B42'
      ctx.fillRect(0, GROUND, W, 2)

      // Ground pebbles, stones & tiny desert grass
      for (const b of bumps) {
        const seed = Math.round(b.x)
        const color = (seed % 3 === 0) ? '#16A34A' : ((seed % 2 === 0) ? '#8C5320' : '#D97706')
        ctx.fillStyle = color
        ctx.fillRect(rx(b.x), b.y, b.w, 1.5)
      }

      // ── 6. OBSTACLES (CACTI & BIRDS) ──────────────────────
      for (const o of obstacles) {
        if (o.bird) drawBird(o)
        else for (let i = 0; i < o.n; i++) drawCactus(o.x + i * (o.cw + 3), o.h, o.t)
      }

      // ── 7. DINO (FULL COLOR) ──────────────────────────────
      const frame = Math.floor(dino.t / 0.1) % 2 === 0
      if (dino.ducking && state === 'running') {
        const duckSprite = frame ? DUCK_RUN_A : DUCK_RUN_B
        drawSprite(duckSprite, DX, GROUND - 17 * S)
      } else {
        let sprite = DINO_STAND
        if (state === 'over') {
          sprite = DINO_DEAD
        } else if (state === 'running' && !dino.jumping) {
          sprite = frame ? DINO_RUN_A : DINO_RUN_B
        }
        const y = GROUND - 21 * S - dino.dy
        drawSprite(sprite, DX, y)
      }

      // ── 8. SCORE DISPLAY ──────────────────────────────────
      ctx.font = 'bold 14px "Clash Grotesk Variable", "Clash Grotesk", sans-serif'
      ctx.textAlign = 'right'
      ctx.textBaseline = 'alphabetic'
      const showScore = !(flash > 0 && Math.floor(flash / 0.1) % 2 === 1)
      if (showScore) {
        ctx.fillStyle = flash > 0 ? '#F59E0B' : '#0F172A'
        ctx.fillText(pad(score), W - 8, 20)
      }
      if (hi > 0) {
        ctx.save()
        ctx.fillStyle = '#D97706'
        ctx.fillText('HI ' + pad(hi), W - 80, 20)
        ctx.restore()
      }

      // ── 9. IDLE / GAME OVER BANNERS ───────────────────────
      if (state === 'idle') {
        ctx.save()
        ctx.fillStyle = '#334155'
        ctx.textAlign = 'center'
        ctx.font = 'bold 13px "Clash Grotesk Variable", "Clash Grotesk", sans-serif'
        ctx.fillText('PRESS SPACE OR TAP TO START', W / 2, 64)
        ctx.restore()
      }

      if (state === 'over') {
        ctx.save()
        const gw = 220, gh = 68, gx = (W - gw) / 2, gy = 32
        ctx.fillStyle = 'rgba(255, 255, 255, 0.94)'
        ctx.strokeStyle = '#F43F5E'
        ctx.lineWidth = 2
        ctx.beginPath()
        if (ctx.roundRect) ctx.roundRect(gx, gy, gw, gh, 12)
        else ctx.rect(gx, gy, gw, gh)
        ctx.fill()
        ctx.stroke()

        ctx.fillStyle = '#E11D48'
        ctx.textAlign = 'center'
        ctx.font = 'bold 15px "Clash Grotesk Variable", "Clash Grotesk", sans-serif'
        ctx.fillText('G A M E   O V E R', W / 2, gy + 26)

        // Retry circular button icon
        const cx = W / 2, cy = gy + 48, r = 9
        ctx.strokeStyle = '#5C59E8'
        ctx.lineWidth = 2.5
        ctx.beginPath()
        ctx.arc(cx, cy, r, -0.1 * Math.PI, 1.6 * Math.PI)
        ctx.stroke()
        const a = 1.6 * Math.PI, px = cx + r * Math.cos(a), py = cy + r * Math.sin(a)
        const tx2 = -Math.sin(a), ty2 = Math.cos(a), nx = Math.cos(a), ny = Math.sin(a)
        ctx.beginPath()
        ctx.moveTo(px + tx2 * 6, py + ty2 * 6)
        ctx.lineTo(px + nx * 5, py + ny * 5)
        ctx.lineTo(px - nx * 5, py - ny * 5)
        ctx.closePath()
        ctx.fillStyle = '#5C59E8'
        ctx.fill()
        ctx.restore()
      }
    }

    /* ---------- loop ---------- */
    let raf = 0, prev = 0
    function frameLoop(now) {
      const dt = Math.min(.05, (now - prev) / 1000 || 0); prev = now
      update(dt); draw()
      raf = requestAnimationFrame(frameLoop)
    }
    function startLoop() { if (!raf) { prev = performance.now(); raf = requestAnimationFrame(frameLoop) } }
    function stopLoop() { cancelAnimationFrame(raf); raf = 0 }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(es => {
        es[0].isIntersecting ? startLoop() : stopLoop()
      }, { threshold: .1 }).observe(canvas)
    }
    startLoop()

    /* ---------- input ---------- */
    let touchDuck = false

    // Auto-focus canvas on mount so Space key works immediately
    try { canvas.focus({ preventScroll: true }) } catch (err) {}

    const isJumpKey = e => e.code === 'Space' || e.key === ' ' || e.keyCode === 32 || e.code === 'ArrowUp' || e.keyCode === 38
    const isDuckKey = e => e.code === 'ArrowDown' || e.keyCode === 40

    const onKeyDown = e => {
      const tag = document.activeElement?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return

      if (isJumpKey(e)) {
        e.preventDefault()
        if (!e.repeat) press()
      } else if (isDuckKey(e)) {
        e.preventDefault()
        keys.down = true
      }
    }

    const onKeyUp = e => {
      const tag = document.activeElement?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return

      if (isJumpKey(e)) {
        e.preventDefault()
        releaseJump()
      } else if (isDuckKey(e)) {
        e.preventDefault()
        keys.down = false
      }
    }

    window.addEventListener('keydown', onKeyDown, { passive: false })
    window.addEventListener('keyup', onKeyUp, { passive: false })

    canvas.addEventListener('pointerdown', e => {
      canvas.focus({ preventScroll: true })
      const r = canvas.getBoundingClientRect()
      if (state === 'running' && (e.clientY - r.top) / r.height > .7) {
        keys.down = true; touchDuck = true
      } else press()
    })
    const endPointer = () => {
      if (touchDuck) { keys.down = false; touchDuck = false } else releaseJump()
    }
    canvas.addEventListener('pointerup', endPointer)
    canvas.addEventListener('pointercancel', endPointer)

    return () => {
      stopLoop()
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      gameRef.current = null
    }
  }, [])

  const handleSoundToggle = (e) => {
    if (gameRef.current) {
      const isMuted = gameRef.current.toggleMute()
      e.currentTarget.textContent = isMuted ? 'Sound: off' : 'Sound: on'
    }
  }

  return (
    <div className="dino-page">
      <SEOHead
        title={is404 ? '404 Page Not Found | Harrons Digital' : 'Dino Runner Mini Game | Harrons Digital'}
        description={
          is404
            ? 'Page not found on Harrons Digital. Play a quick Dino Runner round or return to the portfolio.'
            : 'Interactive Dino Runner mini game built with HTML5 Canvas and WebAudio by Harsh Choudhary.'
        }
        path={is404 ? '/404' : '/dino'}
        noindex={is404}
      />
      {/* Back link */}
      <Link to="/" className="dino-back-link">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Back to portfolio
      </Link>

      <div className="dino-page-inner">
        {/* Header */}
        <div className="dino-header">
          <span className="section-eyebrow">{is404 ? 'Error 404' : 'Mini Game'}</span>
          <h1 className="dino-title">{is404 ? '404 Page' : 'Dino Runner'}</h1>
          <p className="dino-subtitle">
            {is404
              ? 'Page not found. Play a quick round while you are here, press '
              : 'A little something I built for fun. Press '}
            <kbd>Space</kbd> to jump, <kbd>↓</kbd> to duck. On mobile, tap to jump, hold the bottom to duck.
          </p>
        </div>

        {/* Game card */}
        <div className="dino-card">
          <canvas
            ref={canvasRef}
            id="dino"
            tabIndex={0}
            className="dino-canvas"
            aria-label="Dino runner game. Press space or tap to jump, down arrow to duck."
          />
          <div className="dino-card-footer">
            <span className="dino-hint-text">↑ / Space to jump · ↓ to duck · Tap bottom half to duck on mobile</span>
            <button className="dino-sound-btn" onClick={handleSoundToggle} type="button">
              Sound: on
            </button>
          </div>
        </div>

        {/* Fun footer note */}
        <p className="dino-footer-note">
          Built with a &lt;canvas&gt; element, raw WebAudio, and zero dependencies, just for the fun of it.
        </p>
      </div>
    </div>
  )
}

export default DinoGame

