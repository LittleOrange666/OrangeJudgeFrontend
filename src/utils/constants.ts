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

import {i18n, t} from "@/i18n";

/**
 * Result codes that submissions can be filtered by; each one's display name is the i18n key verdict.<code>.
 */
const filter_result_codes = ["OK", "WA", "PE", "TLE", "MLE", "RE", "CE", "FAIL", "PARTIAL", "PENDING", "JE", "RF"];

/**
 * The result codes that submissions can be filtered by, each with its display name in the current language.
 * @returns [code, display name] pairs
 */
export const can_filter_results = (): [string, string][] =>
    filter_result_codes.map(code => [code, t(`verdict.${code}`)]);

/**
 * The default programming language used in the system.
 */
export const default_lang = "C++17";

/**
 * Maps result codes to their corresponding CSS class names for styling purposes.
 */
const result_css_class_table: { [key: string]: string } = {
    "OK": "table-success", // Passed
    "WA": "table-danger", // Wrong Answer
    "MLE": "table-warning", // Memory Limit Exceeded
    "TLE": "table-info", // Time Limit Exceeded
};

/**
 * Retrieves the CSS class name for a given result code.
 * If the result code is not found in the mapping, a default class is returned.
 *
 * @param {string} result - The result code to look up.
 * @returns {string} The corresponding CSS class name.
 */
export const result_css_class = (result: string) => {
    if (result in result_css_class_table) return result_css_class_table[result];
    else return "table-secondary"; // Default CSS class
};

/**
 * The default number of items displayed per page.
 */
export const default_page_size = "12";

/**
 * The display name of a contest status (practice, waiting, running...) in the current language.
 * @param status the status from the API
 * @returns the display name, or "???" for an unknown status
 */
export const contest_status_text = (status: string): string => {
    const key = `contestStatus.${status}`;
    return i18n.global.te(key) ? t(key) : "???";
};