const LINKS = [['reviews', 'Reviews'], ['news', 'News'], ['rules', 'Rules'], ['kyc', 'KYC/AML'], ['contacts', 'Contacts'], ['about', 'About Us']]

export default function Header({ route, user, go, onLogout }) {
  return (
    <header className="header">
      <div className="brand" onClick={() => go('')}>
        <img src="/shark.svg" alt="" width="34" height="34" />
        <span>Shark<b>Swap</b></span>
      </div>
      <nav className="nav">
        {LINKS.map(([r, label]) => (
          <button key={r} className={route === r ? 'active' : ''} onClick={() => go(r)}>{label}</button>
        ))}
      </nav>
      <div className="auth-actions">
        {user ? (
          <>
            <button className="link" onClick={() => go('dashboard')}>Dashboard</button>
            <span className="muted who">{user.email}</span>
            <button className="btn" onClick={onLogout}>Log out</button>
          </>
        ) : (
          <>
            <button className="link" onClick={() => go('login')}>Log in</button>
            <button className="btn" onClick={() => go('signup')}>Sign Up</button>
          </>
        )}
      </div>
    </header>
  )
}
