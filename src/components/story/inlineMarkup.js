import { createElement } from 'react'

// Nested emphasis becomes React nodes; unmatched delimiters stay literal.
export function parseInline(text = '') {
  function parse(start, delimiter = 0) {
    const nodes = []
    let plain = ''
    let position = start
    const flush = () => {
      if (plain) nodes.push(plain)
      plain = ''
    }

    while (position < text.length) {
      if (text[position] !== '*') {
        plain += text[position++]
        continue
      }
      let run = 1
      while (text[position + run] === '*') run++
      if (delimiter && (run === delimiter || run >= 3) && /\S/.test(text[position - 1] ?? '')) {
        flush()
        return { nodes, end: position + delimiter, closed: true }
      }
      const width = run >= 2 ? 2 : 1
      if (/\S/.test(text[position + width] ?? '')) {
        const child = parse(position + width, width)
        if (child.closed) {
          flush()
          nodes.push(createElement(width === 2 ? 'strong' : 'em', { key: position }, child.nodes))
          position = child.end
          continue
        }
      }
      plain += text.slice(position, position + run)
      position += run
    }
    flush()
    return { nodes, end: position, closed: false }
  }
  return parse(0).nodes
}
