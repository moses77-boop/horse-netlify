import { breeds } from "../../breed-data.mjs";

export default async (request) => {
  const url = new URL(request.url);
  const headers = { "Access-Control-Allow-Origin": "*" };

  // Turns "/images/x.jpg" into "https://your-site/images/x.jpg"
  const addOrigin = (item) =>
    item.image ? { ...item, image: url.origin + item.image } : item;

  // A breed and the horses nested inside it both need their image addresses fixed
  const withOrigin = (breed) => ({
    ...addOrigin(breed),
    horses: breed.horses.map(addOrigin),
  });

  // "/api/breeds/shire" -> ["api", "breeds", "shire"]
  const parts = url.pathname.split("/").filter(Boolean);
  const last = parts[2];

  // 1. /api/breeds  (optional filters: ?search=cob  ?type=draft)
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

  // 2. /api/breeds/random  (must come before the slug lookup)
  if (last === "random") {
    const breed = breeds[Math.floor(Math.random() * breeds.length)];
    return Response.json(withOrigin(breed), { headers });
  }

  // 3. /api/breeds/shire  (the horses come along because they are nested inside)
  const breed = breeds.find((b) => b.slug === last.toLowerCase());

  if (!breed) {
    return Response.json(
      { error: { code: "not_found", message: `No breed called ${last}` } },
      { status: 404, headers },
    );
  }

  return Response.json(withOrigin(breed), { headers });
};

export const config = { path: ["/api/breeds", "/api/breeds/*"] };
