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
        <div class="row">
            <div class="col-auto">
                <button class="btn btn-primary" v-my-click="refresh" :disabled="standingLoading">{{ $t("common.refresh") }}</button>
            </div>
            <div class="form-check col-auto">
                <input class="form-check-input" type="checkbox" value="" v-model="autoRefresh"
                       id="standing_auto_refresh"
                       :disabled="standingLoading">
                <label class="form-check-label" for="standing_auto_refresh">
                    {{ $t("standing.autoRefresh") }}
                </label>
            </div>
            <div class="form-check col-auto">
                <input class="form-check-input" type="checkbox" value="" v-model="officialOnly"
                       id="standing_official_only"
                       :disabled="standingLoading">
                <label class="form-check-label" for="standing_official_only">
                    {{ $t("standing.officialOnly") }}
                </label>
            </div>
        </div>
        <div v-if="standingLoading" class="text-center">
            <p>Loading...</p>
        </div>
        <div v-else-if="standingError" class="alert alert-danger">
            <p>{{ $t("common.loadPageFailed", {error: standingError}) }}</p>
        </div>
        <table class="table table-hover table-striped" v-else>
            <thead>
            <tr>
                <th scope="col">#</th>
                <th scope="col" v-for="(text,i) in headLine" :key="i">{{ text }}</th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="(line,i) in content" :key="i">
                <th scope="row">{{ line.first }}</th>
                <td v-for="(text,j) in line.last" :key="j">{{ text }}</td>
            </tr>
            </tbody>
        </table>
    </div>
</template>
<script setup lang="ts">
import {t} from "@/i18n";
import {computed, defineProps, onMounted, ref, watch} from 'vue';
import {ContestDetail, ContestStanding} from "@/utils/datatypes";
import {getParam, useLoader} from "@/utils/tools";
import {resolveICPC, resolveIOI, StandingDisplay} from "@/utils/standing";
import {show_modal} from "@/utils/modal";

interface Props {
    data: ContestDetail;
}

defineProps<Props>();

const cid = getParam("cid");

const officialOnly = ref(false);
const autoRefresh = ref(false);

const standing = useLoader<ContestStanding>();

const refreshLoading = ref(false);
const standingLoading = computed(() => standing.loading.value || refreshLoading.value);
const standingError = computed(() => standing.error.value);

const contents = ref<StandingDisplay>({headLine: [], content: []});

const headLine = computed(() => contents.value.headLine);
const content = computed(() => contents.value.content);

async function refreshStanding() {
    try{
        const data = standing.data.value;
        if (data.rule === "ioi") contents.value = resolveIOI(data, officialOnly.value);
        else contents.value = resolveICPC(data, officialOnly.value);
    }catch (err){
        await show_modal(t("common.error"), t("standing.loadFailed"));
    }
}

async function refresh() {
    refreshLoading.value = true;
    await standing.load("/contest/" + cid + "/standing");
    await refreshStanding();
    refreshLoading.value = false;
}

async function justRefresh() {
    refreshLoading.value = true;
    await refreshStanding();
    refreshLoading.value = false;
}

onMounted(async () => {
    await refresh();
    watch(officialOnly, justRefresh);
})
</script>