// Some breeds have no minimum or maximum height recorded
export function formatHeight(min, max) {
  if (min && max) return `${min} to ${max} hands`
  if (min) return `${min}+ hands`
  if (max) return `up to ${max} hands`
  return 'height not listed'
}
