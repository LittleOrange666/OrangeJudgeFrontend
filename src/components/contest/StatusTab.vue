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
                <select class="form-select" :aria-label="$t('status.pid')" v-model="pid">
                    <option value="" selected>{{ $t("common.all") }}</option>
                    <option value="{{ k.pid }}" v-for="k in data.problems" :key="k.pid">{{ k.pid }}</option>
                </select>
            </div>
            <div class="col-auto">
                <input type="text" class="form-control" :placeholder="$t('status.userId')" v-model="user">
            </div>
            <div class="col-auto">
                <select class="form-select" v-model="lang">
                    <option value="">({{ $t("status.language") }})</option>
                    <option :value="lang.name" :key="lang.name" v-text="lang.name" v-for="lang in lang_info"></option>
                </select>
            </div>
            <div class="col-auto">
                <select class="form-select" v-model="result">
                    <option value="">({{ $t("status.result") }})</option>
                    <option :value="result[0]" :key="result[0]" v-text="result[1]"
                            v-for="result in can_filter_results()"></option>
                </select>
            </div>
            <div class="col-auto">
                <button class="btn btn-primary" v-my-click="refresh" :disabled="loading">{{ $t("status.refreshFilter") }}</button>
            </div>
            <div class="col-auto" v-if="isLoggedIn">
                <button class="btn btn-primary" v-my-click="to_mine" :disabled="loading">Mine</button>
            </div>
            <div class="col-auto" v-if="hasAdminPermission">
                <button class="btn btn-primary" v-my-click="rejudge" :disabled="loading">Rejudge</button>
            </div>
        </div>
        <table class="table table-hover table-striped" v-if="ok">
            <thead>
            <tr>
                <th scope="col">{{ $t("status.submissionId") }}</th>
                <th scope="col">{{ $t("status.time") }}</th>
                <th scope="col">{{ $t("status.submitter") }}</th>
                <th scope="col">{{ $t("status.problem") }}</th>
                <th scope="col">{{ $t("status.language") }}</th>
                <th scope="col">{{ $t("status.result") }}</th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="content in contents" :key="content.id">
                <th scope="row">
                    <router-link :to="`/submission/${content.id}`" v-if="content.can_see">{{ content.id }}</router-link>
                    <span v-else>{{ content.id }}</span>
                </th>
                <td>{{ timestamp_to_str(content.time) }}</td>
                <td>
                    <router-link :to="`/user/${content.user_id}`">{{ content.user_name }}</router-link>
                </td>
                <td>
                    <router-link :to="`/problem/${content.problem_id}`">{{ content.problem_id }}. {{
                            content.problem_name
                        }}
                    </router-link>
                </td>
                <td>{{ content.lang }}</td>
                <td>{{ content.result }}</td>
            </tr>
            </tbody>
        </table>
        <PageBar :page_manager="page_manager"/>
    </div>
</template>
<script setup lang="ts">
import {t} from "@/i18n";
import {computed, defineProps, onMounted, ref} from 'vue';
import {ContestDetail, SubmissionSummary} from "@/utils/datatypes";
import {can_filter_results} from "@/utils/constants";
import {hasAdminPermission, isLoggedIn} from "@/utils/accounts";
import {useJudgeInfoStore} from "@/stores/judgeInfo";
import {storeToRefs} from "pinia";
import {usePage} from "@/utils/page";
import {api, getParam, timestamp_to_str} from "@/utils/tools";
import {show_modal} from "@/utils/modal";
import {useAuthStore} from "@/stores/auth";
import PageBar from "@/components/PageBar.vue";

interface Props {
    data: ContestDetail
}

defineProps<Props>();

const cid = getParam("cid");

const base_path = "/contest/" + cid;

const store = useJudgeInfoStore();
const {lang_info} = storeToRefs(store);
const pid = ref("");
const user = ref("");
const lang = ref("");
const result = ref("");
const page_manager = usePage<SubmissionSummary>(base_path + "/status", {
    pid: pid,
    user: user,
    lang: lang,
    result: result
});
const loading = computed(() => page_manager.loading.value);
const contents = computed(() => page_manager.contents.value);
const ok = computed(() => page_manager.ok.value);
const refresh = page_manager.refresh;

const rejudge = async () => {
    try {
        await api.post("/rejudge_all", {
            pid: pid.value,
            user: user.value,
            lang: lang.value,
            result: result.value,
            cid: cid
        });
    } catch (err) {
        await show_modal(t("common.error"), err);
        return;
    }
    await show_modal(t("common.success"), t("status.rejudged"));
    await refresh();
};

const to_mine = async () => {
    user.value = useAuthStore().username;
    await refresh();
};

onMounted(async () => {
    await refresh();
});
</script>