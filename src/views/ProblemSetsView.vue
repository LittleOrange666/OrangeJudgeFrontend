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
    <h1>{{ $t("route.problemSets") }}</h1>
    <div v-if="loading">{{ $t("common.loading") }}</div>
    <div v-else-if="error" class="alert alert-danger">{{ $t("problemSets.loadFailed", {error}) }}</div>
    <template v-else>
        <p v-if="data.data.length === 0">{{ $t("problemSets.none") }}</p>
        <table v-else class="table table-hover table-striped">
            <thead>
            <tr>
                <th scope="col">{{ $t("common.name") }}</th>
                <th scope="col">{{ $t("problemSetForm.description") }}</th>
                <th scope="col">{{ $t("problemSets.count") }}</th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="problemSet in data.data" :key="problemSet.id">
                <td>
                    <router-link :to="`/problem_set/${problemSet.id}`">{{ problemSet.name }}</router-link>
                </td>
                <td class="text-truncate" style="max-width: 30em">{{ problemSet.description }}</td>
                <td>{{ problemSet.problem_count }}</td>
            </tr>
            </tbody>
        </table>
    </template>
    <div v-if="hasAdminPermission" class="mt-4">
        <h3>{{ $t("problemSets.create") }}</h3>
        <ProblemSetForm v-model="form" :submit_text="$t('common.add')" :on_submit="create"/>
    </div>
</template>

<script setup lang="ts">
import {t} from "@/i18n";
import {onMounted, ref} from "vue";
import {useRouter} from "vue-router";
import {api, useLoader} from "@/utils/tools";
import {show_modal} from "@/utils/modal";
import {hasAdminPermission} from "@/utils/accounts";
import {ProblemSetInput, ProblemSetList} from "@/utils/datatypes";
import ProblemSetForm from "@/components/ProblemSetForm.vue";

const router = useRouter();
const {data, error, loading, load} = useLoader<ProblemSetList>();
const form = ref<ProblemSetInput>({name: "", description: "", problems: ""});

async function create() {
    try {
        const created: { id: number } = await api.post("/problem_set", form.value);
        await router.push(`/problem_set/${created.id}`);
    } catch (err) {
        await show_modal(t("common.failure"), err.message);
    }
}

onMounted(async () => {
    await load("/problem_set");
});
</script>
