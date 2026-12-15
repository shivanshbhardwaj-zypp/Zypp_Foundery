// Google Apps Script web app that appends each application to the "Zypp_Foundery_Entries" sheet.
// Override per environment with NEXT_PUBLIC_SHEET_ENDPOINT in .env.local or the host's settings.
export const SHEET_ENDPOINT = process.env.NEXT_PUBLIC_SHEET_ENDPOINT ||
  'https://script.google.com/macros/s/AKfycbxT6Yn99k3P2a_1fZNEN26SzRS6dxb8eHbNonNOpMa3Uad2bfUPtM8-vIRpDx5AqsdI/exec'

// files in /public, prefixed when the site lives in a sub-folder (NEXT_PUBLIC_BASE_PATH=/foundery)
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || ''
export const asset = p => BASE_PATH + p
