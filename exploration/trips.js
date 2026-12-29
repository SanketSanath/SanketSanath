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
