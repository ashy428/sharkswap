import { REVIEWS, NEWS } from '../data.js'

const Page = ({ title, children }) => <div className="panel prose"><h2>{title}</h2>{children}</div>

export const Reviews = () => (
  <Page title="Reviews">
    {REVIEWS.map((r) => (
      <div className="item" key={r.name}><b>{r.name}</b> <span className="gold">{'★'.repeat(r.stars)}{'☆'.repeat(5 - r.stars)}</span><p>{r.text}</p></div>
    ))}
  </Page>
)
export const News = () => (
  <Page title="News">
    {NEWS.map((n) => (<div className="item" key={n.title}><span className="muted">{n.date}</span><h3>{n.title}</h3><p>{n.body}</p></div>))}
  </Page>
)
export const Rules = () => (
  <Page title="Rules">
    <p>Placeholder terms of service. Replace with text reviewed by your legal counsel.</p>
    <ol><li>You must be 18+ and legally allowed to use the service.</li><li>Orders are processed at the rate locked when created.</li><li>We may refuse or hold transactions that fail compliance checks.</li></ol>
  </Page>
)
export const Kyc = () => (
  <Page title="KYC/AML">
    <p>Placeholder policy. We may screen transactions and request identity and source-of-funds documents before completing high-risk orders. Have this reviewed by a compliance professional for your jurisdiction.</p>
  </Page>
)
export const Contacts = () => (
  <Page title="Contacts"><p>Email: support@sharkswap.example</p></Page>
)
export const About = () => (
  <Page title="About Us"><p>SharkSwap is a fast and simple currency exchange service.</p></Page>
)
