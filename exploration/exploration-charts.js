function renderExplorationCharts(container, parseMonth, escapeHtml) {
    function tally(values) {
        const counts = new Map();
        for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
        return [...counts];
    }

    function barList(rows, noun) {
        if (!rows.length) return "<p>No records yet.</p>";
        const max = Math.max(...rows.map(([, count]) => count));
        return `<ul class="expl-chart-bars" role="list">${rows.map(([label, count]) => `<li>
            <span>${escapeHtml(label)}</span>
            <span class="expl-chart-track" aria-hidden="true"><span style="width:${count / max * 100}%"></span></span>
            <span class="expl-chart-count" aria-label="${count} ${noun}${count === 1 ? "" : "s"}">${count}</span>
        </li>`).join("")}</ul>`;
    }

    const trips = typeof TRIPS === "undefined" ? [] : TRIPS;
    const datedTrips = trips.map(trip => parseMonth(trip.date)).filter(Boolean);
    const tripsByYear = tally(datedTrips.map(date => date.year)).sort(([a], [b]) => b - a);
    const undated = trips.length - datedTrips.length;
    const places = typeof VISITED_PLACES === "undefined" ? [] : VISITED_PLACES;
    const areas = typeof VISITED_AREAS === "undefined" ? [] : VISITED_AREAS;
    const regions = tally([...places, ...areas].map(entry => entry.state).filter(Boolean))
        .sort(([a, aCount], [b, bCount]) => bCount - aCount || a.localeCompare(b));
    const themes = Object.values(typeof TRAVEL_THEMES === "undefined" ? {} : TRAVEL_THEMES);
    const statuses = ["visited", "partial", "pending"];

    container.innerHTML = `<div class="expl-chart-grid">
        <section class="expl-chart-card expl-chart-years">
            <h2>Trips by year</h2>
            ${barList(tripsByYear, "trip")}
            ${undated ? `<p class="expl-chart-note">${undated} ${undated === 1 ? "trip has" : "trips have"} no recorded date.</p>` : ""}
        </section>
        <section class="expl-chart-card expl-chart-regions">
            <h2>Places and areas by region</h2>
            ${barList(regions, "location")}
        </section>
        <section class="expl-chart-card expl-chart-themes">
            <h2>Thematic list progress</h2>
            ${themes.length && typeof travelVisitGroups === "function" ? `<ul class="expl-chart-progress" role="list">
                ${themes.map(theme => {
                    const groups = travelVisitGroups(theme.entries);
                    const total = groups.all.length || 1;
                    return `<li>
                        <strong>${escapeHtml(theme.name)}</strong>
                        <div class="expl-chart-track" aria-hidden="true">${statuses.map(status =>
                            `<span class="${status}" style="width:${groups[status].length / total * 100}%"></span>`).join("")}</div>
                        <div class="expl-chart-statuses">${statuses.map(status =>
                            `<span>${groups[status].length} ${TRAVEL_VISIT_LABELS[status].toLowerCase()}</span>`).join("")}</div>
                    </li>`;
                }).join("")}</ul>` : "<p>No thematic lists available.</p>"}
        </section>
    </div>`;
}
