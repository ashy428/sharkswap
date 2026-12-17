import { STAKING } from '../data.js'

export default function Stake() {
  return (
    <div className="grid">
      {STAKING.map((s, i) => (
        <div className="card" key={i}>
          <h3>Stake {s.token}</h3>
          <p className="muted">Earn {s.reward}</p>
          <div className="stat"><span>APR</span><b className="good">{s.apr}%</b></div>
          <div className="stat"><span>Lock</span><b>{s.lock}</b></div>
          <button className="btn primary wide">Stake</button>
        </div>
      ))}
    </div>
  )
}
