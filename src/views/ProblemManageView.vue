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
    <div v-if="loading" class="text-center">
        <p>Loading...</p>
    </div>
    <div v-else-if="error" class="alert alert-danger">
        <p>{{ $t("common.loadPageFailed", {error}) }}</p>
    </div>
    <div v-else-if="data.background_action" class="alert alert-danger">
        <p>{{ $t("problemManage.backgroundRunning", {name: (data as ProblemManageLoading).background_action.action_name}) }}</p>
        <div class="alert alert-info">{{ (data as ProblemManageLoading).background_action.log }}</div>
    </div>
    <div v-else>
        <ul class="nav nav-tabs">
            <li class="nav-item" role="presentation">
                <a class="nav-link active" id="general_info_tab" data-bs-toggle="tab" data-bs-target="#general_info"
                   type="button" role="tab" aria-controls="general_info" aria-selected="true">{{ $t("problemManage.tabs.general") }}</a>
            </li>
            <li class="nav-item" role="presentation">
                <a class="nav-link" id="languages_tab" data-bs-toggle="tab" data-bs-target="#languages" type="button"
                   role="tab"
                   aria-controls="languages" aria-selected="false">{{ $t("problemManage.tabs.languages") }}</a>
            </li>
            <li class="nav-item" role="presentation">
                <a class="nav-link" id="statement_tab" data-bs-toggle="tab" data-bs-target="#statement" type="button"
                   role="tab"
                   aria-controls="statement" aria-selected="false">{{ $t("problemManage.tabs.statement") }}</a>
            </li>
            <li class="nav-item" role="presentation">
                <a class="nav-link" id="statement_preview_tab" data-bs-toggle="tab" data-bs-target="#statement_preview"
                   type="button" role="tab"
                   aria-controls="statement_preview" aria-selected="false">{{ $t("problemManage.tabs.statementPreview") }}</a>
            </li>
            <li class="nav-item" role="presentation">
                <a class="nav-link" id="files_tab" data-bs-toggle="tab" data-bs-target="#files" type="button" role="tab"
                   aria-controls="files" aria-selected="false">{{ $t("problemManage.tabs.files") }}</a>
            </li>
            <li class="nav-item" role="presentation">
                <a class="nav-link" id="judge_tab" data-bs-toggle="tab" data-bs-target="#judge" type="button" role="tab"
                   aria-controls="judge" aria-selected="false">{{ $t("problemManage.tabs.judge") }}</a>
            </li>
            <li class="nav-item" role="presentation">
                <a class="nav-link" id="tests_tab" data-bs-toggle="tab" data-bs-target="#tests" type="button" role="tab"
                   aria-controls="tests" aria-selected="false">{{ $t("problemManage.tabs.tests") }}</a>
            </li>
            <li class="nav-item" role="presentation">
                <a class="nav-link" id="versions_tab" data-bs-toggle="tab" data-bs-target="#versions" type="button"
                   role="tab"
                   aria-controls="versions" aria-selected="false">{{ $t("problemManage.tabs.versions") }}</a>
            </li>
            <li class="nav-item" role="presentation">
                <a class="nav-link" id="import_tab" data-bs-toggle="tab" data-bs-target="#import" type="button"
                   role="tab"
                   aria-controls="import" aria-selected="false">{{ $t("problemManage.tabs.import") }}</a>
            </li>
            <li class="nav-item" role="presentation">
                <a class="nav-link" id="actions_tab" data-bs-toggle="tab" data-bs-target="#actions" type="button"
                   role="tab"
                   aria-controls="actions" aria-selected="false">{{ $t("problemManage.tabs.actions") }}</a>
            </li>
        </ul>
        <div class="tab-content">
            <div id="general_info" class="tab-pane fade show active">
                <GeneralInfoTab v-model="data_" v-if="loaded('#general_info')"/>
            </div>
            <div id="languages" class="tab-pane fade">
                <LanguagesTab :data="data_" v-if="loaded('#languages')"/>
            </div>
            <div id="statement" class="tab-pane fade">
                <StatementTab v-model="data_" v-if="loaded('#statement')"/>
            </div>
            <div id="statement_preview" class="tab-pane fade">
                <StatementPreviewTab v-if="loaded('#statement_preview')"/>
            </div>
            <div id="files" class="tab-pane fade">
                <FilesTab v-model="data_" :do_load="do_load" v-if="loaded('#files')"/>
            </div>
            <div id="judge" class="tab-pane fade">
                <JudgeTab v-model="data_" v-if="loaded('#judge')"/>
            </div>
            <div id="tests" class="tab-pane fade">
                <TestsTab v-model="data_" :do_load="do_load" v-if="loaded('#tests')"/>
            </div>
            <div id="versions" class="tab-pane fade">
                <VersionsTab :data="data_" v-if="loaded('#versions')"/>
            </div>
            <div id="import" class="tab-pane fade">
                <ImportTab :data="data_" v-if="loaded('#import')"/>
            </div>
            <div id="actions" class="tab-pane fade">
                <ActionsTab v-if="loaded('#actions')"/>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import useTab from "@/utils/tab";
import {onMounted, Ref} from "vue";
import {getParam, useLoader} from "@/utils/tools";
import {ProblemManageDetail, ProblemManageInfo, ProblemManageLoading} from "@/utils/problemdatas"
import GeneralInfoTab from "@/components/problem/GeneralInfoTab.vue";
import LanguagesTab from "@/components/problem/LanguagesTab.vue";
import StatementTab from "@/components/problem/StatementTab.vue";
import FilesTab from "@/components/problem/FilesTab.vue";
import JudgeTab from "@/components/problem/JudgeTab.vue";
import TestsTab from "@/components/problem/TestsTab.vue";
import VersionsTab from "@/components/problem/VersionsTab.vue";
import ImportTab from "@/components/problem/ImportTab.vue";
import StatementPreviewTab from "@/components/problem/StatementPreviewTab.vue";
import ActionsTab from "@/components/problem/ActionsTab.vue";

const {init, loaded, updateTab} = useTab();

const {data, error, loading, load} = useLoader<ProblemManageInfo>();
const data_ = data as Ref<ProblemManageDetail>;
const pid = getParam("pid");

async function do_load() {
    await load("/problem/" + pid + "/manage");
    const testcases = data_.value.data.testcases;
    for (let i = 0; i < testcases.length; i++) {
        testcases[i].old_idx = i;
    }
    await updateTab();
}

onMounted(async () => {
    await do_load();
    await init();
});
</script>