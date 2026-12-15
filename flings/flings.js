(() => {
    "use strict";

    const filters = document.getElementById("flings-filters");
    const search = document.getElementById("flings-search");
    const status = document.getElementById("flings-status");
    const category = document.getElementById("flings-category");
    const results = document.getElementById("flings-results");
    const groups = [...document.querySelectorAll("[data-flings-status]")].map(section => ({
        section,
        status: section.dataset.flingsStatus,
        cards: [...section.querySelectorAll(".fling")].map(card => ({
            card,
            category: card.querySelector(".fling-category").textContent,
            searchable: card.textContent.toLowerCase(),
        })),
    }));

    for (const group of groups) status.add(new Option(group.status, group.status));
    const categories = new Set(groups.flatMap(group => group.cards.map(card => card.category)));
    for (const name of [...categories].sort((a, b) => a.localeCompare(b))) category.add(new Option(name, name));

    function updateResults() {
        const query = search.value.trim().toLowerCase();
        let count = 0;

        for (const group of groups) {
            const matchesStatus = !status.value || group.status === status.value;
            let groupCount = 0;
            for (const entry of group.cards) {
                const matchesCategory = !category.value || entry.category === category.value;
                entry.card.hidden = !(matchesStatus && matchesCategory && entry.searchable.includes(query));
                if (!entry.card.hidden) groupCount++;
            }
            group.section.hidden = groupCount === 0;
            count += groupCount;
        }

        results.textContent = count ? `${count} ${count === 1 ? "interest" : "interests"}` : "No interests match your filters.";
    }

    filters.addEventListener("input", updateResults);
    updateResults();
    filters.hidden = false;
    results.hidden = false;
})();
