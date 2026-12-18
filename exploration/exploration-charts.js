function renderExplorationCharts(container, parseTravelDate, formatMonth, escapeHtml) {
    function groupBy(values, getKey) {
        const groups = new Map();
        for (const value of values) {
            const key = getKey(value);
            if (!groups.has(key)) groups.set(key, []);
            groups.get(key).push(value);
        }
        return groups;
    }

    function countLabel(count, noun) {
        return `${count} ${noun}${count === 1 ? "" : "s"}`;
    }

    function barList(rows, noun) {
        if (!rows.length) return "<p>No records yet.</p>";
        const max = Math.max(1, ...rows.map(row => row.count));
        return `<ul class="expl-chart-bars" role="list">${rows.map(({ label, count, period, records }, index) => {
            const bar = `<span>${escapeHtml(label)}</span>
                <span class="expl-chart-track" aria-hidden="true"><span style="width:${count / max * 100}%"></span></span>
                <span class="expl-chart-count">${count}</span>`;
            return `<li>${records?.length
                ? `<button class="expl-chart-bar" type="button" data-chart-row="${index}" aria-haspopup="dialog"
                    aria-label="Show ${countLabel(count, noun)} in ${escapeHtml(period)}">${bar}</button>`
                : `<span class="expl-chart-bar">${bar}</span>`}</li>`;
        }).join("")}</ul>`;
    }

    function datedRecords(records) {
        return records.map(record => ({ ...record, dateInfo: parseTravelDate(record.date) })).filter(record => record.dateInfo);
    }

    const recentFirst = (a, b) => b.dateInfo.sortValue - a.dateInfo.sortValue || a.title.localeCompare(b.title);
    const trips = typeof TRIPS === "undefined" ? [] : TRIPS;
    const places = typeof VISITED_PLACES === "undefined" ? [] : VISITED_PLACES;
    const datedTrips = datedRecords(trips).sort(recentFirst);
    const placeVisits = places.map(place => datedRecords((place.visitDates ?? []).map(date => ({
        title: place.name, label: place.state, date,
    }))));
    const datedVisits = placeVisits.flat().sort(recentFirst);
    const years = [...new Set([...datedTrips, ...datedVisits].map(record => record.dateInfo.year))].sort((a, b) => b - a);
    const months = Array.from({ length: 12 }, (_, index) => index + 1);
    const monthName = new Intl.DateTimeFormat("en", { month: "long", timeZone: "UTC" });
    const areas = typeof VISITED_AREAS === "undefined" ? [] : VISITED_AREAS;
    const locations = [
        ...places.map(place => ({ title: place.name, state: place.state, label: "Place" })),
        ...areas.map(area => ({ title: area.name, state: area.state, label: "Area" })),
    ].filter(entry => entry.state).sort((a, b) => a.title.localeCompare(b.title));
    const regions = [...groupBy(locations, entry => entry.state)]
        .map(([label, records]) => ({ label, period: label, count: records.length, records }))
        .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
    const themes = typeof TRAVEL_THEMES !== "undefined" && typeof travelVisitGroups === "function"
        ? Object.values(TRAVEL_THEMES).map(theme => ({ name: theme.name, groups: travelVisitGroups(theme.entries) })) : [];
    const statuses = ["visited", "partial", "pending"];

    container.innerHTML = `<div class="expl-chart-grid">
        <div class="expl-chart-controls">
            <fieldset class="expl-chart-toggle">
                <legend class="sr-only">Show in both time charts</legend>
                <label><input class="sr-only" type="radio" name="expl-chart-series" value="trips" checked><span>Trips</span></label>
                <label><input class="sr-only" type="radio" name="expl-chart-series" value="places"><span>Places</span></label>
            </fieldset>
            <p>Select a bar or status to see its records.</p>
        </div>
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
            <div class="expl-chart-values"></div>
        </section>
        <section class="expl-chart-card expl-chart-themes">
            <h2>Thematic list progress</h2>
            ${themes.length ? `<ul class="expl-chart-progress" role="list">
                ${themes.map(({ name, groups }, index) => {
                    const total = groups.all.length || 1;
                    return `<li data-chart-theme="${index}">
                        <strong>${escapeHtml(name)}</strong>
                        <div class="expl-chart-track" aria-hidden="true">${statuses.map(status =>
                            `<span class="${status}" data-theme-status="${status}" style="width:${groups[status].length / total * 100}%"></span>`).join("")}</div>
                        <div class="expl-chart-statuses">${statuses.map(status => {
                            const label = `${groups[status].length} ${TRAVEL_VISIT_LABELS[status].toLowerCase()}`;
                            return `<button type="button" data-theme-status="${status}" aria-haspopup="dialog"
                                aria-label="${escapeHtml(name)}: ${label}">${label}</button>`;
                        }).join("")}</div>
                    </li>`;
                }).join("")}</ul>` : "<p>No thematic lists available.</p>"}
        </section>
    </div>
    <dialog class="expl-chart-dialog" aria-labelledby="expl-chart-period" aria-describedby="expl-chart-total">
        <header class="expl-chart-dialog-header">
            <div><h2 id="expl-chart-period"></h2><p id="expl-chart-total"></p></div>
            <form method="dialog"><button type="submit" autofocus>Close</button></form>
        </header>
        <ul class="expl-chart-records" role="list"></ul>
        <p class="expl-chart-dialog-empty" hidden>No entries in this group.</p>
    </dialog>`;

    const yearCard = container.querySelector(".expl-chart-years");
    const monthCard = container.querySelector(".expl-chart-months");
    const yearSelect = container.querySelector("#expl-chart-year");
    const seriesToggle = container.querySelector(".expl-chart-toggle");
    const note = yearCard.querySelector(".expl-chart-note");
    const dialog = container.querySelector(".expl-chart-dialog");
    const recordList = dialog.querySelector(".expl-chart-records");
    const emptyMessage = dialog.querySelector(".expl-chart-dialog-empty");

    function showRecords(button, heading, summary, records) {
        dialog.querySelector("h2").textContent = heading;
        dialog.querySelector("#expl-chart-total").textContent = summary;
        recordList.innerHTML = records.map(record => {
            const dateLabel = record.dateInfo
                ? [record.dateInfo.day, formatMonth(record.dateInfo), record.dateInfo.year].filter(Boolean).join(" ") : "";
            const details = record.route?.length ? record.route.map(escapeHtml).join(" → ") : escapeHtml(record.note ?? "");
            const title = record.id && trips.some(trip => trip.id === record.id)
                ? `<a href="#trips?trip=${encodeURIComponent(record.id)}">${escapeHtml(record.title)}</a>`
                : escapeHtml(record.title);
            return `<li>
                <div><strong>${title}</strong>
                    ${record.label ? `<span class="expl-chart-record-region">${escapeHtml(record.label)}</span>` : ""}
                </div>
                ${dateLabel ? `<time datetime="${escapeHtml(record.date)}">${dateLabel}</time>` : ""}
                ${details ? `<p class="expl-chart-record-detail">${details}</p>` : ""}
            </li>`;
        }).join("");
        recordList.hidden = !records.length;
        emptyMessage.hidden = Boolean(records.length);
        button.focus({ preventScroll: true });
        dialog.showModal();
        dialog.scrollTop = 0;
    }

    function renderBars(values, rows, noun) {
        values.innerHTML = barList(rows, noun);
        values.onclick = event => {
            const button = event.target.closest("button[data-chart-row]");
            if (!button) return;
            const { period, records } = rows[Number(button.dataset.chartRow)];
            showRecords(button, period, countLabel(records.length, noun), records);
        };
    }

    renderBars(container.querySelector(".expl-chart-regions .expl-chart-values"), regions, "location");
    container.querySelector(".expl-chart-progress")?.addEventListener("click", event => {
        const control = event.target.closest("[data-theme-status]");
        if (!control) return;
        const themeCard = control.closest("[data-chart-theme]");
        const theme = themes[Number(themeCard.dataset.chartTheme)];
        const status = control.dataset.themeStatus;
        const button = themeCard.querySelector(`button[data-theme-status="${status}"]`);
        const records = theme.groups[status].map(entry => ({ title: entry.name, label: entry.region, note: entry.note }));
        showRecords(button, `${theme.name} · ${TRAVEL_VISIT_LABELS[status]}`,
            `${records.length} ${records.length === 1 ? "entry" : "entries"}`, records);
    });

    function updateTimeCharts() {
        const showPlaces = seriesToggle.querySelector(":checked").value === "places";
        const data = showPlaces ? datedVisits : datedTrips;
        const title = showPlaces ? "Places" : "Trips";
        const unit = showPlaces ? "place visit" : "trip";
        const yearly = [...groupBy(data, record => record.dateInfo.year)].sort(([a], [b]) => b - a)
            .map(([year, records]) => ({ label: year, period: year, count: records.length, records }));
        const year = yearSelect.value;
        const monthData = year ? data.filter(record => record.dateInfo.year === Number(year)) : data;
        const monthly = groupBy(monthData, record => record.dateInfo.month);
        const monthRows = years.length ? months.map(month => {
            const records = monthly.get(month) ?? [];
            const name = monthName.format(Date.UTC(2000, month - 1));
            const period = `${name} ${year || "(all years)"}`;
            return { label: formatMonth({ month }), period, count: records.length, records };
        }) : [];

        yearCard.querySelector("h2").textContent = `${title} by year`;
        monthCard.querySelector("h2").textContent = `${title} by month`;
        renderBars(yearCard.querySelector(".expl-chart-values"), yearly, unit);
        renderBars(monthCard.querySelector(".expl-chart-values"), monthRows, unit);

        const undated = showPlaces ? placeVisits.filter(dates => !dates.length).length : trips.length - datedTrips.length;
        const undatedUnit = showPlaces ? "place" : "trip";
        const missingDates = undated ? `${undated} ${undatedUnit}${undated === 1 ? " has" : "s have"} no recorded date.` : "";
        note.textContent = [showPlaces ? "Counts visits, including repeat visits." : "", missingDates].filter(Boolean).join(" ");
        note.hidden = !note.textContent;
    }

    seriesToggle.addEventListener("change", updateTimeCharts);
    yearSelect.addEventListener("change", updateTimeCharts);
    updateTimeCharts();
}
