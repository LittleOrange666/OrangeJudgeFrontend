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
    <h1>題單</h1>
    <div v-if="loading">載入中...</div>
    <div v-else-if="error" class="alert alert-danger">無法載入題單：{{ error }}</div>
    <template v-else>
        <p v-if="data.data.length === 0">目前沒有題單</p>
        <table v-else class="table table-hover table-striped">
            <thead>
            <tr>
                <th scope="col">名稱</th>
                <th scope="col">說明</th>
                <th scope="col">題數</th>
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
        <h3>新增題單</h3>
        <ProblemSetForm v-model="form" submit_text="新增" :on_submit="create"/>
    </div>
</template>

<script setup lang="ts">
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
        await show_modal("失敗", err.message);
    }
}

onMounted(async () => {
    await load("/problem_set");
});
</script>
