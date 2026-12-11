function renderExplorationCharts(container, parseTravelDate, formatMonth, escapeHtml) {
    function tally(values) {
        const counts = new Map();
        for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
        return [...counts];
    }

    function barList(rows, noun) {
        if (!rows.length) return "<p>No records yet.</p>";
        const max = Math.max(1, ...rows.map(([, count]) => count));
        return `<ul class="expl-chart-bars" role="list">${rows.map(([label, count]) => `<li>
            <span>${escapeHtml(label)}</span>
            <span class="expl-chart-track" aria-hidden="true"><span style="width:${count / max * 100}%"></span></span>
            <span class="expl-chart-count" aria-label="${count} ${noun}${count === 1 ? "" : "s"}">${count}</span>
        </li>`).join("")}</ul>`;
    }

    const trips = typeof TRIPS === "undefined" ? [] : TRIPS;
    const places = typeof VISITED_PLACES === "undefined" ? [] : VISITED_PLACES;
    const datedTrips = trips.map(trip => parseTravelDate(trip.date)).filter(Boolean);
    const placeVisits = places.map(place => (place.visitDates ?? []).map(parseTravelDate).filter(Boolean));
    const datedVisits = placeVisits.flat();
    const years = [...new Set([...datedTrips, ...datedVisits].map(date => date.year))].sort((a, b) => b - a);
    const months = Array.from({ length: 12 }, (_, index) => index + 1);
    const areas = typeof VISITED_AREAS === "undefined" ? [] : VISITED_AREAS;
    const regions = tally([...places, ...areas].map(entry => entry.state).filter(Boolean))
        .sort(([a, aCount], [b, bCount]) => bCount - aCount || a.localeCompare(b));
    const themes = Object.values(typeof TRAVEL_THEMES === "undefined" ? {} : TRAVEL_THEMES);
    const statuses = ["visited", "partial", "pending"];

    container.innerHTML = `<div class="expl-chart-grid">
        <fieldset class="expl-chart-toggle">
            <legend class="sr-only">Show in both time charts</legend>
            <label><input class="sr-only" type="radio" name="expl-chart-series" value="trips" checked><span>Trips</span></label>
            <label><input class="sr-only" type="radio" name="expl-chart-series" value="places"><span>Places</span></label>
        </fieldset>
        <section class="expl-chart-card expl-chart-years">
            <h2></h2>
            <div class="expl-chart-values"></div>
            <p class="expl-chart-note" hidden></p>
        </section>
        <section class="expl-chart-card expl-chart-months">
            <div class="expl-chart-heading">
                <h2></h2>
                <label>Year <select id="expl-chart-year"${years.length ? "" : " disabled"}>
                    <option value="">All years</option>
                    ${years.map(year => `<option>${year}</option>`).join("")}
                </select></label>
            </div>
            <div class="expl-chart-values"></div>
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

    const yearCard = container.querySelector(".expl-chart-years");
    const monthCard = container.querySelector(".expl-chart-months");
    const yearSelect = container.querySelector("#expl-chart-year");
    const seriesToggle = container.querySelector(".expl-chart-toggle");
    const note = yearCard.querySelector(".expl-chart-note");
    let selectedYear;

    function updateTimeCharts() {
        const showPlaces = seriesToggle.querySelector(":checked").value === "places";
        const data = showPlaces ? datedVisits : datedTrips;
        const title = showPlaces ? "Places" : "Trips";
        const unit = showPlaces ? "visit" : "trip";
        const yearly = tally(data.map(date => date.year)).sort(([a], [b]) => b - a);
        yearSelect.value = selectedYear ?? (showPlaces ? "" : String(years[0] ?? ""));
        const monthData = yearSelect.value ? data.filter(date => date.year === Number(yearSelect.value)) : data;
        const monthly = new Map(tally(monthData.map(date => date.month)));
        const monthRows = years.length ? months.map(month => [formatMonth({ month }), monthly.get(month) ?? 0]) : [];

        yearCard.querySelector("h2").textContent = `${title} by year`;
        yearCard.querySelector(".expl-chart-values").innerHTML = barList(yearly, unit);
        monthCard.querySelector("h2").textContent = `${title} by month`;
        monthCard.querySelector(".expl-chart-values").innerHTML = barList(monthRows, unit);

        const undated = showPlaces ? placeVisits.filter(dates => !dates.length).length : trips.length - datedTrips.length;
        const undatedUnit = showPlaces ? "place" : "trip";
        const missingDates = undated ? `${undated} ${undatedUnit}${undated === 1 ? " has" : "s have"} no recorded date.` : "";
        note.textContent = [showPlaces ? "Counts visits, including repeat visits." : "", missingDates].filter(Boolean).join(" ");
        note.hidden = !note.textContent;
    }

    seriesToggle.addEventListener("change", updateTimeCharts);
    yearSelect.addEventListener("change", () => {
        selectedYear = yearSelect.value;
        updateTimeCharts();
    });
    updateTimeCharts();
}
