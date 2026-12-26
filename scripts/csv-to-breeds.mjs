// Usage: node scripts/csv-to-breeds.mjs breeds.csv
// Reads a CSV file and writes breed-data.mjs next to the netlify folder.

import { readFileSync, writeFileSync } from "node:fs";

const inputFile = process.argv[2];

if (!inputFile) {
  console.error("Please give the CSV file name, e.g. node scripts/csv-to-breeds.mjs breeds.csv");
  process.exit(1);
}

// 1. Split the CSV text into rows of cells (handles "quoted, cells")
function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];

    if (inQuotes) {
      if (char === '"' && text[i + 1] === '"') {
        cell += '"'; // two quotes in a row mean one real quote mark
        i++;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        cell += char;
      }
    } else if (char === '"') {
      inQuotes = true;
    } else if (char === ",") {
      row.push(cell);
      cell = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && text[i + 1] === "\n") i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }

  // last row if the file doesn't end with a new line
  if (cell !== "" || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }

  return rows.filter((r) => r.some((c) => c.trim() !== ""));
}

// 2. Small helpers to clean up values
const toList = (value) =>
  value.split(";").map((item) => item.trim()).filter(Boolean);

const toNumber = (value) => (value.trim() === "" ? null : Number(value));

const toSlug = (name) =>
  name.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// 3. Turn each row into a breed object
const [header, ...dataRows] = parseCsv(readFileSync(inputFile, "utf8"));
const columns = header.map((h) => h.trim());

const breeds = dataRows.map((cells, index) => {
  const row = Object.fromEntries(columns.map((col, i) => [col, (cells[i] ?? "").trim()]));

  if (!row.name) {
    throw new Error(`Row ${index + 2} has no name`);
  }

  const heightHandsMin = toNumber(row.heightHandsMin);
  const heightHandsMax = toNumber(row.heightHandsMax);

  if (Number.isNaN(heightHandsMin) || Number.isNaN(heightHandsMax)) {
    throw new Error(`Row ${index + 2} (${row.name}): height must be a number`);
  }

  return {
    slug: row.slug || toSlug(row.name),
    name: row.name,
    type: row.type,
    origin: row.origin,
    heightHandsMin,
    heightHandsMax,
    colors: toList(row.colors),
    uses: toList(row.uses),
    description: row.description,
    image: row.image || null,
    imageCredit: row.imageCredit || null,
    source: row.source || null,
  };
});

// 4. Stop if two breeds share a slug (the API looks breeds up by slug)
const seen = new Set();
for (const breed of breeds) {
  if (seen.has(breed.slug)) {
    throw new Error(`Duplicate slug: ${breed.slug}`);
  }
  seen.add(breed.slug);
}

// 5. Write the data file
const output = `export const breeds = ${JSON.stringify(breeds, null, 2)};\n`;
writeFileSync("breed-data.mjs", output);

console.log(`Wrote ${breeds.length} breeds to breed-data.mjs`);
