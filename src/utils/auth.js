const AUTH_CRED_KEY = 'azim_admin_credentials_v1'
const AUTH_SESSION_KEY = 'azim_admin_session_v1'

const DEFAULT_EMAIL = (
  import.meta.env.VITE_ADMIN_EMAIL || 'admin@fazleazim.dev'
).toLowerCase()
const DEFAULT_PASS = import.meta.env.VITE_ADMIN_PASS || 'admin1234'

export async function sha256Hex(value) {
  const bytes = new TextEncoder().encode(value)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

export function hasCustomCredentials() {
  return Boolean(localStorage.getItem(AUTH_CRED_KEY))
}

export function getDefaultHint() {
  if (hasCustomCredentials()) return null
  return { email: DEFAULT_EMAIL, password: DEFAULT_PASS }
}

export async function verifyAdminCredentials(emailInput, passwordInput) {
  const email = (emailInput || '').trim().toLowerCase()
  const password = passwordInput || ''

  const savedRaw = localStorage.getItem(AUTH_CRED_KEY)
  if (savedRaw) {
    try {
      const saved = JSON.parse(savedRaw)
      const passHash = await sha256Hex(password)
      if (email === saved.email && passHash === saved.passHash) {
        return { ok: true, email }
      }
      return { ok: false, error: 'Invalid email or password.' }
    } catch {
      return { ok: false, error: 'Corrupted credential store.' }
    }
  }

  const expectedHash = await sha256Hex(DEFAULT_PASS)
  const actualHash = await sha256Hex(password)
  if (email === DEFAULT_EMAIL && actualHash === expectedHash) {
    return { ok: true, email }
  }
  return { ok: false, error: 'Invalid email or password.' }
}

export async function updateAdminCredentials(newEmail, newPassword) {
  const email = (newEmail || DEFAULT_EMAIL).trim().toLowerCase()
  if (!newPassword || newPassword.length < 6) {
    throw new Error('Password must be at least 6 characters.')
  }
  const passHash = await sha256Hex(newPassword)
  localStorage.setItem(AUTH_CRED_KEY, JSON.stringify({ email, passHash }))
  return email
}

export function getStoredSession() {
  try {
    const raw = localStorage.getItem(AUTH_SESSION_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (parsed?.expiresAt && Date.now() < parsed.expiresAt) {
      return parsed
    }
    localStorage.removeItem(AUTH_SESSION_KEY)
    return null
  } catch {
    return null
  }
}

export function createSession(email) {
  const session = {
    email,
    expiresAt: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
  }
  localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session))
  return session
}

export function clearSession() {
  localStorage.removeItem(AUTH_SESSION_KEY)
}
