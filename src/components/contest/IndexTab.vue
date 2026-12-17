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
        <table class="table table-hover table-striped" v-if="can_see_problems">
            <thead>
            <tr>
                <th scope="col">#</th>
                <th scope="col">{{ $t("common.name") }}</th>
                <th scope="col" v-if="can_edit"></th>
            </tr>
            </thead>
            <tbody v-if="can_edit" v-draggable="[problem_list]">
            <tr class="problem" v-for="problem in problem_list" :key="problem.pid+'~1'">
                <th scope="row">
                    <router-link :to="`/contest/${cid}/problem/${problem.pid}`">{{ problem.pid }}</router-link>
                </th>
                <td>
                    <router-link :to="`/contest/${cid}/problem/${problem.pid}`">{{ problem.name }}</router-link>
                </td>
                <td>
                    <button class="btn btn-danger" v-my-click="async()=>await handleDeleteProblem(problem)">{{ $t("contestIndex.deleteProblem") }}
                    </button>
                </td>
            </tr>
            </tbody>
            <tbody v-else>
            <tr class="problem" v-for="problem in problem_list" :key="problem.pid+'~2'">
                <th scope="row">
                    <router-link :to="`/contest/${cid}/problem/${problem.pid}`">{{ problem.pid }}</router-link>
                </th>
                <td>
                    <router-link :to="`/contest/${cid}/problem/${problem.pid}`">{{ problem.name }}</router-link>
                </td>
            </tr>
            </tbody>
        </table>
        <p class="h3" v-else>{{ $t("contestIndex.cannotSee") }}</p>
        <div v-if="can_edit">
            <button class="btn btn-primary" v-my-click="handleSaveOrder">{{ $t("contestIndex.saveOrder") }}</button>
            <form v-my-submit="handleAddProblem">
                <div class="row">
                    <div class="col-auto">
                        <input type="text" class="form-control" v-model="new_pid" :placeholder="$t('status.pid')" required>
                    </div>
                    <div class="col-auto">
                        <button class="btn btn-primary">{{ $t("contestIndex.addProblem") }}</button>
                    </div>
                </div>
            </form>
        </div>
    </div>
</template>
<script setup lang="ts">
import {t} from "@/i18n";
import {computed, defineProps, ref} from 'vue';
import {vDraggable} from 'vue-draggable-plus'
import {api, getParam} from "@/utils/tools";
import {show_modal} from "@/utils/modal";
import {ContestDetail} from "@/utils/datatypes";

interface Props {
    data: ContestDetail,
    do_load: () => Promise<void>,
}

const props = defineProps<Props>()
const can_see_problems = computed(() => props.data['can_see_problems']);
const can_edit = computed(() => props.data['can_edit']);
const cid = getParam("cid");
const new_pid = ref("");
const base_path = "/contest/" + cid + "/manage";
const problem_list = computed(() => props.data['problems']);

async function handleSaveOrder() {
    console.log(props.data['problems']);
    const order = props.data['problems'].map(x => x["pid"]).join(',');
    try {
        await api.put(base_path + "/problem", {
            order: order,
        });
        await show_modal(t("common.success"), t("contestIndex.orderSaved"));
        await props.do_load();
    } catch (err) {
        await show_modal(t("common.error"), err.message);
    }
}

async function handleAddProblem() {
    try {
        await api.post(base_path + "/problem", {
            pid: new_pid.value,
        });
        await show_modal(t("common.success"), t("contestIndex.problemAdded"));
        await props.do_load();
    } catch (err) {
        await show_modal(t("common.error"), err.message);
    }
}

async function handleDeleteProblem(problem: any) {
    try {
        await api.delete(base_path + "/problem", {
            idx: problem.pid,
        });
        await show_modal(t("common.success"), t("contestIndex.problemDeleted"));
        await props.do_load();
    } catch (err) {
        await show_modal(t("common.error"), err.message);
    }
}
</script>