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
    <div id="top_area">
        <NavBar/>
    </div>
    <div id="main_area">
        <div v-if="clientState.loading" class="global-loading-overlay">
            {{ $t("common.loading") }}
        </div>
        <router-view/>
    </div>
    <div class="footer">
        <p>{{ serverInfoStore.server_info.site_name }}</p>
        <p>Powered by <a href="https://github.com/LittleOrange666/OrangeJudge">OrangeJudge</a>
            {{ serverInfoStore.server_info.version_info }}</p>
    </div>
    <MyModal/>
    <CheckingModal/>
</template>

<style>
.global-loading-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(var(--bs-body-bg-rgb), 0.8);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 9999;
}

#top_area {
    position: fixed;
    left: 0;
    right: 0;
    z-index: 100;
}

#main_area {
    position: relative;
    margin-left: 10%;
    margin-right: 10%;
    margin-top: 76px;
    font-family: SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
    float: left;
    width: 80%;
}

/*noinspection CssUnusedSymbol*/
.copy_btn {
    background-color: rgba(var(--bs-body-bg-rgb), 0.2);
    position: absolute;
    right: 0;
    top: 0;
    font-size: 10px;
    padding: 0;
    margin: 0;
    border: 0;
}

/*noinspection CssUnusedSymbol*/
.test-case {
    font-size: 1.1rem;
}

.test-case pre {
    border: 1px solid var(--bs-border-color);
    background-color: var(--bs-tertiary-bg);
    font-size: 0.9rem;
}

/*
 * Bootstrap's table variants keep their light colours in dark mode;
 * in dark mode use the theme-aware subtle colours instead (verdict rows, table headers).
 */
[data-bs-theme=dark] .table-success {
    --ot-bg: var(--bs-success-bg-subtle);
    --ot-color: var(--bs-success-text-emphasis);
    --ot-border: var(--bs-success-border-subtle);
}

[data-bs-theme=dark] .table-danger {
    --ot-bg: var(--bs-danger-bg-subtle);
    --ot-color: var(--bs-danger-text-emphasis);
    --ot-border: var(--bs-danger-border-subtle);
}

[data-bs-theme=dark] .table-warning {
    --ot-bg: var(--bs-warning-bg-subtle);
    --ot-color: var(--bs-warning-text-emphasis);
    --ot-border: var(--bs-warning-border-subtle);
}

[data-bs-theme=dark] .table-info {
    --ot-bg: var(--bs-info-bg-subtle);
    --ot-color: var(--bs-info-text-emphasis);
    --ot-border: var(--bs-info-border-subtle);
}

[data-bs-theme=dark] .table-light {
    --ot-bg: var(--bs-tertiary-bg);
    --ot-color: var(--bs-body-color);
    --ot-border: var(--bs-border-color);
}

[data-bs-theme=dark] :is(.table-success, .table-danger, .table-warning, .table-info, .table-light) {
    --bs-table-bg: var(--ot-bg);
    --bs-table-color: var(--ot-color);
    --bs-table-border-color: var(--ot-border);
    --bs-table-striped-bg: color-mix(in srgb, var(--ot-bg), white 5%);
    --bs-table-striped-color: var(--ot-color);
    --bs-table-active-bg: color-mix(in srgb, var(--ot-bg), white 10%);
    --bs-table-active-color: var(--ot-color);
    --bs-table-hover-bg: color-mix(in srgb, var(--ot-bg), white 7.5%);
    --bs-table-hover-color: var(--ot-color);
    color: var(--bs-table-color);
    border-color: var(--bs-table-border-color);
}

.footer {
    text-align: center;
    font-size: small;
}
</style>

<script setup lang="ts">
import NavBar from '@/components/NavBar.vue';
import MyModal from "@/components/modals/MyModal.vue";
import CheckingModal from "@/components/modals/CheckingModal.vue";
import {useServerInfoStore} from "@/stores/serverInfo";
import {useClientStore} from "@/stores/clientState";

const serverInfoStore = useServerInfoStore();
const clientState = useClientStore();
</script>
