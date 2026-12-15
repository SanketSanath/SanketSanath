(() => {
    "use strict";

    const filters = document.getElementById("flings-filters");
    const search = document.getElementById("flings-search");
    const status = document.getElementById("flings-status");
    const category = document.getElementById("flings-category");
    const timeframe = document.getElementById("flings-timeframe");
    const results = document.getElementById("flings-results");
    const entries = Array.from(document.querySelectorAll(".fling"), row => {
        const name = row.querySelector(".fling-name").textContent;
        const category = row.querySelector(".fling-category").textContent;
        const status = row.querySelector(".fling-status").textContent;
        const timeframe = row.querySelector(".fling-timeframe-value")?.textContent ?? "";
        return {
            row,
            status,
            category,
            timeframe,
            searchable: [name, category, status, timeframe].join(" ").toLowerCase(),
        };
    });

    const statuses = new Set(entries.map(entry => entry.status));
    for (const name of statuses) status.add(new Option(name, name));
    const categories = new Set(entries.map(entry => entry.category));
    for (const name of [...categories].sort((a, b) => a.localeCompare(b))) category.add(new Option(name, name));
    const timeframes = new Set(entries.map(entry => entry.timeframe).filter(Boolean));
    for (const name of [...timeframes].sort((a, b) => a.localeCompare(b))) timeframe.add(new Option(name, name));

    function updateResults() {
        const query = search.value.trim().toLowerCase();
        let count = 0;

        for (const entry of entries) {
            const matchesStatus = !status.value || entry.status === status.value;
            const matchesCategory = !category.value || entry.category === category.value;
            const matchesTimeframe = !timeframe.value || entry.timeframe === timeframe.value;
            entry.row.hidden = !(matchesStatus && matchesCategory && matchesTimeframe && entry.searchable.includes(query));
            if (!entry.row.hidden) count++;
        }

        results.textContent = count ? `${count} ${count === 1 ? "interest" : "interests"}` : "No interests match your filters.";
    }

    filters.addEventListener("input", updateResults);
    updateResults();
    filters.hidden = false;
    results.hidden = false;
})();
