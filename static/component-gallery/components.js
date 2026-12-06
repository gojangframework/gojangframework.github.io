
(() => {
    document.querySelectorAll(".gj-avatar img").forEach((image) => {
        if (image.complete && image.naturalWidth === 0) image.hidden = true;
    });
    document.addEventListener("error", (event) => {
        if (event.target instanceof HTMLImageElement && event.target.matches(".gj-avatar img")) {
            event.target.hidden = true;
        }
    }, true);
})();

;

(() => {
    document.addEventListener("click", (event) => {
        if (!(event.target instanceof Element)) return;
        const link = event.target.closest(".gj-drawer a");
        if (link) link.closest("dialog").close();
    });
})();

;

(() => {
    document.addEventListener("click", (event) => {
        if (!(event.target instanceof Element)) return;
        document.querySelectorAll(".gj-dropdown[open]").forEach((dropdown) => {
            if (!dropdown.contains(event.target) || event.target.closest(".gj-dropdown a")) dropdown.open = false;
        });
    });
    document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape" || !(event.target instanceof Element)) return;
        const dropdown = event.target.closest(".gj-dropdown[open]");
        if (!dropdown) return;
        dropdown.open = false;
        dropdown.querySelector("summary").focus();
        event.stopPropagation();
        event.preventDefault();
    });
})();

;

(() => {
    const openers = new WeakMap();
    const observed = new WeakSet();
    const versions = new WeakMap();
    const requests = new WeakMap();
    const version = (target) => versions.get(target) || 0;
    const invalidate = (target) => versions.set(target, version(target) + 1);

    function restoreFocus(dialog) {
        const opener = openers.get(dialog);
        const original = opener?.isConnected ? opener : document.getElementById(opener?.id || "");
        const fallback = document.getElementById(dialog.dataset.gojangFocusFallback || "");
        (original || fallback)?.focus();
        openers.delete(dialog);
    }

    function closeDialog(dialog) {
        const remote = dialog.querySelector("[data-gojang-overlay-remote]");
        if (remote) {
            if (remote.dataset.gojangEditor && typeof window.gojangCloseEditor === "function") {
                window.gojangCloseEditor(remote.id);
            } else {
                invalidate(remote);
                remote.replaceChildren();
            }
        }
        dialog.close();
    }

    function initDialogs() {
        document.querySelectorAll("dialog[data-gojang-overlay]").forEach((dialog) => {
            if (observed.has(dialog)) return;
            observed.add(dialog);
            dialog.addEventListener("close", () => {
                restoreFocus(dialog);
                const errorBox = dialog.querySelector("[data-gojang-dialog-errors]");
                if (errorBox) {
                    errorBox.textContent = "";
                    errorBox.hidden = true;
                }
            });
            dialog.addEventListener("cancel", (event) => {
                if (event.defaultPrevented) return;
                event.preventDefault();
                closeDialog(dialog);
            });

            const remote = dialog.querySelector("[data-gojang-overlay-remote]");
            if (!remote) return;
            const sync = () => {
                if (!dialog.isConnected) return;
                if (!remote.firstElementChild) {
                    if (dialog.open) dialog.close();
                    return;
                }
                const title = remote.querySelector(".gj-dialog-header h2[id]");
                if (title) dialog.setAttribute("aria-labelledby", title.id);
                if (!dialog.open) dialog.showModal();
                const focused = remote.querySelector('[aria-invalid="true"]') ||
                    remote.querySelector('[data-gojang-initial-focus], input:not([type="hidden"], :disabled), textarea:not(:disabled), select:not(:disabled)');
                focused?.focus();
            };
            new MutationObserver(sync).observe(remote, {childList: true});
            sync();
        });
    }
    initDialogs();
    document.addEventListener("htmx:after:settle", initDialogs);
    document.addEventListener("gojang:components:ready", initDialogs);
    const errorRegion = document.getElementById("request-errors");
    if (errorRegion) {
        new MutationObserver(() => {
            const message = errorRegion.textContent.trim();
            document.querySelectorAll("dialog[open] [data-gojang-dialog-errors]").forEach((box) => {
                box.hidden = !message;
                box.textContent = message;
            });
        }).observe(errorRegion, {childList: true, characterData: true, subtree: true});
    }
    document.addEventListener("htmx:config:request", (event) => {
        const {ctx} = event.detail;
        const opening = ctx.request.method === "GET" && ctx.target instanceof Element &&
            ctx.target.matches("[data-gojang-overlay-remote]");
        const remote = opening ? ctx.target : ctx.sourceElement.closest("[data-gojang-overlay-remote]");
        const dialog = remote?.closest("dialog[data-gojang-overlay]");
        if (!dialog) return;
        if (opening) openers.set(dialog, ctx.sourceElement);
        // The existing Gojang editor owns request ordering for the posts pilot.
        if (remote.dataset.gojangEditor) return;
        if (opening) invalidate(remote);
        requests.set(ctx, {remote, version: version(remote)});
    });
    document.addEventListener("htmx:before:swap", (event) => {
        const {ctx, tasks} = event.detail;
        const owner = requests.get(ctx);
        if (!owner || owner.version === version(owner.remote)) return;
        for (let index = tasks.length - 1; index >= 0; index--) {
            if (tasks[index].target === owner.remote) tasks.splice(index, 1);
        }
    });
    document.addEventListener("click", (event) => {
        if (!(event.target instanceof Element)) return;
        const opener = event.target.closest("[data-gojang-open]");
        if (opener) {
            const dialog = document.getElementById(opener.dataset.gojangOpen);
            if (dialog instanceof HTMLDialogElement && !dialog.open) {
                openers.set(dialog, opener);
                dialog.showModal();
            }
            return;
        }
        const closer = event.target.closest("[data-gojang-close]");
        const dialog = closer?.closest("dialog[data-gojang-overlay]");
        if (dialog) closeDialog(dialog);
    });
})();

;
(() => {
    function panelFor(tab) {
        const panel = document.getElementById(tab.hash.slice(1));
        const widget = tab.closest("[data-gojang-tabs]");
        return panel && panel.closest("[data-gojang-tabs]") === widget ? panel : null;
    }

    function tabsFor(list) {
        return [...list.querySelectorAll("[data-gojang-tab]")].filter((tab) => panelFor(tab));
    }

    function activate(tabs, active) {
        for (const tab of tabs) {
            const selected = tab === active;
            tab.setAttribute("aria-selected", String(selected));
            tab.tabIndex = selected ? 0 : -1;
            panelFor(tab).hidden = !selected;
        }
    }

    function initializeTabs() {
        document.querySelectorAll("[data-gojang-tabs] [data-gojang-tablist]").forEach((list) => {
            const tabs = tabsFor(list);
            if (!tabs.length) return;
            list.setAttribute("role", "tablist");
            for (const tab of tabs) {
                const panel = panelFor(tab);
                tab.setAttribute("role", "tab");
                tab.setAttribute("aria-controls", panel.id);
                panel.setAttribute("role", "tabpanel");
                panel.setAttribute("aria-labelledby", tab.id);
                panel.tabIndex = 0;
            }
            const selected = tabs.find((tab) => tab.getAttribute("aria-selected") === "true");
            const deepLink = tabs.find((tab) => tab.hash === location.hash);
            activate(tabs, selected || deepLink || tabs[0]);
        });
    }

    function eventTab(event) {
        return event.target instanceof Element && event.target.closest("[data-gojang-tab][role=tab]");
    }

    document.addEventListener("click", (event) => {
        const tab = eventTab(event);
        if (!tab) return;
        event.preventDefault();
        activate(tabsFor(tab.closest("[data-gojang-tablist]")), tab);
    });

    document.addEventListener("keydown", (event) => {
        const tab = eventTab(event);
        if (!tab) return;
        const tabs = tabsFor(tab.closest("[data-gojang-tablist]"));
        const index = tabs.indexOf(tab);
        if (index < 0) return;
        if (event.key === " ") {
            event.preventDefault();
            activate(tabs, tab);
            return;
        }
        const moves = {ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: tabs.length - 1};
        if (!Object.hasOwn(moves, event.key)) return;
        event.preventDefault();
        tabs[(moves[event.key] + tabs.length) % tabs.length].focus();
    });

    initializeTabs();
    document.addEventListener("htmx:after:settle", initializeTabs);
    document.addEventListener("gojang:components:ready", initializeTabs);
})();

;

(() => {
    document.addEventListener("click", (event) => {
        if (!(event.target instanceof Element)) return;
        event.target.closest("[data-gojang-dismiss-toast]")?.closest(".gj-toast")?.remove();
    });
})();

;

(() => {
    const tooltipFor = (target) => target instanceof Element && target.closest(".gj-tooltip");
    document.addEventListener("keydown", (event) => {
        const tooltip = tooltipFor(event.target);
        if (event.key !== "Escape" || !tooltip || tooltip.hasAttribute("data-gojang-dismissed")) return;
        tooltip.setAttribute("data-gojang-dismissed", "");
        event.preventDefault();
    });
    for (const name of ["focusout", "pointerout"]) {
        document.addEventListener(name, (event) => {
            const tooltip = tooltipFor(event.target);
            if (tooltip && (!event.relatedTarget || !tooltip.contains(event.relatedTarget))) {
                tooltip.removeAttribute("data-gojang-dismissed");
            }
        });
    }
})();

;
