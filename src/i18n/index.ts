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

import {createI18n} from "vue-i18n";
import zhTW from "@/locales/zh-TW";
import en from "@/locales/en";

/** zh-TW is the source locale: every other locale must have the same keys */
export type MessageSchema = typeof zhTW;

export const LOCALES = ["zh-TW", "en"] as const;
export type Locale = typeof LOCALES[number];

/** each locale's name, written in that language (shown in the language picker) */
export const LOCALE_NAMES: Record<Locale, string> = {
    "zh-TW": "繁體中文",
    "en": "English",
};

export const i18n = createI18n<[MessageSchema], Locale, false>({
    legacy: false,
    locale: "zh-TW",
    fallbackLocale: "zh-TW",
    messages: {
        "zh-TW": zhTW,
        "en": en,
    },
});

/** translate outside components (stores, router, utils); components use useI18n() or $t */
export const t = i18n.global.t;

/** the current locale, e.g. for toLocaleString */
export function currentLocale(): Locale {
    return i18n.global.locale.value;
}
