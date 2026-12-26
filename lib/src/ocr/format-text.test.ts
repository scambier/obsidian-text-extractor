import { describe, expect, test } from 'vitest'
import { formatOcrText, normalizeOcrText } from './format-text'

describe('Tesseract text', () => {
  test('preserves lines and blank paragraphs on Windows', () => {
    const text = normalizeOcrText('  first   line\n\nsecond\n')
    expect(text).toBe('first line\n\nsecond')
    expect(formatOcrText(text, true)).toBe('first line\r\n\r\nsecond')
  })

  test('normalizes mixed line endings without doubling carriage returns', () => {
    const text = 'a\r\nb\rc\nd'
    expect(formatOcrText(text, true)).toBe('a\r\nb\r\nc\r\nd')
  })

  test('keeps the existing single-line output on other platforms', () => {
    const text = normalizeOcrText(' a  \n b\r\nc  ')
    expect(formatOcrText(text, false)).toBe('a b c')
  })
})
