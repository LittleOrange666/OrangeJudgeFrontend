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
    <div v-if="loading">{{ $t("common.loading") }}</div>
    <div v-else-if="error" class="alert alert-danger">{{ $t("problemSets.loadFailed", {error}) }}</div>
    <template v-else>
        <h1>{{ data.name }}</h1>
        <p class="description">{{ data.description }}</p>
        <p v-if="data.problems.length === 0">{{ $t("problemSets.noProblems") }}</p>
        <table v-else class="table table-hover table-striped">
            <thead>
            <tr>
                <th scope="col">#</th>
                <th scope="col">{{ $t("common.name") }}</th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="problem in data.problems" :key="problem.pid">
                <th scope="row">
                    <router-link :to="`/problem/${problem.pid}`">{{ problem.pid }}</router-link>
                </th>
                <td>
                    <router-link :to="`/problem/${problem.pid}`">{{ problem.name }}</router-link>
                </td>
            </tr>
            </tbody>
        </table>
        <div v-if="hasAdminPermission" class="mt-4">
            <h3>{{ $t("problemSets.edit") }}</h3>
            <p class="text-body-secondary">{{ $t("problemSets.publicOnly") }}</p>
            <ProblemSetForm v-model="form" :submit_text="$t('common.save')" :on_submit="save"/>
            <button class="btn btn-outline-danger mt-3" v-my-click="remove">{{ $t("problemSets.delete") }}</button>
        </div>
    </template>
</template>

<script setup lang="ts">
import {t} from "@/i18n";
import {onMounted, ref} from "vue";
import {useRouter} from "vue-router";
import {api, getParam, useLoader} from "@/utils/tools";
import {double_check, show_modal} from "@/utils/modal";
import {hasAdminPermission} from "@/utils/accounts";
import {ProblemSetDetail, ProblemSetInput} from "@/utils/datatypes";
import ProblemSetForm from "@/components/ProblemSetForm.vue";

const set_id = getParam("set_id");
const router = useRouter();
const {data, error, loading, load} = useLoader<ProblemSetDetail>();
const form = ref<ProblemSetInput>({name: "", description: "", problems: ""});

async function do_load() {
    await load("/problem_set/" + set_id);
    if (data.value) {
        form.value = {
            name: data.value.name,
            description: data.value.description,
            problems: (data.value.pids ?? data.value.problems.map(p => p.pid)).join("\n"),
        };
    }
}

async function save() {
    try {
        await api.put("/problem_set/" + set_id, form.value);
        await show_modal(t("common.success"), t("problemSets.saved"));
        await do_load();
    } catch (err) {
        await show_modal(t("common.failure"), err.message);
    }
}

async function remove() {
    if (!await double_check(t("problemSets.deleteConfirm"), t("problemSets.deleteNote"))) return;
    try {
        await api.delete("/problem_set/" + set_id);
        await router.push("/problem_sets");
    } catch (err) {
        await show_modal(t("common.failure"), err.message);
    }
}

onMounted(do_load);
</script>

<style scoped>
.description {
    white-space: pre-wrap;
}
</style>
