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

import {defineStore} from "pinia";
import {computed, watch} from "vue";
import {usePreferredDark, useStorage} from "@vueuse/core";
import hljsLight from "highlight.js/styles/github.css?inline";
import hljsDark from "highlight.js/styles/github-dark.css?inline";

/** the user's choice; "auto" follows the operating system */
export type ThemeMode = "light" | "dark" | "auto";
/** the theme actually shown */
export type Theme = "light" | "dark";

export const THEME_MODES: ThemeMode[] = ["light", "dark", "auto"];
/** localStorage key; index.html reads it too, to set the theme before the bundle loads */
export const THEME_STORAGE_KEY = "orangejudge.theme";

/**
 * Pinia store for client-side preferences, kept in localStorage.
 */
export const usePreferencesStore = defineStore("preferences", () => {
    const theme = useStorage<ThemeMode>(THEME_STORAGE_KEY, "auto");
    const prefersDark = usePreferredDark();
    const effectiveTheme = computed<Theme>(() => {
        const mode = THEME_MODES.includes(theme.value) ? theme.value : "auto";
        if (mode === "auto") return prefersDark.value ? "dark" : "light";
        return mode;
    });
    return {theme, effectiveTheme};
});

let hljsStyle: HTMLStyleElement | null = null;

function applyTheme(theme: Theme) {
    document.documentElement.setAttribute("data-bs-theme", theme);
    if (!hljsStyle) {
        hljsStyle = document.createElement("style");
        hljsStyle.id = "hljs-theme";
        document.head.appendChild(hljsStyle);
    }
    hljsStyle.textContent = theme === "dark" ? hljsDark : hljsLight;
}

/**
 * Keeps the page (Bootstrap's data-bs-theme and the highlight.js stylesheet) in step with the theme preference.
 * Call once, after pinia is installed.
 */
export function installTheme() {
    const store = usePreferencesStore();
    watch(() => store.effectiveTheme, applyTheme, {immediate: true});
}
