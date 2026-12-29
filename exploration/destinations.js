function initializeDestinations() {
    const filters = document.getElementById("destination-filters");
    const search = document.getElementById("destination-search");
    const region = document.getElementById("destination-region-filter");
    const year = document.getElementById("destination-year-filter");
    const type = document.getElementById("destination-type-filter");
    const results = document.getElementById("destination-results");
    const list = document.getElementById("destination-list");

    const entries = [...TRAVEL_DESTINATIONS.values()]
        .sort((a, b) => a.name.localeCompare(b.name))
        .map(destination => ({
            destination,
            dates: destination.visitDates.map(parseTravelDate).filter(Boolean),
            searchable: [destination.name, destination.region, ...destination.aliases].filter(Boolean).join(" ").toLowerCase(),
        }));

    const regions = new Set(entries.map(({ destination }) => destination.region).filter(Boolean));
    for (const name of [...regions].sort((a, b) => a.localeCompare(b))) region.add(new Option(name, name));

    const years = new Set(entries.flatMap(entry => entry.dates.map(date => date.year)));
    for (const value of [...years].sort((a, b) => b - a)) year.add(new Option(String(value), String(value)));
    if (entries.some(entry => !entry.dates.length)) year.add(new Option("Date unknown", "unknown"));

    const types = new Set(entries.map(({ destination }) => destination.type));
    for (const value of [...types].sort()) type.add(new Option(`${value}s`, value));

    function filterParams() {
        const params = new URLSearchParams();
        for (const [key, control] of [["q", search], ["region", region], ["year", year], ["type", type]]) {
            if (control.value) params.set(key, control.value);
        }
        return params.toString();
    }

    function updateResults() {
        const query = search.value.trim().toLowerCase();
        const matches = entries.filter(({ destination, dates, searchable }) => {
            const matchesRegion = !region.value || destination.region === region.value;
            const matchesType = !type.value || destination.type === type.value;
            const matchesYear = !year.value || (year.value === "unknown"
                ? !dates.length : dates.some(date => String(date.year) === year.value));
            return matchesRegion && matchesType && matchesYear && searchable.includes(query);
        });

        const params = filterParams();
        list.innerHTML = matches.map(({ destination }) => {
            const date = destination.visitDates.find(value => parseTravelDate(value));
            const place = destinationId(destination.name);
            const summary = `<span><span class="destination-row-name">${escapeHtml(destination.name)}</span>
                <span class="destination-row-region">${[destination.region, destination.type === "Area" && "Area"].filter(Boolean).map(escapeHtml).join(" · ")}</span></span>
                <span class="destination-row-date">${formatTravelDate(date)}</span>`;
            if (!getPlaceDetails(place)) return `<li><div class="destination-row">${summary}</div></li>`;

            const query = new URLSearchParams(params);
            query.set("place", place);
            const href = travelViewHref("destinations", query);
            return `<li><a class="destination-row" href="${escapeHtml(href)}" data-place-id="${escapeHtml(place)}" aria-haspopup="dialog">
                ${summary}
                <span class="destination-row-chevron" aria-hidden="true">›</span>
            </a></li>`;
        }).join("");

        const count = matches.length === entries.length ? `${entries.length}` : `${matches.length} of ${entries.length}`;
        results.textContent = matches.length
            ? `${count} ${entries.length === 1 ? "destination" : "destinations"}`
            : "No destinations match your filters.";

        return params;
    }

    filters.addEventListener("input", () => {
        const params = updateResults();
        if (location.hash.split("?")[0] === "#destinations") {
            history.replaceState(history.state, "", travelViewHref("destinations", params));
        }
    });

    return function sync(query) {
        const params = new URLSearchParams(query);
        search.value = params.get("q") ?? "";
        for (const [key, control] of [["region", region], ["year", year], ["type", type]]) {
            control.value = params.get(key) ?? "";
            if (control.selectedIndex < 0) control.value = "";
        }
        updateResults();
    };
}
