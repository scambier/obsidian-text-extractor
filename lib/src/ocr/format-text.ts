// Keep line boundaries in the cache so the same result can be used on Windows.
export function normalizeOcrText(text: string): string {
  return text.replace(/\r\n?/g, '\n').replace(/ +/g, ' ').trim()
}

export function formatOcrText(text: string, windows: boolean): string {
  return windows
    ? text.replace(/\r\n?|\n/g, '\r\n')
    : text.replace(/[ \r\n]+/g, ' ')
}
