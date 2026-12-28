// Finds every picture in an API response, so the preview panel can show them.
// Works for a single horse or breed, for a list ({ data: [...] }), and for breeds
// that have horses nested inside them.
export function extractImages(body) {
  const items = Array.isArray(body?.data) ? body.data : [body]
  const found = []
  const seen = new Set()

  function add(item, caption) {
    const src = item?.image
    const looksLikeAddress = typeof src === 'string' && /^(https?:\/\/|\/)/.test(src)

    if (looksLikeAddress && !seen.has(src)) {
      seen.add(src)
      found.push({ src, caption })
    }
  }

  for (const item of items) {
    if (!item || typeof item !== 'object') continue

    // Horses inside a breed first, so the caption uses the horse's own name
    if (Array.isArray(item.horses)) {
      for (const horse of item.horses) {
        add(horse, item.name ? `${horse.name} · ${item.name}` : horse.name)
      }
    }

    add(item, item.name ?? 'Image')
  }

  return found
}
