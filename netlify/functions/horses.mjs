import { breeds } from "../../breed-data.mjs";

// Build the flat list of horses from the horses nested inside each breed.
// Each horse gets its breed's name back, so the output looks the same as before.
const horses = breeds
  .flatMap((breed) =>
    breed.horses.map(({ id, name, ...rest }) => ({
      id,
      name,
      breed: breed.name,
      ...rest,
    })),
  )
  .sort((a, b) => a.id - b.id);

export default async (request) => {
  const url = new URL(request.url);

  const withImage = (horse) =>
    horse.image ? { ...horse, image: url.origin + horse.image } : horse;

  const parts = url.pathname.split("/").filter(Boolean);
  const last = parts[2];

  const headers = { "Access-Control-Allow-Origin": "*" };

  if (!last) {
    return Response.json(
      {
        data: horses.map(withImage),
        meta: { total: horses.length },
      },
      { headers },
    );
  }

  if (last === "random") {
    const horse = horses[Math.floor(Math.random() * horses.length)];
    return Response.json(withImage(horse), { headers });
  }

  const horse = horses.find((h) => h.id === Number(last));

  if (!horse) {
    return Response.json(
      { error: { code: "not_found", message: `No horse with id ${last}` } },
      { status: 404, headers },
    );
  }

  return Response.json(withImage(horse), { headers });
};

export const config = { path: ["/api/horses", "/api/horses/*"] };
