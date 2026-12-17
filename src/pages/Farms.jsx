import { FARMS } from '../data.js'

export default function Farms() {
  return (
    <div className="grid">
      {FARMS.map((f) => (
        <div className="card" key={f.pair}>
          <div className="between"><h3>{f.pair}</h3><span className="badge">{f.multiplier}</span></div>
          <div className="stat"><span>APR</span><b className="good">{f.apr}%</b></div>
          <div className="stat"><span>Earn</span><b>{f.reward}</b></div>
          <div className="stat"><span>Earned</span><b>{f.earned} {f.reward}</b></div>
          <button className="btn primary wide">Stake LP</button>
        </div>
      ))}
    </div>
  )
}
