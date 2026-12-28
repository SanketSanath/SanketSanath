function renderTripList(container, trips, view) {
    const groups = new Map();
    for (const trip of trips) {
        const year = trip.dateInfo?.year ?? "Date unknown";
        if (!groups.has(year)) groups.set(year, []);
        groups.get(year).push(trip);
    }

    container.innerHTML = [...groups].map(([year, entries]) => `
        <div class="timeline-year">
            <h3 class="timeline-year-heading">${year}</h3>
            <div class="timeline-items">
                ${entries.map(trip => `
                    <div class="timeline-entry">
                        <a class="timeline-item" href="#${view}?trip=${encodeURIComponent(trip.id)}" data-trip-id="${escapeHtml(trip.id)}" aria-haspopup="dialog">
                            <span class="timeline-month">${trip.dateInfo ? formatMonth(trip.dateInfo) : "—"}</span>
                            <span><span class="timeline-title">${escapeHtml(trip.title)}</span>
                                <span class="timeline-label">${escapeHtml(trip.label || "")}</span></span>
                            <span class="timeline-chevron" aria-hidden="true">›</span>
                        </a>
                    </div>`).join("")}
            </div>
        </div>`).join("") || '<p>No trips recorded yet.</p>';
}

function renderTravelTrips() {
    const recent = TRAVEL_TRIPS.filter(trip => trip.dateInfo).slice(0, 6);
    const section = document.getElementById("travel-timeline-section");
    section.hidden = !TRAVEL_TRIPS.length;
    renderTripList(document.getElementById("travel-timeline"), recent, "log");
    renderTripList(document.getElementById("all-trips-list"), TRAVEL_TRIPS, "trips");
    document.getElementById("all-trips-count").textContent = `${TRAVEL_TRIPS.length} ${TRAVEL_TRIPS.length === 1 ? "trip" : "trips"}`;
}

function initializeTripDetails() {
    const dialog = document.getElementById("trip-details");
    const title = document.getElementById("trip-detail-title");
    const subtitle = document.getElementById("trip-detail-subtitle");
    const content = document.getElementById("trip-detail-content");
    const closeButton = document.getElementById("trip-detail-close");

    function detailsSection(heading, list, empty) {
        return `<section class="trip-detail-section"><h3>${heading}</h3>${list || `<p class="trip-empty">${empty}</p>`}</section>`;
    }

    function relatedRecords(destinations, key, tripId) {
        const records = destinations.flatMap(destination => destination[key]
            .filter(record => !record.tripId || record.tripId === tripId)
            .map(record => ({ ...record, destination: record.location ?? destination.name })));
        return [...new Map(records.map(record => [`${record.name}:${record.destination}`, record])).values()];
    }

    function renderRelated(records) {
        return records.length ? `<ul class="trip-record-list">${records.map(record => `
            <li><strong>${escapeHtml(record.name)}</strong>
                <span>${[record.destination, record.type, record.status, record.date && formatTravelDate(record.date)].filter(Boolean).map(escapeHtml).join(" · ")}</span>
                ${record.note ? `<p>${escapeHtml(record.note)}</p>` : ""}
            </li>`).join("")}</ul>` : "";
    }

    function sync(tripId, view) {
        const trip = (view === "log" || view === "trips") && TRAVEL_TRIPS.find(entry => entry.id === tripId);
        if (!trip) {
            if (dialog.open) dialog.close();
            return;
        }

        const destinations = trip.destinations.map(name => TRAVEL_DESTINATIONS.get(destinationId(name)));
        const destinationList = destinations.length ? `<ul class="trip-record-list trip-destinations">${destinations.map(destination => `
            <li><a href="${escapeHtml(destinationHref(destination.name, trip, view))}">
                <span><strong>${escapeHtml(destination.name)}</strong><span>${escapeHtml(destination.region || "")}</span></span>
                <span aria-hidden="true">›</span></a>
            </li>`).join("")}</ul>` : "";
        const route = trip.route?.length ? `<p class="trip-route">${trip.route.map(escapeHtml).join(' <span aria-hidden="true">→</span> ')}</p>` : "";

        title.textContent = trip.title;
        subtitle.textContent = [[formatTravelDate(trip.date), trip.endDate && formatTravelDate(trip.endDate)].filter(Boolean).join(" – "), trip.label, trip.transport].filter(Boolean).join(" · ");
        content.innerHTML = `
            ${trip.story ? `<p class="trip-story">${escapeHtml(trip.story)}</p>` : ""}
            ${route ? detailsSection("Route", route, "") : ""}
            ${detailsSection("Destinations", destinationList, "No destinations recorded.")}
            ${detailsSection("Experiences", renderRelated(relatedRecords(destinations, "experiences", trip.id)), "No experiences recorded for this trip.")}
            ${detailsSection("Monuments & trails", renderRelated(relatedRecords(destinations, "sights", trip.id)), "No monuments or trails recorded for these destinations.")}`;
        dialog.scrollTop = 0;
        if (!dialog.open) dialog.showModal();
    }

    function dismiss() {
        const [hash, query] = location.hash.split("?");
        const tripId = new URLSearchParams(query).get("trip");
        if (tripId) history.replaceState(history.state, "", hash);
        dialog.close();
        const list = hash === "#trips" ? "all-trips-list" : "travel-timeline";
        const trigger = [...document.getElementById(list).querySelectorAll("[data-trip-id]")].find(link => link.dataset.tripId === tripId);
        trigger?.focus();
    }

    closeButton.addEventListener("click", dismiss);
    dialog.addEventListener("keydown", event => {
        if (event.key !== "Escape") return;
        event.preventDefault();
        dismiss();
    });
    dialog.addEventListener("cancel", event => {
        event.preventDefault();
        dismiss();
    });
    dialog.addEventListener("click", event => {
        if (event.target !== dialog) return;
        const bounds = dialog.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right) dismiss();
    });

    return sync;
}
