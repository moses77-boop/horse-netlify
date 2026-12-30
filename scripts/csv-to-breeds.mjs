// Usage: node scripts/csv-to-breeds.mjs breeds.csv horses.csv
// Reads both CSV files and writes breed-data.mjs, with each horse nested inside its breed.

import { readFileSync, writeFileSync } from "node:fs";

const [breedsFile, horsesFile] = process.argv.slice(2);

if (!breedsFile) {
  console.error("Usage: node scripts/csv-to-breeds.mjs breeds.csv horses.csv");
  process.exit(1);
}

// 1. Split CSV text into rows of cells (handles "quoted, cells")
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

// 2. Read a CSV file into a list of { column name: value } objects
function readCsv(file) {
  const [header, ...dataRows] = parseCsv(readFileSync(file, "utf8"));
  const columns = header.map((h) => h.trim());

  return dataRows.map((cells) =>
    Object.fromEntries(columns.map((col, i) => [col, (cells[i] ?? "").trim()])),
  );
}

// 3. Small helpers to clean up values
const toList = (value) =>
  value.split(";").map((item) => item.trim()).filter(Boolean);

const toNumber = (value) => (value.trim() === "" ? null : Number(value));

const toSlug = (name) =>
  name.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// 4. Read the breed rows and check the slugs
const breedRows = readCsv(breedsFile);
const breedSlugs = new Set();

breedRows.forEach((row, index) => {
  if (!row.name) {
    throw new Error(`${breedsFile} row ${index + 2} has no name`);
  }
  row.slug = row.slug || toSlug(row.name);
  if (breedSlugs.has(row.slug)) {
    throw new Error(`Duplicate breed slug: ${row.slug}`);
  }
  breedSlugs.add(row.slug);
});

// 5. Read the horse rows and group them by breed
const horsesByBreed = new Map();
const horseIds = new Set();
let horseCount = 0;

if (horsesFile) {
  readCsv(horsesFile).forEach((row, index) => {
    const where = `${horsesFile} row ${index + 2}`;

    const id = Number(row.id);
    if (!Number.isInteger(id) || id < 1) {
      throw new Error(`${where}: id must be a whole number, got "${row.id}"`);
    }
    if (horseIds.has(id)) {
      throw new Error(`${where}: duplicate horse id ${id}`);
    }
    horseIds.add(id);

    if (!row.name) {
      throw new Error(`${where}: horse has no name`);
    }
    if (!breedSlugs.has(row.breed)) {
      throw new Error(
        `${where} (${row.name}): breed "${row.breed}" is not a slug in ${breedsFile}`,
      );
    }

    const heightHands = toNumber(row.heightHands);
    const age = toNumber(row.age);
    if (Number.isNaN(heightHands) || Number.isNaN(age)) {
      throw new Error(`${where} (${row.name}): heightHands and age must be numbers`);
    }

    const horse = {
      id,
      name: row.name,
      color: row.color,
      heightHands,
      age,
      temperament: row.temperament,
      image: row.image || null,
    };

    if (!horsesByBreed.has(row.breed)) horsesByBreed.set(row.breed, []);
    horsesByBreed.get(row.breed).push(horse);
    horseCount++;
  });
}

// 6. Build each breed, with its horses nested inside
const breeds = breedRows.map((row, index) => {
  const heightHandsMin = toNumber(row.heightHandsMin);
  const heightHandsMax = toNumber(row.heightHandsMax);

  if (Number.isNaN(heightHandsMin) || Number.isNaN(heightHandsMax)) {
    throw new Error(`${breedsFile} row ${index + 2} (${row.name}): height must be a number`);
  }

  const horses = (horsesByBreed.get(row.slug) ?? []).sort((a, b) => a.id - b.id);

  return {
    slug: row.slug,
    name: row.name,
    type: row.type,
    origin: row.origin,
    heightHandsMin,
    heightHandsMax,
    colors: toList(row.colors),
    uses: toList(row.uses),
    description: row.description,
    // use the breed's own picture, or else the first horse's photo
    image: row.image || horses.find((h) => h.image)?.image || null,
    imageCredit: row.imageCredit || null,
    source: row.source || null,
    horses,
  };
});

// 7. Write the data file
writeFileSync("breed-data.mjs", `export const breeds = ${JSON.stringify(breeds, null, 2)};\n`);

console.log(`Wrote ${breeds.length} breeds with ${horseCount} horses to breed-data.mjs`);
