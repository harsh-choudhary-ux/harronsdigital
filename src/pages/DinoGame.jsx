import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import SEOHead from '../components/SEOHead'
import { LEADERBOARD_CONFIG } from '../config/leaderboardConfig'
import { validateName } from '../utils/nameFilter'
import {
  getBoard,
  getNextPlayerToPass,
  getRank,
  saveScore,
  seedIfEmpty,
} from '../utils/leaderboardStore'
import './DinoGame.css'

const { MIN_SCORE_TO_SAVE, TOP_VISIBLE, STORAGE_KEYS } = LEADERBOARD_CONFIG

const DinoGame = ({ is404 = true }) => {
  const canvasRef = useRef(null)
  const nameInputRef = useRef(null)
  const gameControlRef = useRef(null)
  const longPressTimerRef = useRef(null)

  const [boardState, setBoardState] = useState(() => getBoard())
  const [playerName, setPlayerName] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.PLAYER_NAME) || ''
    } catch {
      return ''
    }
  })
  const [gamePhase, setGamePhase] = useState('idle') // 'idle' | 'running' | 'paused' | 'over'
  const [lastRunScore, setLastRunScore] = useState(0)
  const [hasSavedRun, setHasSavedRun] = useState(false)
  const [saveResult, setSaveResult] = useState(null)
  const [saveError, setSaveError] = useState('')
  const [copiedShare, setCopiedShare] = useState(false)
  const [freshBoardNotice, setFreshBoardNotice] = useState(() => boardState.wasReset)

  const entries = boardState.entries
  const totalPlayers = entries.length
  const youEntry = entries.find((e) => e.isYou) || null

  // Handle ?reset=1 hidden reset param
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search)
      if (params.get('reset') === '1') {
        seedIfEmpty(true)
        localStorage.removeItem(STORAGE_KEYS.PLAYER_NAME)
        localStorage.removeItem(STORAGE_KEYS.BEST_SCORE)
        setBoardState(getBoard())
        setPlayerName('')
        setSaveResult(null)
        setHasSavedRun(false)
        setFreshBoardNotice(true)
      }
    } catch { }
  }, [])

  // Clear fresh board notice after 3s
  useEffect(() => {
    if (!freshBoardNotice) return
    const t = setTimeout(() => setFreshBoardNotice(false), 3000)
    return () => clearTimeout(t)
  }, [freshBoardNotice])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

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

    const rx = Math.round

    /* ---------- full-color pixel sprites ---------- */
    const DINO_PALETTE = {
      '.': null,
      'G': '#22C55E',
      'D': '#15803D',
      'L': '#86EFAC',
      'W': '#FFFFFF',
      'P': '#0F172A',
      'R': '#F43F5E',
      'Y': '#FEF08A',
      'X': '#EF4444',
    }

    const DINO_COLOR_TOP = [
      "............DDGGGGGG..",
      "............DGGGGGGGD.",
      "...........DDWPGGGGGD.",
      "...........DGGGGGGGGD.",
      "...........DGGGGGGGGD.",
      "...........DGGGGGGGGD.",
      "...........DGGGGGRRR..",
      "..D.......DGGGGGGGY...",
      "..D......DGGGGLL......",
      "..DD....DDGGGGLLDD....",
      "..DD....DDGGGGLLDD....",
      "..DDGGGGGGGGLLLL.Y....",
      "..DDGGGGGGGGLLLL......",
      "...DDGGGGGGGLLLL......",
      "....DDGGGGGGGGLL......",
      ".....DDGGGGGGGGG......",
      "......DDGGGGGGGG......",
    ]

    const LEGS_STAND = [
      ".......DDD.DD.........",
      ".......DG...G.........",
      ".......D....G.........",
      ".......YY..YYY........",
    ]

    const LEGS_RUN_A = [
      ".......DDD.DD.........",
      ".......DG...DDD.......",
      ".......D.....YY.......",
      ".......YY.............",
    ]

    const LEGS_RUN_B = [
      ".......DDD.DD.........",
      ".....DDD....G.........",
      "......YY....G.........",
      "...........YYY........",
    ]

    const DINO_DEAD = [
      "............DDGGGGGG..",
      "............D.XX.GGGD.",
      "...........DD.XX.GGGD.",
      "...........D..XX.GGGD.",
      "...........DGGGGGGGGD.",
      "...........DGGGGGGGGD.",
      "...........DGGGGGRRR..",
      "..D.......DGGGGGGGY...",
      "..D......DGGGGLL......",
      "..DD....DDGGGGLLDD....",
      "..DD....DDGGGGLLDD....",
      "..DDGGGGGGGGLLLL.Y....",
      "..DDGGGGGGGGLLLL......",
      "...DDGGGGGGGLLLL......",
      "....DDGGGGGGGGLL......",
      ".....DDGGGGGGGGG......",
      "......DDGGGGGGGG......",
      ...LEGS_STAND,
    ]

    const DINO_STAND = [...DINO_COLOR_TOP, ...LEGS_STAND]
    const DINO_RUN_A = [...DINO_COLOR_TOP, ...LEGS_RUN_A]
    const DINO_RUN_B = [...DINO_COLOR_TOP, ...LEGS_RUN_B]

    const DUCK_COLOR_BODY = [
      "...................DDGGGGGG..",
      "...................DGGGGGGGD.",
      "..................DDWPGGGGGD.",
      "..................DGGGGGGGGD.",
      "..................DGGGGGGGGD.",
      "..................DGGGGGRRR..",
      "..D..............DGGGGGGGY...",
      "..D.............DGGGGLL......",
      "..DD...........DDGGGGLL......",
      "..DDGGGGGGGGGGGGGGGGLLLL.Y...",
      "..DDGGGGGGGGGGGGGGGGLLLL.....",
      "...DDGGGGGGGGGGGGGGGLLLL.....",
      ".....DDGGGGGGGGGGGGGLLL......",
    ]

    const DUCK_RUN_A = [
      ...DUCK_COLOR_BODY,
      ".......DDD...DD..............",
      ".......DG.....DDD............",
      ".......D.......YY............",
      ".......YY....................",
    ]

    const DUCK_RUN_B = [
      ...DUCK_COLOR_BODY,
      ".......DDD...DD..............",
      ".....DDD......G..............",
      "......YY......G..............",
      ".............YYY.............",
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
      ctx.fillStyle = '#15803D'
      ctx.fillRect(tx, gy - h, t, h)
      ctx.fillStyle = '#16A34A'
      ctx.fillRect(tx + 1, gy - h, t - 2, h)
      ctx.fillStyle = '#4ADE80'
      ctx.fillRect(tx + 1, gy - h, Math.max(1, (t * 0.28) | 0), h)

      const ah = rx(h * .32), ay = gy - rx(h * .62)
      ctx.fillStyle = '#15803D'
      ctx.fillRect(x, ay, 7, 4)
      ctx.fillRect(x, ay - ah, 4, ah + 4)
      ctx.fillStyle = '#16A34A'
      ctx.fillRect(x + 1, ay + 1, 5, 2)
      ctx.fillRect(x + 1, ay - ah + 1, 2, ah + 2)
      ctx.fillStyle = '#4ADE80'
      ctx.fillRect(x + 1, ay - ah + 1, 1, ah + 2)

      const ah2 = rx(h * .25), ay2 = gy - rx(h * .45)
      ctx.fillStyle = '#15803D'
      ctx.fillRect(tx + t, ay2, 7, 4)
      ctx.fillRect(tx + t + 3, ay2 - ah2, 4, ah2 + 4)
      ctx.fillStyle = '#16A34A'
      ctx.fillRect(tx + t + 1, ay2 + 1, 5, 2)
      ctx.fillRect(tx + t + 4, ay2 - ah2 + 1, 2, ah2 + 2)
      ctx.fillStyle = '#4ADE80'
      ctx.fillRect(tx + t + 4, ay2 - ah2 + 1, 1, ah2 + 2)

      ctx.fillStyle = '#F43F5E'
      ctx.fillRect(tx + (t / 2 | 0) - 2, gy - h - 3, 4, 3)
      ctx.fillStyle = '#FDE047'
      ctx.fillRect(tx + (t / 2 | 0) - 1, gy - h - 2, 2, 2)
    }

    function drawBird(o) {
      const x = rx(o.x), y = rx(o.y)
      ctx.fillStyle = '#C2410C'
      ctx.fillRect(x + 6, y + 8, 18, 4)
      ctx.fillStyle = '#EA580C'
      ctx.fillRect(x + 22, y + 6, 5, 4)
      ctx.fillStyle = '#FBBF24'
      ctx.fillRect(x + 27, y + 8, 4, 2)
      ctx.fillStyle = '#9A3412'
      ctx.fillRect(x, y + 9, 6, 2)
      ctx.fillStyle = '#FFFFFF'
      ctx.fillRect(x + 23, y + 7, 2, 2)
      ctx.fillStyle = '#0F172A'
      ctx.fillRect(x + 24, y + 7, 1, 1)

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
      ctx.fillStyle = 'rgba(186, 230, 253, 0.7)'
      ctx.fillRect(x + 14, y + 1, 14, 3)
      ctx.fillRect(x + 6, y + 4, 32, 3)
      ctx.fillRect(x, y + 7, 46, 4)
      ctx.fillStyle = '#FFFFFF'
      ctx.fillRect(x + 14, y, 14, 3)
      ctx.fillRect(x + 6, y + 3, 32, 3)
      ctx.fillRect(x, y + 6, 46, 3)
      ctx.restore()
    }

    /* ---------- state ---------- */
    let state = 'idle' // 'idle' | 'running' | 'paused' | 'over'
    let speed, distance, score, runTime, lastHundred, flash, overAt = 0
    let hi = 0
    try {
      hi = parseInt(localStorage.getItem(STORAGE_KEYS.BEST_SCORE) || '0', 10) || 0
    } catch { }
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

    gameControlRef.current = {
      pauseIfRunning: () => {
        if (state === 'running') {
          state = 'paused'
          keys.down = false
          setGamePhase('paused')
        }
      },
      syncBest: (newBest) => {
        if (newBest > hi) hi = newBest
      },
    }

    /* ---------- actions ---------- */
    function jump() {
      if (dino.jumping) return
      dino.jumping = true; dino.vy = JUMP
    }
    function press() {
      if (state === 'paused') {
        state = 'running'
        setGamePhase('running')
        return
      }
      if (state === 'over') {
        if (performance.now() - overAt > 400) {
          reset()
          state = 'running'
          setGamePhase('running')
          setHasSavedRun(false)
          setSaveError('')
          jump()
        }
        return
      }
      if (state === 'idle') {
        reset()
        state = 'running'
        setGamePhase('running')
        setHasSavedRun(false)
        setSaveError('')
        jump()
        return
      }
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
      if (hundred > lastHundred) { lastHundred = hundred; flash = 1 }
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
      state = 'over'
      overAt = performance.now()
      keys.down = false
      if (score > hi) {
        hi = score
        try { localStorage.setItem(STORAGE_KEYS.BEST_SCORE, String(hi)) } catch { }
      }
      setLastRunScore(score)
      setHasSavedRun(false)
      setSaveError('')
      setGamePhase('over')
    }

    /* ---------- draw ---------- */
    const pad = n => String(n).padStart(5, '0')
    function draw() {
      ctx.clearRect(0, 0, W, H)

      const sky = ctx.createLinearGradient(0, 0, 0, GROUND)
      sky.addColorStop(0, '#BEE3F8')
      sky.addColorStop(0.7, '#EBF8FF')
      sky.addColorStop(1, '#FEF9C3')
      ctx.fillStyle = sky
      ctx.fillRect(0, 0, W, GROUND)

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

      clouds.forEach(drawCloud)

      const groundGrad = ctx.createLinearGradient(0, GROUND, 0, H)
      groundGrad.addColorStop(0, '#E8C59A')
      groundGrad.addColorStop(1, '#D9A774')
      ctx.fillStyle = groundGrad
      ctx.fillRect(0, GROUND, W, H - GROUND)

      ctx.fillStyle = '#B47B42'
      ctx.fillRect(0, GROUND, W, 2)

      for (const b of bumps) {
        const seed = Math.round(b.x)
        const color = (seed % 3 === 0) ? '#16A34A' : ((seed % 2 === 0) ? '#8C5320' : '#D97706')
        ctx.fillStyle = color
        ctx.fillRect(rx(b.x), b.y, b.w, 1.5)
      }

      for (const o of obstacles) {
        if (o.bird) drawBird(o)
        else for (let i = 0; i < o.n; i++) drawCactus(o.x + i * (o.cw + 3), o.h, o.t)
      }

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

      if (state === 'idle') {
        ctx.save()
        ctx.fillStyle = '#334155'
        ctx.textAlign = 'center'
        ctx.font = 'bold 13px "Clash Grotesk Variable", "Clash Grotesk", sans-serif'
        ctx.fillText('PRESS SPACE OR TAP TO START', W / 2, 64)
        ctx.restore()
      }

      if (state === 'paused') {
        ctx.save()
        ctx.fillStyle = '#334155'
        ctx.textAlign = 'center'
        ctx.font = 'bold 13px "Clash Grotesk Variable", "Clash Grotesk", sans-serif'
        ctx.fillText('PAUSED — PRESS SPACE OR TAP TO RESUME', W / 2, 64)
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

    draw()
    startLoop()

    /* ---------- input ---------- */
    let touchDuck = false
    try { canvas.focus({ preventScroll: true }) } catch { }

    const isJumpKey = e => e.code === 'Space' || e.key === ' ' || e.key === 'Spacebar' || e.keyCode === 32 || e.code === 'ArrowUp' || e.key === 'ArrowUp' || e.keyCode === 38
    const isDuckKey = e => e.code === 'ArrowDown' || e.key === 'ArrowDown' || e.keyCode === 40

    const onKeyDown = e => {
      const tag = document.activeElement?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return

      if (isJumpKey(e)) {
        e.preventDefault()
        e.stopPropagation()
        if (!e.repeat) press()
      } else if (isDuckKey(e)) {
        e.preventDefault()
        e.stopPropagation()
        keys.down = true
      }
    }

    const onKeyUp = e => {
      const tag = document.activeElement?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return

      if (isJumpKey(e)) {
        e.preventDefault()
        e.stopPropagation()
        releaseJump()
      } else if (isDuckKey(e)) {
        e.preventDefault()
        e.stopPropagation()
        keys.down = false
      }
    }

    window.addEventListener('keydown', onKeyDown, { capture: true, passive: false })
    window.addEventListener('keyup', onKeyUp, { capture: true, passive: false })

    const onPointerDown = e => {
      canvas.focus({ preventScroll: true })
      const r = canvas.getBoundingClientRect()
      if (state === 'running' && (e.clientY - r.top) / r.height > .7) {
        keys.down = true; touchDuck = true
      } else press()
    }
    const endPointer = () => {
      if (touchDuck) { keys.down = false; touchDuck = false } else releaseJump()
    }
    canvas.addEventListener('pointerdown', onPointerDown)
    canvas.addEventListener('pointerup', endPointer)
    canvas.addEventListener('pointercancel', endPointer)

    return () => {
      stopLoop()
      window.removeEventListener('keydown', onKeyDown, { capture: true })
      window.removeEventListener('keyup', onKeyUp, { capture: true })
      canvas.removeEventListener('pointerdown', onPointerDown)
      canvas.removeEventListener('pointerup', endPointer)
      canvas.removeEventListener('pointercancel', endPointer)
      gameControlRef.current = null
    }
  }, [])

  // Auto-focus name box after game over if score >= MIN_SCORE_TO_SAVE
  useEffect(() => {
    if (gamePhase === 'over' && lastRunScore >= MIN_SCORE_TO_SAVE) {
      const t = setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true })
      }, 150)
      return () => clearTimeout(t)
    }
  }, [gamePhase, lastRunScore])

  // Real-time keystroke validation
  const trimmedInput = playerName.trim()
  const nameValidation = trimmedInput
    ? validateName(playerName, { allowEmptyAsAnonymous: false })
    : { ok: true, cleaned: LEADERBOARD_CONFIG.ANONYMOUS_LABEL, reason: '', warning: '' }

  const canAttemptSave =
    gamePhase === 'over' &&
    lastRunScore >= MIN_SCORE_TO_SAVE &&
    !hasSavedRun &&
    nameValidation.ok

  // Live preview rank before saving
  const previewScore = gamePhase === 'over' ? lastRunScore : (youEntry?.score || 0)
  const previewRank = getRank(entries, previewScore)
  const previewTotal = youEntry ? totalPlayers : totalPlayers + 1

  const handleSaveSubmit = (e, forceAnonymous = false) => {
    if (e) e.preventDefault()
    if (gamePhase !== 'over' || hasSavedRun) return
    if (lastRunScore < MIN_SCORE_TO_SAVE) return

    const nameToSave = forceAnonymous ? '' : playerName
    const res = saveScore(nameToSave, lastRunScore)
    if (!res.ok) {
      if (res.reason !== 'cooldown') {
        setSaveError(res.reason)
      }
      return
    }

    setBoardState({ entries: res.entries, wasReset: false })
    setHasSavedRun(true)
    setSaveError('')
    setSaveResult({
      entry: res.savedEntry,
      isNewBest: res.isNewBest,
      previousBest: res.previousBest,
      runScore: lastRunScore,
      total: res.entries.length,
    })
    gameControlRef.current?.syncBest(res.savedEntry.score)
    nameInputRef.current?.blur()
    canvasRef.current?.focus({ preventScroll: true })
  }

  const handleShare = async () => {
    if (!saveResult) return
    const { entry, runScore } = saveResult
    const text = `I scored ${runScore.toLocaleString('en-US')} and ranked #${entry.rank} on Harsh's 404 Game!\nExplore Harsh's UI/UX & CRO portfolio at Harrons Digital: https://www.harronsdigital.com`
    try {
      await navigator.clipboard.writeText(text)
      setCopiedShare(true)
      setTimeout(() => setCopiedShare(false), 2000)
    } catch { }
  }

  // Hidden 3s long-press reset on Leaderboard title
  const startLongPress = () => {
    if (longPressTimerRef.current) clearTimeout(longPressTimerRef.current)
    longPressTimerRef.current = setTimeout(() => {
      seedIfEmpty(true)
      try {
        localStorage.removeItem(STORAGE_KEYS.PLAYER_NAME)
        localStorage.removeItem(STORAGE_KEYS.BEST_SCORE)
      } catch { }
      setBoardState(getBoard())
      setPlayerName('')
      setSaveResult(null)
      setHasSavedRun(false)
      setFreshBoardNotice(true)
    }, 3000)
  }

  const cancelLongPress = () => {
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current)
      longPressTimerRef.current = null
    }
  }

  const displayedEntries = entries.slice(0, TOP_VISIBLE)
  const isBeforeFirstGame = gamePhase === 'idle' && lastRunScore === 0 && !saveResult

  // Result strip metrics
  const activeResultEntry = saveResult?.entry || youEntry
  const resultTotal = saveResult?.total || totalPlayers
  const resultPercentile = activeResultEntry
    ? Math.max(1, Math.ceil((activeResultEntry.rank / resultTotal) * 100))
    : null
  const nextAbove = activeResultEntry ? getNextPlayerToPass(entries, activeResultEntry.score) : null
  const ptsToPass = nextAbove && activeResultEntry ? nextAbove.score - activeResultEntry.score + 1 : null
  const isBottomHalf = activeResultEntry && activeResultEntry.rank > Math.ceil(resultTotal / 2)

  return (
    <div className="dino-page">
      <SEOHead
        title="404 Page Not Found | Harrons Digital"
        description="Page not found on Harrons Digital. Play a quick 404 runner round or return to the portfolio."
        path="/404"
        noindex={true}
      />

      <div className="dino-page-inner">
        <Link to="/" className="dino-back-link">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back to portfolio
        </Link>

        <div className="dino-layout">
          <div className="dino-left-col">
            <div className="dino-header">
              <span className="section-eyebrow">Error 404</span>
              <h1 className="dino-title">404 Page</h1>
              <p className="dino-subtitle">
                Page not found. Play a quick round while you are here, press{' '}
                <kbd>Space</kbd> to jump, <kbd>↓</kbd> to duck. On mobile, tap to jump, hold the bottom to duck.
              </p>
            </div>

            <div className="dino-card">
              <canvas
                ref={canvasRef}
                id="dino"
                tabIndex={0}
                className="dino-canvas"
                aria-label="404 runner game. Press space or tap to jump, down arrow to duck."
              />
              <div className="dino-card-footer">
                <span className="dino-hint-text">↑ / Space to jump · ↓ to duck · Tap bottom half to duck on mobile</span>
              </div>
            </div>
          </div>

          <aside
            className={`dino-leaderboard-card${gamePhase === 'running' ? ' is-playing' : ''}`}
            aria-label="Leaderboard"
          >
            <div className="dino-leaderboard-header">
              <div
                onPointerDown={startLongPress}
                onPointerUp={cancelLongPress}
                onPointerLeave={cancelLongPress}
                onPointerCancel={cancelLongPress}
                title="Leaderboard"
              >
                <span className="dino-leaderboard-eyebrow">High Scores</span>
                <h2 className="dino-leaderboard-title">Leaderboard</h2>
              </div>
              <div className="dino-leaderboard-actions">
                {freshBoardNotice && <span className="dino-fresh-tag">Fresh board.</span>}
                <span className="dino-leaderboard-badge">Top {TOP_VISIBLE}</span>
              </div>
            </div>

            <ol className="dino-leaderboard-list">
              {displayedEntries.map((entry) => (
                <li
                  key={entry.id}
                  className={`dino-leaderboard-row${entry.isYou ? ' is-you' : ''}${entry.rank === 1 ? ' is-first' : ''}`}
                >
                  <div className="dino-leaderboard-left">
                    <span className="dino-leaderboard-rank">{String(entry.rank).padStart(2, '0')}</span>
                    <span className="dino-leaderboard-name">{entry.name}</span>
                    {entry.isYou && <span className="dino-leaderboard-you-tag">You</span>}
                  </div>
                  <span className="dino-leaderboard-score">{entry.score.toLocaleString('en-US')}</span>
                </li>
              ))}
            </ol>

            <form className="dino-player-form" onSubmit={(e) => handleSaveSubmit(e, false)}>
              {gamePhase === 'over' && (
                <div className="dino-run-summary">
                  <span className="dino-run-score-pill">
                    Your score: <strong>{lastRunScore.toLocaleString('en-US')}</strong>
                  </span>
                  {!hasSavedRun && (
                    <span className="dino-live-preview">
                      {lastRunScore < MIN_SCORE_TO_SAVE
                        ? `Would rank #${previewRank} (min ${MIN_SCORE_TO_SAVE} to save)`
                        : `This score would rank #${previewRank}`}
                    </span>
                  )}
                </div>
              )}

              <div className="dino-player-input-row">
                <div className="dino-input-wrap">
                  <input
                    ref={nameInputRef}
                    type="text"
                    className={`dino-player-input${trimmedInput && !nameValidation.ok ? ' is-invalid' : ''}${trimmedInput && nameValidation.ok ? ' is-valid' : ''}`}
                    placeholder={
                      isBeforeFirstGame
                        ? 'Play a round to unlock saving.'
                        : 'Enter your name...'
                    }
                    maxLength={LEADERBOARD_CONFIG.NAME_MAX}
                    disabled={isBeforeFirstGame || gamePhase === 'running'}
                    value={playerName}
                    onFocus={() => gameControlRef.current?.pauseIfRunning()}
                    onKeyDown={(e) => {
                      e.stopPropagation()
                      if (e.key === 'Escape') {
                        setPlayerName('')
                        setSaveError('')
                      }
                    }}
                    onChange={(e) => {
                      setPlayerName(e.target.value)
                      if (saveError) setSaveError('')
                    }}
                    aria-label="Your name for leaderboard"
                  />
                  {trimmedInput && nameValidation.ok && !nameValidation.warning && (
                    <span className="dino-input-status is-ok" aria-hidden="true">✓</span>
                  )}
                </div>

                <button
                  type="submit"
                  className="dino-player-save-btn"
                  disabled={!canAttemptSave}
                >
                  {hasSavedRun ? 'Saved' : !trimmedInput ? 'Save Anon' : 'Save'}
                </button>
              </div>

              {(saveError || (trimmedInput && !nameValidation.ok)) && (
                <p className="dino-player-error" role="alert">
                  {saveError || nameValidation.reason}
                </p>
              )}

              {!saveError && trimmedInput && nameValidation.ok && nameValidation.warning && (
                <p className="dino-player-warn">{nameValidation.warning}</p>
              )}

              {saveResult && activeResultEntry && (
                <div className="dino-result-strip" aria-live="polite">
                  <div className="dino-result-top">
                    <span className="dino-result-main">
                      <strong>{activeResultEntry.name}</strong> · Rank <strong>#{activeResultEntry.rank}</strong> · Top {resultPercentile}%
                    </span>
                    <div className="dino-result-badges">
                      {activeResultEntry.rank === 1 && (
                        <span className="dino-crown-badge">You took the crown!</span>
                      )}
                      {saveResult.isNewBest && (
                        <span className="dino-newbest-badge">New best!</span>
                      )}
                      <button
                        type="button"
                        className="dino-share-btn"
                        onClick={handleShare}
                      >
                        {copiedShare ? 'Copied!' : 'Share'}
                      </button>
                    </div>
                  </div>
                  <div className="dino-result-sub">
                    <span>
                      Score: <strong>{saveResult.runScore.toLocaleString('en-US')}</strong>
                      {saveResult.isNewBest && saveResult.previousBest > 0 && (
                        <s className="dino-old-best">{saveResult.previousBest.toLocaleString('en-US')}</s>
                      )}
                    </span>
                    <span>
                      {ptsToPass && nextAbove
                        ? `${ptsToPass.toLocaleString('en-US')} pts to pass ${nextAbove.name}`
                        : isBottomHalf
                          ? `Warm-up round. Beat ${saveResult.runScore} to climb.`
                          : 'Leading the board!'}
                    </span>
                  </div>
                </div>
              )}
            </form>
          </aside>
        </div>
      </div>
    </div>
  )
}

export default DinoGame
