import { getOrders } from '../api/orders.js'
import { CURRENCIES } from '../data.js'

export default function Dashboard({ user, go }) {
  if (!user) { go('login'); return null }
  const orders = getOrders(user.email)
  const volume = orders.reduce((a, o) => a + o.amount * (CURRENCIES.find((c) => c.code === o.give)?.usd ?? 0), 0)
  const movers = [...CURRENCIES].filter((c) => c.type === 'crypto').sort((a, b) => b.change - a.change)

  return (
    <div className="stack">
      <div className="panel">
        <h2 style={{ margin: 0 }}>Dashboard</h2>
        <p className="muted">Signed in as {user.email}</p>
      </div>
      <section className="stats">
        <div className="panel stat"><b>{orders.length}</b><span className="muted">Orders</span></div>
        <div className="panel stat"><b>${volume.toLocaleString(undefined, { maximumFractionDigits: 2 })}</b><span className="muted">Total volume (USD)</span></div>
        <div className="panel stat"><b>{orders.filter((o) => o.status === 'Completed').length}</b><span className="muted">Completed</span></div>
        <div className="panel stat"><b>Unverified</b><span className="muted">KYC status</span></div>
      </section>
      <div className="two">
        <section className="panel">
          <div className="between"><h3>My orders</h3><button className="btn small" onClick={() => go('')}>New exchange</button></div>
          {orders.length ? (
            <div className="table-wrap"><table>
              <thead><tr><th>ID</th><th>Date</th><th>Give</th><th>Receive</th><th>Status</th></tr></thead>
              <tbody>{orders.map((o) => (
                <tr key={o.id}><td>{o.id}</td><td>{new Date(o.createdAt).toLocaleString()}</td>
                  <td>{o.amount} {o.give}</td><td>{o.receive} {o.take}</td><td><span className="tag">{o.status}</span></td></tr>
              ))}</tbody>
            </table></div>
          ) : <p className="muted">No orders yet. Create your first exchange.</p>}
        </section>
        <section className="panel">
          <h3>Top movers (24h)</h3>
          {movers.slice(0, 5).map((c) => (
            <div className="between mover" key={c.code}><span><b>{c.code}</b> <span className="muted">{c.name}</span></span>
              <span className={c.change >= 0 ? 'good' : 'bad'}>{c.change > 0 ? '+' : ''}{c.change}%</span></div>
          ))}
        </section>
      </div>
    </div>
  )
}
