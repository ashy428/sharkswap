// Placeholder auth layer. It runs entirely in the browser so the UI can be built and tested
// before the backend exists. When the backend is ready, replace the bodies of signUp/logIn/
// logOut/currentUser with fetch() calls to your API (keep the same signatures).
// NEVER keep real accounts in localStorage in production: passwords must be hashed server-side.

const USERS_KEY = 'ss_users'
const SESSION_KEY = 'ss_session'

export const PASSWORD_RULES = [
  { id: 'len', label: 'At least 8 characters', test: (p) => p.length >= 8 },
  { id: 'lower', label: 'One lowercase letter', test: (p) => /[a-z]/.test(p) },
  { id: 'upper', label: 'One uppercase letter', test: (p) => /[A-Z]/.test(p) },
  { id: 'num', label: 'One number', test: (p) => /\d/.test(p) },
  { id: 'sym', label: 'One symbol (e.g. ! @ # $)', test: (p) => /[^A-Za-z0-9]/.test(p) },
]

export const isValidEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.trim())
export const passwordErrors = (p) => PASSWORD_RULES.filter((r) => !r.test(p)).map((r) => r.label)
export const passwordStrength = (p) => PASSWORD_RULES.filter((r) => r.test(p)).length + (p.length >= 12 ? 1 : 0)

const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')

async function hash(password, saltHex) {
  const salt = Uint8Array.from(saltHex.match(/.{2}/g).map((h) => parseInt(h, 16)))
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits'])
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: 150000, hash: 'SHA-256' }, key, 256))
}

export async function signUp(email, password) {
  email = email.trim().toLowerCase()
  if (!isValidEmail(email)) throw new Error('Enter a valid email address.')
  if (passwordErrors(password).length) throw new Error('Password does not meet the requirements.')
  const users = read(USERS_KEY, {})
  if (users[email]) throw new Error('An account with this email already exists.')
  const salt = hex(crypto.getRandomValues(new Uint8Array(16)))
  users[email] = { salt, hash: await hash(password, salt), createdAt: Date.now() }
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
  localStorage.setItem(SESSION_KEY, JSON.stringify({ email }))
  return { email }
}

export async function logIn(email, password) {
  email = email.trim().toLowerCase()
  const u = read(USERS_KEY, {})[email]
  // Same message for unknown email and wrong password (avoids account enumeration).
  if (!u || (await hash(password, u.salt)) !== u.hash) throw new Error('Incorrect email or password.')
  localStorage.setItem(SESSION_KEY, JSON.stringify({ email }))
  return { email }
}

export const logOut = () => localStorage.removeItem(SESSION_KEY)
export const currentUser = () => read(SESSION_KEY, null)
