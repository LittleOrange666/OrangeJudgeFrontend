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
    <div>
        <h3>{{ $t("problemManage.tabs.actions") }}</h3>
        <div v-if="loading">{{ $t("common.loading") }}</div>
        <div v-else-if="error" class="alert alert-danger">{{ $t("actions.loadFailed", {error}) }}</div>
        <p v-else-if="data.actions.length === 0">{{ $t("actions.none") }}</p>
        <table v-else class="table table-hover">
            <thead>
            <tr>
                <th scope="col">#</th>
                <th scope="col">{{ $t("actions.action") }}</th>
                <th scope="col">{{ $t("actions.status") }}</th>
                <th scope="col"></th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="action in data.actions" :key="action.idx">
                <th scope="row">{{ action.idx }}</th>
                <td>{{ action.action }}</td>
                <td>
                    <span v-if="!action.completed" class="badge bg-secondary">{{ $t("actions.running") }}</span>
                    <span v-else-if="action.success" class="badge bg-success">{{ $t("common.success") }}</span>
                    <span v-else class="badge bg-danger">{{ $t("common.failure") }}</span>
                </td>
                <td>
                    <button class="btn btn-sm btn-outline-primary" v-my-click="() => showLog(action.idx)">
                        {{ $t("actions.viewLog") }}
                    </button>
                </td>
            </tr>
            </tbody>
        </table>
        <div v-if="selected" class="mt-3">
            <h4>#{{ selected.idx }} {{ selected.action }}</h4>
            <pre class="border rounded p-2 bg-body-tertiary">{{ selected.log || $t("actions.noLog") }}</pre>
        </div>
    </div>
</template>

<script setup lang="ts">
import {t} from "@/i18n";
import {onMounted, ref} from "vue";
import {api, getParam, useLoader} from "@/utils/tools";
import {show_modal} from "@/utils/modal";
import {BackgroundActionList, BackgroundActionLog} from "@/utils/problemdatas";

const pid = getParam("pid");
const {data, error, loading, load} = useLoader<BackgroundActionList>();
const selected = ref<BackgroundActionLog | null>(null);

async function showLog(idx: number) {
    try {
        selected.value = await api.get("/problem/" + pid + "/actions/" + idx);
    } catch (err) {
        await show_modal(t("common.failure"), err.message);
    }
}

onMounted(async () => {
    await load("/problem/" + pid + "/actions");
});
</script>
