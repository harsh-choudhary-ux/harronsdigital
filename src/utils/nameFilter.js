import {
  LEADERBOARD_CONFIG,
  RESERVED_NAMES,
  SEEDED_PLAYERS,
} from '../config/leaderboardConfig'

const BLOCKED_LATIN_TERMS = [
  // English
  'fuck', 'fuk', 'fck', 'shit', 'bitch', 'asshole', 'bastard', 'dick',
  'cock', 'pussy', 'cunt', 'whore', 'slut', 'porn', 'nude', 'sex', 'sexy',
  'boob', 'tit', 'anal', 'cum', 'jizz', 'penis', 'vagina', 'dildo', 'horny',
  'nigger', 'nigga', 'faggot', 'fag', 'retard', 'idiot', 'moron', 'rape',
  'nazi', 'hitler', 'suck', 'wtf', 'stfu', 'milf', 'bdsm', 'crap', 'damn',
  // Hinglish
  'gand', 'gaand', 'gandu', 'gaandu', 'gandwa', 'chut', 'choot', 'chutiya',
  'chutya', 'chutia', 'madarchod', 'maderchod', 'mc', 'bhenchod', 'behenchod',
  'bhanchod', 'bc', 'bhosdike', 'bhosdi', 'bsdk', 'bhosada', 'bhosda', 'bkl',
  'mkc', 'bkm', 'lund', 'land', 'loda', 'lauda', 'lawda', 'lodu', 'laudu',
  'randi', 'raand', 'randwa', 'harami', 'haramzada', 'haramkhor', 'kutta',
  'kutte', 'kutti', 'kutiya', 'kamina', 'kameena', 'kamini', 'suar', 'suwar',
  'chodu', 'chod', 'chudai', 'chud', 'jhatu', 'jhaatu', 'jhant', 'jhaant',
  'tatte', 'tatta', 'tatti', 'muth', 'mutthal', 'tharki', 'chinal', 'chinaal',
  'dalla', 'dallal', 'bakchod', 'bakchodi', 'hijra', 'chakka', 'saala', 'saali',
]

const BLOCKED_DEVANAGARI_TERMS = [
  'गांड', 'गांडू', 'चूत', 'चूतिया', 'मादरचोद', 'बहनचोद', 'भोसड़ी', 'भोसड़ा',
  'लंड', 'लौड़ा', 'लौडा', 'लोड़ा', 'रंडी', 'रांड', 'हरामी', 'हरामज़ादा',
  'कमीना', 'कमीनी', 'कुत्ता', 'कुत्ती', 'कुतिया', 'सूअर', 'चोद', 'चोदू',
  'झांट', 'झाटू', 'टट्टी', 'टट्टे', 'मुठ', 'मुठ्ठल', 'ठरकी', 'छिनाल',
  'दल्ला', 'बकचोद', 'हिजड़ा', 'साला', 'साली',
]

const SEEDED_RESERVED_SET = new Set(
  SEEDED_PLAYERS
    .map((p) => p.name.trim().toLowerCase())
    .filter((name) => name !== LEADERBOARD_CONFIG.ANONYMOUS_LABEL.toLowerCase())
)

function normalizeLeetspeak(str) {
  return str
    .toLowerCase()
    .replace(/0/g, 'o')
    .replace(/1/g, 'i')
    .replace(/3/g, 'e')
    .replace(/4/g, 'a')
    .replace(/5/g, 's')
    .replace(/7/g, 't')
    .replace(/@/g, 'a')
    .replace(/\$/g, 's')
}

function isKeyboardMash(cleaned) {
  if (/[\u0900-\u097F]/.test(cleaned)) return false
  const letters = cleaned.toLowerCase().replace(/[^a-z]/g, '')
  if (letters.length < 5) return false
  const uniqueRatio = new Set(letters).size / letters.length
  const hasRepeatingPattern = /(.)\1{2,}|([a-z]{2})\2{1,}/.test(letters)
  const noVowels = !/[aeiouy]/.test(letters)
  return uniqueRatio <= 0.45 || hasRepeatingPattern || noVowels
}

/**
 * Validates a player name across all 6 filter layers (+ Anonymous fallback).
 * Returns { ok, cleaned, reason, warning }.
 */
export function validateName(raw, { allowEmptyAsAnonymous = false } = {}) {
  const collapsedSpaces = String(raw || '').trim().replace(/\s+/g, ' ')

  // Layer 7: Anonymous option when empty
  if (!collapsedSpaces) {
    if (allowEmptyAsAnonymous) {
      return {
        ok: true,
        cleaned: LEADERBOARD_CONFIG.ANONYMOUS_LABEL,
        reason: '',
        warning: '',
      }
    }
    return {
      ok: false,
      cleaned: '',
      reason: 'Use 2-16 letters or numbers.',
      warning: '',
    }
  }

  // Layer 4: Contact and links
  if (
    /https?:\/\//i.test(collapsedSpaces) ||
    /\bwww\./i.test(collapsedSpaces) ||
    /\.(com|in|org|net|io|co|uk|dev|ai)\b/i.test(collapsedSpaces) ||
    /[@]/.test(collapsedSpaces) ||
    /\d{7,}/.test(collapsedSpaces.replace(/[\s.-]/g, ''))
  ) {
    return {
      ok: false,
      cleaned: collapsedSpaces,
      reason: 'No links or contact details, please.',
      warning: '',
    }
  }

  // Layer 1: Format (length 2-16, allowed chars only)
  if (
    collapsedSpaces.length < LEADERBOARD_CONFIG.NAME_MIN ||
    collapsedSpaces.length > LEADERBOARD_CONFIG.NAME_MAX ||
    !/^[a-zA-Z0-9\u0900-\u097F ._-]+$/.test(collapsedSpaces)
  ) {
    return {
      ok: false,
      cleaned: collapsedSpaces,
      reason: 'Use 2-16 letters or numbers.',
      warning: '',
    }
  }

  // Layer 6 (hard check): Reject only digits or only symbols
  if (/^\d+$/.test(collapsedSpaces) || !/[a-zA-Z\u0900-\u097F]/.test(collapsedSpaces)) {
    return {
      ok: false,
      cleaned: collapsedSpaces,
      reason: 'Use 2-16 letters or numbers.',
      warning: '',
    }
  }

  // Layer 5: Reserved names
  const lower = collapsedSpaces.toLowerCase()
  if (lower !== LEADERBOARD_CONFIG.ANONYMOUS_LABEL.toLowerCase()) {
    if (RESERVED_NAMES.includes(lower) || SEEDED_RESERVED_SET.has(lower)) {
      return {
        ok: false,
        cleaned: collapsedSpaces,
        reason: 'That name is reserved.',
        warning: '',
      }
    }
  }

  // Layer 2 & 3: Blocklist + Disguise-proof (English, Hinglish, Hindi Devanagari)
  for (const term of BLOCKED_DEVANAGARI_TERMS) {
    if (collapsedSpaces.includes(term)) {
      return {
        ok: false,
        cleaned: collapsedSpaces,
        reason: "That name isn't allowed. Try another.",
        warning: '',
      }
    }
  }

  const normalized = normalizeLeetspeak(collapsedSpaces)
  const words = normalized.split(/[^a-z]+/).filter(Boolean)
  const compact = normalized.replace(/[^a-z]/g, '')
  const collapsedCompact = compact.replace(/(.)\1+/g, '$1')

  for (const term of BLOCKED_LATIN_TERMS) {
    // Whole-word match first (prevents Scunthorpe false positives)
    if (
      words.includes(term) ||
      words.some((w) => w.replace(/(.)\1+/g, '$1') === term)
    ) {
      return {
        ok: false,
        cleaned: collapsedSpaces,
        reason: "That name isn't allowed. Try another.",
        warning: '',
      }
    }

    // Substring check only for longer, clearly offensive terms (>= 5 chars)
    if (term.length >= 5) {
      if (compact.includes(term) || collapsedCompact.includes(term)) {
        return {
          ok: false,
          cleaned: collapsedSpaces,
          reason: "That name isn't allowed. Try another.",
          warning: '',
        }
      }
    }
  }

  // Layer 6 (soft check): Warn without blocking on keyboard-mashing like "asdaasd"
  const warning = isKeyboardMash(collapsedSpaces)
    ? 'Pick a real name for the board?'
    : ''

  return {
    ok: true,
    cleaned: collapsedSpaces,
    reason: '',
    warning,
  }
}

export function isDisplayNameSafe(name) {
  const res = validateName(name, { allowEmptyAsAnonymous: true })
  return res.ok
}
