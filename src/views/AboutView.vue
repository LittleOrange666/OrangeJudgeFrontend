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
    <div class="about">
        <h1>{{ $t("about.title") }}</h1>
        <div v-if="!store.hasFetched && !store.error" class="text-center">
            <p>Loading...</p>
        </div>
        <div v-else-if="store.error" class="alert alert-danger">
            <p>{{ $t("common.loadDataFailed", {error: store.error}) }}</p>
        </div>
        <div v-else>
            <div class="form-check form-switch mb-3">
                <input class="form-check-input" type="checkbox" role="switch" id="about-show-toolchain"
                       v-model="showToolchain">
                <label class="form-check-label" for="about-show-toolchain">{{ $t("about.showToolchain") }}</label>
            </div>
            <div class="card" v-for="lang in lang_info" :key="lang.name">
                <div class="card-body">
                    <h5 class="card-title">{{ lang.name }}</h5>
                    <div v-if="lang.compile">
                        <h6 class="card-subtitle mb-2 text-muted">{{ $t("about.compileCommand") }}</h6>
                        <p class="card-text">{{ lang.compile }}</p>
                    </div>
                    <h6 class="card-subtitle mb-2 text-muted">{{ $t("about.runCommand") }}</h6>
                    <p class="card-text">{{ lang.run }}</p>
                    <div v-if="showToolchain && hasToolchain(lang)">
                        <h6 class="card-subtitle mb-2 text-muted">{{ $t("about.toolchain") }}</h6>
                        <table class="table table-sm mb-2 about-toolchain">
                            <tbody>
                            <tr>
                                <th scope="row">{{ $t("about.version") }}</th>
                                <td>{{ lang.version || $t("about.versionUnknown") }}</td>
                            </tr>
                            <tr v-for="item in lang.toolchain" :key="item.key">
                                <th scope="row">{{ keyLabel(item.key) }}</th>
                                <td>{{ valueLabel(item.value) }}</td>
                            </tr>
                            </tbody>
                        </table>
                        <details v-if="lang.version_detail && lang.version_detail !== lang.version">
                            <summary class="text-muted">{{ $t("about.versionDetail") }}</summary>
                            <pre class="mt-2 mb-0">{{ lang.version_detail }}</pre>
                        </details>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import {useJudgeInfoStore} from '@/stores/judgeInfo';
import {storeToRefs} from 'pinia';
import {ref, watch} from 'vue';
import {useI18n} from 'vue-i18n';

const store = useJudgeInfoStore();
const {lang_info} = storeToRefs(store);
const {t, te} = useI18n();

/** localStorage key remembering whether the toolchain details are shown */
const SHOW_TOOLCHAIN_KEY = 'about.showToolchain';
const showToolchain = ref(localStorage.getItem(SHOW_TOOLCHAIN_KEY) === '1');
watch(showToolchain, (value) => localStorage.setItem(SHOW_TOOLCHAIN_KEY, value ? '1' : '0'));

type LangInfo = (typeof lang_info.value)[number];

/** Languages without any detail (older backends, PlainText) get no toolchain table */
function hasToolchain(lang: LangInfo): boolean {
    return !!lang.version || (lang.toolchain?.length ?? 0) > 0;
}

/** Known detail kinds are translated, others (added by a language config) are shown as they are */
function keyLabel(key: string): string {
    return te(`about.toolchainKeys.${key}`) ? t(`about.toolchainKeys.${key}`) : key;
}

function valueLabel(value: string): string {
    return te(`about.toolchainValues.${value}`) ? t(`about.toolchainValues.${value}`) : value;
}

</script>

<style scoped>
.about-toolchain th {
    /* as narrow as the longest label */
    width: 1%;
    white-space: nowrap;
    padding-right: 1.5rem;
    font-weight: normal;
    color: var(--bs-secondary-color);
}

.about-toolchain td {
    overflow-wrap: anywhere;
}

pre {
    white-space: pre-wrap;
    font-size: 0.8rem;
}
</style>
