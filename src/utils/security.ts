export function safeHref(value: string): string {
  if (!value) return '#'

  if (value.startsWith('/') || value.startsWith('#')) return value

  try {
    const url = new URL(value, window.location.origin)
    if (['https:', 'http:', 'mailto:'].includes(url.protocol)) return url.href
  } catch {
    return '#'
  }

  return '#'
}
