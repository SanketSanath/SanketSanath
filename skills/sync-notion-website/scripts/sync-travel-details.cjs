const { readFileSync } = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const [tripsFile, placesFile] = process.argv.slice(2);
if (!tripsFile || !placesFile) {
    throw new Error("Usage: node sync-travel-details.cjs <trips.json> <places.json>");
}

function readRows(file, fields) {
    const { results, has_more: hasMore } = JSON.parse(readFileSync(file, "utf8"));
    if (!Array.isArray(results) || !results.length || hasMore !== false) {
        throw new Error(`Expected a complete Notion rows export in ${file}.`);
    }
    const missing = fields.filter(field => !results.some(row => Object.hasOwn(row, field)));
    if (missing.length) throw new Error(`Missing exported properties in ${file}: ${missing.join(", ")}`);
    return results;
}

function textItems(value = "") {
    return (value ?? "").split(/<br\s*\/?>|\r?\n|;/i).map(item => item.trim()).filter(Boolean);
}

function detailsFrom(row, fields) {
    const entries = fields.map(field => [field.toLowerCase(), textItems(row[field])]);
    return Object.fromEntries(entries.filter(([, values]) => values.length));
}

const exploration = path.resolve(__dirname, "../../../exploration");
const site = vm.createContext({});
for (const file of ["data.js", "travel-records.js"]) {
    vm.runInContext(readFileSync(path.join(exploration, file), "utf8"), site);
}
const { siteTrips, sitePlaces, placeId } = vm.runInContext(
    "({ siteTrips: TRAVEL_TRIPS, sitePlaces: TRAVEL_DESTINATIONS, placeId: destinationId })", site
);

// Notion titles can differ from the labels used in existing website links.
const tripTitleAliases = { "munsiyari-solo-motorcycle-ride": "munsiyari" };
const placeIdAliases = { "darjiling": "darjeeling", "dev-prayag": "devprayag", "munsyari": "munsiyari" };

const tripRows = readRows(tripsFile, ["url", "Name", "Travel month", "Places", "Activities", "Experiences"]);
const placeRows = readRows(placesFile, ["url", "Name", "Activities", "Experiences", "Attractions"]);
const placesByUrl = new Map(placeRows.map(row => [row.url, row]));
const placeDetails = new Map();
const placeSources = new Map();

function addPlace(row) {
    const titleId = placeId(row.Name);
    const id = placeIdAliases[titleId] ?? titleId;
    const existingUrl = placeSources.get(id);
    if (existingUrl && existingUrl !== row.url) {
        throw new Error(`More than one Notion place matches "${id}".`);
    }
    placeSources.set(id, row.url);
    placeDetails.set(id, { name: row.Name, ...detailsFrom(row, ["Activities", "Experiences", "Attractions"]) });
    return id;
}

for (const row of placeRows) {
    const titleId = placeId(row.Name);
    if (sitePlaces.has(placeIdAliases[titleId] ?? titleId)) addPlace(row);
}

const tripDetails = [...siteTrips].sort((a, b) => a.id.localeCompare(b.id)).map(trip => {
    const candidates = tripRows.filter(row => {
        const titleId = placeId(row.Name);
        const start = row["date:Dates:start"];
        const month = start?.slice(0, 7) || row["Travel month"]?.trim() || "";
        return (tripTitleAliases[titleId] ?? titleId) === placeId(trip.title) && month === (trip.date ?? "").slice(0, 7);
    });
    if (candidates.length !== 1) {
        throw new Error(`Expected one Notion trip for "${trip.id}", found ${candidates.length}.`);
    }
    const [row] = candidates;
    const relations = typeof row.Places === "string" ? JSON.parse(row.Places) : row.Places ?? [];
    const places = relations.map(url => {
        const place = placesByUrl.get(url);
        if (!place) throw new Error(`Missing Places relation target for "${trip.id}": ${url}`);
        return addPlace(place);
    });
    return [trip.id, { places, ...detailsFrom(row, ["Activities", "Experiences"]) }];
});

const sortedPlaces = [...placeDetails].sort(([a], [b]) => a.localeCompare(b));
function dataConstant(name, entries) {
    return `const ${name} = new Map(Object.entries(${JSON.stringify(Object.fromEntries(entries), null, 4)}));`;
}

process.stdout.write([
    "// Generated from Notion Trips and Places properties. See skills/sync-notion-website/SKILL.md.",
    dataConstant("NOTION_TRIP_DETAILS", tripDetails),
    dataConstant("NOTION_PLACE_DETAILS", sortedPlaces),
    "",
].join("\n\n").trimEnd() + "\n");
