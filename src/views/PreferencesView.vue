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
        <p class="text-body-secondary">偏好設定只儲存在這個瀏覽器。</p>
        <div class="mb-3">
            <div class="form-label">配色</div>
            <div class="btn-group" role="group" aria-label="配色">
                <template v-for="option in options" :key="option.value">
                    <input type="radio" class="btn-check" name="theme" :id="`theme-${option.value}`"
                           :value="option.value" v-model="preferences.theme" autocomplete="off">
                    <label class="btn btn-outline-primary" :for="`theme-${option.value}`">{{ option.label }}</label>
                </template>
            </div>
            <div class="form-text" v-if="preferences.theme === 'auto'">
                目前系統使用{{ preferences.effectiveTheme === "dark" ? "深色" : "淺色" }}模式
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import {type ThemeMode, usePreferencesStore} from "@/stores/preferences";

const preferences = usePreferencesStore();
const options: { value: ThemeMode, label: string }[] = [
    {value: "light", label: "淺色"},
    {value: "dark", label: "深色"},
    {value: "auto", label: "跟隨系統"},
];
</script>