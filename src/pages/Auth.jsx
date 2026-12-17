import { useState } from 'react'
import { PASSWORD_RULES, isValidEmail, passwordStrength, signUp, logIn } from '../api/auth.js'

function PasswordInput({ value, onChange, id, autoComplete }) {
  const [show, setShow] = useState(false)
  return (
    <div className="field row">
      <input id={id} type={show ? 'text' : 'password'} value={value} onChange={(e) => onChange(e.target.value)} autoComplete={autoComplete} required />
      <button type="button" className="link" onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button>
    </div>
  )
}

export function SignUp({ go, onAuth }) {
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [pw2, setPw2] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const score = passwordStrength(pw)
  const allOk = PASSWORD_RULES.every((r) => r.test(pw))

  const submit = async (e) => {
    e.preventDefault(); setErr('')
    if (!isValidEmail(email)) return setErr('Enter a valid email address.')
    if (!allOk) return setErr('Password does not meet the requirements.')
    if (pw !== pw2) return setErr('Passwords do not match.')
    setBusy(true)
    try { onAuth(await signUp(email, pw)); go('') } catch (x) { setErr(x.message) } finally { setBusy(false) }
  }

  return (
    <form className="panel auth" onSubmit={submit} noValidate>
      <h2>Create account</h2>
      <label htmlFor="e">Email</label>
      <div className="field"><input id="e" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required /></div>
      <label htmlFor="p">Password</label>
      <PasswordInput id="p" value={pw} onChange={setPw} autoComplete="new-password" />
      <div className="meter"><div className={'s' + Math.min(score, 6)} style={{ width: (score / 6) * 100 + '%' }} /></div>
      <ul className="rules">
        {PASSWORD_RULES.map((r) => <li key={r.id} className={r.test(pw) ? 'ok' : ''}>{r.test(pw) ? '✓' : '○'} {r.label}</li>)}
      </ul>
      <label htmlFor="p2">Confirm password</label>
      <PasswordInput id="p2" value={pw2} onChange={setPw2} autoComplete="new-password" />
      {err && <p className="error" role="alert">{err}</p>}
      <button className="btn primary wide" disabled={busy}>{busy ? 'Creating…' : 'Sign Up'}</button>
      <p className="muted center">Already have an account? <button type="button" className="link" onClick={() => go('login')}>Log in</button></p>
    </form>
  )
}

export function LogIn({ go, onAuth }) {
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault(); setErr(''); setBusy(true)
    try { onAuth(await logIn(email, pw)); go('') } catch (x) { setErr(x.message) } finally { setBusy(false) }
  }

  return (
    <form className="panel auth" onSubmit={submit}>
      <h2>Log in</h2>
      <label htmlFor="le">Email</label>
      <div className="field"><input id="le" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required /></div>
      <label htmlFor="lp">Password</label>
      <PasswordInput id="lp" value={pw} onChange={setPw} autoComplete="current-password" />
      {err && <p className="error" role="alert">{err}</p>}
      <button className="btn primary wide" disabled={busy}>{busy ? 'Logging in…' : 'Log in'}</button>
      <p className="muted center">No account? <button type="button" className="link" onClick={() => go('signup')}>Sign up</button></p>
    </form>
  )
}
