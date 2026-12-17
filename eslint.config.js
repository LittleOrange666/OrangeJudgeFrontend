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

import js from "@eslint/js";
import pluginVue from "eslint-plugin-vue";
import globals from "globals";
import {defineConfigWithVueTs, vueTsConfigs} from "@vue/eslint-config-typescript";

// 對應原本 package.json 的 eslintConfig：
// plugin:vue/vue3-essential + eslint:recommended + @vue/typescript
export default defineConfigWithVueTs(
    // src/vendor holds third-party code kept byte-for-byte as upstream ships it
    {ignores: ["dist/**", "node_modules/**", "src/vendor/**"]},
    js.configs.recommended,
    pluginVue.configs["flat/essential"],
    vueTsConfigs.base,
    vueTsConfigs.eslintRecommended,
    {
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.node,
            },
        },
        rules: {
            // core 的 no-unused-vars 看不懂 TS（型別參數、declare module 都會誤報），改用 TS 版本；
            // caughtErrors: "none" 是 ESLint 8 的預設值，保留原本的行為
            "no-unused-vars": "off",
            "@typescript-eslint/no-unused-vars": ["error", {caughtErrors: "none"}],
        },
    },
);
