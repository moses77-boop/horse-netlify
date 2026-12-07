import { horses } from "../../horse-data.mjs";

export default async (request) => {
  const url = new URL(request.url);

  const withImage = (horse) =>
    horse.image ? { ...horse, image: url.origin + horse.image } : horse;
  return Response.json(withImage(horse), { headers });

  const parts = url.pathname.split("/").filter(Boolean);
  const last = parts[2];

  const headers = { "Access-Control-Allow-Origin": "*" };

  if (!last) {
    return Response.json(
      {
        data: horses,
        meta: { total: horses.length },
      },
      { headers },
    );
  }

  if (last === "random") {
    const horse = horses[Math.floor(Math.random() * horses.length)];
    return Response.json(horse, { headers });
  }

  const horse = horses.find((h) => h.id === Number(last));

  if (!horse) {
    return Response.json(
      { error: { code: "not_found", message: `No horse with id ${last}` } },
      { status: 404, headers },
    );
  }

  return Response.json(horse, { headers });
};

export const config = { path: ["/api/horses", "/api/horses/*"] };
