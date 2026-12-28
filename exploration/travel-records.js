function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>'"]/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;"
    })[char]);
}

function parseTravelDate(value) {
    const match = /^(\d{4})-(0[1-9]|1[0-2])(?:-(\d{2}))?$/.exec(value ?? "");
    if (!match) return null;
    const [, year, month, day] = match;
    const iso = `${year}-${month}-${day ?? "01"}`;
    const date = new Date(`${iso}T00:00:00Z`);
    if (!Number.isFinite(date.getTime()) || !date.toISOString().startsWith(iso)) return null;
    return {
        year: Number(year),
        month: Number(month),
        day: day ? Number(day) : null,
        sortValue: Number(`${year}${month}${day ?? "00"}`),
    };
}

function formatMonth({ month }) {
    return ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][month - 1];
}

function formatTravelDate(value) {
    const date = parseTravelDate(value);
    if (!date) return "Date unknown";
    return [date.day, formatMonth(date), date.year].filter(Boolean).join(" ");
}

function destinationId(name) {
    return name.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
}

const TRAVEL_TRIPS = TRIPS.filter(trip => trip.title).map(trip => ({
    ...trip,
    id: trip.id || `${destinationId(trip.title)}-${trip.date || "undated"}`,
    dateInfo: parseTravelDate(trip.date),
    destinations: [...new Set(trip.destinations ?? (trip.route?.length ? trip.route : [trip.title]))],
})).sort((a, b) => (b.dateInfo?.sortValue ?? 0) - (a.dateInfo?.sortValue ?? 0));

// Reuse thematic checklist information, including the latest visit status and trek notes.
const TRAVEL_THEME_RECORDS = Object.values(TRAVEL_THEMES).flatMap(theme =>
    theme.entries.flatMap(entry => [entry, ...(entry.components ?? [])]));

const destinationNames = new Set(TRAVEL_TRIPS.flatMap(trip => trip.destinations));
const mapPlaceNames = new Map(Object.entries(DESTINATION_DETAILS)
    .filter(([, details]) => details.mapName)
    .map(([name, details]) => [details.mapName, name]));

for (const place of VISITED_PLACES) destinationNames.add(mapPlaceNames.get(place.name) ?? place.name);
for (const area of VISITED_AREAS) destinationNames.add(area.name);

const TRAVEL_DESTINATIONS = new Map([...destinationNames].map(name => {
    const details = DESTINATION_DETAILS[name] ?? {};
    const mapPlace = VISITED_PLACES.find(place => place.name === (details.mapName ?? name));
    const mapArea = VISITED_AREAS.find(area => area.name === name);
    const trips = TRAVEL_TRIPS.filter(trip => trip.destinations.includes(name));
    const sights = (details.sights ?? []).map(sight => {
        const themeRecord = TRAVEL_THEME_RECORDS.find(entry => entry.name === sight.name);
        return {
            ...sight,
            status: themeRecord ? TRAVEL_VISIT_LABELS[travelVisitStatus(themeRecord)] : sight.status,
            note: themeRecord?.note ?? sight.note,
            distanceKm: themeRecord?.distanceKm,
            trailhead: themeRecord?.trailhead,
            altitudeM: themeRecord?.altitudeM,
        };
    });
    return [destinationId(name), {
        name,
        region: details.region ?? mapPlace?.state ?? mapArea?.state ?? trips[0]?.label,
        type: mapArea ? "Area" : "Place",
        aliases: [details.mapName, ...(details.aliases ?? [])].filter(Boolean),
        listVisible: details.listVisible ?? true,
        lat: mapPlace?.lat ?? details.lat,
        lng: mapPlace?.lng ?? details.lng,
        visitDates: [...new Set([...(mapPlace?.visitDates ?? []), ...trips.filter(trip => trip.dateInfo).map(trip => trip.date)])].sort().reverse(),
        trips,
        sights,
        experiences: details.experiences ?? [],
        goals: details.goals ?? [],
        guide: details.guide ?? {},
    }];
}));

function tripHref(trip, view = "trips") {
    return `index.html#${view}?trip=${encodeURIComponent(trip.id)}`;
}

function destinationHref(name, trip, view) {
    const query = new URLSearchParams({ place: destinationId(name) });
    if (trip) {
        query.set("trip", trip.id);
        query.set("from", view);
    }
    return `destination.html?${query}`;
}
