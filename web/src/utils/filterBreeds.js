// Matches on name or origin, the same way /api/breeds?search= does
export function filterBreeds(breeds, search) {
  const text = search.trim().toLowerCase()

  return breeds.filter(
    (breed) =>
      breed.name.toLowerCase().includes(text) || breed.origin.toLowerCase().includes(text),
  )
}
