import { useMemo, useState } from 'react'
import { CURRENCIES, FEE, STATS, STEPS } from '../data.js'
import Markets from '../components/Markets.jsx'
import { addOrder } from '../api/orders.js'

export default function Exchange({ user, go }) {
  const [give, setGive] = useState('USDT')
  const [take, setTake] = useState('BTC')
  const [amount, setAmount] = useState('100')
  const [wallet, setWallet] = useState('')
  const [msg, setMsg] = useState('')

  const g = CURRENCIES.find((c) => c.code === give)
  const t = CURRENCIES.find((c) => c.code === take)
  const receive = useMemo(() => {
    const a = parseFloat(amount)
    return a > 0 ? (a * g.usd * (1 - FEE)) / t.usd : 0
  }, [amount, g, t])

  const submit = (e) => {
    e.preventDefault()
    if (!user) return go('login')
    if (give === take) return setMsg('Choose two different currencies.')
    if (!(receive > 0)) return setMsg('Enter a valid amount.')
    if (wallet.trim().length < 10) return setMsg('Enter a valid payout address / account.')
    const o = addOrder(user.email, { give, take, amount: +amount, receive: +receive.toFixed(8), wallet: wallet.trim() })
    setMsg(`Order ${o.id} created: ${amount} ${give} → ~${receive.toFixed(8)} ${take}. See it in your Dashboard.`)
  }

  const Sel = ({ v, set }) => (
    <select value={v} onChange={(e) => set(e.target.value)}>
      {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code} – {c.name}</option>)}
    </select>
  )

  return (
    <div className="stack">
      <section className="notice-box">
        <b>Compliance notice.</b> Transactions may be screened for AML compliance and some may be held for identity verification. See KYC/AML.
      </section>
      <section className="hero">
        <h1>Fast currency exchanger</h1>
        <p className="muted">Exchange crypto and fiat safely and quickly.</p>
      </section>
      <form className="panel exch" onSubmit={submit}>
        <div>
          <h4>Give</h4>
          <div className="field row">
            <input type="number" min="0" step="any" value={amount} onChange={(e) => setAmount(e.target.value)} />
            <Sel v={give} set={setGive} />
          </div>
        </div>
        <div>
          <h4>Take</h4>
          <div className="field row">
            <input readOnly value={receive ? receive.toFixed(8) : ''} placeholder="0.0" />
            <Sel v={take} set={setTake} />
          </div>
        </div>
        <div className="full">
          <h4>Your {take} payout address / account</h4>
          <div className="field"><input value={wallet} onChange={(e) => setWallet(e.target.value)} placeholder="Enter address or account" /></div>
        </div>
        <div className="full between">
          <span className="muted">1 {give} ≈ {(g.usd / t.usd).toLocaleString(undefined, { maximumFractionDigits: 8 })} {take} · fee {FEE * 100}%</span>
          <button className="btn primary" type="submit">{user ? 'Exchange' : 'Log in to exchange'}</button>
        </div>
        {msg && <p className="full notice">{msg}</p>}
      </form>

      <section className="stats">
        {STATS.map(([k, v]) => <div key={k} className="panel stat"><b>{v}</b><span className="muted">{k}</span></div>)}
      </section>

      <Markets onPick={(code) => { if (code === give) setGive(take); setTake(code); window.scrollTo({ top: 0, behavior: 'smooth' }) }} />

      <section className="panel">
        <h2>How it works</h2>
        <div className="steps">
          {STEPS.map(([t, d], i) => <div key={t}><span className="num">{i + 1}</span><h4>{t}</h4><p className="muted">{d}</p></div>)}
        </div>
      </section>
    </div>
  )
}
