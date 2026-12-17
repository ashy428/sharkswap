# SharkSwap

Currency exchanger frontend (React + Vite): exchange form, email sign-up / log-in, and info pages
(Reviews, News, Rules, KYC/AML, Contacts, About). Original design and code; rates are mocked.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

## Accounts
- Sign-up requires a valid email and a password with 8+ characters, upper and lower case, a number and a symbol.
- `src/api/auth.js` is a **browser-only placeholder** (PBKDF2-hashed in localStorage). Replace `signUp`, `logIn`,
  `logOut`, `currentUser` with calls to your backend. The backend must hash passwords (argon2/bcrypt),
  enforce the same rules server-side, rate-limit logins, and use httpOnly session cookies.

## TODO for backend
- Live rates, order creation/status, payout validation, email verification, password reset, KYC flow.
- Replace placeholder legal text in `src/pages/Static.jsx` with counsel-reviewed content.
