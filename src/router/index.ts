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

import {createRouter, createWebHistory, RouteLocation} from 'vue-router'
import {Permission, useAuthStore} from "@/stores/auth";
import {show_modal} from "@/utils/modal";
import {routes} from "@/router/routes";
import {useClientStore} from "@/stores/clientState";
import {hasPermission} from "@/utils/accounts";
import {watch} from "vue";
import {i18n, t} from "@/i18n";

interface navItem {
    text: (to: RouteLocation) => string,
    link: (to: RouteLocation) => string
}

declare module 'vue-router' {
    // noinspection JSUnusedGlobalSymbols
    interface RouteMeta {
        /** i18n key of the page title, e.g. "route.home" */
        pageTitle: string
        redirectIfLoggedIn?: boolean
        requiresAuth?: boolean,
        navItems?: navItem[],
        requiredPermission?: Permission
    }
}

const router = createRouter({
    history: createWebHistory(),
    routes
});

/** Text shown in the page: a function is called again when the language changes. */
type Text = string | (() => string);

const textOf = (txt: Text) => typeof txt === "function" ? txt() : txt;

let currentTitle: Text = "";

function renderTitle() {
    const title = textOf(currentTitle);
    // empty until the first navigation sets it (the language is applied before that)
    if (title) document.title = `${title} | OrangeJudge`;
}

/** Sets the document title to a page name, e.g. () => t("route.problem") + " - " + name. */
export function setTitle(title: Text) {
    currentTitle = title;
    renderTitle();
}

/** Sets the document title from an i18n key (see RouteMeta.pageTitle). */
export function updateTitle(pageTitle?: string) {
    setTitle(() => t(pageTitle || 'route.notFound'));
}

/** the page-specific nav bar items and their text, kept to translate them again */
let navTexts: [HTMLAnchorElement, Text][] = [];

function addNavItem(txt: Text, a: HTMLAnchorElement) {
    const li = document.createElement("li");
    li.className = "nav-item temp-nav-item";
    a.textContent = textOf(txt);
    a.className = "nav-link active";
    li.appendChild(a);
    navTexts.push([a, txt]);
    // null before the app is mounted (direct page loads); main.ts calls applyNavItems() after mounting
    document.getElementById("navbarFirstBlock")?.appendChild(li);
}

export function addNavLink(txt: Text, link: string) {
    if (!textOf(txt) || !link) return;
    const a = document.createElement("a");
    a.href = link;
    addNavItem(txt, a);
}

export function addNavBtn(txt: Text, func: Function) {
    if (!textOf(txt) || !func) return;
    const a = document.createElement("a");
    a.href = "#";
    a.addEventListener("click", function (e) {
        e.preventDefault();
        func();
    });
    addNavItem(txt, a);
}

export function clearNav() {
    for (const o of document.querySelectorAll(".temp-nav-item")) {
        o.remove();
    }
    navTexts = [];
}

/** Replaces the page-specific nav bar links with those of the route's navItems. */
export function applyNavItems(to: RouteLocation) {
    clearNav();
    if (to.meta.navItems) {
        for (const o of to.meta.navItems) {
            addNavLink(() => o.text(to), o.link(to));
        }
    }
}

router.beforeEach(async (to: RouteLocation, from: RouteLocation) => {
    const clientState = useClientStore();
    if (to.path !== from.path) clientState.setLoading(true);
    const authStore = useAuthStore();
    if (!authStore.statusChecked) {
        await authStore.checkLoginStatus();
    }
    if (to.meta.requiresAuth && !authStore.isLoggedIn) {
        if (authStore.error){
            return {
                name: 'home',
                query: {
                    msg: t("route.loginErrorVisiting", {path: to.fullPath})
                }
            };
        }
        return {
            name: 'login',
            query: {
                redirect: to.fullPath
            }
        };
    }
    if (to.meta.requiredPermission && !hasPermission(to.meta.requiredPermission)) {
        return {
            name: 'home',
            query: {
                msg: t("route.noPermission", {path: to.fullPath})
            }
        };
    }
    if (to.meta.redirectIfLoggedIn && authStore.isLoggedIn) {
        return {
            name: 'home',
            query: {
                msg: t("route.alreadyLoggedIn")
            }
        };
    }
    updateTitle(to.meta.pageTitle);
    applyNavItems(to);
});

router.onError(async (error: Error) => {
    console.log(error);
    await show_modal(t("common.siteError"), error.message);
    await router.push("/");
});

router.afterEach(async () => {
    setTimeout(() => {
        const clientState = useClientStore();
        clientState.setLoading(false);
    }, 0);
});

// the title and the page-specific nav items are translated text: redo them when the language changes
watch(i18n.global.locale, () => {
    renderTitle();
    for (const [a, txt] of navTexts) a.textContent = textOf(txt);
});

export default router;
