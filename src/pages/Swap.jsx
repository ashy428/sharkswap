import { useMemo, useState } from 'react'
import { TOKENS } from '../data.js'

const FEE = 0.003 // 0.3%

export default function Swap({ account }) {
  const [from, setFrom] = useState('ETH')
  const [to, setTo] = useState('USDT')
  const [amount, setAmount] = useState('')
  const [slippage, setSlippage] = useState(0.5)
  const [msg, setMsg] = useState('')

  const tf = TOKENS.find((t) => t.symbol === from)
  const tt = TOKENS.find((t) => t.symbol === to)

  const out = useMemo(() => {
    const a = parseFloat(amount)
    if (!a || a <= 0) return 0
    return (a * tf.price * (1 - FEE)) / tt.price
  }, [amount, tf, tt])

  const flip = () => { setFrom(to); setTo(from) }

  const submit = () => {
    if (!account) return setMsg('Connect your wallet first.')
    if (!out) return setMsg('Enter an amount.')
    setMsg(`Demo: swapped ${amount} ${from} for ~${out.toFixed(6)} ${to}. Wire this to your router contract.`)
  }

  const Select = ({ value, onChange }) => (
    <select value={value} onChange={(e) => onChange(e.target.value)}>
      {TOKENS.map((t) => <option key={t.symbol}>{t.symbol}</option>)}
    </select>
  )

  return (
    <div className="card swap">
      <h2>Swap</h2>
      <p className="muted">Trade tokens in an instant</p>

      <div className="box">
        <label>From</label>
        <div className="row">
          <input type="number" min="0" placeholder="0.0" value={amount} onChange={(e) => setAmount(e.target.value)} />
          <Select value={from} onChange={setFrom} />
        </div>
      </div>

      <button className="flip" onClick={flip} aria-label="Flip tokens">⇅</button>

      <div className="box">
        <label>To (estimated)</label>
        <div className="row">
          <input readOnly placeholder="0.0" value={out ? out.toFixed(6) : ''} />
          <Select value={to} onChange={setTo} />
        </div>
      </div>

      <div className="info">
        <div><span>Rate</span><span>1 {from} = {(tf.price / tt.price).toLocaleString(undefined, { maximumFractionDigits: 6 })} {to}</span></div>
        <div><span>Fee (0.3%)</span><span>{amount ? (parseFloat(amount) * FEE).toFixed(6) : '0'} {from}</span></div>
        <div>
          <span>Slippage tolerance</span>
          <span>
            {[0.1, 0.5, 1].map((s) => (
              <button key={s} className={'chip' + (s === slippage ? ' on' : '')} onClick={() => setSlippage(s)}>{s}%</button>
            ))}
          </span>
        </div>
      </div>

      <button className="btn primary wide" onClick={submit}>{account ? 'Swap' : 'Connect Wallet'}</button>
      {msg && <p className="notice">{msg}</p>}
    </div>
  )
}
