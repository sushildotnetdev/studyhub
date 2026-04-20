export function formatPercent(value) {
  return `${(value * 100).toFixed(0)}%`
}

export function formatDecimal(value) {
  return Number(value).toFixed(1)
}

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max)
}

export function paginate(items, page, pageSize) {
  const start = (page - 1) * pageSize
  return items.slice(start, start + pageSize)
}

export function uniqueValues(items, key) {
  return [...new Set(items.map((item) => item[key]))]
}

export function sortBy(items, key, direction = 'asc') {
  const multiplier = direction === 'asc' ? 1 : -1

  return [...items].sort((left, right) => {
    if (left[key] < right[key]) {
      return -1 * multiplier
    }

    if (left[key] > right[key]) {
      return 1 * multiplier
    }

    return 0
  })
}
