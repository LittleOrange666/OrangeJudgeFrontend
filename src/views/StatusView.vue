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
    <div class="row">
        <div class="col-auto">
            <input type="text" class="form-control" :placeholder="$t('status.pid')" v-model="pid">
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
</template>

<script setup lang="ts">
import {t} from "@/i18n";
import {useJudgeInfoStore} from "@/stores/judgeInfo";
import {storeToRefs} from "pinia";
import {hasAdminPermission} from "@/utils/accounts";
import {can_filter_results} from "@/utils/constants";
import {onMounted, ref} from "vue";
import {useRoute, useRouter} from "vue-router";
import {api, getQuery, timestamp_to_str} from "@/utils/tools";
import {show_modal} from "@/utils/modal";
import {usePage} from "@/utils/page";
import PageBar from "@/components/PageBar.vue";
import {SubmissionSummary} from "@/utils/datatypes";

const route = useRoute();
const router = useRouter();
const store = useJudgeInfoStore();
const {lang_info} = storeToRefs(store);
const pid = ref(getQuery("pid"));
const user = ref(getQuery("user"));
const lang = ref(getQuery("lang"));
const result = ref(getQuery("result"));
const update_url = async (page: string) => {
    await router.replace({
        path: route.path,
        query: {
            pid: pid.value,
            user: user.value,
            lang: lang.value,
            result: result.value,
            page: page,
        }
    });
};
const page_manager = usePage<SubmissionSummary>("/status", {
    pid: pid,
    user: user,
    lang: lang,
    result: result
}, update_url);
const loading = page_manager.loading;
const contents = page_manager.contents;
const ok = page_manager.ok;

const rejudge = async () => {
    try {
        await api.post("/rejudge_all", {
            pid: pid.value,
            user: user.value,
            lang: lang.value,
            result: result.value,
        });
    } catch (err) {
        await show_modal(t("common.error"), err);
        return;
    }
    await show_modal(t("common.success"), t("status.rejudged"));
    await refresh();
};

const refresh = page_manager.refresh

onMounted(async () => {
    await refresh();
});

</script>
