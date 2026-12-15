// Google Apps Script web app that appends each application to the "Zypp_Foundery_Entries" sheet.
// Override per environment with NEXT_PUBLIC_SHEET_ENDPOINT in .env.local or the host's settings.
export const SHEET_ENDPOINT = process.env.NEXT_PUBLIC_SHEET_ENDPOINT ||
  'https://script.google.com/macros/s/AKfycbyR47Gtbpr6M5x9iSQi9SvRrXCObnYi68FL5BoonrHEpWoIRQx2esAE6nwefvcA9ggM/exec'

// files in /public, prefixed when the site lives in a sub-folder (NEXT_PUBLIC_BASE_PATH=/foundery)
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || ''
export const asset = p => BASE_PATH + p
