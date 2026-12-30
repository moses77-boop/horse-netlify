// The Documentation page is built from this list. Add new endpoints here.
export const API_DOCS = [
  { path: '/api/horses', description: 'All horses.' },
  { path: '/api/horses/random', description: 'One random horse.' },
  { path: '/api/horses/1', description: 'One horse, by its id.' },
  { path: '/api/breeds', description: 'All breeds, each with its horses.' },
  { path: '/api/breeds?search=cob', description: 'Breeds matching a name or origin.' },
  { path: '/api/breeds?type=draft', description: 'Breeds of one type.' },
  { path: '/api/breeds/random', description: 'One random breed.' },
  { path: '/api/breeds/shire', description: 'One breed, by its slug.' },
]
