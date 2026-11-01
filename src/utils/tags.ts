// src/utils/tags.ts
import tagColors from "@/data/tags.json"

const HEX_COLOR = /^#[0-9a-f]{6}$/i

// WCAG relative luminance, from 0 (black) to 1 (white).
function luminance(hex: string) {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

// White whenever it meets the WCAG AA ratio, otherwise black, which then always does.
function readableTextOn(background: string) {
  return 1.05 / (luminance(background) + 0.05) >= 4.5 ? "#ffffff" : "#000000"
}

// Undefined when the tag has no color in src/data/tags.json.
export function getTagColors(tag: string) {
  const background = (tagColors as Record<string, string>)[tag]
  if (!background) return undefined
  if (!HEX_COLOR.test(background)) {
    throw new Error(`Tag "${tag}" needs a #rrggbb color in src/data/tags.json: "${background}"`)
  }
  return { background, color: readableTextOn(background) }
}
