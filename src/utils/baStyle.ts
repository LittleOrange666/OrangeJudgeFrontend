/*
 * OrangeJudge, a competitive programming platform
 *
 * Copyright (C) 2024-2026 LittleOrange666 (orangeminecraft123@gmail.com)
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published
 * by the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU Affero General Public License for more details.
 */

import {watch} from "vue";
import {usePreferencesStore, type UiStyle} from "@/stores/preferences";
import type {BAEffects} from "@/vendor/ba-effects-upstream";

/** the class on <html> that switches on src/styles/ba-theme.css; the click effect adapter also looks for it */
export const BA_THEME_CLASS = "ba-theme";

let effects: BAEffects | null = null;
let generation = 0;

async function applyStyle(style: UiStyle) {
    const ticket = ++generation;
    document.documentElement.classList.toggle(BA_THEME_CLASS, style === "ba");
    if (style === "ba") {
        if (effects) return;
        // the click effect engine is about 1 MB, so it is loaded only when the BA style is on
        const {install} = await import("@/vendor/ba-effects-upstream");
        if (ticket !== generation) return;
        effects = install({root: document});
    } else if (effects) {
        effects.destroy();
        effects = null;
    }
}

/**
 * Keeps the page (the ba-theme class and the BA click effect) in step with the style preference.
 * Call once, after pinia is installed.
 */
export function installStyle() {
    const store = usePreferencesStore();
    watch(() => store.effectiveStyle, (style) => {
        applyStyle(style).catch(error => console.error("BA style setup failed", error));
    }, {immediate: true});
}
