(() => {
    "use strict";

    const query = new URLSearchParams(location.search);
    const destination = TRAVEL_DESTINATIONS.get(query.get("place"));
    const heading = document.getElementById("destination-name");
    const content = document.getElementById("destination-content");
    const back = document.getElementById("destination-back");

    if (!destination) {
        heading.textContent = "Destination not found";
        content.textContent = "Choose a destination from the list of visited places.";
        return;
    }

    const selectedTrip = destination.trips.find(trip => trip.id === query.get("trip"));
    if (selectedTrip) {
        back.href = tripHref(selectedTrip, query.get("from") === "log" ? "log" : "trips");
        back.textContent = `← Back to ${selectedTrip.title} trip`;
    } else if (query.get("filters")) {
        back.href = `index.html#destinations?${new URLSearchParams(query.get("filters"))}`;
    }

    document.title = `${destination.name} – Exploration | Sanket Sanath`;
    heading.textContent = destination.name;
    document.getElementById("destination-region").textContent = [destination.region, destination.type === "Area" ? "Visited area" : "Visited"].filter(Boolean).join(" · ");

    if (Number.isFinite(destination.lat) && Number.isFinite(destination.lng)) {
        const map = document.getElementById("destination-map");
        map.href = `https://www.google.com/maps/search/?api=1&query=${destination.lat},${destination.lng}`;
        map.hidden = false;
    }

    function section(heading, body) {
        return `<section class="destination-section"><h2>${heading}</h2>${body}</section>`;
    }

    function recordList(records, renderDetail, empty) {
        return records.length ? `<ul class="trip-record-list">${records.map(record => `
            <li><strong>${escapeHtml(record.name)}</strong>${renderDetail(record)}</li>`).join("")}</ul>` :
            `<p class="trip-empty">${empty}</p>`;
    }

    function recordMetadata(values) {
        const parts = values.filter(Boolean);
        return parts.length ? `<span>${parts.map(escapeHtml).join(" · ")}</span>` : "";
    }

    const tripDates = new Set(destination.trips.map(trip => trip.date));
    const otherDates = destination.visitDates.filter(date => !tripDates.has(date));
    const dates = otherDates.length ? `<p class="destination-visit-dates">Other recorded visits · ${otherDates.map(formatTravelDate).join(" · ")}</p>` : "";
    const trips = destination.trips.length ? `<ul class="trip-record-list">${destination.trips.map(trip => `
        <li><strong><a href="${escapeHtml(tripHref(trip))}">${escapeHtml(trip.title)}</a></strong>
            <span>${formatTravelDate(trip.date)}</span></li>`).join("")}</ul>` :
        '<p class="trip-empty">No trips linked to this destination.</p>';

    const sights = recordList(destination.sights, sight => {
        const distance = Number.isFinite(sight.distanceKm) ? `${sight.distanceKm} km${sight.trailhead ? ` from ${sight.trailhead}` : ""}` : "";
        const altitude = Number.isFinite(sight.altitudeM) ? `${sight.altitudeM.toLocaleString("en")} m elevation` : "";
        return recordMetadata([sight.location !== destination.name && sight.location, sight.type, sight.status]) + recordMetadata([distance, altitude]) +
            (sight.note ? `<p>${escapeHtml(sight.note)}</p>` : "");
    }, "No monuments or trails recorded here.");

    const experiences = recordList(destination.experiences, experience =>
        recordMetadata([experience.date && formatTravelDate(experience.date)]) +
        (experience.note ? `<p>${escapeHtml(experience.note)}</p>` : ""), "No experiences recorded here.");

    const goals = destination.goals.length ? section("Bucket list", recordList(destination.goals,
        goal => recordMetadata([goal.status]), "")) : "";

    const guide = Object.entries(destination.guide).map(([category, entries]) => `
        <h3>${escapeHtml(category)}</h3>
        <ul class="destination-guide-list">${entries.map(name => `<li>${escapeHtml(name)}</li>`).join("")}</ul>`).join("");

    content.innerHTML = `<div class="destination-column">
        ${section("Related trips", dates + trips)}
        ${section("Monuments & trails", sights)}
        ${section("Experiences", experiences)}
        ${goals}
    </div>${guide ? `<div class="destination-column">${section("Places to explore", guide)}</div>` : ""}`;
})();
