// Mock rates in USD. Replace with your rates API.
export const CURRENCIES = [
  { code: 'BTC',  name: 'Bitcoin',          usd: 97250,  change: 1.8,  cap: 1920e9, type: 'crypto' },
  { code: 'ETH',  name: 'Ethereum',         usd: 3450,   change: -0.9, cap: 415e9,  type: 'crypto' },
  { code: 'USDT', name: 'Tether (TRC20)',   usd: 1,      change: 0.0,  cap: 140e9,  type: 'crypto' },
  { code: 'BNB',  name: 'BNB',              usd: 690,    change: 0.6,  cap: 100e9,  type: 'crypto' },
  { code: 'SOL',  name: 'Solana',           usd: 195,    change: 3.2,  cap: 92e9,   type: 'crypto' },
  { code: 'XRP',  name: 'XRP',              usd: 2.35,   change: -1.4, cap: 134e9,  type: 'crypto' },
  { code: 'USDC', name: 'USD Coin',         usd: 1,      change: 0.0,  cap: 44e9,   type: 'crypto' },
  { code: 'DOGE', name: 'Dogecoin',         usd: 0.38,   change: 4.1,  cap: 56e9,   type: 'crypto' },
  { code: 'TRX',  name: 'TRON',             usd: 0.27,   change: 1.1,  cap: 23e9,   type: 'crypto' },
  { code: 'ADA',  name: 'Cardano',          usd: 1.05,   change: -2.2, cap: 37e9,   type: 'crypto' },
  { code: 'LTC',  name: 'Litecoin',         usd: 105,    change: 0.4,  cap: 8e9,    type: 'crypto' },
  { code: 'TON',  name: 'Toncoin',          usd: 5.4,    change: -0.3, cap: 13e9,   type: 'crypto' },
  { code: 'USD',  name: 'US Dollar (card)', usd: 1,      change: 0,    cap: 0,      type: 'fiat' },
  { code: 'EUR',  name: 'Euro (card)',      usd: 1.09,   change: 0,    cap: 0,      type: 'fiat' },
]
export const FEE = 0.01 // 1% service fee
export const REVIEWS = [
  { name: 'Amina K.', text: 'Fast and clear process, funds arrived within minutes.', stars: 5 },
  { name: 'David M.', text: 'Good rates and helpful support.', stars: 4 },
  { name: 'Lina R.', text: 'Verification was quick and painless.', stars: 5 },
]
export const NEWS = [
  { date: '2026-12-10', title: 'SharkSwap launches in beta', body: 'Create an account and try your first exchange.' },
  { date: '2026-12-01', title: 'New currency pairs', body: 'We added LTC and USDC to the exchange list.' },
]

export const STATS = [
  ['Currencies', '14'], ['Avg. processing', '~12 min'], ['Service fee', '1%'], ['Support', '24/7'],
]
export const STEPS = [
  ['Create an account', 'Sign up with your email and a strong password.'],
  ['Choose a pair', 'Pick what you give and what you take, then enter the amount.'],
  ['Send funds', 'Transfer to the details we show you for your order.'],
  ['Receive payout', 'Funds arrive at the address or account you provided.'],
]
