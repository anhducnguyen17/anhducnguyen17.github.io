// Illustrative ceiling plans, in a shared drawing coordinate system.
export const roomLayouts = [
  { supply: [[68, 54], [156, 54], [244, 54]], returns: [[68, 166], [156, 166], [244, 166]] },
  { supply: [[62, 64], [62, 112], [62, 160]], returns: [[250, 64], [250, 112], [250, 160]] },
  { supply: [[80, 54], [150, 104], [232, 54]], returns: [[80, 166], [236, 118], [232, 178]] },
]

export function nearestPoint(point, candidates) {
  return candidates.reduce((best, candidate) =>
    Math.hypot(candidate[0] - point[0], candidate[1] - point[1]) < Math.hypot(best[0] - point[0], best[1] - point[1]) ? candidate : best)
}

export function nearestWall([x, y]) {
  return nearestPoint([x, y], [[22, y], [290, y], [x, 24], [x, 202]])
}
