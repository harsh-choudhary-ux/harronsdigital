import { LEADERBOARD_CONFIG, SEEDED_PLAYERS } from '../config/leaderboardConfig'
import { isDisplayNameSafe, validateName } from './nameFilter'

const { STORAGE_KEYS, MIN_SCORE_TO_SAVE, SAVE_COOLDOWN_MS, MAX_STORED_ENTRIES } =
  LEADERBOARD_CONFIG

let lastSaveTimestamp = 0

export function getOrCreatePlayerId() {
  try {
    let id = localStorage.getItem(STORAGE_KEYS.PLAYER_ID)
    if (!id) {
      id = `player_${Math.random().toString(36).slice(2, 10)}`
      localStorage.setItem(STORAGE_KEYS.PLAYER_ID, id)
    }
    return id
  } catch {
    return 'player_local'
  }
}

export function seedIfEmpty(forceReset = false) {
  try {
    const existingRaw = localStorage.getItem(STORAGE_KEYS.BOARD)
    if (!forceReset && existingRaw) {
      const parsed = JSON.parse(existingRaw)
      if (Array.isArray(parsed) && parsed.length > 0) {
        return { board: parsed, wasReset: false }
      }
    }
    const fresh = SEEDED_PLAYERS.map((p) => ({ ...p }))
    localStorage.setItem(STORAGE_KEYS.BOARD, JSON.stringify(fresh))
    return { board: fresh, wasReset: true }
  } catch {
    return { board: SEEDED_PLAYERS.map((p) => ({ ...p })), wasReset: false }
  }
}

export function sortAndRankBoard(entries, currentPlayerId) {
  const sorted = [...entries].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score
    return (a.savedAt || 0) - (b.savedAt || 0)
  })

  return sorted.map((entry) => {
    const rank = 1 + sorted.filter((other) => other.score > entry.score).length
    const safeName = entry.seeded || isDisplayNameSafe(entry.name) ? entry.name : 'Player'
    return {
      ...entry,
      name: safeName,
      rank,
      isYou: entry.id === currentPlayerId,
    }
  })
}

export function getBoard() {
  const playerId = getOrCreatePlayerId()
  const { board, wasReset } = seedIfEmpty(false)
  return {
    entries: sortAndRankBoard(board, playerId),
    wasReset,
  }
}

export function getRank(board, score) {
  return 1 + board.filter((entry) => entry.score > score).length
}

export function getNextPlayerToPass(board, score) {
  const higher = board.filter((entry) => entry.score > score)
  if (higher.length === 0) return null
  return higher[higher.length - 1]
}

export function getNeighbours(board, id, radius = 2) {
  const idx = board.findIndex((entry) => entry.id === id)
  if (idx === -1) return board.slice(0, radius * 2 + 1)
  const start = Math.max(0, idx - radius)
  const end = Math.min(board.length, idx + radius + 1)
  return board.slice(start, end)
}

export function saveScore(rawName, rawScore) {
  const now = Date.now()
  if (now - lastSaveTimestamp < SAVE_COOLDOWN_MS) {
    return { ok: false, reason: 'cooldown' }
  }

  const score = Math.max(0, Math.floor(Number(rawScore) || 0))
  if (score < MIN_SCORE_TO_SAVE) {
    return { ok: false, reason: `Score at least ${MIN_SCORE_TO_SAVE} to save.` }
  }

  const validation = validateName(rawName, { allowEmptyAsAnonymous: true })
  if (!validation.ok) {
    return { ok: false, reason: validation.reason }
  }

  lastSaveTimestamp = now
  const playerId = getOrCreatePlayerId()
  const { board } = seedIfEmpty(false)

  const existingIdx = board.findIndex((entry) => entry.id === playerId)
  let isNewBest = false
  let previousBest = 0

  if (existingIdx !== -1) {
    previousBest = board[existingIdx].score
    const bestScore = Math.max(previousBest, score)
    isNewBest = score > previousBest
    board[existingIdx] = {
      ...board[existingIdx],
      name: validation.cleaned,
      score: bestScore,
      savedAt: isNewBest ? now : board[existingIdx].savedAt,
      seeded: false,
      runs: (board[existingIdx].runs || 1) + 1,
    }
  } else {
    isNewBest = true
    board.push({
      id: playerId,
      name: validation.cleaned,
      score,
      savedAt: now,
      seeded: false,
      runs: 1,
    })
  }

  // Keep at most MAX_STORED_ENTRIES, dropping lowest scores
  const trimmed = [...board]
    .sort((a, b) => (b.score !== a.score ? b.score - a.score : (a.savedAt || 0) - (b.savedAt || 0)))
    .slice(0, MAX_STORED_ENTRIES)

  try {
    localStorage.setItem(STORAGE_KEYS.BOARD, JSON.stringify(trimmed))
    localStorage.setItem(STORAGE_KEYS.PLAYER_NAME, validation.cleaned)
    const storedBest = existingIdx !== -1 ? Math.max(previousBest, score) : score
    localStorage.setItem(STORAGE_KEYS.BEST_SCORE, String(storedBest))
  } catch {
    return { ok: false, reason: "Couldn't save. Your score is still shown above." }
  }

  const ranked = sortAndRankBoard(trimmed, playerId)
  const savedEntry = ranked.find((e) => e.id === playerId)

  return {
    ok: true,
    entries: ranked,
    savedEntry,
    isNewBest,
    previousBest,
  }
}
