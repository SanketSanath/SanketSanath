function initializeTravelDetails(updateView, themes) {
    const dialog = document.getElementById("travel-details");
    const title = document.getElementById("travel-detail-title");
    const content = document.getElementById("travel-detail-content");
    const closeButton = document.getElementById("travel-detail-close");
    const closeLabel = document.getElementById("travel-detail-close-label");
    let openTrip;
    let openPlace;
    let openTheme;
    let themeStatus = "all";

    function section(heading, items) {
        return items.length ? `<section class="travel-detail-section">
            <h3>${heading}</h3><ul class="travel-record-list">${items.map(item => `<li>${item}</li>`).join("")}</ul>
        </section>` : "";
    }

    function focusLink(selector, key, id) {
        [...document.querySelectorAll(selector)].find(link =>
            link.dataset[key] === id && link.getClientRects().length)?.focus({ preventScroll: true });
    }

    function themeChecklist({ theme, groups }) {
        return renderTravelChecklist(theme, groups[themeStatus], themeStatus, { linkSources: false });
    }

    function renderThemeDetails(entry) {
        const { theme, groups } = entry;
        const options = Object.entries(TRAVEL_VISIT_LABELS).map(([key, label]) =>
            `<option value="${key}"${key === themeStatus ? " selected" : ""}>${label} (${groups[key].length})</option>`
        ).join("");
        const reference = theme.source?.label ?? (theme.hasRouteMetrics ? TRAVEL_ROUTE_NOTE : "");
        return `<div class="travel-theme-checklist">
            <div class="expl-theme-controls">
                <label for="expl-theme-filter">Status <select id="expl-theme-filter">${options}</select></label>
                ${reference ? `<p class="expl-theme-reference">${escapeHtml(reference)}</p>` : ""}
            </div>
            <div id="expl-theme-entries">${themeChecklist(entry)}</div>
        </div>`;
    }

    function renderTravelRecords(details, view, params) {
        const places = (details?.places ?? []).map(id => {
            const name = escapeHtml(NOTION_PLACE_DETAILS.get(id).name);
            if (!getPlaceDetails(id)) return name;
            const query = new URLSearchParams(params);
            query.set("place", id);
            return `<a href="${escapeHtml(travelViewHref(view, query))}" data-place-id="${escapeHtml(id)}">
                ${name}<span aria-hidden="true">›</span>
            </a>`;
        });
        return [
            section("Places", places),
            section("Activities", (details?.activities ?? []).map(escapeHtml)),
            section("Experiences", (details?.experiences ?? []).map(escapeHtml)),
            section("Attractions", (details?.attractions ?? []).map(escapeHtml)),
        ].join("") || '<p class="travel-detail-empty">No details recorded.</p>';
    }

    function sync(view, params) {
        const previousTrip = openTrip;
        const previousPlace = openPlace;
        const previousTheme = openTheme;
        const tripId = params.get("trip");
        const placeId = params.get("place");
        const themeId = params.get("theme");
        const trip = (view === "log" || view === "trips") && TRAVEL_TRIPS.find(entry => entry.id === tripId);
        const place = (trip || view === "destinations") && getPlaceDetails(placeId);
        const themeEntry = !trip && view === "log" ? themes.get(themeId) : undefined;
        openTrip = trip?.id;
        openPlace = place ? placeId : undefined;
        openTheme = themeEntry ? themeId : undefined;

        if (!trip && !place && !themeEntry) {
            if (dialog.open) dialog.close();
            if (previousTrip) focusLink("[data-trip-id]", "tripId", previousTrip);
            else if (previousPlace) focusLink("[data-place-id]", "placeId", previousPlace);
            else if (previousTheme) focusLink("[data-theme-id]", "themeId", previousTheme);
            return;
        }

        const details = place || NOTION_TRIP_DETAILS.get(tripId);
        title.textContent = themeEntry?.theme.name ?? place?.name ?? trip.title;
        closeLabel.textContent = place && trip ? "Back to trip" : "Close";
        dialog.classList.toggle("travel-details-wide", Boolean(themeEntry));
        content.innerHTML = themeEntry ? renderThemeDetails(themeEntry) : renderTravelRecords(details, view, params);

        if (!dialog.open) dialog.showModal();
        if (trip && !place && previousTrip === trip.id && previousPlace) {
            focusLink("#travel-detail-content [data-place-id]", "placeId", previousPlace);
        } else {
            dialog.scrollTop = 0;
            closeButton.focus({ preventScroll: true });
        }
    }

    function dismiss() {
        if (history.state?.openedTravelDetails) {
            history.back();
            return;
        }
        const [hash, query] = location.hash.split("?");
        const params = new URLSearchParams(query);
        if (openTheme) {
            params.delete("theme");
        } else {
            params.delete("place");
            if (!openPlace) params.delete("trip");
        }
        history.replaceState(history.state, "", travelViewHref(hash.slice(1), params));
        updateView();
    }

    document.addEventListener("click", event => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
            event.shiftKey || event.altKey) return;
        const link = event.target.closest("a[data-trip-id], a[data-place-id], a[data-theme-id]");
        if (!link || link.hash === location.hash) return;
        event.preventDefault();
        history.pushState({ openedTravelDetails: true }, "", link.hash);
        updateView();
    });

    content.addEventListener("change", event => {
        if (event.target.id !== "expl-theme-filter") return;
        themeStatus = event.target.value;
        content.querySelector("#expl-theme-entries").innerHTML = themeChecklist(themes.get(openTheme));
    });

    closeButton.addEventListener("click", dismiss);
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
