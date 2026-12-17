import { LAUNCHES, fmt } from '../data.js'

export default function Launchpad() {
  return (
    <div className="grid">
      {LAUNCHES.map((l) => (
        <div className="card" key={l.name}>
          <div className="between"><h3>{l.name}</h3><span className={'badge ' + l.status.toLowerCase()}>{l.status}</span></div>
          <div className="stat"><span>Price</span><b>{l.price}</b></div>
          <div className="stat"><span>Raise</span><b>{fmt(l.raise)}</b></div>
          <div className="bar"><div style={{ width: l.filled + '%' }} /></div>
          <p className="muted">{l.filled}% filled</p>
          <button className="btn primary wide" disabled={l.status !== 'Live'}>
            {l.status === 'Live' ? 'Participate' : l.status}
          </button>
        </div>
      ))}
    </div>
  )
}
