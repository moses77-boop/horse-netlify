// Matches the search on name or origin, the same way /api/breeds does.
// An empty type means every type.
export function filterBreeds(breeds, search, type) {
  const text = search.trim().toLowerCase()

  return breeds.filter((breed) => {
    const matchesText =
      breed.name.toLowerCase().includes(text) || breed.origin.toLowerCase().includes(text)
    const matchesType = !type || breed.type === type

    return matchesText && matchesType
  })
}
