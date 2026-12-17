import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Exchange from './pages/Exchange.jsx'
import { Reviews, News, Rules, Kyc, Contacts, About } from './pages/Static.jsx'
import Dashboard from './pages/Dashboard.jsx'
import { LogIn, SignUp } from './pages/Auth.jsx'
import { currentUser, logOut } from './api/auth.js'

const ROUTES = { '': Exchange, reviews: Reviews, news: News, rules: Rules, kyc: Kyc, contacts: Contacts, about: About, dashboard: Dashboard, login: LogIn, signup: SignUp }

const getRoute = () => window.location.hash.replace(/^#\/?/, '').split('?')[0]

export default function App() {
  const [route, setRoute] = useState(getRoute())
  const [user, setUser] = useState(currentUser())

  useEffect(() => {
    const on = () => { setRoute(getRoute()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])

  const go = (r) => { window.location.hash = '/' + r }
  const Page = ROUTES[route] ?? Exchange

  return (
    <div className="app">
      <Header route={route} user={user} go={go} onLogout={() => { logOut(); setUser(null); go('') }} />
      <main className="main"><Page user={user} go={go} onAuth={setUser} /></main>
      <footer className="footer">© {new Date().getFullYear()} SharkSwap · Demo build</footer>
    </div>
  )
}
