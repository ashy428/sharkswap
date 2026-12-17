// Mock rates in USD. Replace with your rates API.
export const CURRENCIES = [
  { code: 'BTC',  name: 'Bitcoin',          usd: 97250 },
  { code: 'ETH',  name: 'Ethereum',         usd: 3450 },
  { code: 'USDT', name: 'Tether (TRC20)',   usd: 1 },
  { code: 'USDC', name: 'USD Coin',         usd: 1 },
  { code: 'LTC',  name: 'Litecoin',         usd: 105 },
  { code: 'USD',  name: 'US Dollar (card)', usd: 1 },
  { code: 'EUR',  name: 'Euro (card)',      usd: 1.09 },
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
