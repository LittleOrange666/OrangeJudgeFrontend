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

import DOMPurify from "dompurify";

// The backend (modules/createhtml.py, python-markdown + mdx_math) emits TeX as
// <script type="math/tex"> / <script type="math/tex; mode=display">, which the
// MathJax config in index.html converts. DOMPurify drops every <script>, and it
// would also drop one whose raw text looks like markup (e.g. "a<b"), so math
// scripts are swapped for an inert placeholder element before sanitizing and
// rebuilt afterwards, with only their text content carried over.
const MATH_SCRIPT_TYPE = /^math\/tex(\s*;\s*mode=display)?$/i;
const MATH_PLACEHOLDER = "oj-math-tex";
const DISPLAY_ATTR = "data-display";

const purifier = DOMPurify(window);

purifier.addHook("afterSanitizeAttributes", node => {
    // The backend sets target="_blank" on external links; keep it, but never
    // let the opened page reach back through window.opener.
    if (node.tagName === "A" && node.hasAttribute("target")) {
        node.setAttribute("target", "_blank");
        node.setAttribute("rel", "noopener noreferrer");
    }
});

function mathScriptsToPlaceholders(html: string): string {
    // DOMParser documents are inert: no scripts run and no images load.
    const doc = new DOMParser().parseFromString(html, "text/html");
    doc.querySelectorAll("script").forEach(script => {
        const match = MATH_SCRIPT_TYPE.exec(script.type.trim());
        if (!match) {
            script.remove();
            return;
        }
        const placeholder = doc.createElement(MATH_PLACEHOLDER);
        placeholder.setAttribute(DISPLAY_ATTR, match[1] ? "1" : "0");
        placeholder.textContent = script.textContent;
        script.replaceWith(placeholder);
    });
    return doc.body.innerHTML;
}

function placeholdersToMathScripts(root: Element): void {
    root.querySelectorAll(MATH_PLACEHOLDER).forEach(placeholder => {
        const script = root.ownerDocument.createElement("script");
        script.type = placeholder.getAttribute(DISPLAY_ATTR) === "1" ? "math/tex; mode=display" : "math/tex";
        script.textContent = placeholder.textContent;
        placeholder.replaceWith(script);
    });
}

/** Sanitize problem statement HTML from the backend before it goes into v-html. */
export function sanitizeStatement(html: string | null | undefined): string {
    if (!html) {
        return "";
    }
    const body = purifier.sanitize(mathScriptsToPlaceholders(html), {
        ADD_TAGS: [MATH_PLACEHOLDER],
        ADD_ATTR: ["target"],
        FORBID_TAGS: ["style"],
        RETURN_DOM: true,
    });
    placeholdersToMathScripts(body);
    return body.innerHTML;
}
