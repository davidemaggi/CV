// Turns short strings into SVG glyph outlines at build time.
// The print view uses this for the pull request decoration (git commands, commit hashes, "Open" pill):
// it still looks like text in the PDF, but a parser extracting the text never sees it.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import opentype, { type Font } from 'opentype.js'

const FILES = {
  sans: '@fontsource/geist/files/geist-latin-400-normal.woff',
  sansBold: '@fontsource/geist/files/geist-latin-600-normal.woff',
  mono: '@fontsource/geist-mono/files/geist-mono-latin-500-normal.woff',
} as const

export type OutlineFont = keyof typeof FILES
export interface OutlinePart { text: string; font?: OutlineFont; class?: string }
export interface Outline {
  /** Width and height in em of the surrounding font size. */
  width: number
  height: number
  /** Offset of the baseline from the bottom edge, in em (negative, for vertical-align). */
  baseline: number
  viewBox: string
  paths: { d: string; class?: string }[]
}

const cache = new Map<OutlineFont, Font>()
function font(key: OutlineFont): Font {
  let f = cache.get(key)
  if (!f) {
    const buf = readFileSync(join(process.cwd(), 'node_modules', FILES[key]))
    f = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength))
    cache.set(key, f)
  }
  return f
}

/** Lays the parts out on one baseline. All fonts here share a 1000-unit em. */
export function outline(parts: OutlinePart[]): Outline {
  const fonts = parts.map((p) => font(p.font ?? 'mono'))
  const em = fonts[0].unitsPerEm
  const ascender = Math.max(...fonts.map((f) => f.ascender))
  const descender = Math.min(...fonts.map((f) => f.descender))
  let x = 0
  const paths = parts.map((p, i) => {
    const f = fonts[i]
    // getPath already returns SVG coordinates (y down, baseline at 0); opentype.js 2 would flip them again by default.
    const d = f.getPath(p.text, x, 0, em, { kerning: true }).toPathData({ decimalPlaces: 1, flipY: false })
    x += f.getAdvanceWidth(p.text, em, { kerning: true })
    return { d, class: p.class }
  })
  return {
    width: x / em,
    height: (ascender - descender) / em,
    baseline: descender / em,
    viewBox: `0 ${-ascender} ${x.toFixed(1)} ${ascender - descender}`,
    paths,
  }
}
