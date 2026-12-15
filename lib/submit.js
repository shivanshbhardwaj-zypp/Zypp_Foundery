import { SHEET_ENDPOINT } from './config.js'

// text/plain keeps this a "simple" CORS request: no preflight, which Apps Script cannot answer
export async function sendApplication(data) {
  if (!SHEET_ENDPOINT) throw new Error('Applications are not connected yet.')
  const res = await fetch(SHEET_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(data),
  }).catch(() => { throw new Error('Could not reach the server. Please check your connection and try again.') })
  const j = await res.json().catch(() => ({}))
  if (!res.ok || !j.ok) throw new Error(j.error || 'Something went wrong.')
}
