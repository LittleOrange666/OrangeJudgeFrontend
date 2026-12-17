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

import {computed, type ComputedRef} from "vue";
import type {Extension} from "@codemirror/state";
import {oneDark} from "@codemirror/theme-one-dark";
import {usePreferencesStore} from "@/stores/preferences";

/**
 * CodeMirror extension for the current theme: one-dark in dark mode, the default look otherwise.
 */
export function useEditorTheme(): ComputedRef<Extension> {
    const preferences = usePreferencesStore();
    return computed(() => preferences.effectiveTheme === "dark" ? oneDark : []);
}
