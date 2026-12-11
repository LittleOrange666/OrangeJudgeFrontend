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

import type {RouteRecordRaw} from "vue-router";
import IndexView from "@/views/IndexView.vue";
import {useAuthStore} from "@/stores/auth";

export const routes: RouteRecordRaw[] = [
    {
        path: '/',
        name: 'home',
        component: IndexView,
        meta: {
            pageTitle: '首頁'
        }
    },
    {
        path: '/about',
        name: 'about',
        component: () => import('@/views/AboutView.vue'),
        meta: {
            pageTitle: '關於'
        }
    },
    {
        path: "/login",
        name: "login",
        component: () => import("@/views/LoginView.vue"),
        meta: {
            pageTitle: "登入",
            redirectIfLoggedIn: true
        }
    },
    {
        path: "/signup",
        name: "signup",
        component: () => import("@/views/SignupView.vue"),
        meta: {
            pageTitle: "註冊",
            redirectIfLoggedIn: true
        }
    },
    {
        path: "/forget_password",
        name: "forget_password",
        component: () => import("@/views/ForgetPasswordView.vue"),
        meta: {
            pageTitle: "忘記密碼",
            redirectIfLoggedIn: true
        }
    },
    {
        path: "/user/:username",
        name: "user",
        component: () => import("@/views/UserView.vue"),
        meta: {
            pageTitle: "使用者"
        }
    },
    {
        path: "/test",
        name: "test",
        component: () => import("@/views/TestView.vue"),
        meta: {
            pageTitle: "測試",
            requiresAuth: true
        }
    },
    {
        path: "/status",
        name: "status",
        component: () => import( "@/views/StatusView.vue"),
        meta: {
            pageTitle: "解題動態"
        }
    },
    {
        path: "/problem/test",
        redirect: "/test"
    },
    {
        path: "/submission/:sub_id",
        name: "submission",
        component: () => import("@/views/SubmissionView.vue"),
        meta: {
            pageTitle: "結果",
            requiresAuth: true
        }
    },
    {
        path: "/problem/:pid",
        name: "problem",
        component: () => import("@/views/ProblemView.vue"),
        meta: {
            pageTitle: "題目",
            navItems: [
                {
                    text: () => "本題動態",
                    link: (to) => "/status?pid=" + to.params.pid
                },
                {
                    text: () => "我的提交",
                    link: (to) => {
                        const authStore = useAuthStore();
                        if (!authStore.isLoggedIn) return "";
                        return "/status?pid=" + to.params.pid + "&user=" + authStore.username;
                    }
                }
            ]
        }
    },
    {
        path: "/problems",
        name: "problems",
        component: () => import("@/views/ProblemsView.vue"),
        meta: {
            pageTitle: "公開題目"
        }
    },
    {
        path: "/problem_sets",
        name: "problem_sets",
        component: () => import("@/views/ProblemSetsView.vue"),
        meta: {
            pageTitle: "題單"
        }
    },
    {
        path: "/problem_set/:set_id",
        name: "problem_set",
        component: () => import("@/views/ProblemSetView.vue"),
        meta: {
            pageTitle: "題單"
        }
    },
    {
        path: "/contests",
        name: "contests",
        component: () => import("@/views/ContestsView.vue"),
        meta: {
            pageTitle: "競賽列表"
        }
    },
    {
        path: "/contest/:cid",
        name: "contest",
        component: () => import("@/views/ContestView.vue"),
        meta: {
            pageTitle: "競賽"
        }
    },
    {
        path: "/virtual_register/:cid",
        name: "virtual_register",
        component: () => import("@/views/VirtualRegisterView.vue"),
        meta: {
            pageTitle: "模擬註冊",
            requiresAuth: true
        }
    },
    {
        path: "/contest/:cid/problem/:pid",
        name: "contest-problem",
        component: () => import("@/views/ContestProblemView.vue"),
        meta: {
            pageTitle: "題目"
        }
    },
    {
        path: "/settings",
        name: "settings",
        component: () => import("@/views/SettingsView.vue"),
        meta: {
            pageTitle: "個人設置",
            requiresAuth: true
        }
    },
    {
        path: "/preferences",
        name: "preferences",
        component: () => import("@/views/PreferencesView.vue"),
        meta: {
            pageTitle: "偏好設置"
        }
    },
    {
        path: "/admin",
        name: "admin",
        component: () => import("@/views/AdminView.vue"),
        meta: {
            pageTitle: "管理介面",
            requiresAuth: true,
            requiredPermission: "root"
        }
    },
    {
        path: "/admin/problem",
        name: "problems_manage",
        component: () => import("@/views/ProblemsManageView.vue"),
        meta: {
            pageTitle: "題目管理",
            requiresAuth: true,
            requiredPermission: "make_problems"
        }
    },
    {
        path: "/admin/problem/:pid",
        name: "problem_manage",
        component: () => import("@/views/ProblemManageView.vue"),
        meta: {
            pageTitle: "題目管理",
            requiresAuth: true,
            requiredPermission: "make_problems"
        }
    },
    {
        path: "/log/:log_id",
        name: "log",
        component: () => import("@/views/LogView.vue"),
        meta: {
            pageTitle: "Error log",
            requiresAuth: true,
            requiredPermission: "admin"
        }
    },
    {
        path: "/:catchAll(.*)",
        name: "notfound",
        component: () => import("@/views/NotFound.vue"),
        meta: {
            pageTitle: "找不到頁面"
        }
    }
]