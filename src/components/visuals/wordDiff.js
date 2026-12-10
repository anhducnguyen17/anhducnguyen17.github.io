// Find the longest sequence of unchanged words. Unlike a set comparison, this
// also catches extra repeated words and stays aligned after insertions/deletions.
export default function wordDiff(text, reference) {
  const words = text.split(' ')
  const other = reference.split(' ')
  const lengths = Array.from({ length: words.length + 1 }, () => Array(other.length + 1).fill(0))
  for (let i = words.length - 1; i >= 0; i--) {
    for (let j = other.length - 1; j >= 0; j--) {
      lengths[i][j] = words[i] === other[j]
        ? 1 + lengths[i + 1][j + 1] : Math.max(lengths[i + 1][j], lengths[i][j + 1])
    }
  }
  const unchanged = new Set()
  let i = 0
  let j = 0
  while (i < words.length && j < other.length) {
    if (words[i] === other[j]) {
      unchanged.add(i)
      i++
      j++
    } else if (lengths[i + 1][j] >= lengths[i][j + 1]) i++
    else j++
  }
  return words.map((word, index) => ({ word, changed: !unchanged.has(index) }))
}
