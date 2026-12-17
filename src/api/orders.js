// Placeholder order store (browser only). Replace with backend calls.
const key = (email) => 'ss_orders_' + email
export const getOrders = (email) => { try { return JSON.parse(localStorage.getItem(key(email))) ?? [] } catch { return [] } }
export function addOrder(email, o) {
  const order = { id: 'SS' + Date.now().toString(36).toUpperCase(), status: 'Awaiting payment', createdAt: Date.now(), ...o }
  localStorage.setItem(key(email), JSON.stringify([order, ...getOrders(email)]))
  return order
}
