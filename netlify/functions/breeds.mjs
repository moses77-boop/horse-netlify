import { breeds } from "../../breed-data.mjs";
import { horses } from "../../horse-data.mjs";

export default async (request) => {
  const url = new URL(request.url);
  const headers = { "Access-Control-Allow-Origin": "*" };

  const withOrigin = (item) =>
    item.image ? { ...item, image: url.origin + item.image } : item;

  const parts = url.pathname.split("/").filter(Boolean);
  const last = parts[2];

  if (!last) {
    const search = (url.searchParams.get("search") || "").trim().toLowerCase();
    const type = (url.searchParams.get("type") || "").trim().toLowerCase();

    const results = breeds.filter((breed) => {
      const matchesSearch =
        !search ||
        breed.name.toLowerCase().includes(search) ||
        breed.origin.toLowerCase().includes(search);
      const matchesType = !type || breed.type.toLowerCase() === type;
      return matchesSearch && matchesType;
    });

    return Response.json(
      { data: results.map(withOrigin), meta: { total: results.length } },
      { headers },
    );
  }

  if (last === "random") {
    const breed = breeds[Math.floor(Math.random() * breeds.length)];
    return Response.json(withOrigin(breed), { headers });
  }

  const breed = breeds.find((b) => b.slug === last.toLowerCase());

  if (!breed) {
    return Response.json(
      { error: { code: "not_found", message: `No breed called ${last}` } },
      { status: 404, headers },
    );
  }

  const breedHorses = horses
    .filter((h) => h.breed.toLowerCase() === breed.name.toLowerCase())
    .map(withOrigin);

  return Response.json(
    { ...withOrigin(breed), horses: breedHorses },
    { headers },
  );
};

export const config = { path: ["/api/breeds", "/api/breeds/*"] };
