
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
    function init() {
        document.querySelectorAll("[data-gojang-carousel]").forEach((root) => {
            const slides = Array.from(root.querySelector("[data-carousel-slides]").children);
            const controls = root.querySelector("[data-carousel-controls]");
            if (!controls?.hidden || slides.length < 2) return;
            let index = 0;
            function render() {
                slides.forEach((slide, current) => { slide.hidden = current !== index; });
            }
            controls.addEventListener("click", (event) => {
                const button = event.target.closest("[data-carousel-step]");
                if (!button) return;
                index = (index + Number(button.dataset.carouselStep) + slides.length) % slides.length;
                render();
            });
            render();
            controls.hidden = false;
        });
    }
    document.addEventListener("htmx:after:settle", init);
    document.addEventListener("gojang:components:ready", init);
    init();
})();

;
(() => {
    function enhance(root) {
        const select = root.querySelector("select");
        if (select.hidden || select.disabled) return;

        const picker = document.createElement("div");
        picker.className = "gj-combobox-picker";
        const input = document.createElement("input");
        input.className = "gj-control";
        input.id = select.id;
        input.type = "text";
        input.autocomplete = "off";
        input.autofocus = select.autofocus;
        input.required = select.required;
        input.placeholder = select.options[0].text;
        input.setAttribute("role", "combobox");
        input.setAttribute("aria-autocomplete", "list");
        const list = document.createElement("ul");
        list.id = input.id + "-options";
        list.className = "gj-combobox-results";
        list.setAttribute("role", "listbox");
        for (const name of ["aria-describedby", "aria-invalid"]) {
            if (select.hasAttribute(name)) input.setAttribute(name, select.getAttribute(name));
        }
        input.setAttribute("aria-controls", list.id);
        const label = root.querySelector("label");
        if (label) {
            label.id = input.id + "-label";
            list.setAttribute("aria-labelledby", label.id);
        }
        const status = document.createElement("small");
        status.className = "gj-field-help";
        status.setAttribute("role", "status");
        status.hidden = true;

        const options = Array.from(select.options).slice(1).filter((option) => !option.disabled);
        let matches = [];
        let active = -1;

        function close() {
            input.setAttribute("aria-expanded", "false");
            input.removeAttribute("aria-activedescendant");
            list.hidden = true;
            status.hidden = true;
            status.textContent = "";
            active = -1;
        }

        function sync() {
            input.value = select.value ? select.selectedOptions[0].text : "";
            input.setCustomValidity("");
            close();
        }

        function focusOption(index) {
            list.children[active]?.removeAttribute("data-active");
            active = index;
            const option = list.children[index];
            option.setAttribute("data-active", "");
            input.setAttribute("aria-activedescendant", option.id);
            option.scrollIntoView({ block: "nearest" });
        }

        function show(query) {
            close();
            matches = options.filter((option) => option.text.toLocaleLowerCase().includes(query.toLocaleLowerCase()));
            list.replaceChildren(...matches.map((option, index) => {
                const row = document.createElement("li");
                row.id = list.id + "-" + index;
                row.dataset.index = index;
                row.setAttribute("role", "option");
                row.setAttribute("aria-selected", String(option.selected));
                row.textContent = option.text;
                return row;
            }));
            if (matches.length) {
                list.hidden = false;
                input.setAttribute("aria-expanded", "true");
            } else {
                status.hidden = false;
                status.textContent = root.dataset.noResults;
            }
        }

        function choose(option) {
            if (select.selectedIndex !== option.index) {
                select.selectedIndex = option.index;
                select.dispatchEvent(new Event("change", { bubbles: true }));
            } else {
                sync();
            }
        }

        select.removeAttribute("id");
        select.required = false;
        select.autofocus = false;
        select.hidden = true;
        picker.append(input, list, status);
        select.after(picker);
        sync();

        select.addEventListener("change", sync);
        root.addEventListener("gojang:combobox:reset", sync);
        input.addEventListener("click", () => { if (list.hidden) show(""); });
        input.addEventListener("input", () => show(input.value));
        input.addEventListener("blur", () => {
            if (!input.value && !input.required && select.value) choose(select.options[0]);
            else sync();
        });
        input.addEventListener("keydown", (event) => {
            if (event.isComposing) return;
            if (event.key === "Escape" && (!list.hidden || !status.hidden)) {
                event.preventDefault();
                event.stopPropagation();
                sync();
            }
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault();
                if (list.hidden) show(input.value === select.selectedOptions[0]?.text ? "" : input.value);
                if (!matches.length) return;
                const last = matches.length - 1;
                focusOption(event.key === "ArrowDown" ? (active === last ? 0 : active + 1) : (active <= 0 ? last : active - 1));
            }
            if (event.key === "Enter" && (!list.hidden || !status.hidden)) {
                event.preventDefault();
                if (matches.length) choose(matches[Math.max(0, active)]);
                else if (!input.value && !input.required) choose(select.options[0]);
            }
        });
        list.addEventListener("mousedown", (event) => {
            if (event.target.closest("[role=option]")) event.preventDefault();
        });
        list.addEventListener("click", (event) => {
            const row = event.target.closest("[role=option]");
            if (row) choose(matches[Number(row.dataset.index)]);
        });

        input.addEventListener("input", () => {
            const selected = select.value ? select.selectedOptions[0].text : "";
            input.setCustomValidity(input.value === selected ? "" : root.dataset.selectionRequired);
        });
    }

    function init() {
        document.querySelectorAll("[data-gojang-combobox]").forEach(enhance);
    }

    document.addEventListener("reset", (event) => setTimeout(() => {
        for (const field of event.target.elements) {
            if (field.matches("select")) field.closest("[data-gojang-combobox]")?.dispatchEvent(new Event("gojang:combobox:reset"));
        }
    }));
    document.addEventListener("htmx:after:settle", init);
    document.addEventListener("gojang:components:ready", init);
    init();
})();

;
(() => {
    function visibleLinks(dialog) {
        return Array.from(dialog.querySelectorAll(".gj-command-links li:not([hidden]) a"));
    }

    document.addEventListener("input", (event) => {
        const input = event.target;
        if (!input.matches("[data-command-search]")) return;
        const dialog = input.closest("dialog");
        const query = input.value.trim().toLocaleLowerCase();
        dialog.querySelectorAll(".gj-command-links li").forEach((item) => {
            item.hidden = !item.textContent.toLocaleLowerCase().includes(query);
        });
        dialog.querySelector("[data-command-empty]").hidden = visibleLinks(dialog).length > 0;
    });
    document.addEventListener("click", (event) => {
        const link = event.target.closest(".gj-command-links a");
        if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        link.closest("dialog").close();
    });
    document.addEventListener("keydown", (event) => {
        if (event.defaultPrevented || event.isComposing) return;
        if ((event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === "k") {
            const trigger = document.querySelector("[data-gojang-command-shortcut]");
            if (trigger?.getClientRects().length && !document.querySelector("dialog[open]")) {
                event.preventDefault();
                trigger.click();
            }
        }

        const dialog = event.target.closest(".gj-command-palette[open]");
        if (!dialog) return;
        const input = dialog.querySelector("[data-command-search]");
        const links = visibleLinks(dialog);
        const index = links.indexOf(event.target);
        if (event.key === "ArrowDown" && links.length) {
            event.preventDefault();
            (links[index + 1] || input).focus();
        }
        if (event.key === "ArrowUp" && links.length) {
            event.preventDefault();
            (index === -1 ? links.at(-1) : links[index - 1] || input).focus();
        }
        if (event.key === "Enter" && event.target === input && links.length) {
            event.preventDefault();
            links[0].click();
        }
    });
})();

;
(() => {
    function init() {
        if (navigator.clipboard?.writeText) {
            document.querySelectorAll("[data-gojang-copy][hidden]").forEach((button) => { button.hidden = false; });
        }
    }
    document.addEventListener("click", async (event) => {
        const button = event.target.closest("[data-gojang-copy]");
        if (!button) return;
        const root = button.closest(".gj-copy-button");
        const status = root.querySelector("[role=status]");
        status.textContent = "";
        try {
            await navigator.clipboard.writeText(button.dataset.gojangCopy);
            status.textContent = root.dataset.success;
        } catch {
            status.textContent = root.dataset.failure;
        }
    });
    document.addEventListener("htmx:after:settle", init);
    document.addEventListener("gojang:components:ready", init);
    init();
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
    function droppedFiles(event) {
        return event.dataTransfer?.types.includes("Files");
    }

    function zoneFor(event) {
        const zone = event.target.closest(".gj-dropzone");
        const input = zone?.querySelector("input[type=file]");
        return input && !input.matches(":disabled") ? zone : null;
    }

    document.addEventListener("dragover", (event) => {
        const zone = zoneFor(event);
        if (!zone || !droppedFiles(event)) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = "copy";
        zone.setAttribute("data-dragging", "");
    });

    document.addEventListener("dragleave", (event) => {
        const zone = event.target.closest(".gj-dropzone");
        if (zone && !zone.contains(event.relatedTarget)) zone.removeAttribute("data-dragging");
    });

    document.addEventListener("drop", (event) => {
        const zone = zoneFor(event);
        if (!zone || !droppedFiles(event)) return;
        event.preventDefault();
        zone.removeAttribute("data-dragging");
        const input = zone.querySelector("input[type=file]");
        const files = new DataTransfer();
        const accepted = input.accept.toLowerCase().split(",").map((type) => type.trim()).filter(Boolean);
        for (const file of event.dataTransfer.files) {
            const mime = file.type.toLowerCase();
            const filename = file.name.toLowerCase();
            if (accepted.length && !accepted.some((type) => {
                if (type.startsWith(".")) return filename.endsWith(type);
                if (type.endsWith("/*")) return mime.startsWith(type.slice(0, -1));
                return mime === type;
            })) continue;
            files.items.add(file);
            if (!input.multiple) break;
        }
        if (!files.files.length) return;
        input.files = files.files;
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.dispatchEvent(new Event("change", { bubbles: true }));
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
    function update(input) {
        input.closest(".gj-range").querySelector("output").value = input.value;
    }
    function init() {
        document.querySelectorAll(".gj-range input").forEach(update);
    }
    document.addEventListener("input", (event) => {
        if (event.target.matches(".gj-range input")) update(event.target);
    });
    document.addEventListener("reset", (event) => {
        setTimeout(() => Array.from(event.target.elements)
            .filter((input) => input.matches(".gj-range input")).forEach(update));
    });
    document.addEventListener("htmx:after:settle", init);
    document.addEventListener("gojang:components:ready", init);
    init();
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
    const split = (value) => [...new Set(value.split(/\r?\n/).map((part) => part.trim()).filter(Boolean))];

    function enhance(root) {
        const textarea = root.querySelector("textarea");
        if (textarea.hidden || textarea.disabled) return;

        const input = document.createElement("input");
        input.type = "text";
        input.id = textarea.id;
        input.className = "gj-control";
        input.placeholder = textarea.placeholder;
        input.autofocus = textarea.autofocus;
        for (const name of ["aria-describedby", "aria-invalid"]) {
            if (textarea.hasAttribute(name)) input.setAttribute(name, textarea.getAttribute(name));
        }

        const list = document.createElement("ul");
        list.className = "gj-tag-list";
        const editor = document.createElement("div");
        editor.className = "gj-tag-editor";
        const add = document.createElement("button");
        add.type = "button";
        add.className = "gj-button gj-button--secondary";
        add.textContent = root.dataset.addLabel;

        const required = textarea.required;
        const maxLength = textarea.maxLength;
        let tags = split(textarea.value);

        function sync() {
            const draft = input.value.trim();
            textarea.value = [...new Set([...tags, draft].filter(Boolean))].join("\n");
            input.required = required && !tags.length;
            if (maxLength >= 0) input.maxLength = Math.max(0, maxLength - tags.join("\n").length - (tags.length ? 1 : 0));
        }

        function render() {
            list.replaceChildren(...tags.map((tag, index) => {
                const item = document.createElement("li");
                const remove = document.createElement("button");
                remove.type = "button";
                remove.textContent = tag + " ×";
                remove.setAttribute("aria-label", root.dataset.removeLabel + " " + tag);
                remove.addEventListener("click", () => {
                    tags.splice(index, 1);
                    render();
                    input.focus();
                });
                item.append(remove);
                return item;
            }));
            sync();
        }

        function commit() {
            tags = split(textarea.value);
            input.value = "";
            render();
            input.focus();
        }

        textarea.removeAttribute("id");
        textarea.required = false;
        textarea.autofocus = false;
        textarea.hidden = true;
        editor.append(input, add);
        textarea.after(list, editor);
        render();
        input.addEventListener("input", sync);
        input.addEventListener("keydown", (event) => {
            if (event.key === "Enter" && !event.isComposing && input.value.trim()) {
                event.preventDefault();
                commit();
            }
        });
        add.addEventListener("click", commit);
        root.addEventListener("gojang:tags:reset", () => {
            tags = split(textarea.value);
            input.value = "";
            render();
        });
    }

    function init() {
        document.querySelectorAll("[data-gojang-tags]").forEach(enhance);
    }
    document.addEventListener("reset", (event) => setTimeout(() => {
        for (const field of event.target.elements) {
            if (field.matches("textarea")) field.closest("[data-gojang-tags]")?.dispatchEvent(new Event("gojang:tags:reset"));
        }
    }));
    document.addEventListener("htmx:after:settle", init);
    document.addEventListener("gojang:components:ready", init);
    init();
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
