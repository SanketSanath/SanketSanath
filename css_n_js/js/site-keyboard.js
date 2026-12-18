(() => {
    "use strict";

    const portfolioNav = document.querySelector(".portfolio-nav");
    const toggle = portfolioNav?.querySelector(".navbar-toggler");
    if (toggle) {
        const menu = document.getElementById(toggle.getAttribute("aria-controls"));
        const mobileLayout = window.matchMedia("(max-width: 767px)");

        function setMenuOpen(open) {
            menu.classList.toggle("show", open);
            toggle.setAttribute("aria-expanded", String(open));
        }

        toggle.addEventListener("click", () => setMenuOpen(!menu.classList.contains("show")));

        document.addEventListener("click", event => {
            if (!menu.classList.contains("show")) return;
            if (!portfolioNav.contains(event.target) || event.target.closest(".nav-link")) setMenuOpen(false);
        });

        portfolioNav.addEventListener("keydown", event => {
            if (event.key !== "Escape" || !mobileLayout.matches || !menu.classList.contains("show")) return;
            event.preventDefault();
            setMenuOpen(false);
            toggle.focus();
        });

        mobileLayout.addEventListener("change", () => setMenuOpen(false));
    }

    const assetUrl = document.currentScript.src;
    const siteRoot = new URL("../../", assetUrl);
    const isEmbeddedMap = window.frameElement && document.documentElement.classList.contains("map-embed");
    const pages = new Map([
        ["h", { name: "Home", url: new URL("index.html", siteRoot) }],
        ["r", { name: "Reading", url: new URL("reading/index.html", siteRoot) }],
        ["e", { name: "Exploration", url: new URL("exploration/index.html", siteRoot) }],
        ["f", { name: "Flings", url: new URL("flings/index.html", siteRoot) }],
    ]);
    const controls = new Map([...document.querySelectorAll("[data-keyboard-shortcut]")]
        .map(control => [control.dataset.keyboardShortcut, control]));
    const pageScrollRegion = document.querySelector("[data-page-scroll]");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const scrollStep = 160;
    let scrollMotion = null;
    let lastG = -Infinity;
    let shortcutDialog;

    function showShortcuts() {
        if (!shortcutDialog) {
            const stylesheet = document.createElement("link");
            stylesheet.rel = "stylesheet";
            stylesheet.href = new URL("../css/keyboard-help.css", assetUrl);
            document.head.append(stylesheet);

            shortcutDialog = document.createElement("dialog");
            shortcutDialog.className = "keyboard-help";
            shortcutDialog.setAttribute("aria-labelledby", "keyboard-help-heading");
            shortcutDialog.innerHTML = `
                <form method="dialog">
                    <h2 id="keyboard-help-heading">Keyboard shortcuts</h2>
                    <button type="submit" autofocus>Close</button>
                </form>
                <dl>
                    <dt>Scroll down / up</dt><dd><kbd>j</kbd> / <kbd>k</kbd></dd>
                    <dt>Jump to top / bottom</dt><dd><kbd>g</kbd> <kbd>g</kbd> / <kbd>Shift</kbd> + <kbd>G</kbd></dd>
                    ${[...pages].map(([key, page]) => `<dt><a href="${page.url}"${isEmbeddedMap ? ' target="_parent"' : ""}>${page.name}</a></dt><dd><kbd>g</kbd> <kbd>${key}</kbd></dd>`).join("")}
                    <dt>Search Reading, Flings or Destinations</dt><dd><kbd>/</kbd></dd>
                    <dt>Search the Reading log</dt><dd><kbd>Cmd/Ctrl + K</kbd></dd>
                    <dt>Reading books / charts</dt><dd><kbd>b</kbd> / <kbd>c</kbd></dd>
                    <dt>Exploration log / trips / destinations / charts</dt><dd><kbd>l</kbd> / <kbd>t</kbd> / <kbd>d</kbd> / <kbd>c</kbd></dd>
                    <dt>Close this help</dt><dd><kbd>Esc</kbd></dd>
                </dl>
                <p>For sequences like <kbd>g</kbd> <kbd>h</kbd>, press one key at a time.</p>`;
            document.body.append(shortcutDialog);
        }
        shortcutDialog.showModal();
    }

    function canScroll(region, direction) {
        const maxTop = region.scrollHeight - region.clientHeight;
        if (maxTop <= 1) return false;
        if (!direction || scrollMotion?.region === region) return true;
        return direction > 0 ? region.scrollTop < maxTop - 1 : region.scrollTop > 1;
    }

    function scrollRegionFor(target, direction) {
        for (let region = target; region && region !== document.body; region = region.parentElement) {
            if (canScroll(region, direction) && /^(auto|scroll)$/.test(getComputedStyle(region).overflowY)) return region;
        }
        if (pageScrollRegion && canScroll(pageScrollRegion, direction)) return pageScrollRegion;
        return document.scrollingElement;
    }

    function cancelScroll() {
        if (!scrollMotion) return;
        cancelAnimationFrame(scrollMotion.frame);
        scrollMotion = null;
    }

    function animateScroll(now) {
        const { region, lastFrame } = scrollMotion;
        if (!region.isConnected) {
            scrollMotion = null;
            return;
        }

        const top = Math.min(scrollMotion.top, region.scrollHeight - region.clientHeight);
        const remaining = top - region.scrollTop;
        if (Math.abs(remaining) <= 1 || reducedMotion.matches) {
            region.scrollTo({ top, behavior: "instant" });
            scrollMotion = null;
            return;
        }

        const easing = 1 - Math.exp(-Math.max(0, now - lastFrame) / 55);
        const step = Math.sign(remaining) * Math.max(1, Math.round(Math.abs(remaining) * easing));
        region.scrollTo({ top: region.scrollTop + step, behavior: "instant" });
        scrollMotion.lastFrame = now;
        scrollMotion.frame = requestAnimationFrame(animateScroll);
    }

    function scrollByKey(region, distance) {
        const currentTop = scrollMotion?.region === region ? scrollMotion.top : region.scrollTop;
        const top = Math.max(0, Math.min(region.scrollHeight - region.clientHeight, currentTop + distance));
        if (reducedMotion.matches) {
            cancelScroll();
            region.scrollTo({ top, behavior: "instant" });
        } else if (scrollMotion?.region === region) {
            scrollMotion.top = top;
        } else if (top !== region.scrollTop) {
            cancelScroll();
            scrollMotion = { region, top, lastFrame: performance.now(), frame: requestAnimationFrame(animateScroll) };
        }
    }

    for (const event of ["wheel", "touchstart", "pointerdown", "focusin"]) {
        document.addEventListener(event, () => {
            cancelScroll();
            lastG = -Infinity;
        }, { passive: true });
    }

    document.addEventListener("keydown", event => {
        const key = event.key.toLowerCase();
        const isLowerG = event.key === "g" && !event.shiftKey;
        const previousG = lastG;
        lastG = -Infinity;
        if (event.defaultPrevented || event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return;

        const target = event.target;
        if (!(target instanceof Element) || target.isContentEditable ||
            target.closest("input, textarea, select, [role='textbox'], [role='combobox'], dialog[open]")) return;

        const followsG = event.timeStamp - previousG <= 700;
        if (followsG && !event.shiftKey && !event.repeat && pages.has(key)) {
            event.preventDefault();
            cancelScroll();
            const { url } = pages.get(key);
            const pageLocation = isEmbeddedMap ? window.parent.location : location;
            if (pageLocation.href !== url.href) pageLocation.assign(url);
            return;
        }

        if (key === "g") {
            if (event.repeat) {
                lastG = previousG;
                return;
            }
            if (isLowerG && !followsG) {
                lastG = event.timeStamp;
                return;
            }

            event.preventDefault();
            cancelScroll();
            const region = scrollRegionFor(target);
            region.scrollTo({ top: isLowerG ? 0 : region.scrollHeight, behavior: "instant" });
            return;
        }
        if (key === "j" || key === "k") {
            if (event.shiftKey) return;
            event.preventDefault();
            const direction = key === "j" ? 1 : -1;
            scrollByKey(scrollRegionFor(target, direction), direction * scrollStep);
            return;
        }

        cancelScroll();
        if (event.repeat) return;
        if (key === "?") {
            event.preventDefault();
            showShortcuts();
            return;
        }

        const control = controls.get(key);
        if (control && !control.disabled && control.getClientRects().length && !event.shiftKey) {
            event.preventDefault();
            control.focus();
            if (!(control instanceof HTMLInputElement)) control.click();
        }
    });
})();
