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

import {fileURLToPath, URL} from "node:url";
import {defineConfig} from "vite";
import vue from "@vitejs/plugin-vue";

const backend = process.env.ORANGEJUDGE_BACKEND || "http://localhost:8781";

export default defineConfig({
    plugins: [vue()],
    // vue-i18n's esm-bundler build reads these flags; Composition API only, no devtools in production
    define: {
        __VUE_I18N_FULL_INSTALL__: true,
        __VUE_I18N_LEGACY_API__: false,
        __INTLIFY_PROD_DEVTOOLS__: false,
    },
    resolve: {
        alias: {
            "@": fileURLToPath(new URL("./src", import.meta.url)),
        },
        // 強制所有 CodeMirror 核心套件只用一份（多份 @codemirror/state 會讓 extension 失效）
        dedupe: ["@codemirror/state", "@codemirror/view", "@codemirror/language"],
    },
    server: {
        port: 8090,
        strictPort: true,
        proxy: {
            "/api": {target: backend, changeOrigin: true},
            "/swaggerui": {target: backend, changeOrigin: true},
        },
    },
    preview: {
        port: 8090,
    },
});
