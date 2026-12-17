<!--
  - OrangeJudge, a competitive programming platform
  -
  - Copyright (C) 2024-2026 LittleOrange666 (orangeminecraft123@gmail.com)
  -
  - This program is free software: you can redistribute it and/or modify
  - it under the terms of the GNU Affero General Public License as published
  - by the Free Software Foundation, either version 3 of the License, or
  - (at your option) any later version.
  -
  - This program is distributed in the hope that it will be useful,
  - but WITHOUT ANY WARRANTY; without even the implied warranty of
  - MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
  - GNU Affero General Public License for more details.
  -->

<template>
    <div class="mt-3">
        <p class="text-body-secondary">{{ $t("preferences.storedLocally") }}</p>
        <div class="mb-3">
            <div class="form-label">{{ $t("preferences.language") }}</div>
            <div class="btn-group" role="group" :aria-label="$t('preferences.language')">
                <template v-for="option in localeOptions" :key="option.value">
                    <input type="radio" class="btn-check" name="locale" :id="`locale-${option.value}`"
                           :value="option.value" v-model="preferences.locale" autocomplete="off">
                    <label class="btn btn-outline-primary" :for="`locale-${option.value}`">{{ option.label }}</label>
                </template>
            </div>
            <div class="form-text" v-if="preferences.locale === 'auto'">
                {{ $t("preferences.browserLanguage", {name: LOCALE_NAMES[preferences.effectiveLocale]}) }}
            </div>
        </div>
        <div class="mb-3">
            <div class="form-label">{{ $t("preferences.style") }}</div>
            <div class="btn-group" role="group" :aria-label="$t('preferences.style')">
                <template v-for="option in styleOptions" :key="option.value">
                    <input type="radio" class="btn-check" name="style" :id="`style-${option.value}`"
                           :value="option.value" v-model="preferences.style" autocomplete="off">
                    <label class="btn btn-outline-primary" :for="`style-${option.value}`">{{ option.label }}</label>
                </template>
            </div>
            <div class="form-text" v-if="preferences.effectiveStyle === 'ba'">{{ $t("preferences.styleBaHelp") }}</div>
        </div>
        <div class="mb-3">
            <div class="form-label">{{ $t("preferences.theme") }}</div>
            <div class="btn-group" role="group" :aria-label="$t('preferences.theme')">
                <template v-for="option in themeOptions" :key="option.value">
                    <input type="radio" class="btn-check" name="theme" :id="`theme-${option.value}`"
                           :disabled="preferences.effectiveStyle === 'ba'"
                           :value="option.value" v-model="preferences.theme" autocomplete="off">
                    <label class="btn btn-outline-primary" :for="`theme-${option.value}`">{{ option.label }}</label>
                </template>
            </div>
            <div class="form-text" v-if="preferences.effectiveStyle === 'ba'">{{ $t("preferences.themeLockedByStyle") }}</div>
            <div class="form-text" v-else-if="preferences.theme === 'auto'">
                {{ preferences.effectiveTheme === "dark" ? $t("preferences.systemDark") : $t("preferences.systemLight") }}
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import {computed} from "vue";
import {type LocaleMode, type ThemeMode, type UiStyle, usePreferencesStore} from "@/stores/preferences";
import {LOCALE_NAMES, LOCALES, t} from "@/i18n";

const preferences = usePreferencesStore();
const styleOptions = computed<{ value: UiStyle, label: string }[]>(() => [
    {value: "default", label: t("preferences.styleDefault")},
    {value: "ba", label: t("preferences.styleBa")},
]);
const themeOptions = computed<{ value: ThemeMode, label: string }[]>(() => [
    {value: "light", label: t("preferences.themeLight")},
    {value: "dark", label: t("preferences.themeDark")},
    {value: "auto", label: t("preferences.themeAuto")},
]);
// language names stay in their own language, so a user who picked the wrong one can still find theirs
const localeOptions = computed<{ value: LocaleMode, label: string }[]>(() => [
    ...LOCALES.map(locale => ({value: locale, label: LOCALE_NAMES[locale]})),
    {value: "auto", label: t("preferences.languageAuto")},
]);
</script>
