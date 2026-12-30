# # Horse API

A free JSON API of horses and horse breeds, with a website for exploring it.
No API key is needed, and CORS is enabled.

**Try it:** https://horse-netlify.netlify.app/ · **Documentation:** https://horse-netlify.netlify.app/#/docs

## Horse API home page
<img width="1772" height="1035" alt="horse-api" src="https://github.com/user-attachments/assets/b0382279-4c8f-4f07-80ab-0e51c24e017c" />


## Features

- Endpoint explorer with formatted JSON, image preview and copy buttons
- Breed catalogue with search, type filter and details
- Light and dark themes, responsive layout and keyboard support

## Quick start

```js
fetch('https://horse-netlify.netlify.app/api/horses/random')
  .then((response) => response.json())
  .then((horse) => console.log(horse))
```

## Endpoints

| Request | Returns |
|---|---|
| `GET /api/horses` | All horses |
| `GET /api/horses/random` | One random horse |
| `GET /api/horses/:id` | One horse by id |
| `GET /api/breeds` | All breeds, each with its horses |
| `GET /api/breeds?search=cob` | Breeds matching a name or origin |
| `GET /api/breeds?type=draft` | Breeds of one type |
| `GET /api/breeds/random` | One random breed |
| `GET /api/breeds/:slug` | One breed by slug |

Lists are returned as `{ "data": [...], "meta": { "total": n } }`. An unknown id or slug
returns status 404 with `{ "error": { "code": "not_found", "message": "..." } }`.
Heights are in hands and inches: `14.3` means 14 hands 3 inches.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/moses77-boop/horse-netlify.git
cd horse-netlify
npm --prefix web install
npx netlify-cli dev
```

Built with React, Vite and Netlify Functions. The API lives in `netlify/functions/`
and the website in `web/`.

## Contributing?

Corrections, new breeds, new horses and good photos are all welcome.
You don't need to know React to help.

**The easy way:** [open an issue](https://github.com/moses77-boop/horse-netlify/issues)
with the information or photo and where it came from.

**With a pull request:**

1. Fork the repository and create a branch.
2. Edit the data (below). Don't edit `breed-data.mjs` by hand.
3. Run `node scripts/csv-to-breeds.mjs breeds.csv horses.csv`.
4. Check your change with `npx netlify-cli dev`.
5. Open a pull request saying what you changed and where it came from.

### Horse and breed information

- Add breeds to `breeds.csv` and individual horses to `horses.csv`, following the header row.
- A horse's `breed` value must match a breed's `slug`. Its `id` must be unused.
- Separate several colours or uses with semicolons.
- Write descriptions in your own words and give a `source` link for breed facts.
- Leave a value empty if you aren't sure of it.

### Photos

- Only send photos you took yourself, or ones whose licence allows reuse.
- Tell us the photographer, licence and source link. For breed photos, put this in `imageCredit`.
- Use a clear, well-lit photo showing the whole horse, ideally side on.
- Name files in lowercase with hyphens, such as `shire-willow.jpg`.
- Save them in `web/public/images/` and reference them as `/images/shire-willow.jpg`.
- Avoid photos showing people's faces or private details.

Please be kind and constructive in issues and reviews.
