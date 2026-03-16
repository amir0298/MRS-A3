const STORAGE_KEY = 'installed_apps_v1'

export function getInstalledAppIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((x) => Number.isInteger(x))
  } catch {
    return []
  }
}

export function isAppInstalled(id) {
  const ids = getInstalledAppIds()
  return ids.includes(Number(id))
}

export function installApp(id) {
  const numericId = Number(id)
  const ids = getInstalledAppIds()
  if (ids.includes(numericId)) return ids
  const next = [...ids, numericId]
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  return next
}

export function uninstallApp(id) {
  const numericId = Number(id)
  const ids = getInstalledAppIds()
  const next = ids.filter((x) => x !== numericId)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  return next
}

