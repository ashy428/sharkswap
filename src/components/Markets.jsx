import { useMemo, useState } from 'react'
import { CURRENCIES } from '../data.js'

// Deterministic fake sparkline (replace with real price history).
function Spark({ code, up }) {
  const pts = useMemo(() => {
    let seed = [...code].reduce((a, c) => a + c.charCodeAt(0), 7), y = 20
    return Array.from({ length: 20 }, (_, i) => {
      seed = (seed * 9301 + 49297) % 233280
      y += (seed / 233280 - 0.5) * 8 + (up ? -0.35 : 0.35)
      return `${i * 5},${Math.max(2, Math.min(38, y)).toFixed(1)}`
    }).join(' ')
  }, [code, up])
  return <svg width="100" height="40" viewBox="0 0 95 40"><polyline fill="none" strokeWidth="2" stroke={up ? '#34d399' : '#f87171'} points={pts} /></svg>
}

const money = (n) => n >= 1 ? '$' + n.toLocaleString(undefined, { maximumFractionDigits: 2 }) : '$' + n.toFixed(4)
const cap = (n) => n >= 1e12 ? (n / 1e12).toFixed(2) + 'T' : n >= 1e9 ? (n / 1e9).toFixed(1) + 'B' : n ? (n / 1e6).toFixed(0) + 'M' : '—'

export default function Markets({ onPick }) {
  const [q, setQ] = useState('')
  const [tab, setTab] = useState('all')
  const rows = CURRENCIES.filter((c) =>
    (tab === 'all' || c.type === tab) && (c.code + c.name).toLowerCase().includes(q.toLowerCase()))

  return (
    <section className="panel markets">
      <div className="between">
        <h2>Currencies &amp; rates</h2>
        <div className="row">
          {['all', 'crypto', 'fiat'].map((t) => (
            <button key={t} className={'chip' + (tab === t ? ' on' : '')} onClick={() => setTab(t)}>{t}</button>
          ))}
          <div className="field search"><input placeholder="Search…" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        </div>
      </div>
      <div className="table-wrap">
        <table>
          <thead><tr><th>#</th><th>Currency</th><th>Price</th><th>24h</th><th>Market cap</th><th>7d</th><th></th></tr></thead>
          <tbody>
            {rows.map((c, i) => (
              <tr key={c.code}>
                <td className="muted">{i + 1}</td>
                <td><b>{c.code}</b> <span className="muted">{c.name}</span></td>
                <td>{money(c.usd)}</td>
                <td className={c.change >= 0 ? 'good' : 'bad'}>{c.change > 0 ? '+' : ''}{c.change}%</td>
                <td>{cap(c.cap)}</td>
                <td><Spark code={c.code} up={c.change >= 0} /></td>
                <td><button className="btn small" onClick={() => onPick(c.code)}>Get {c.code}</button></td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan="7" className="muted">No currencies match.</td></tr>}
          </tbody>
        </table>
      </div>
      <p className="muted small">Demo prices. Connect a rates API for live data.</p>
    </section>
  )
}
