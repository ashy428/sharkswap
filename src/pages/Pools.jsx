import { POOLS, fmt } from '../data.js'

export default function Pools() {
  return (
    <div className="card wide-card">
      <h2>Liquidity Pools</h2>
      <p className="muted">Add liquidity and earn 0.25% of every trade.</p>
      <table>
        <thead><tr><th>Pool</th><th>TVL</th><th>Volume 24h</th><th>APR</th><th></th></tr></thead>
        <tbody>
          {POOLS.map((p) => (
            <tr key={p.pair}>
              <td>{p.pair}</td><td>{fmt(p.tvl)}</td><td>{fmt(p.vol24h)}</td>
              <td className="good">{p.apr}%</td>
              <td><button className="btn small">Add</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
